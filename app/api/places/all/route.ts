import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get all places that have been added by users (not just current user's bookmarks)
    const { data: places, error } = await supabase
      .from("places")
      .select(`
        id,
        name,
        description,
        address,
        latitude,
        longitude,
        category,
        created_at,
        user_id
      `)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching all places:", error)
      return NextResponse.json({ error: "Failed to fetch places" }, { status: 500 })
    }

    // Get vibe data and profile info for each place
    const placesWithVibe = await Promise.all(
      places.map(async (place) => {
        // Get vibe data
        const { data: stickyNote } = await supabase
          .from("sticky_notes")
          .select("vibe_data")
          .eq("place_id", place.id)
          .single()

        // Get profile info
        const { data: profile } = await supabase
          .from("profiles")
          .select("id, full_name, avatar_url")
          .eq("id", place.user_id)
          .single()

        return {
          ...place,
          vibe_data: stickyNote?.vibe_data || null,
          profiles: profile,
        }
      }),
    )

    return NextResponse.json({ places: placesWithVibe })
  } catch (error) {
    console.error("Error in GET /api/places/all:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
