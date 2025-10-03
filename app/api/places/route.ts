import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'
import { z } from 'zod'

const createPlaceSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional(),
  address: z.string().min(1),
  latitude: z.number(),
  longitude: z.number(),
  placeId: z.string().min(1),
  category: z.string().optional(),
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
    const validatedData = createPlaceSchema.parse(body)

    // Check if place already exists
    const { data: existingPlace } = await supabase
      .from('places')
      .select('id')
      .eq('name', validatedData.name)
      .eq('address', validatedData.address)
      .single()

    let placeId: string

    if (existingPlace) {
      // Use existing place
      placeId = existingPlace.id.toString()
    } else {
      // Create new place
      const { data: newPlace, error: insertError } = await supabase
        .from('places')
        .insert({
          name: validatedData.name,
          description: validatedData.description,
          address: validatedData.address,
          latitude: validatedData.latitude,
          longitude: validatedData.longitude,
          category: validatedData.category,
          user_id: user.id,
        })
        .select('id')
        .single()

      if (insertError) {
        console.error('Error creating place:', insertError)
        return NextResponse.json({ error: 'Failed to create place' }, { status: 500 })
      }

      placeId = newPlace.id.toString()
    }

    // Note: Bookmark functionality will be handled separately

    return NextResponse.json({ 
      success: true, 
      placeId,
      message: 'Added to your vibe checks!' 
    })

  } catch (error) {
    console.error('Error in POST /api/places:', error)
    
    if (error instanceof z.ZodError) {
      return NextResponse.json({ error: 'Invalid data', details: error.errors }, { status: 400 })
    }
    
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function GET(request: NextRequest) {
  try {
    const supabase = await createClient()
    
    // Get the current user
    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const lat = searchParams.get('lat')
    const lng = searchParams.get('lng')
    const radius = searchParams.get('radius') || '10'

    if (!lat || !lng) {
      return NextResponse.json({ error: 'Latitude and longitude are required' }, { status: 400 })
    }

    // Use the search_nearby_places function
    const { data: places, error } = await supabase
      .rpc('search_nearby_places', {
        lat: parseFloat(lat),
        lon: parseFloat(lng),
        radius_meters: parseInt(radius) * 1000
      })

    if (error) {
      console.error('Error searching places:', error)
      return NextResponse.json({ error: 'Failed to search places' }, { status: 500 })
    }

    return NextResponse.json({ places })

  } catch (error) {
    console.error('Error in GET /api/places:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
