import { NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"

export async function POST(request: Request) {
  try {
    const supabase = await createClient()

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser()

    if (authError || !user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    const form = await request.formData()
    const file = form.get("file") as File | null
    const folder = (form.get("folder") as string) || "vibe-checks"

    if (!file) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 })
    }

    // Validate file type
    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ error: 'File must be an image' }, { status: 400 })
    }

    // Validate file size (5MB limit)
    if (file.size > 5 * 1024 * 1024) {
      return NextResponse.json({ error: 'File size must be under 5MB' }, { status: 400 })
    }

    const fileExt = file.name.split(".").pop() || "bin"
    const objectPath = `${folder}/${user.id}/${Date.now()}.${fileExt}`

    const { error: uploadError } = await supabase.storage
      .from("vibe-photos")
      .upload(objectPath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type || undefined,
      })

    if (uploadError) {
      console.error("Upload error:", uploadError)
      return NextResponse.json({ error: uploadError.message }, { status: 500 })
    }

    const { data: publicUrlData } = supabase.storage.from("vibe-photos").getPublicUrl(objectPath)

    return NextResponse.json({
      bucket: "vibe-photos",
      path: objectPath,
      url: publicUrlData.publicUrl,
    })
  } catch (error) {
    console.error("Vibe photo upload API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
