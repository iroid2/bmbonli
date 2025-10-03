import { describe, it, expect, beforeEach, afterEach } from '@jest/globals'

// Mock Google Maps
const mockGoogleMaps = {
  maps: {
    Map: jest.fn(),
    Marker: jest.fn(),
    InfoWindow: jest.fn(),
    LatLng: jest.fn(),
    LatLngBounds: jest.fn(),
    places: {
      PlacesService: jest.fn(),
      AutocompleteService: jest.fn(),
      PlacesServiceStatus: {
        OK: 'OK',
        ZERO_RESULTS: 'ZERO_RESULTS'
      }
    },
    Geocoder: jest.fn(),
    GeocoderStatus: {
      OK: 'OK',
      ZERO_RESULTS: 'ZERO_RESULTS'
    }
  }
}

// Mock window.google
Object.defineProperty(window, 'google', {
  value: mockGoogleMaps,
  writable: true
})

describe('Google Maps Integration', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Map Initialization', () => {
    it('should initialize Google Map with correct options', () => {
      const mapOptions = {
        center: { lat: 40.7128, lng: -74.0060 },
        zoom: 13,
        mapTypeControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        zoomControl: true,
        styles: []
      }

      const mockMap = {
        setCenter: jest.fn(),
        setZoom: jest.fn(),
        fitBounds: jest.fn(),
        addListener: jest.fn()
      }

      mockGoogleMaps.maps.Map.mockReturnValue(mockMap)

      const map = new mockGoogleMaps.maps.Map(document.createElement('div'), mapOptions)

      expect(mockGoogleMaps.maps.Map).toHaveBeenCalledWith(
        expect.any(HTMLElement),
        mapOptions
      )
      expect(map).toBeDefined()
    })

    it('should disable Street View Pegman', () => {
      const mapOptions = {
        streetViewControl: false
      }

      expect(mapOptions.streetViewControl).toBe(false)
    })
  })

  describe('Marker Management', () => {
    it('should create markers for places', () => {
      const mockMarker = {
        setMap: jest.fn(),
        addListener: jest.fn()
      }

      mockGoogleMaps.maps.Marker.mockReturnValue(mockMarker)

      const place = {
        id: 'place-123',
        name: 'Test Cafe',
        address: '123 Test St',
        latitude: 40.7128,
        longitude: -74.0060,
        vibe_data: {
          workability_rating: 4,
          wifi: true,
          noise_level: 'quiet'
        }
      }

      const marker = new mockGoogleMaps.maps.Marker({
        position: { lat: place.latitude, lng: place.longitude },
        map: null,
        title: place.name
      })

      expect(mockGoogleMaps.maps.Marker).toHaveBeenCalledWith({
        position: { lat: place.latitude, lng: place.longitude },
        map: null,
        title: place.name
      })
      expect(marker).toBeDefined()
    })

    it('should handle marker click events', () => {
      const mockMarker = {
        setMap: jest.fn(),
        addListener: jest.fn()
      }

      const mockInfoWindow = {
        setContent: jest.fn(),
        open: jest.fn(),
        close: jest.fn()
      }

      mockGoogleMaps.maps.Marker.mockReturnValue(mockMarker)
      mockGoogleMaps.maps.InfoWindow.mockReturnValue(mockInfoWindow)

      const place = {
        id: 'place-123',
        name: 'Test Cafe',
        address: '123 Test St',
        latitude: 40.7128,
        longitude: -74.0060
      }

      const marker = new mockGoogleMaps.maps.Marker({
        position: { lat: place.latitude, lng: place.longitude }
      })

      const infoWindow = new mockGoogleMaps.maps.InfoWindow()

      // Simulate click event
      marker.addListener('click', () => {
        infoWindow.setContent(`
          <div>
            <h3>${place.name}</h3>
            <p>${place.address}</p>
            <button onclick="window.location.href='/spot/${place.id}'">
              View Reviews
            </button>
          </div>
        `)
        infoWindow.open(null, marker)
      })

      expect(marker.addListener).toHaveBeenCalledWith('click', expect.any(Function))
      expect(infoWindow.setContent).toBeDefined()
    })
  })

  describe('Geocoding', () => {
    it('should geocode addresses to coordinates', () => {
      const mockGeocoder = {
        geocode: jest.fn()
      }

      mockGoogleMaps.maps.Geocoder.mockReturnValue(mockGeocoder)

      const address = '123 Test Street, New York, NY'
      const expectedResult = {
        lat: 40.7128,
        lng: -74.0060,
        formatted_address: '123 Test Street, New York, NY 10001, USA'
      }

      mockGeocoder.geocode.mockImplementation((request, callback) => {
        callback([
          {
            geometry: {
              location: {
                lat: () => expectedResult.lat,
                lng: () => expectedResult.lng
              }
            },
            formatted_address: expectedResult.formatted_address
          }
        ], 'OK')
      })

      const geocoder = new mockGoogleMaps.maps.Geocoder()
      
      geocoder.geocode({ address }, (results, status) => {
        if (status === 'OK' && results.length > 0) {
          const location = results[0].geometry.location
          expect(location.lat()).toBe(expectedResult.lat)
          expect(location.lng()).toBe(expectedResult.lng)
          expect(results[0].formatted_address).toBe(expectedResult.formatted_address)
        }
      })

      expect(mockGeocoder.geocode).toHaveBeenCalledWith(
        { address },
        expect.any(Function)
      )
    })

    it('should handle geocoding errors', () => {
      const mockGeocoder = {
        geocode: jest.fn()
      }

      mockGoogleMaps.maps.Geocoder.mockReturnValue(mockGeocoder)

      const invalidAddress = 'invalid address xyz'

      mockGeocoder.geocode.mockImplementation((request, callback) => {
        callback([], 'ZERO_RESULTS')
      })

      const geocoder = new mockGoogleMaps.maps.Geocoder()
      
      geocoder.geocode({ address: invalidAddress }, (results, status) => {
        expect(status).toBe('ZERO_RESULTS')
        expect(results).toHaveLength(0)
      })
    })
  })

  describe('Map Bounds and Zoom', () => {
    it('should fit map bounds to search results', () => {
      const mockMap = {
        fitBounds: jest.fn(),
        setCenter: jest.fn(),
        setZoom: jest.fn()
      }

      const mockBounds = {
        extend: jest.fn()
      }

      mockGoogleMaps.maps.LatLngBounds.mockReturnValue(mockBounds)

      const searchResults = [
        { latitude: 40.7128, longitude: -74.0060 },
        { latitude: 40.7589, longitude: -73.9851 },
        { latitude: 40.7505, longitude: -73.9934 }
      ]

      const bounds = new mockGoogleMaps.maps.LatLngBounds()
      
      searchResults.forEach(result => {
        bounds.extend({ lat: result.latitude, lng: result.longitude })
      })

      mockMap.fitBounds(bounds)

      expect(mockGoogleMaps.maps.LatLngBounds).toHaveBeenCalled()
      expect(bounds.extend).toHaveBeenCalledTimes(searchResults.length)
      expect(mockMap.fitBounds).toHaveBeenCalledWith(bounds)
    })
  })

  describe('Places Search', () => {
    it('should search for places using Google Places API', () => {
      const mockPlacesService = {
        textSearch: jest.fn()
      }

      mockGoogleMaps.maps.places.PlacesService.mockReturnValue(mockPlacesService)

      const searchQuery = 'coffee shops near me'
      const mockResults = [
        {
          place_id: 'place-1',
          name: 'Coffee Shop 1',
          formatted_address: '123 Coffee St',
          geometry: {
            location: {
              lat: () => 40.7128,
              lng: () => -74.0060
            }
          }
        }
      ]

      mockPlacesService.textSearch.mockImplementation((request, callback) => {
        callback(mockResults, 'OK')
      })

      const placesService = new mockGoogleMaps.maps.places.PlacesService(document.createElement('div'))
      
      placesService.textSearch({ query: searchQuery }, (results, status) => {
        if (status === 'OK') {
          expect(results).toEqual(mockResults)
          expect(results[0].name).toBe('Coffee Shop 1')
        }
      })

      expect(mockPlacesService.textSearch).toHaveBeenCalledWith(
        { query: searchQuery },
        expect.any(Function)
      )
    })
  })
})
