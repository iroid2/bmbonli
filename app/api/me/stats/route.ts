import { createClient } from "@/lib/supabase/server"
import { NextResponse } from "next/server"

export const dynamic = "force-dynamic"

export async function GET() {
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

    // Get user bookmarks count (discovered spots)
    const { count: bookmarksCount, error: bookmarksError } = await supabase
      .from("bookmarks")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)

    if (bookmarksError) {
      console.error("Error fetching bookmarks count:", bookmarksError)
    }

    // Get user sticky notes count
    const { count: notesCount, error: notesError } = await supabase
      .from("sticky_notes")
      .select("*", { count: "exact", head: true })
      .eq("user_id", user.id)

    if (notesError) {
      console.error("Error fetching notes count:", notesError)
    }

    // For now, we don't have separate check-in or want-to-go systems
    // So we'll use bookmarks as the basis for these stats
    const stats = {
      checkIns: bookmarksCount || 0, // Using bookmarks as check-ins for now
      spotsDiscovered: bookmarksCount || 0,
      reviewsWritten: notesCount || 0,
      wantToGo: bookmarksCount || 0, // Using bookmarks as want-to-go for now
    }

    return NextResponse.json({ stats })
  } catch (error) {
    console.error("Stats API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
