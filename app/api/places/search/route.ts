import { NextRequest, NextResponse } from 'next/server'

const API_KEY = process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const query = searchParams.get('query')

  if (!query) {
    return NextResponse.json({ error: 'Query parameter is required' }, { status: 400 })
  }

  if (!API_KEY) {
    return NextResponse.json({ error: 'Google Places API key not configured' }, { status: 500 })
  }

              try {
                // Define geographic bounds for NYC only
                const nycCenter = '40.7128,-74.0060' // NYC coordinates
                const radius = '50000' // 50km radius

                // Search only in NYC
                const nycResponse = await fetch(
                  `https://maps.googleapis.com/maps/api/place/textsearch/json?query=${encodeURIComponent(query)}&location=${nycCenter}&radius=${radius}&key=${API_KEY}`
                )

                if (!nycResponse.ok) {
                  throw new Error(`Google Places API error: ${nycResponse.status}`)
                }

                const nycData = await nycResponse.json()

                // Check for API errors
                if (nycData.status !== 'OK' && nycData.status !== 'ZERO_RESULTS') {
                  throw new Error(`NYC search error: ${nycData.status} - ${nycData.error_message || 'Unknown error'}`)
                }

                // Get results and filter to ensure they're actually in NYC
                const allResults = nycData.results || []
                
                // Additional geographic filtering to ensure results are actually in NYC
                const filteredResults = allResults.filter(place => {
                  if (!place.geometry || !place.geometry.location) return false
                  
                  const lat = place.geometry.location.lat
                  const lng = place.geometry.location.lng
                  
                  // NYC bounds (roughly)
                  const isInNYC = lat >= 40.4774 && lat <= 40.9176 && lng >= -74.2591 && lng <= -73.7004
                  
                  if (!isInNYC) {
                    console.log(`Filtered out place: ${place.name} at ${lat}, ${lng} - outside NYC`)
                  }
                  
                  return isInNYC
                })

                console.log(`Search for "${query}": ${allResults.length} total results, ${filteredResults.length} after NYC filtering`)

    return NextResponse.json({ results: filteredResults })
  } catch (error) {
    console.error('Places search error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Search failed' },
      { status: 500 }
    )
  }
}
