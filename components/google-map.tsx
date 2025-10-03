"use client"

import { useEffect, useRef, useState } from 'react'

interface Place {
  id: string
  name: string
  address: string
  latitude: number
  longitude: number
  category: string
  vibe_data?: {
    workability_rating?: number
    wifi?: string
    noise?: string
    outlets?: string
    comfort?: string
    photos?: string[]
  }
}

interface GoogleMapProps {
  places: Place[]
  onPlaceClick?: (place: Place) => void
  className?: string
  userLocation?: { lat: number; lng: number } | null
  searchResults?: any[] // Google Places search results
}

declare global {
  interface Window {
    google: any
    initMap: () => void
    __googleMapsLoaded: boolean
    __googleMapsLoadPromise: Promise<void> | null
  }
}

// Global script loader to prevent multiple loads
let googleMapsLoadPromise: Promise<void> | null = null

const loadGoogleMapsScript = (): Promise<void> => {
  if (window.google && window.__googleMapsLoaded) {
    return Promise.resolve()
  }

  if (googleMapsLoadPromise) {
    return googleMapsLoadPromise
  }

  googleMapsLoadPromise = new Promise((resolve, reject) => {
    // Check if script already exists
    const existingScript = document.querySelector('script[src*="maps.googleapis.com"]')
    if (existingScript) {
      if (window.google) {
        window.__googleMapsLoaded = true
        resolve()
        return
      }
      // Script exists but not loaded yet, wait for it
      existingScript.addEventListener('load', () => {
        window.__googleMapsLoaded = true
        resolve()
      })
      existingScript.addEventListener('error', reject)
      return
    }

    // Create new script
      const script = document.createElement('script')
      script.src = `https://maps.googleapis.com/maps/api/js?key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}&libraries=places`
      script.async = true
      script.defer = true
      script.onload = () => {
      window.__googleMapsLoaded = true
      resolve()
      }
    script.onerror = reject
      document.head.appendChild(script)
  })

  return googleMapsLoadPromise
}

export default function GoogleMap({ places, onPlaceClick, className = "", userLocation, searchResults }: GoogleMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<any>(null)
  const markersRef = useRef<any[]>([])
  const userLocationMarkerRef = useRef<any>(null)
  const [isLoaded, setIsLoaded] = useState(false)

  // Calculate distance between two points in miles
  const calculateDistance = (lat1: number, lng1: number, lat2: number, lng2: number): number => {
    const R = 3959 // Earth's radius in miles
    const dLat = (lat2 - lat1) * Math.PI / 180
    const dLng = (lng2 - lng1) * Math.PI / 180
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLng/2) * Math.sin(dLng/2)
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
    return R * c
  }

  const addUserLocationMarker = () => {
    if (!mapInstanceRef.current || !window.google || !userLocation) return

    // Remove existing user location marker
    if (userLocationMarkerRef.current) {
      userLocationMarkerRef.current.setMap(null)
    }

    // Add user location marker
    userLocationMarkerRef.current = new window.google.maps.Marker({
      position: { lat: userLocation.lat, lng: userLocation.lng },
      map: mapInstanceRef.current,
      title: "Your Location",
      icon: {
        url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
          <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <circle cx="12" cy="12" r="10" fill="#3b82f6" stroke="#fff" stroke-width="2"/>
            <circle cx="12" cy="12" r="4" fill="#fff"/>
          </svg>
        `)}`,
        scaledSize: new window.google.maps.Size(24, 24),
        anchor: new window.google.maps.Point(12, 12)
      },
      zIndex: 1000 // Ensure it's on top
    })
  }

  const addMarkers = () => {
    if (!mapInstanceRef.current || !window.google) return

    console.log('GoogleMap: Adding markers for', places.length, 'places:', places)

    // Clear existing markers
    markersRef.current.forEach(marker => marker.setMap(null))
    markersRef.current = []

    places.forEach(place => {
      const marker = new window.google.maps.Marker({
        position: { lat: place.latitude, lng: place.longitude },
        map: mapInstanceRef.current,
        title: place.name,
        icon: {
          url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
            <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <circle cx="16" cy="16" r="12" fill="#f97316" stroke="#fff" stroke-width="2"/>
              <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">📍</text>
            </svg>
          `)}`,
          scaledSize: new window.google.maps.Size(32, 32),
          anchor: new window.google.maps.Point(16, 16)
        }
      })

      // Add click listener
      marker.addListener('click', () => {
        if (onPlaceClick) {
          onPlaceClick(place)
        }
      })

      // Create info window content with distance and vibe info
      let infoContent = `
          <div style="padding: 12px; max-width: 250px; font-family: system-ui;">
            <h3 style="margin: 0 0 6px 0; font-size: 16px; font-weight: bold; color: #1f2937;">${place.name}</h3>
            <p style="margin: 0 0 8px 0; font-size: 13px; color: #6b7280;">${place.address}</p>
      `

      if (userLocation) {
        const distance = calculateDistance(
          userLocation.lat, 
          userLocation.lng, 
          place.latitude, 
          place.longitude
        )
        infoContent += `
          <p style="margin: 0 0 8px 0; font-size: 12px; color: #3b82f6; font-weight: bold;">📍 ${distance.toFixed(1)} miles away</p>
        `
      }

      // Add vibe information if available
      if (place.vibe_data) {
        const vibe = place.vibe_data
        let vibeText = ""
        
        if (vibe.workability_rating) {
          vibeText += `⭐ ${vibe.workability_rating}/5 workability`
        }
        
        if (vibe.wifi) {
          const wifiText = vibe.wifi === 'fast' ? 'Fast WiFi' : vibe.wifi === 'okay' ? 'Decent WiFi' : 'Poor WiFi'
          vibeText += vibeText ? ` • ${wifiText}` : wifiText
        }
        
        if (vibe.noise) {
          const noiseText = vibe.noise === 'silent' ? 'Quiet' : vibe.noise === 'quiet' ? 'Low noise' : vibe.noise === 'moderate' ? 'Moderate noise' : 'Loud'
          vibeText += vibeText ? ` • ${noiseText}` : noiseText
        }
        
        if (vibe.comfort) {
          const comfortText = vibe.comfort === 'comfortable' ? 'Comfortable' : 'Basic seating'
          vibeText += vibeText ? ` • ${comfortText}` : comfortText
        }
        
        if (vibeText) {
          infoContent += `
            <p style="margin: 0; font-size: 12px; color: #059669; font-weight: 500; background: #f0fdf4; padding: 6px 8px; border-radius: 4px; border-left: 3px solid #10b981;">${vibeText}</p>
          `
        }
      }

      // Add "View Reviews" button
      infoContent += `
        <div style="margin-top: 12px; text-align: center;">
          <button 
            onclick="window.location.href='/spot/${place.id}'"
            style="
              background: #f97316; 
              color: white; 
              border: none; 
              padding: 8px 16px; 
              border-radius: 6px; 
              font-size: 14px; 
              font-weight: 600; 
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
              cursor: pointer;
              transition: background-color 0.2s;
            "
            onmouseover="this.style.backgroundColor='#ea580c'"
            onmouseout="this.style.backgroundColor='#f97316'"
          >
            View Reviews
          </button>
        </div>
      </div>`

      // Add info window
      const infoWindow = new window.google.maps.InfoWindow({
        content: infoContent
      })

      // Only show info window on click, not hover
      marker.addListener('click', () => {
        // Close any other open info windows first
        markersRef.current.forEach(otherMarker => {
          if (otherMarker.infoWindow && otherMarker.infoWindow !== infoWindow) {
            otherMarker.infoWindow.close()
          }
        })
        infoWindow.open(mapInstanceRef.current, marker)
      })

      // Store reference to info window for closing
      marker.infoWindow = infoWindow

      markersRef.current.push(marker)
    })

    // Add user location marker
    addUserLocationMarker()

    // Fit map to show all markers if we have places
    if (places.length > 0) {
      // Filter places to only include NYC locations
      const nycPlaces = places.filter(place => {
        const lat = place.latitude
        const lng = place.longitude
        // NYC bounds (roughly)
        return lat >= 40.4774 && lat <= 40.9176 && lng >= -74.2591 && lng <= -73.7004
      })
      
      console.log('GoogleMap: Fitting bounds for', nycPlaces.length, 'NYC places (filtered from', places.length, 'total)')
      
      if (nycPlaces.length === 0) {
        // No NYC places, center on NYC
        mapInstanceRef.current.setCenter({ lat: 40.7128, lng: -74.0060 })
        mapInstanceRef.current.setZoom(12)
      } else if (nycPlaces.length === 1) {
        // For single NYC place, center on it with appropriate zoom
        const place = nycPlaces[0]
        mapInstanceRef.current.setCenter({ lat: place.latitude, lng: place.longitude })
        mapInstanceRef.current.setZoom(15) // Close zoom for single place
      } else {
        // For multiple NYC places, fit bounds to show all NYC places only
      const bounds = new window.google.maps.LatLngBounds()
        nycPlaces.forEach(place => {
        bounds.extend({ lat: place.latitude, lng: place.longitude })
      })
      mapInstanceRef.current.fitBounds(bounds)
        
        // Add a small delay to ensure the map has time to update
        setTimeout(() => {
          if (mapInstanceRef.current) {
            mapInstanceRef.current.fitBounds(bounds)
          }
        }, 100)
      }
    } else {
      // If no places, always center on NYC
      const center = { lat: 40.7128, lng: -74.0060 }
      mapInstanceRef.current.setCenter(center)
      mapInstanceRef.current.setZoom(12)
    }
  }

  const initializeMap = () => {
    if (!mapRef.current || !window.google) {
      console.log('GoogleMap: Cannot initialize - missing ref or Google API')
      return
    }

    console.log('GoogleMap: Initializing map with', places.length, 'places')

    // Default center - start with NYC
    const defaultCenter = { lat: 40.7128, lng: -74.0060 }
    
    // If we have places, center on the first one
    const center = places.length > 0 
      ? { lat: places[0].latitude, lng: places[0].longitude }
      : defaultCenter

    console.log('GoogleMap: Map center:', center)

    mapInstanceRef.current = new window.google.maps.Map(mapRef.current, {
      zoom: places.length > 0 ? 12 : 12, // Always start with NYC-focused zoom level
      center: center,
      streetViewControl: false, // Disable Street View Pegman icon
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }]
        }
      ]
    })

    console.log('GoogleMap: Map initialized, adding markers')
    // Add markers for places
    addMarkers()
  }

  useEffect(() => {
    loadGoogleMapsScript()
      .then(() => {
        setIsLoaded(true)
        initializeMap()
      })
      .catch((error) => {
        console.error('Failed to load Google Maps:', error)
      })
  }, [])

  // Update markers when places or userLocation change
  useEffect(() => {
    if (isLoaded && mapInstanceRef.current) {
      console.log('GoogleMap: Updating markers for', places.length, 'places')
      addMarkers()
    }
  }, [places, userLocation, isLoaded])

  // Force map update when places change significantly
  useEffect(() => {
    if (isLoaded && mapInstanceRef.current && places.length > 0) {
      // Small delay to ensure all markers are added
      setTimeout(() => {
        if (mapInstanceRef.current) {
          // Filter places to only include NYC locations
          const nycPlaces = places.filter(place => {
            const lat = place.latitude
            const lng = place.longitude
            // NYC bounds (roughly)
            return lat >= 40.4774 && lat <= 40.9176 && lng >= -74.2591 && lng <= -73.7004
          })
          
          console.log('GoogleMap: Force updating map for', nycPlaces.length, 'NYC places (filtered from', places.length, 'total)')
          
          if (nycPlaces.length === 0) {
            // No NYC places, center on NYC
            mapInstanceRef.current.setCenter({ lat: 40.7128, lng: -74.0060 })
            mapInstanceRef.current.setZoom(12)
          } else if (nycPlaces.length === 1) {
            // For single NYC place, center on it with appropriate zoom
            const place = nycPlaces[0]
            mapInstanceRef.current.setCenter({ lat: place.latitude, lng: place.longitude })
            mapInstanceRef.current.setZoom(15) // Close zoom for single place
          } else {
            // For multiple NYC places, fit bounds to show all NYC places only
            const bounds = new window.google.maps.LatLngBounds()
            nycPlaces.forEach(place => {
              bounds.extend({ lat: place.latitude, lng: place.longitude })
            })
            mapInstanceRef.current.fitBounds(bounds)
          }
        }
      }, 200)
    }
  }, [places.length, isLoaded])

  // Ensure map centers on NYC when first loaded (regardless of user location)
  useEffect(() => {
    if (isLoaded && mapInstanceRef.current && places.length === 0) {
      console.log('GoogleMap: Ensuring NYC center on initial load')
      mapInstanceRef.current.setCenter({ lat: 40.7128, lng: -74.0060 })
      mapInstanceRef.current.setZoom(12)
    }
  }, [isLoaded, places.length])

  // Handle search results - zoom to search area
  useEffect(() => {
    if (isLoaded && mapInstanceRef.current && searchResults && searchResults.length > 0) {
      console.log('GoogleMap: Zooming to search results', searchResults.length, 'places')
      
      // Create bounds for search results
      const bounds = new window.google.maps.LatLngBounds()
      
      searchResults.forEach((result) => {
        if (result.geometry && result.geometry.location) {
          bounds.extend({
            lat: result.geometry.location.lat,
            lng: result.geometry.location.lng
          })
        }
      })
      
      // Fit map to bounds with some padding
      mapInstanceRef.current.fitBounds(bounds, { top: 50, right: 50, bottom: 50, left: 50 })
      
      // Ensure minimum zoom level
      const listener = window.google.maps.event.addListener(mapInstanceRef.current, 'bounds_changed', () => {
        if (mapInstanceRef.current.getZoom() > 15) {
          mapInstanceRef.current.setZoom(15)
        }
        window.google.maps.event.removeListener(listener)
      })
    }
  }, [isLoaded, searchResults])

  return (
    <div className={`relative ${className}`}>
      <div 
        ref={mapRef} 
        className="w-full h-full rounded-2xl overflow-hidden"
        style={{ minHeight: '400px' }}
      />
      {!isLoaded && (
        <div className="absolute inset-0 bg-muted/20 rounded-2xl flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
            <p className="text-muted-foreground">Loading map...</p>
          </div>
        </div>
      )}
    </div>
  )
}
