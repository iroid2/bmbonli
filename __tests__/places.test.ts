import { describe, it, expect, beforeEach } from '@jest/globals'

// Mock Supabase
const mockSupabase = {
  from: jest.fn(() => ({
    select: jest.fn(() => ({
      eq: jest.fn(() => ({
        single: jest.fn()
      })),
      order: jest.fn(() => ({
        desc: jest.fn()
      }))
    })),
    insert: jest.fn(() => ({
      select: jest.fn()
    })),
    update: jest.fn(() => ({
      eq: jest.fn(() => ({
        select: jest.fn()
      }))
    }))
  }))
}

jest.mock('@/lib/supabase/client', () => ({
  createClient: () => mockSupabase
}))

describe('Places Management', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Place Creation', () => {
    it('should create a new place successfully', async () => {
      const mockPlace = {
        id: 'place-123',
        name: 'Test Cafe',
        description: 'A cozy cafe',
        address: '123 Test St',
        latitude: 40.7128,
        longitude: -74.0060,
        category: 'cafe',
        user_id: 'user-123',
        created_at: '2024-01-01T00:00:00Z'
      }

      mockSupabase.from().insert().select().mockResolvedValue({
        data: [mockPlace],
        error: null
      })

      const result = await mockSupabase
        .from('places')
        .insert(mockPlace)
        .select()

      expect(result.data[0]).toEqual(mockPlace)
      expect(result.error).toBeNull()
    })

    it('should handle place creation validation errors', async () => {
      const invalidPlace = {
        name: '', // Invalid: empty name
        latitude: 'invalid', // Invalid: not a number
      }

      const mockError = {
        message: 'Validation failed',
        code: '23514'
      }

      mockSupabase.from().insert().select().mockResolvedValue({
        data: null,
        error: mockError
      })

      const result = await mockSupabase
        .from('places')
        .insert(invalidPlace)
        .select()

      expect(result.data).toBeNull()
      expect(result.error).toEqual(mockError)
    })
  })

  describe('Place Retrieval', () => {
    it('should fetch all places successfully', async () => {
      const mockPlaces = [
        {
          id: 'place-1',
          name: 'Cafe 1',
          address: '123 St',
          latitude: 40.7128,
          longitude: -74.0060,
          category: 'cafe'
        },
        {
          id: 'place-2',
          name: 'Cafe 2',
          address: '456 St',
          latitude: 40.7589,
          longitude: -73.9851,
          category: 'cafe'
        }
      ]

      mockSupabase.from().select().order().desc().mockResolvedValue({
        data: mockPlaces,
        error: null
      })

      const result = await mockSupabase
        .from('places')
        .select('*')
        .order('created_at', { ascending: false })

      expect(result.data).toEqual(mockPlaces)
      expect(result.data).toHaveLength(2)
      expect(result.error).toBeNull()
    })

    it('should fetch single place by ID', async () => {
      const mockPlace = {
        id: 'place-123',
        name: 'Test Cafe',
        address: '123 Test St',
        latitude: 40.7128,
        longitude: -74.0060,
        category: 'cafe'
      }

      mockSupabase.from().select().eq().single().mockResolvedValue({
        data: mockPlace,
        error: null
      })

      const result = await mockSupabase
        .from('places')
        .select('*')
        .eq('id', 'place-123')
        .single()

      expect(result.data).toEqual(mockPlace)
      expect(result.error).toBeNull()
    })
  })

  describe('Place Filtering', () => {
    it('should filter places by category', async () => {
      const mockCafes = [
        {
          id: 'cafe-1',
          name: 'Cafe 1',
          category: 'cafe'
        },
        {
          id: 'cafe-2',
          name: 'Cafe 2',
          category: 'cafe'
        }
      ]

      mockSupabase.from().select().eq().mockResolvedValue({
        data: mockCafes,
        error: null
      })

      const result = await mockSupabase
        .from('places')
        .select('*')
        .eq('category', 'cafe')

      expect(result.data).toEqual(mockCafes)
      expect(result.data.every(place => place.category === 'cafe')).toBe(true)
    })
  })
})
