// /lib/supabase/server.ts
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { cookies } from "next/headers";

/**
 * Server-side Supabase client (App Router).
 * Works in Route Handlers, Server Components, and Server Actions.
 *
 * Env vars required:
 * - NEXT_PUBLIC_SUPABASE_URL
 * - NEXT_PUBLIC_SUPABASE_ANON_KEY
 */
export async function createClient() {
  // In your Next version, cookies() is async
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value;
        },
        set(name: string, value: string, options: CookieOptions) {
          try {
            cookieStore.set(name, value, options);
          } catch {
            // In some Server Component contexts there isn't a mutable response.
            // It's safe to ignore—middleware/route handlers will still set cookies.
          }
        },
        remove(name: string, options: CookieOptions) {
          try {
            cookieStore.set(name, "", { ...options, maxAge: 0 });
          } catch {
            /* noop */
          }
        },

        // Optional helpers used by some patterns
        getAll: cookieStore.getAll.bind(cookieStore) as any,
        setAll(
          list: { name: string; value: string; options: CookieOptions }[]
        ) {
          try {
            list.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            /* noop */
          }
        },
      } as any,
    }
  );
}

/** Back-compat aliases so any import style works */
export const getSupabaseServerClient = createClient;
export const createSupabaseServerClient = createClient;
export default createClient;
