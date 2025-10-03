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
    const bucket = (form.get("bucket") as string) || "avatars"

    if (!file) {
      return NextResponse.json({ error: "Missing file" }, { status: 400 })
    }

    const fileExt = file.name.split(".").pop() || "bin"
    const objectPath = `${user.id}/${Date.now()}.${fileExt}`

    const { error: uploadError } = await supabase.storage
      .from(bucket)
      .upload(objectPath, file, {
        cacheControl: "3600",
        upsert: false,
        contentType: file.type || undefined,
      })

    if (uploadError) {
      console.error("Upload error:", uploadError)
      return NextResponse.json({ error: uploadError.message }, { status: 500 })
    }

    const { data: publicUrlData } = supabase.storage.from(bucket).getPublicUrl(objectPath)

    return NextResponse.json({
      bucket,
      path: objectPath,
      url: publicUrlData.publicUrl,
    })
  } catch (error) {
    console.error("Avatar upload API error:", error)
    return NextResponse.json({ error: "Internal server error" }, { status: 500 })
  }
}
