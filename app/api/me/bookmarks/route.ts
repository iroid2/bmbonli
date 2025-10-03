// @ts-nocheck
import { type NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

// Define proper types for type safety
type Place = {
  id: number;
  name: string;
  description: string | null;
  address: string | null;
  latitude: number | null;
  longitude: number | null;
  category: string | null;
  created_at: string;
};

type Bookmark = {
  id: number;
  created_at: string;
  places: Place;
};

type BookmarkWithVibe = Bookmark & {
  places: Place & {
    vibe_data: any;
  };
};

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      console.log(
        "[API] Authentication failed:",
        authError?.message || "No user"
      );
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    console.log("[API] Fetching bookmarks for user:", user.email);

    // Get user's bookmarks with place details
    const { data: bookmarks, error } = await supabase
      .from("bookmarks")
      .select(
        `
        id,
        created_at,
        places!inner (
          id,
          name,
          description,
          address,
          latitude,
          longitude,
          category,
          created_at
        )
      `
      )
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching bookmarks:", error);
      return NextResponse.json(
        {
          error: "Failed to fetch bookmarks",
          details: error.message,
        },
        { status: 500 }
      );
    }

    console.log("[API] Raw bookmarks data:", bookmarks?.length || 0);

    if (!bookmarks || bookmarks.length === 0) {
      return NextResponse.json({ bookmarks: [] });
    }

    // Type assertion and validation
    const typedBookmarks = bookmarks as Bookmark[];

    // Get vibe data for each bookmark's place
    const bookmarksWithVibe: BookmarkWithVibe[] = await Promise.all(
      typedBookmarks.map(async (bookmark) => {
        // Validate that places is an object, not an array
        if (!bookmark.places || typeof bookmark.places !== "object") {
          console.error("[API] Invalid places data for bookmark:", bookmark.id);
          return {
            ...bookmark,
            places: {
              id: 0,
              name: "Unknown Place",
              description: null,
              address: null,
              latitude: null,
              longitude: null,
              category: null,
              created_at: new Date().toISOString(),
              vibe_data: null,
            },
          };
        }

        // Get vibe data for this place
        const { data: stickyNote, error: vibeError } = await supabase
          .from("sticky_notes")
          .select("vibe_data")
          .eq("user_id", user.id)
          .eq("place_id", bookmark.places.id)
          .single();

        if (vibeError && vibeError.code !== "PGRST116") {
          // PGRST116 = no rows returned
          console.warn(
            "[API] Error fetching vibe data for place:",
            bookmark.places.id,
            vibeError.message
          );
        }

        return {
          ...bookmark,
          places: {
            ...bookmark.places,
            vibe_data: stickyNote?.vibe_data || null,
          },
        };
      })
    );

    console.log("[API] Successfully processed bookmarks with vibe data");

    return NextResponse.json({ bookmarks: bookmarksWithVibe });
  } catch (error) {
    console.error("Error in GET /api/me/bookmarks:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 }
    );
  }
}

// POST endpoint to create a bookmark
export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const { place_id } = body;

    if (!place_id) {
      return NextResponse.json(
        { error: "place_id is required" },
        { status: 400 }
      );
    }

    // Check if bookmark already exists
    const { data: existingBookmark } = await supabase
      .from("bookmarks")
      .select("id")
      .eq("user_id", user.id)
      .eq("place_id", place_id)
      .single();

    if (existingBookmark) {
      return NextResponse.json(
        {
          error: "Bookmark already exists",
        },
        { status: 409 }
      );
    }

    // Create new bookmark
    const { data: bookmark, error } = await supabase
      .from("bookmarks")
      .insert({
        user_id: user.id,
        place_id: place_id,
      })
      .select(
        `
        id,
        created_at,
        places!inner (
          id,
          name,
          description,
          address,
          latitude,
          longitude,
          category,
          created_at
        )
      `
      )
      .single();

    if (error) {
      console.error("Error creating bookmark:", error);
      return NextResponse.json(
        {
          error: "Failed to create bookmark",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ bookmark });
  } catch (error) {
    console.error("Error in POST /api/me/bookmarks:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}

// DELETE endpoint to remove a bookmark
export async function DELETE(request: NextRequest) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const bookmarkId = searchParams.get("id");
    const placeId = searchParams.get("place_id");

    if (!bookmarkId && !placeId) {
      return NextResponse.json(
        {
          error: "Either bookmark id or place_id is required",
        },
        { status: 400 }
      );
    }

    let deleteQuery = supabase
      .from("bookmarks")
      .delete()
      .eq("user_id", user.id);

    if (bookmarkId) {
      deleteQuery = deleteQuery.eq("id", bookmarkId);
    } else if (placeId) {
      deleteQuery = deleteQuery.eq("place_id", placeId);
    }

    const { error } = await deleteQuery;

    if (error) {
      console.error("Error deleting bookmark:", error);
      return NextResponse.json(
        {
          error: "Failed to delete bookmark",
          details: error.message,
        },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: "Bookmark deleted successfully" });
  } catch (error) {
    console.error("Error in DELETE /api/me/bookmarks:", error);
    return NextResponse.json(
      {
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
