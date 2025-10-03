import { NextRequest, NextResponse } from 'next/server'

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const placeId = searchParams.get('place_id')

  if (!placeId) {
    return NextResponse.json({ error: 'place_id parameter is required' }, { status: 400 })
  }

  if (!API_KEY) {
    return NextResponse.json({ error: 'Google Places API key not configured' }, { status: 500 })
  }

  const fields = [
    'place_id',
    'name',
    'formatted_address',
    'geometry',
    'photos',
    'rating',
    'price_level',
    'types',
    'website',
    'formatted_phone_number',
    'opening_hours'
  ].join(',')

  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${placeId}&fields=${fields}&key=${API_KEY}`
    )

    if (!response.ok) {
      throw new Error(`Google Places API error: ${response.status}`)
    }

    const data = await response.json()

    if (data.status !== 'OK') {
      throw new Error(`Google Places API error: ${data.status} - ${data.error_message || 'Unknown error'}`)
    }

    return NextResponse.json({ result: data.result })
  } catch (error) {
    console.error('Place details error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to get place details' },
      { status: 500 }
    )
  }
}
