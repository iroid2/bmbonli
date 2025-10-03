export interface Profile {
  id: string
  email: string
  full_name: string
  avatar_url?: string
  created_at: string
  updated_at: string
}

export interface Spot {
  id: number
  name: string
  address: string
  image_url?: string
  discovered_by?: string
  champion_id?: string
  workability_rating: number
  review_count: number
  tags: string[]
  hours: Array<{
    day: string
    open: string
    close: string
  }>
  special_hours?: Array<{
    day: string
    open: string
    close: string
    isSpecial?: boolean
    specialNote?: string
  }>
  latitude?: number
  longitude?: number
  created_at: string
  updated_at: string
}

export interface CheckIn {
  id: number
  user_id: string
  spot_id: number
  vibe?: string
  comment?: string
  created_at: string
}

export interface Review {
  id: number
  user_id: string
  spot_id: number
  workability_rating: number
  wifi_rating?: string
  noise_rating?: string
  outlets_rating?: string
  comfort_rating?: string
  sticky_note?: string
  created_at: string
  updated_at: string
}

export interface WantToGo {
  id: number
  user_id: string
  spot_id: number
  note?: string
  created_at: string
}
