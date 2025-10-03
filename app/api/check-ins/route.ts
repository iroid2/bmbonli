import { NextRequest, NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { z } from "zod";

const createCheckInSchema = z.object({
  place_id: z.string().min(1),
  vibe: z.string().optional(),
  comment: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const validatedData = createCheckInSchema.parse(body);

    // Create the check-in
    const { data: checkIn, error } = await supabase
      .from("check_ins")
      .insert({
        user_id: user.id,
        place_id: validatedData.place_id,
        vibe: validatedData.vibe,
        comment: validatedData.comment,
      })
      .select()
      .single();

    if (error) {
      console.error("Error creating check-in:", error);
      return NextResponse.json(
        { error: "Failed to create check-in" },
        { status: 500 }
      );
    }

    // Get updated check-in count for this place
    const { count: checkInCount } = await supabase
      .from("check_ins")
      .select("*", { count: "exact", head: true })
      .eq("place_id", validatedData.place_id);

    return NextResponse.json({
      checkIn,
      checkInCount: checkInCount || 0,
    });
  } catch (error) {
    console.error("Error in POST /api/check-ins:", error);
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: "Invalid data", details: error.errors },
        { status: 400 }
      );
    }
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient();

    // Get the current user
    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const placeId = searchParams.get("place_id");

    if (!placeId) {
      return NextResponse.json(
        { error: "place_id parameter is required" },
        { status: 400 }
      );
    }

    // Get check-in count for this place
    const { count: checkInCount } = await supabase
      .from("check_ins")
      .select("*", { count: "exact", head: true })
      .eq("place_id", placeId);

    return NextResponse.json({ checkInCount: checkInCount || 0 });
  } catch (error) {
    console.error("Error in GET /api/check-ins:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
