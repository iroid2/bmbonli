import { createClient } from "./client";
import type { Spot } from "./types";

export async function getSpots(): Promise<Spot[]> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("spots")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching spots:", error);
    return [];
  }

  return data || [];
}

export async function getSpotById(id: number): Promise<Spot | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("spots")
    .select("*")
    .eq("id", id)
    .single();

  if (error) {
    console.error("Error fetching spot:", error);
    return null;
  }

  return data;
}

export async function createSpot(
  spot: Omit<Spot, "id" | "created_at" | "updated_at">
): Promise<Spot | null> {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("spots")
    .insert(spot)
    .select()
    .single();

  if (error) {
    console.error("Error creating spot:", error);
    return null;
  }

  return data;
}

export async function toggleWantToGo(
  spotId: number,
  userId: string
): Promise<boolean> {
  const supabase = createClient();

  // Check if already in want-to-go list
  const { data: existing } = await supabase
    .from("want_to_go")
    .select("id")
    .eq("spot_id", spotId)
    .eq("user_id", userId)
    .single();

  if (existing) {
    // Remove from want-to-go list
    const { error } = await supabase
      .from("want_to_go")
      .delete()
      .eq("id", existing.id);

    return !error;
  } else {
    // Add to want-to-go list
    const { error } = await supabase
      .from("want_to_go")
      .insert({ spot_id: spotId, user_id: userId });

    return !error;
  }
}

export async function checkIn(
  spotId: number,
  userId: string,
  vibe?: string,
  comment?: string
): Promise<boolean> {
  const supabase = createClient();

  const { error } = await supabase.from("check_ins").insert({
    spot_id: spotId,
    user_id: userId,
    vibe,
    comment,
  });

  return !error;
}
