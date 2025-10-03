import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const supabase = await createClient()
    const { id: spotId } = await params

    // Get spot data with user profile information
    const { data: spot, error: spotError } = await supabase
      .from('places')
      .select(`
        id,
        name,
        description,
        address,
        latitude,
        longitude,
        category,
        created_at,
        user_id
      `)
      .eq('id', spotId)
      .single()

    if (spotError) {
      console.error('Error fetching spot:', spotError)
      return NextResponse.json({ error: 'Spot not found' }, { status: 404 })
    }

    // Get user profile separately
    let userProfile = null
    if (spot.user_id) {
      const { data: profile } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url')
        .eq('id', spot.user_id)
        .single()
      
      userProfile = profile
    }

    // Get sticky notes for this spot
    const { data: stickyNotes, error: stickyNotesError } = await supabase
      .from('sticky_notes')
      .select(`
        id,
        content,
        vibe_data,
        upvotes,
        created_at,
        user_id
      `)
      .eq('place_id', spotId)
      .order('created_at', { ascending: false })

    if (stickyNotesError) {
      console.error('Error fetching sticky notes:', stickyNotesError)
    }

    // Get user profiles for sticky notes
    const stickyNotesWithProfiles = []
    if (stickyNotes) {
      for (const note of stickyNotes) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('id, full_name, avatar_url')
          .eq('id', note.user_id)
          .single()
        
        stickyNotesWithProfiles.push({
          ...note,
          profiles: profile || { id: note.user_id, full_name: 'Unknown', avatar_url: null }
        })
      }
    }

    // Get check-ins for this spot (for stats)
    const { data: checkIns, error: checkInsError } = await supabase
      .from('check_ins')
      .select(`
        id,
        vibe,
        comment,
        created_at,
        user_id
      `)
      .eq('place_id', spotId)
      .order('created_at', { ascending: false })

    if (checkInsError) {
      console.error('Error fetching check-ins:', checkInsError)
    }

    // Get user profiles for check-ins
    const checkInsWithProfiles = []
    if (checkIns) {
      for (const checkIn of checkIns) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('id, full_name, avatar_url')
          .eq('id', checkIn.user_id)
          .single()
        
        checkInsWithProfiles.push({
          ...checkIn,
          profiles: profile || { id: checkIn.user_id, full_name: 'Unknown', avatar_url: null }
        })
      }
    }

    // Calculate today's vibe stats
    const today = new Date()
    today.setHours(0, 0, 0, 0)
    
    const todayCheckIns = checkInsWithProfiles?.filter(checkIn => {
      const checkInDate = new Date(checkIn.created_at)
      checkInDate.setHours(0, 0, 0, 0)
      return checkInDate.getTime() === today.getTime()
    }) || []

    const vibeStats = {
      relaxing: todayCheckIns.filter(c => c.vibe === '😌 Relaxing').length,
      buzzing: todayCheckIns.filter(c => c.vibe === '⚡️ Buzzing').length,
      quiet: todayCheckIns.filter(c => c.vibe === '🤫 Quiet').length,
      inspiring: todayCheckIns.filter(c => c.vibe === '✨ Inspiring').length,
    }

    // Calculate leaderboard (total check-ins per user)
    const userCheckInCounts = new Map()
    checkInsWithProfiles?.forEach(checkIn => {
      const userId = checkIn.profiles?.id
      const userName = checkIn.profiles?.full_name
      if (userId && userName) {
        userCheckInCounts.set(userId, {
          name: userName,
          avatar: checkIn.profiles?.avatar_url,
          count: (userCheckInCounts.get(userId)?.count || 0) + 1
        })
      }
    })

    const leaderboard = Array.from(userCheckInCounts.values())
      .sort((a, b) => b.count - a.count)
      .slice(0, 3)

    // Calculate workability rating from vibe checks (sticky notes)
    let averageWorkabilityRating = 0
    let totalRatings = 0
    
    if (stickyNotesWithProfiles && stickyNotesWithProfiles.length > 0) {
      let sum = 0
      let count = 0
      
      stickyNotesWithProfiles.forEach(note => {
        if (note.vibe_data) {
          try {
            const vibeData = typeof note.vibe_data === 'string' ? JSON.parse(note.vibe_data) : note.vibe_data
            if (vibeData.workability_rating && typeof vibeData.workability_rating === 'number') {
              sum += vibeData.workability_rating
              count++
            }
          } catch (error) {
            console.error('Error parsing vibe_data:', error)
          }
        }
      })
      
      if (count > 0) {
        averageWorkabilityRating = Math.round((sum / count) * 10) / 10 // Round to 1 decimal place
        totalRatings = count
      }
    }

    // Collect all photos from sticky notes
    const allPhotos: string[] = []
    stickyNotesWithProfiles?.forEach(note => {
      if (note.vibe_data) {
        try {
          const vibeData = typeof note.vibe_data === 'string' ? JSON.parse(note.vibe_data) : note.vibe_data
          if (vibeData.photos && Array.isArray(vibeData.photos)) {
            allPhotos.push(...vibeData.photos)
          }
        } catch (error) {
          console.error('Error parsing vibe_data:', error)
        }
      }
    })

    return NextResponse.json({
      spot: {
        id: spot.id,
        name: spot.name,
        description: spot.description,
        address: spot.address,
        latitude: spot.latitude,
        longitude: spot.longitude,
        category: spot.category,
        created_at: spot.created_at,
        discovered_by: userProfile?.full_name || 'Unknown',
        discovered_by_avatar: userProfile?.avatar_url
      },
      stickyNotes: stickyNotesWithProfiles || [],
      checkIns: checkInsWithProfiles || [],
      photos: allPhotos, // Add photos array
      stats: {
        totalCheckIns: checkInsWithProfiles?.length || 0,
        todayCheckIns: todayCheckIns.length,
        vibeStats,
        leaderboard,
        workabilityRating: averageWorkabilityRating,
        totalRatings: totalRatings,
      }
    })

  } catch (error) {
    console.error('Error in spot API:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
