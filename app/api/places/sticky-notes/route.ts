import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const stickyNoteSchema = z.object({
  place_id: z.string().uuid(),
  text: z.string().min(1).max(500)
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get the current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse and validate request body
    const body = await request.json()
    const validatedData = stickyNoteSchema.parse(body)

    // Insert the sticky note
    const { data: stickyNote, error } = await supabase
      .from('sticky_notes')
      .insert({
        user_id: user.id,
        place_id: validatedData.place_id,
        content: validatedData.text
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating sticky note:', error)
      return NextResponse.json({ error: 'Failed to create sticky note' }, { status: 500 })
    }

    return NextResponse.json({ stickyNote })
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid request data', details: error.errors }, { status: 400 })
    }
    
    console.error('Error in sticky notes API:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
