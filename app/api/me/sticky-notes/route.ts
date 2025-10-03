import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export const dynamic = "force-dynamic"

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Fetch user's sticky notes with place information
    const { data: stickyNotes, error } = await supabase
      .from("sticky_notes")
      .select(`
        id,
        content,
        vibe_data,
        created_at,
        place_id,
        places!inner(
          id,
          name,
          address
        )
      `)
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })

    if (error) {
      console.error("Error fetching sticky notes:", error)
      return NextResponse.json({ error: "Failed to fetch sticky notes" }, { status: 500 })
    }

    return NextResponse.json({ stickyNotes: stickyNotes || [] })
  } catch (error) {
    console.error("Error in sticky notes API:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
