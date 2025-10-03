// Google Places API service for searching businesses and locations

export interface PlaceResult {
  place_id: string
  name: string
  formatted_address: string
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  photos?: Array<{
    photo_reference: string
    height: number
    width: number
  }>
  rating?: number
  price_level?: number
  types: string[]
}

export interface PlaceDetails {
  place_id: string
  name: string
  formatted_address: string
  geometry: {
    location: {
      lat: number
      lng: number
    }
  }
  photos?: Array<{
    photo_reference: string
    height: number
    width: number
  }>
  rating?: number
  price_level?: number
  types: string[]
  website?: string
  formatted_phone_number?: string
  opening_hours?: {
    open_now: boolean
    weekday_text: string[]
  }
}

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY

if (!API_KEY) {
  console.warn('Google Places API key not found. Please add NEXT_PUBLIC_GOOGLE_PLACES_API_KEY to your .env.local file')
}

export async function searchPlaces(query: string): Promise<PlaceResult[]> {
  const response = await fetch(`/api/places/search?query=${encodeURIComponent(query)}`)

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error || 'Search failed')
  }

  const data = await response.json()
  return data.results || []
}

export async function getPlaceDetails(placeId: string): Promise<PlaceDetails> {
  const response = await fetch(`/api/places/details?place_id=${placeId}`)

  if (!response.ok) {
    const errorData = await response.json()
    throw new Error(errorData.error || 'Failed to get place details')
  }

  const data = await response.json()
  return data.result
}

export function getPlacePhotoUrl(photoReference: string, maxWidth: number = 400): string {
  if (!API_KEY) {
    return '/placeholder.svg'
  }

  return `https://maps.googleapis.com/maps/api/place/photo?maxwidth=${maxWidth}&photo_reference=${photoReference}&key=${API_KEY}`
}
