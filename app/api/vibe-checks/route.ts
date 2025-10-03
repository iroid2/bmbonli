import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const createVibeCheckSchema = z.object({
  place_id: z.string().min(1),
  workability_rating: z.number().min(1).max(5),
  wifi: z.string().optional(),
  noise: z.string().optional(),
  outlets: z.string().optional(),
  comfort: z.string().optional(),
  sticky_note: z.string().optional(),
  photos: z.array(z.string()).optional(),
})

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get the current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const validatedData = createVibeCheckSchema.parse(body)

    // Create the vibe check (stored as a sticky note with vibe data)
    const vibeData = {
      workability_rating: validatedData.workability_rating,
      wifi: validatedData.wifi,
      noise: validatedData.noise,
      outlets: validatedData.outlets,
      comfort: validatedData.comfort,
      photos: validatedData.photos || [],
    }
    
    console.log('Creating vibe check with data:', {
      user_id: user.id,
      place_id: validatedData.place_id,
      content: validatedData.sticky_note || '',
      vibe_data: JSON.stringify(vibeData),
    })

    const { data: vibeCheck, error } = await supabase
      .from('sticky_notes')
      .insert({
        user_id: user.id,
        place_id: validatedData.place_id,
        content: validatedData.sticky_note || '',
        vibe_data: JSON.stringify(vibeData),
      })
      .select()
      .single()

    if (error) {
      console.error('Error creating vibe check:', error)
      return NextResponse.json({ error: 'Failed to create vibe check' }, { status: 500 })
    }

    // Also add the place to user's bookmarks (My Spots)
    const { error: bookmarkError } = await supabase
      .from('bookmarks')
      .upsert({
        user_id: user.id,
        place_id: validatedData.place_id,
      }, {
        onConflict: 'user_id,place_id'
      })

    if (bookmarkError) {
      console.error('Error adding to bookmarks:', bookmarkError)
      // Don't fail the whole request if bookmark fails
    }

    console.log('Vibe check created successfully:', vibeCheck)

    return NextResponse.json({ vibeCheck })

  } catch (error) {
    console.error('Error in POST /api/vibe-checks:', error)
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 })
    }
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
