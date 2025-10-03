"use client"

import { useEffect, useRef } from 'react'

interface MiniMapProps {
  latitude: number
  longitude: number
  name: string
  address: string
}

// Google Maps script loader (same as in google-map.tsx)
const loadGoogleMapsScript = (): Promise<void> => {
  if (window.google && window.__googleMapsLoaded) {
    return Promise.resolve()
  }

  if (window.googleMapsLoadPromise) {
    return window.googleMapsLoadPromise
  }

  window.googleMapsLoadPromise = new Promise((resolve, reject) => {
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

  return window.googleMapsLoadPromise
}

export default function MiniMap({ latitude, longitude, name, address }: MiniMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstanceRef = useRef<google.maps.Map | null>(null)
  const markerRef = useRef<google.maps.Marker | null>(null)

  useEffect(() => {
    const initializeMap = async () => {
      if (!mapRef.current) return
      
      try {
        await loadGoogleMapsScript()
        
        if (!window.google) return

        // Initialize map
        const map = new google.maps.Map(mapRef.current, {
          center: { lat: latitude, lng: longitude },
          zoom: 15,
          mapTypeId: google.maps.MapTypeId.ROADMAP,
          disableDefaultUI: true,
          zoomControl: true,
          styles: [
            {
              featureType: 'poi',
              elementType: 'labels',
              stylers: [{ visibility: 'off' }]
            }
          ]
        })

        mapInstanceRef.current = map

        // Add marker
        const marker = new google.maps.Marker({
          position: { lat: latitude, lng: longitude },
          map: map,
          title: name,
          animation: google.maps.Animation.DROP
        })

        markerRef.current = marker

        // Add info window
        const infoWindow = new google.maps.InfoWindow({
          content: `
            <div style="padding: 8px; max-width: 200px;">
              <h3 style="margin: 0 0 4px 0; font-weight: 600; font-size: 14px;">${name}</h3>
              <p style="margin: 0; font-size: 12px; color: #666;">${address}</p>
            </div>
          `
        })

        marker.addListener('click', () => {
          infoWindow.open(map, marker)
        })
      } catch (error) {
        console.error('Error initializing mini map:', error)
      }
    }

    initializeMap()

    // Cleanup
    return () => {
      if (markerRef.current) {
        markerRef.current.setMap(null)
      }
    }
  }, [latitude, longitude, name, address])

  return (
    <div className="w-full h-64 rounded-lg border-2 border-border overflow-hidden shadow-md">
      <div ref={mapRef} className="w-full h-full" />
    </div>
  )
}
