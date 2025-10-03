// /lib/events.ts
// Cross-component & cross-tab event bus for things like check-ins.

export type BmdEvent = {
  type: "check-in:created";
  payload: { placeId: string; count?: number; at: number };
};

const CHANNEL = "bmd-broadcast";
const STORAGE_KEY = "__bmd_evt__";

let bc: BroadcastChannel | null = null;
if (typeof window !== "undefined" && "BroadcastChannel" in window) {
  bc = new BroadcastChannel(CHANNEL);
}

export function emitCheckInCreated(placeId: string | number, count?: number) {
  if (typeof window === "undefined") return;

  const msg: BmdEvent = {
    type: "check-in:created",
    payload: { placeId: String(placeId), count, at: Date.now() },
  };

  // 1) In-tab (DOM) listeners
  window.dispatchEvent(new CustomEvent(msg.type, { detail: msg.payload }));

  // 2) Cross-tab via BroadcastChannel
  try {
    bc?.postMessage(msg);
  } catch {}

  // 3) Cross-tab fallback via localStorage
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(msg));
    // optional cleanup to avoid clutter:
    localStorage.removeItem(STORAGE_KEY);
  } catch {}
}

export function listenForEvents(handler: (msg: BmdEvent) => void) {
  if (typeof window === "undefined") return () => {};

  const onDom = (e: Event) => {
    const detail = (e as CustomEvent).detail;
    handler({ type: "check-in:created", payload: detail });
  };

  const onStorage = (e: StorageEvent) => {
    if (e.key !== "__bmd_evt__" || !e.newValue) return;
    try {
      const msg = JSON.parse(e.newValue) as BmdEvent;
      handler(msg);
    } catch {}
  };

  const onBroadcast = (e: MessageEvent<BmdEvent>) => {
    if (e.data?.type) handler(e.data);
  };

  window.addEventListener("check-in:created", onDom as EventListener);
  window.addEventListener("storage", onStorage);
  bc?.addEventListener("message", onBroadcast);

  return () => {
    window.removeEventListener("check-in:created", onDom as EventListener);
    window.removeEventListener("storage", onStorage);
    bc?.removeEventListener("message", onBroadcast);
  };
}
