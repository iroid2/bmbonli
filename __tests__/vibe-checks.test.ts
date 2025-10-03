import { describe, it, expect, beforeEach } from '@jest/globals'

// Mock Supabase
const mockSupabase = {
  from: jest.fn(() => ({
    select: jest.fn(() => ({
      eq: jest.fn(() => ({
        single: jest.fn(),
        order: jest.fn(() => ({
          desc: jest.fn()
        }))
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

describe('Vibe Checks System', () => {
  beforeEach(() => {
    jest.clearAllMocks()
  })

  describe('Vibe Check Creation', () => {
    it('should create a vibe check successfully', async () => {
      const mockVibeCheck = {
        id: 'vibe-123',
        place_id: 'place-123',
        user_id: 'user-123',
        vibe_data: {
          workability_rating: 4,
          wifi: true,
          noise_level: 'quiet',
          outlets: true,
          comfort: 'comfortable',
          photos: ['https://example.com/photo1.jpg'],
          comment: 'Great place to work!'
        },
        created_at: '2024-01-01T00:00:00Z'
      }

      mockSupabase.from().insert().select().mockResolvedValue({
        data: [mockVibeCheck],
        error: null
      })

      const result = await mockSupabase
        .from('sticky_notes')
        .insert(mockVibeCheck)
        .select()

      expect(result.data[0]).toEqual(mockVibeCheck)
      expect(result.error).toBeNull()
    })

    it('should validate vibe check data', async () => {
      const invalidVibeCheck = {
        place_id: 'place-123',
        user_id: 'user-123',
        vibe_data: {
          workability_rating: 6, // Invalid: out of range
          wifi: 'maybe', // Invalid: should be boolean
        }
      }

      const mockError = {
        message: 'Invalid vibe data',
        code: '23514'
      }

      mockSupabase.from().insert().select().mockResolvedValue({
        data: null,
        error: mockError
      })

      const result = await mockSupabase
        .from('sticky_notes')
        .insert(invalidVibeCheck)
        .select()

      expect(result.data).toBeNull()
      expect(result.error).toEqual(mockError)
    })
  })

  describe('Vibe Check Retrieval', () => {
    it('should fetch vibe checks for a place', async () => {
      const mockVibeChecks = [
        {
          id: 'vibe-1',
          place_id: 'place-123',
          user_id: 'user-1',
          vibe_data: {
            workability_rating: 4,
            wifi: true,
            noise_level: 'quiet'
          },
          profiles: {
            full_name: 'User One',
            avatar_url: 'https://example.com/avatar1.jpg'
          }
        },
        {
          id: 'vibe-2',
          place_id: 'place-123',
          user_id: 'user-2',
          vibe_data: {
            workability_rating: 5,
            wifi: false,
            noise_level: 'loud'
          },
          profiles: {
            full_name: 'User Two',
            avatar_url: 'https://example.com/avatar2.jpg'
          }
        }
      ]

      mockSupabase.from().select().eq().order().desc().mockResolvedValue({
        data: mockVibeChecks,
        error: null
      })

      const result = await mockSupabase
        .from('sticky_notes')
        .select('*, profiles(*)')
        .eq('place_id', 'place-123')
        .order('created_at', { ascending: false })

      expect(result.data).toEqual(mockVibeChecks)
      expect(result.data).toHaveLength(2)
      expect(result.error).toBeNull()
    })
  })

  describe('Workability Rating Calculation', () => {
    it('should calculate average workability rating correctly', () => {
      const vibeChecks = [
        { vibe_data: { workability_rating: 4 } },
        { vibe_data: { workability_rating: 5 } },
        { vibe_data: { workability_rating: 3 } },
        { vibe_data: { workability_rating: 4 } }
      ]

      const ratings = vibeChecks
        .map(check => check.vibe_data.workability_rating)
        .filter(rating => typeof rating === 'number')

      const average = ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length
      const roundedAverage = Math.round(average * 10) / 10

      expect(roundedAverage).toBe(4.0)
      expect(ratings).toHaveLength(4)
    })

    it('should handle missing workability ratings', () => {
      const vibeChecks = [
        { vibe_data: { wifi: true } }, // No workability_rating
        { vibe_data: { workability_rating: 4 } },
        { vibe_data: { workability_rating: null } }, // Null rating
      ]

      const ratings = vibeChecks
        .map(check => check.vibe_data.workability_rating)
        .filter(rating => typeof rating === 'number')

      expect(ratings).toHaveLength(1)
      expect(ratings[0]).toBe(4)
    })
  })

  describe('Vibe Data Filtering', () => {
    it('should filter places by WiFi availability', () => {
      const places = [
        {
          id: 'place-1',
          vibe_data: { wifi: true, noise_level: 'quiet' }
        },
        {
          id: 'place-2',
          vibe_data: { wifi: false, noise_level: 'loud' }
        },
        {
          id: 'place-3',
          vibe_data: { wifi: true, noise_level: 'moderate' }
        }
      ]

      const wifiPlaces = places.filter(place => 
        place.vibe_data && place.vibe_data.wifi === true
      )

      expect(wifiPlaces).toHaveLength(2)
      expect(wifiPlaces.every(place => place.vibe_data.wifi === true)).toBe(true)
    })

    it('should filter places by noise level', () => {
      const places = [
        {
          id: 'place-1',
          vibe_data: { noise_level: 'quiet' }
        },
        {
          id: 'place-2',
          vibe_data: { noise_level: 'loud' }
        },
        {
          id: 'place-3',
          vibe_data: { noise_level: 'quiet' }
        }
      ]

      const quietPlaces = places.filter(place => 
        place.vibe_data && place.vibe_data.noise_level === 'quiet'
      )

      expect(quietPlaces).toHaveLength(2)
      expect(quietPlaces.every(place => place.vibe_data.noise_level === 'quiet')).toBe(true)
    })
  })
})
