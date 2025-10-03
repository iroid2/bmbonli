// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import {
//   ArrowLeft,
//   CheckCircle,
//   Plus,
//   MapPin,
//   Heart,
//   Crown,
//   Star,
//   Loader2,
//   PartyPopper,
//   LocateFixed,
//   X,
//   ChevronLeft,
//   ChevronRight,
// } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
// import { StickyNoteDetailPopup } from "@/components/sticky-note-detail-popup"
// import Image from "next/image"
// import Link from "next/link"
// import { Badge } from "@/components/ui/badge"
// import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
// import { Textarea } from "@/components/ui/textarea"
// import { useAuth } from "@/hooks/use-auth"
// import { useRouter } from "next/navigation"
// import { HoursDisplay } from "@/components/spot/hours-display"

// // Types for spot data
// interface SpotData {
//   id: string
//   name: string
//   description?: string
//   address: string
//   latitude?: number
//   longitude?: number
//   category?: string
//   created_at: string
//   discovered_by: string
//   discovered_by_avatar?: string
// }

// interface StickyNote {
//   id: string
//   content: string
//   vibe_data?: any
//   upvotes: number
//   created_at: string
//   profiles: {
//     id: string
//     full_name: string
//     avatar_url?: string
//   }
// }

// interface CheckIn {
//   id: string
//   vibe: string
//   comment?: string
//   created_at: string
//   profiles: {
//     id: string
//     full_name: string
//     avatar_url?: string
//   }
// }

// interface SpotStats {
//   totalCheckIns: number
//   todayCheckIns: number
//   vibeStats: {
//     relaxing: number
//     buzzing: number
//     quiet: number
//     inspiring: number
//   }
//   leaderboard: Array<{
//     name: string
//     avatar?: string
//     count: number
//   }>
//   workabilityRating: number
//   totalRatings: number
// }

// const StickyNote = ({ note, onClick }: { note: StickyNote; onClick: () => void }) => {
//   const userInitial = note.profiles.full_name.charAt(0).toUpperCase()

//   return (
//     <div
//       className="bg-amber-100/60 border-2 border-amber-200/50 rounded-lg p-4 h-full flex flex-col justify-between transform -rotate-1 hover:rotate-0 hover:scale-105 transition-transform shadow-md cursor-pointer"
//       onClick={onClick}
//     >
//       <p className="text-gray-800 font-sans text-base leading-tight mb-3">"{note.content}"</p>
//       <div className="flex justify-between items-center">
//         <div className="flex items-center gap-2">
//           <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center font-bold text-secondary-foreground">
//             {userInitial}
//           </div>
//           <span className="font-bold text-sm">{note.profiles.full_name}</span>
//         </div>
//         <Button
//           variant="ghost"
//           size="sm"
//           className="flex items-center gap-1 text-secondary-foreground hover:bg-secondary/50"
//         >
//           <Heart className="w-4 h-4" />
//           <span className="font-bold">{note.upvotes}</span>
//         </Button>
//       </div>
//     </div>
//   )
// }

// export default function SpotDetailsPage({ params }: { params: Promise<{ id: string }> }) {
//   const { user, openSignInPrompt } = useAuth()
//   const router = useRouter()
//   const [checkInStep, setCheckInStep] = useState("idle")
//   const [isCheckedIn, setIsCheckedIn] = useState(false)
//   const [isCheckInModalOpen, setCheckInModalOpen] = useState(false)
//   const [selectedVibe, setSelectedVibe] = useState("")

//   // Real data state
//   const [spotData, setSpotData] = useState<SpotData | null>(null)
//   const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([])
//   const [photos, setPhotos] = useState<string[]>([])
//   const [stats, setStats] = useState<SpotStats | null>(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState<string | null>(null)

//   // Photo gallery state
//   const [isPhotoGalleryOpen, setIsPhotoGalleryOpen] = useState(false)
//   const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

//   // Photo gallery functions
//   const openPhotoGallery = (index: number = 0) => {
//     setCurrentPhotoIndex(index)
//     setIsPhotoGalleryOpen(true)
//   }

//   const closePhotoGallery = () => {
//     setIsPhotoGalleryOpen(false)
//   }

//   const nextPhoto = () => {
//     setCurrentPhotoIndex((prev) => (prev + 1) % photos.length)
//   }

//   const prevPhoto = () => {
//     setCurrentPhotoIndex((prev) => (prev - 1 + photos.length) % photos.length)
//   }

//   // Sticky note detail popup state
//   const [selectedStickyNote, setSelectedStickyNote] = useState<StickyNote | null>(null)
//   const [isStickyNotePopupOpen, setIsStickyNotePopupOpen] = useState(false)

//   // Fetch spot data
//   useEffect(() => {
//     const fetchSpotData = async () => {
//       try {
//         setLoading(true)
//         const { id } = await params
//         const response = await fetch(`/api/spots/${id}?t=${Date.now()}`)

//         if (!response.ok) {
//           throw new Error('Failed to fetch spot data')
//         }

//         const data = await response.json()
//         setSpotData(data.spot)
//         setStickyNotes(data.stickyNotes)
//         setPhotos(data.photos || [])
//         setStats(data.stats)
//       } catch (error) {
//         console.error('Error fetching spot data:', error)
//         setError('Failed to load spot data')
//       } finally {
//         setLoading(false)
//       }
//     }

//     fetchSpotData()
//   }, [params])

//   const handleCheckInClick = () => {
//     if (user) {
//       setCheckInModalOpen(true)
//     } else {
//       openSignInPrompt()
//     }
//   }

//   const handleAddVibeCheckClick = async () => {
//     if (user) {
//       // Get the spot ID from params
//       const { id } = await params
//       router.push(`/add-spot?placeId=${id}`)
//     } else {
//       openSignInPrompt()
//     }
//   }

//   const handleVerifyLocation = () => {
//     setCheckInStep("verifying")
//     setTimeout(() => {
//       setCheckInStep("verified")
//     }, 1500)
//   }

//   const handleConfirmCheckIn = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setCheckInStep("checkingIn")

//     try {
//       const { id } = await params
//       const response = await fetch('/api/check-ins', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           place_id: id,
//           vibe: selectedVibe,
//         }),
//       })

//       if (response.ok) {
//         setCheckInStep("checkedIn")
//         setIsCheckedIn(true)
//         // Refresh the page data to show updated stats
//         const fetchSpotData = async () => {
//           try {
//             const response = await fetch(`/api/spots/${id}?t=${Date.now()}`)
//             if (response.ok) {
//               const data = await response.json()
//               setSpotData(data.spot)
//               setStickyNotes(data.stickyNotes)
//               setPhotos(data.photos || [])
//               setStats(data.stats)
//             }
//           } catch (error) {
//             console.error('Error refreshing spot data:', error)
//           }
//         }
//         fetchSpotData()
//       } else {
//         throw new Error('Failed to check in')
//       }
//     } catch (error) {
//       console.error('Check-in error:', error)
//       setCheckInStep("idle")
//     }
//   }

//   useEffect(() => {
//     if (!isCheckInModalOpen) {
//       setTimeout(() => {
//         setCheckInStep("idle")
//         setSelectedVibe("")
//       }, 300)
//     }
//   }, [isCheckInModalOpen])

//   const vibeOptions = ["😌 Relaxing", "⚡️ Buzzing", "🤫 Quiet", "✨ Inspiring"]

//   const handleStickyNoteClick = (note: StickyNote) => {
//     setSelectedStickyNote(note)
//     setIsStickyNotePopupOpen(true)
//   }

//   const handleDirectionsClick = async () => {
//     if (!spotData) return

//     try {
//       // Get user's current location
//       const position = await new Promise<GeolocationPosition>((resolve, reject) => {
//         navigator.geolocation.getCurrentPosition(resolve, reject, {
//           enableHighAccuracy: true,
//           timeout: 10000,
//           maximumAge: 300000 // 5 minutes
//         })
//       })

//       const userLat = position.coords.latitude
//       const userLng = position.coords.longitude
//       const spotLat = spotData.latitude
//       const spotLng = spotData.longitude

//       // Open Google Maps with directions
//       const directionsUrl = `https://www.google.com/maps/dir/${userLat},${userLng}/${spotLat},${spotLng}`
//       window.open(directionsUrl, '_blank')
//     } catch (error) {
//       console.error('Error getting location:', error)
//       // Fallback: open Google Maps with just the destination
//       const destinationUrl = `https://www.google.com/maps/search/?api=1&query=${spotData.latitude},${spotData.longitude}`
//       window.open(destinationUrl, '_blank')
//     }
//   }

//   // Loading state
//   if (loading) {
//     return (
//       <div className="bg-background min-h-screen font-handwritten text-foreground flex items-center justify-center">
//         <div className="text-center">
//           <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
//           <p className="text-xl">Loading spot details...</p>
//         </div>
//       </div>
//     )
//   }

//   // Error state - show a basic spot page even if data is missing
//   if (error || !spotData) {
//     return (
//       <div className="bg-background min-h-screen font-handwritten text-foreground">
//         <div className="container mx-auto px-4 py-8 max-w-6xl">
//           <header className="mb-6">
//             <Link
//               href="/"
//               className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
//             >
//               <ArrowLeft className="w-5 h-5" />
//               Back to Explore
//             </Link>
//             <div className="mt-4 text-center">
//               <h1 className="text-5xl md:text-6xl font-bold">Spot Details</h1>
//               <p className="text-lg mt-1 text-muted-foreground">
//                 {error || 'Loading spot information...'}
//               </p>
//             </div>
//           </header>

//           {/* Action Buttons */}
//           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//             <Button
//               size="lg"
//               className="text-lg h-12 rounded-xl flex items-center gap-2"
//               onClick={handleCheckInClick}
//               disabled={isCheckedIn}
//             >
//               <CheckCircle className="w-6 h-6" /> {isCheckedIn ? "Checked In!" : "Check In"}
//             </Button>
//             <Button
//               size="lg"
//               variant="outline"
//               className="text-lg h-12 rounded-xl flex items-center gap-2 bg-card"
//               onClick={handleDirectionsClick}
//             >
//               <MapPin className="w-6 h-6" /> Directions
//             </Button>
//           </div>

//           {/* Empty state sections */}
//           <div className="space-y-8">
//             <Card className="rounded-2xl border-2 border-border shadow-lg">
//               <CardContent className="p-6 text-center py-12">
//                 <p className="text-muted-foreground">Spot information will appear here once data is available.</p>
//               </CardContent>
//             </Card>

//             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//               <Card className="rounded-2xl border-2 border-border shadow-lg">
//                 <CardHeader>
//                   <CardTitle className="text-2xl flex items-center gap-2">
//                     <PartyPopper className="text-primary" /> Today's Vibe
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-center py-8 text-muted-foreground">
//                     <p className="text-lg">No check-ins today</p>
//                     <p className="text-sm">Be the first to check in!</p>
//                   </div>
//                 </CardContent>
//               </Card>

//               <Card className="rounded-2xl border-2 border-border shadow-lg">
//                 <CardHeader>
//                   <CardTitle className="text-2xl flex items-center gap-2">
//                     <Crown className="text-yellow-500" /> Leaderboard
//                   </CardTitle>
//                 </CardHeader>
//                 <CardContent>
//                   <div className="text-center py-8 text-muted-foreground">
//                     <p className="text-lg">No check-ins yet</p>
//                     <p className="text-sm">Be the first to check in!</p>
//                   </div>
//                 </CardContent>
//               </Card>
//             </div>

//             <div>
//               <div className="flex items-center justify-between mb-4">
//                 <h2 className="text-3xl font-bold">Sticky Note Feed</h2>
//                 <Button
//                   size="lg"
//                   variant="secondary"
//                   className="text-lg h-12 rounded-xl flex items-center gap-2"
//                   onClick={handleAddVibeCheckClick}
//                 >
//                   <Plus className="w-6 h-6" /> Add Vibe Check
//                 </Button>
//               </div>
//               <div className="text-center py-8 text-muted-foreground">
//                 <p className="text-lg">No vibe checks yet!</p>
//                 <p className="text-sm">Be the first to add a vibe check for this spot.</p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="bg-background min-h-screen font-handwritten text-foreground">
//       <div className="container mx-auto px-4 py-8 max-w-6xl">
//         <header className="mb-6">
//           <Link
//             href="/"
//             className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             Back to Explore
//           </Link>
//           <div className="mt-4 text-center">
//             <h1 className="text-5xl md:text-6xl font-bold">{spotData.name}</h1>
//             <p className="text-lg mt-1">
//               Discovered by <span className="font-bold text-primary">{spotData.discovered_by}</span>
//             </p>
//           </div>
//         </header>

//         {/* Action Buttons - moved above image and made thinner */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//           <Button
//             size="lg"
//             className="text-lg h-12 rounded-xl flex items-center gap-2"
//             onClick={handleCheckInClick}
//             disabled={isCheckedIn}
//           >
//             <CheckCircle className="w-6 h-6" /> {isCheckedIn ? "Checked In!" : "Check In"}
//           </Button>
//           <Button
//             size="lg"
//             variant="outline"
//             className="text-lg h-12 rounded-xl flex items-center gap-2 bg-card"
//             onClick={handleDirectionsClick}
//           >
//             <MapPin className="w-6 h-6" /> Directions
//           </Button>
//         </div>

//         <div className="space-y-8">
//           {/* Photo Gallery */}
//           <Card className="overflow-hidden rounded-2xl border-2 border-border shadow-lg">
//             {photos.length > 0 ? (
//               <div className="relative">
//                 {/* Main photo - clickable */}
//                 <div
//                   className="aspect-video relative cursor-pointer hover:opacity-90 transition-opacity"
//                   onClick={() => openPhotoGallery(0)}
//                 >
//                   <Image
//                     src={photos[0]}
//                     alt={`Photo of ${spotData.name}`}
//                     fill
//                     className="object-cover"
//                     priority
//                   />
//                 </div>

//                 {/* Photo count indicator */}
//                 {photos.length > 1 && (
//                   <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
//                     {photos.length} photos
//                   </div>
//                 )}

//                 {/* Thumbnail strip for multiple photos */}
//                 {photos.length > 1 && (
//                   <div className="absolute bottom-4 left-4 right-4">
//                     <div className="flex gap-2 overflow-x-auto scrollbar-hide">
//                       {photos.slice(1, 5).map((photo, index) => (
//                         <div
//                           key={index}
//                           className="flex-shrink-0 w-16 h-12 relative rounded-lg overflow-hidden border-2 border-white/50 cursor-pointer hover:border-white transition-colors"
//                           onClick={() => openPhotoGallery(index + 1)}
//                         >
//                           <Image
//                             src={photo}
//                             alt={`Photo ${index + 2} of ${spotData.name}`}
//                             fill
//                             className="object-cover"
//                           />
//                         </div>
//                       ))}
//                       {photos.length > 5 && (
//                         <div
//                           className="flex-shrink-0 w-16 h-12 bg-black/50 rounded-lg flex items-center justify-center text-white text-xs font-medium cursor-pointer hover:bg-black/70 transition-colors"
//                           onClick={() => openPhotoGallery(5)}
//                         >
//                           +{photos.length - 5}
//                         </div>
//                       )}
//                     </div>
//                   </div>
//                 )}
//               </div>
//             ) : (
//               /* Fallback to static illustration when no photos */
//               <Image
//                 src="/cozy-cafe-hand-drawn.png"
//                 alt={`Illustration of ${spotData.name}`}
//                 width={800}
//                 height={450}
//                 className="object-cover w-full aspect-video"
//               />
//             )}
//           </Card>

//           {/* Key Info Section */}
//           <Card className="rounded-2xl border-2 border-border shadow-lg">
//             <CardContent className="p-6 space-y-4">
//               <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
//                 <div className="flex items-center gap-2">
//                   <Star className="w-7 h-7 text-yellow-400 fill-yellow-400" />
//                   <span className="text-3xl font-bold">N/A</span>
//                   <span className="text-lg text-muted-foreground">({stats?.totalCheckIns || 0} check-ins)</span>
//                 </div>
//                 <div className="flex flex-wrap gap-2">
//                   <Badge variant="secondary" className="font-handwritten text-sm py-1 px-3">
//                     {spotData.category || 'Cafe'}
//                   </Badge>
//                   <Badge variant="secondary" className="font-handwritten text-sm py-1 px-3">
//                     {spotData.address}
//                   </Badge>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Workability Rating */}
//           {stats && stats.totalRatings > 0 && (
//             <Card className="rounded-2xl border-2 border-border shadow-lg">
//               <CardHeader>
//                 <CardTitle className="text-2xl flex items-center gap-2">
//                   <Star className="text-yellow-500" /> Workability Rating
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 <div className="text-center">
//                   <div className="text-4xl font-bold text-primary mb-2">
//                     {stats.workabilityRating.toFixed(1)}/5
//                   </div>
//                   <div className="flex justify-center mb-2">
//                     {[...Array(5)].map((_, i) => (
//                       <Star
//                         key={i}
//                         className={`w-6 h-6 ${
//                           i < Math.floor(stats.workabilityRating)
//                             ? 'text-yellow-500 fill-current'
//                             : 'text-muted-foreground'
//                         }`}
//                       />
//                     ))}
//                   </div>
//                   <p className="text-muted-foreground">
//                     Based on {stats.totalRatings} vibe check{stats.totalRatings !== 1 ? 's' : ''}
//                   </p>
//                 </div>
//               </CardContent>
//             </Card>
//           )}

//           {/* Leaderboard and Today's Vibe - moved here */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//             <Card className="rounded-2xl border-2 border-border shadow-lg">
//               <CardHeader>
//                 <CardTitle className="text-2xl flex items-center gap-2">
//                   <PartyPopper className="text-primary" /> Today's Vibe
//                 </CardTitle>
//               </CardHeader>
//               <CardContent className="space-y-3">
//                 {stats && stats.todayCheckIns > 0 ? (
//                   <>
//                     {[
//                       { name: "😌 Relaxing", count: stats.vibeStats.relaxing },
//                       { name: "⚡️ Buzzing", count: stats.vibeStats.buzzing },
//                       { name: "🤫 Quiet", count: stats.vibeStats.quiet },
//                       { name: "✨ Inspiring", count: stats.vibeStats.inspiring },
//                     ]
//                       .sort((a, b) => b.count - a.count)
//                       .map((vibe) => (
//                         <div key={vibe.name}>
//                           <div className="flex justify-between items-center mb-1 text-base">
//                             <span className="font-bold">{vibe.name}</span>
//                             <span className="text-muted-foreground font-sans font-semibold">{vibe.count}</span>
//                           </div>
//                           <div className="w-full bg-muted rounded-full h-2.5">
//                             <div
//                               className="bg-secondary h-2.5 rounded-full"
//                               style={{ width: `${(vibe.count / stats.todayCheckIns) * 100}%` }}
//                             ></div>
//                           </div>
//                         </div>
//                       ))}
//                     <p className="text-center text-sm text-muted-foreground pt-2">
//                       Based on {stats.todayCheckIns} check-ins today.
//                     </p>
//                   </>
//                 ) : (
//                   <div className="text-center py-8 text-muted-foreground">
//                     <p className="text-lg">No check-ins today</p>
//                     <p className="text-sm">Be the first to check in!</p>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>

//             <Card className="rounded-2xl border-2 border-border shadow-lg">
//               <CardHeader>
//                 <CardTitle className="text-2xl flex items-center gap-2">
//                   <Crown className="text-yellow-500" /> Leaderboard
//                 </CardTitle>
//               </CardHeader>
//               <CardContent>
//                 {stats && stats.leaderboard.length > 0 ? (
//                   <ul className="space-y-3">
//                     {stats.leaderboard.map((p, index) => (
//                       <li key={index} className="flex items-center justify-between text-lg">
//                         <div className="flex items-center gap-3">
//                           <span className="font-bold w-6 text-center">{index === 0 ? "👑" : index + 1}</span>
//                           <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
//                             {p.name.charAt(0).toUpperCase()}
//                           </div>
//                           <span className="font-bold">{p.name}</span>
//                         </div>
//                         <div className="flex items-center gap-1 text-muted-foreground">
//                           <CheckCircle className="w-4 h-4" />
//                           <span className="font-bold">{p.count}</span>
//                         </div>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <div className="text-center py-8 text-muted-foreground">
//                     <p className="text-lg">No check-ins yet</p>
//                     <p className="text-sm">Be the first to check in!</p>
//                   </div>
//                 )}
//               </CardContent>
//             </Card>
//           </div>

//           {/* Sticky Note Feed Section */}
//           <div>
//             <div className="flex items-center justify-between mb-4">
//               <h2 className="text-3xl font-bold">Sticky Note Feed</h2>
//               <Button
//                 size="lg"
//                 variant="secondary"
//                 className="text-lg h-12 rounded-xl flex items-center gap-2"
//                 onClick={handleAddVibeCheckClick}
//               >
//                 <Plus className="w-6 h-6" /> Add Vibe Check
//               </Button>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
//               {stickyNotes.length > 0 ? (
//                 stickyNotes.map((note) => (
//                   <StickyNote key={note.id} note={note} onClick={() => handleStickyNoteClick(note)} />
//                 ))
//               ) : (
//                 <div className="col-span-2 text-center py-8 text-muted-foreground">
//                   <p className="text-lg">No vibe checks yet!</p>
//                   <p className="text-sm">Be the first to add a vibe check for this spot.</p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>

//         {/* Check-in Modal */}
//         <Dialog open={isCheckInModalOpen} onOpenChange={setCheckInModalOpen}>
//           <DialogContent className="font-handwritten max-w-sm">
//             <DialogHeader>
//               <DialogTitle className="text-3xl text-center">Check In</DialogTitle>
//               <DialogDescription className="text-center text-base">
//                 You're checking into <strong>{spotData?.name}</strong>
//               </DialogDescription>
//             </DialogHeader>
//             <form onSubmit={handleConfirmCheckIn}>
//               {checkInStep === "idle" && (
//                 <div className="text-center py-8">
//                   <p className="mb-4">We need to verify you're actually here.</p>
//                   <Button type="button" onClick={handleVerifyLocation} className="w-full">
//                     <LocateFixed className="w-5 h-5 mr-2" /> Verify Location
//                   </Button>
//                 </div>
//               )}
//               {checkInStep === "verifying" && (
//                 <div className="flex flex-col items-center justify-center py-8 space-y-3">
//                   <Loader2 className="w-10 h-10 animate-spin text-primary" />
//                   <p className="text-lg">Verifying your location...</p>
//                 </div>
//               )}
//               {checkInStep === "verified" && (
//                 <div className="py-4 space-y-4">
//                   <div className="text-center text-green-600 flex items-center justify-center gap-2">
//                     <CheckCircle />
//                     <p className="font-bold">Location Verified!</p>
//                   </div>
//                   <div>
//                     <label className="text-lg font-bold">How's the vibe?</label>
//                     <div className="grid grid-cols-2 gap-2 mt-2">
//                       {vibeOptions.map((vibe) => (
//                         <Button
//                           key={vibe}
//                           type="button"
//                           variant={selectedVibe === vibe ? "default" : "outline"}
//                           className="h-12 text-base bg-card"
//                           onClick={() => setSelectedVibe(vibe)}
//                         >
//                           {vibe}
//                         </Button>
//                       ))}
//                     </div>
//                   </div>
//                   <div>
//                     <label htmlFor="checkin-comment" className="text-lg font-bold">
//                       Add a comment (optional)
//                     </label>
//                     <Textarea
//                       id="checkin-comment"
//                       placeholder="e.g., 'Perfectly quiet today!'"
//                       className="mt-1 bg-card"
//                     />
//                   </div>
//                   <Button type="submit" className="w-full">
//                     Confirm Check-in
//                   </Button>
//                 </div>
//               )}
//               {(checkInStep === "checkingIn" || checkInStep === "checkedIn") && (
//                 <div className="flex flex-col items-center justify-center py-8 space-y-3">
//                   {checkInStep === "checkingIn" ? (
//                     <Loader2 className="w-10 h-10 animate-spin text-primary" />
//                   ) : (
//                     <PartyPopper className="w-12 h-12 text-green-500" />
//                   )}
//                   <p className="text-lg font-bold">
//                     {checkInStep === "checkingIn" ? "Checking you in..." : "You're all set!"}
//                   </p>
//                   {checkInStep === "checkedIn" && <Button onClick={() => setCheckInModalOpen(false)}>Close</Button>}
//                 </div>
//               )}
//             </form>
//           </DialogContent>
//         </Dialog>

//         {/* Sticky Note Detail Popup */}
//         <StickyNoteDetailPopup
//           isOpen={isStickyNotePopupOpen}
//           onClose={() => setIsStickyNotePopupOpen(false)}
//           stickyNote={selectedStickyNote ? {
//             id: selectedStickyNote.id,
//             content: selectedStickyNote.content,
//             vibe_data: selectedStickyNote.vibe_data,
//             created_at: selectedStickyNote.created_at,
//             place_id: spotData?.id || '',
//             place_name: spotData?.name || ''
//           } : null}
//         />

//         {/* Photo Gallery Modal */}
//         <Dialog open={isPhotoGalleryOpen} onOpenChange={setIsPhotoGalleryOpen}>
//           <DialogContent className="max-w-7xl w-full h-[90vh] p-0 bg-black border-none">
//             <DialogTitle className="sr-only">
//               Photo Gallery - {spotData?.name}
//             </DialogTitle>
//             <div className="relative w-full h-full flex items-center justify-center">
//               {/* Close button */}
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white"
//                 onClick={closePhotoGallery}
//               >
//                 <X className="h-6 w-6" />
//               </Button>

//               {/* Previous button */}
//               {photos.length > 1 && (
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white"
//                   onClick={prevPhoto}
//                 >
//                   <ChevronLeft className="h-8 w-8" />
//                 </Button>
//               )}

//               {/* Next button */}
//               {photos.length > 1 && (
//                 <Button
//                   variant="ghost"
//                   size="icon"
//                   className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white"
//                   onClick={nextPhoto}
//                 >
//                   <ChevronRight className="h-8 w-8" />
//                 </Button>
//               )}

//               {/* Main photo */}
//               <div className="relative w-full h-full flex items-center justify-center">
//                 <Image
//                   src={photos[currentPhotoIndex]}
//                   alt={`Photo ${currentPhotoIndex + 1} of ${spotData?.name}`}
//                   width={1200}
//                   height={800}
//                   className="max-w-full max-h-full object-contain"
//                   priority
//                 />
//               </div>

//               {/* Photo counter */}
//               {photos.length > 1 && (
//                 <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
//                   {currentPhotoIndex + 1} / {photos.length}
//                 </div>
//               )}

//               {/* Thumbnail strip */}
//               {photos.length > 1 && (
//                 <div className="absolute bottom-16 left-1/2 -translate-x-1/2">
//                   <div className="flex gap-2 overflow-x-auto scrollbar-hide max-w-md">
//                     {photos.map((photo, index) => (
//                       <div
//                         key={index}
//                         className={`flex-shrink-0 w-16 h-12 relative rounded-lg overflow-hidden border-2 cursor-pointer transition-all ${
//                           index === currentPhotoIndex
//                             ? 'border-white'
//                             : 'border-white/50 hover:border-white'
//                         }`}
//                         onClick={() => setCurrentPhotoIndex(index)}
//                       >
//                         <Image
//                           src={photo}
//                           alt={`Thumbnail ${index + 1}`}
//                           fill
//                           className="object-cover"
//                         />
//                       </div>
//                     ))}
//                   </div>
//                 </div>
//               )}
//             </div>
//           </DialogContent>
//         </Dialog>
//       </div>
//     </div>
//   )
// }

// app/spots/[id]/page.tsx
// @ts-nocheck
"use client";

import { useMemo, useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

import {
  ArrowLeft,
  CheckCircle,
  Plus,
  MapPin,
  Heart,
  Crown,
  Star,
  Loader2,
  PartyPopper,
  LocateFixed,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/hooks/use-auth";
import { StickyNoteDetailPopup } from "@/components/sticky-note-detail-popup"; // Safe version below

/* ===================== Types ===================== */
interface SpotData {
  id: string;
  name: string;
  description?: string;
  address: string;
  latitude?: number;
  longitude?: number;
  category?: string;
  created_at: string;
  discovered_by: string;
  discovered_by_avatar?: string;
}

interface StickyNote {
  id: string;
  content: string;
  vibe_data?: {
    workability_rating?: number;
    wifi?: "fast" | "okay" | "none";
    noise?: "silent" | "quiet" | "moderate" | "loud";
    outlets?: "many" | "few" | "none";
    comfort?: "comfortable" | "uncomfortable";
  };
  upvotes: number;
  created_at: string;
  profiles: {
    id: string;
    full_name: string;
    avatar_url?: string;
  };
}

interface SpotStats {
  totalCheckIns?: number;
  todayCheckIns?: number;
  vibeStats?: {
    relaxing?: number;
    buzzing?: number;
    quiet?: number;
    inspiring?: number;
  };
  leaderboard?: Array<{ name?: string; avatar?: string; count?: number }>;
  workabilityRating?: number;
  totalRatings?: number;
}

/* ===================== Tiny safety helpers ===================== */
const arr = <T,>(x: T[] | null | undefined): T[] => (Array.isArray(x) ? x : []);
const len = (x: any[] | null | undefined): number =>
  Array.isArray(x) ? x.length : 0;

/** Safe “most common” helper */
function topKey<T extends string>(maybeArr?: (T | undefined)[]): T | undefined {
  const list = arr(maybeArr);
  const counts = new Map<T, number>();
  for (const v of list) if (v) counts.set(v, (counts.get(v) || 0) + 1);
  let best: T | undefined;
  let bestCount = -1;
  counts.forEach((c, k) => {
    if (c > bestCount) {
      bestCount = c;
      best = k;
    }
  });
  return best;
}

/* Small card for sticky note */
const StickyNoteCard = ({
  note,
  onClick,
}: {
  note: StickyNote;
  onClick: () => void;
}) => {
  const initial = note.profiles?.full_name?.charAt(0)?.toUpperCase() ?? "?";
  return (
    <div
      className="bg-amber-100/60 border-2 border-amber-200/50 rounded-lg p-4 h-full flex flex-col justify-between transform -rotate-1 hover:rotate-0 hover:scale-105 transition-transform shadow-md cursor-pointer"
      onClick={onClick}
    >
      <p className="text-gray-800 font-sans text-base leading-tight mb-3">
        “{note.content}”
      </p>
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-secondary/50 flex items-center justify-center font-bold text-secondary-foreground">
            {initial}
          </div>
          <span className="font-bold text-sm">
            {note.profiles?.full_name ?? "Anonymous"}
          </span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          className="flex items-center gap-1 text-secondary-foreground hover:bg-secondary/50"
        >
          <Heart className="w-4 h-4" />
          <span className="font-bold">{note.upvotes ?? 0}</span>
        </Button>
      </div>
    </div>
  );
};

/* ===================== Page ===================== */
export default function SpotDetailsPage() {
  const { id } = useParams<{ id: string }>();
  // const router = useRouter();
  const { user, openSignInPrompt } = useAuth();

  const [spotData, setSpotData] = useState<SpotData | null>(null);
  const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([]);
  const [photos, setPhotos] = useState<string[]>([]);
  const [stats, setStats] = useState<SpotStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check-in modal
  const [checkInStep, setCheckInStep] = useState<
    "idle" | "verifying" | "verified" | "checkingIn" | "checkedIn"
  >("idle");
  const [isCheckedIn, setIsCheckedIn] = useState(false);
  const [isCheckInModalOpen, setCheckInModalOpen] = useState(false);
  const [selectedVibe, setSelectedVibe] = useState("");
  const [checkInComment, setCheckInComment] = useState("");

  // Add sticky note
  const [isAddNoteOpen, setIsAddNoteOpen] = useState(false);
  const [noteContent, setNoteContent] = useState("");
  const [noteSaving, setNoteSaving] = useState(false);
  const [noteError, setNoteError] = useState<string | null>(null);

  // gallery
  const [isPhotoGalleryOpen, setIsPhotoGalleryOpen] = useState(false);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // detail popup
  const [selectedStickyNote, setSelectedStickyNote] =
    useState<StickyNote | null>(null);
  const [isStickyNotePopupOpen, setIsStickyNotePopupOpen] = useState(false);

  /* --------- Fetch spot data --------- */
  const fetchSpot = async () => {
    if (!id) return;
    try {
      setLoading(true);
      const response = await fetch(`/api/spots/${id}?t=${Date.now()}`);
      if (!response.ok) throw new Error("Failed to fetch spot data");
      const data = await response.json();
      setSpotData(data?.spot ?? null);
      setStickyNotes(arr<StickyNote>(data?.stickyNotes));
      setPhotos(arr<string>(data?.photos));
      setStats(data?.stats ?? null);
      setError(null);
    } catch (e) {
      console.error(e);
      setError("Failed to load spot data");
      // keep state in a safe shape
      setSpotData((prev) => prev ?? null);
      setStickyNotes((prev) => prev ?? []);
      setPhotos((prev) => prev ?? []);
      setStats((prev) => prev ?? null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSpot();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  /* --------- Derived values (null-safe) --------- */
  const derivedRating = useMemo(() => {
    if (stats?.totalRatings && typeof stats.workabilityRating === "number") {
      return stats.workabilityRating;
    }
    const vals = arr(stickyNotes)
      .map((n) => n.vibe_data?.workability_rating)
      .filter((v): v is number => typeof v === "number");
    return vals.length ? vals.reduce((a, b) => a + b, 0) / vals.length : 0;
  }, [stats, stickyNotes]);

  const reviewCount =
    stats?.totalRatings ??
    arr(stickyNotes).filter(
      (n) => typeof n.vibe_data?.workability_rating === "number"
    ).length;

  const notes = arr(stickyNotes);
  const dominantWifi = useMemo(
    () => topKey(notes.map((n) => n.vibe_data?.wifi)),
    [notes]
  );
  const dominantNoise = useMemo(
    () => topKey(notes.map((n) => n.vibe_data?.noise)),
    [notes]
  );
  const dominantOutlets = useMemo(
    () => topKey(notes.map((n) => n.vibe_data?.outlets)),
    [notes]
  );
  const dominantComfort = useMemo(
    () => topKey(notes.map((n) => n.vibe_data?.comfort)),
    [notes]
  );

  const serviceTags = useMemo(() => {
    const tags: string[] = [];
    if (dominantWifi)
      tags.push(
        dominantWifi === "fast"
          ? "Fast WiFi"
          : dominantWifi === "okay"
          ? "Decent WiFi"
          : "Poor WiFi"
      );
    if (dominantOutlets)
      tags.push(
        dominantOutlets === "many"
          ? "Many Outlets"
          : dominantOutlets === "few"
          ? "Some Outlets"
          : "No Outlets"
      );
    if (dominantNoise)
      tags.push(
        dominantNoise === "silent"
          ? "Quiet"
          : dominantNoise === "quiet"
          ? "Low noise"
          : dominantNoise === "moderate"
          ? "Moderate noise"
          : "Loud"
      );
    if (dominantComfort)
      tags.push(
        dominantComfort === "comfortable" ? "Comfortable" : "Basic seating"
      );
    return tags;
  }, [dominantWifi, dominantOutlets, dominantNoise, dominantComfort]);

  const today = stats?.todayCheckIns ?? 0;
  const vibeStats = {
    relaxing: stats?.vibeStats?.relaxing ?? 0,
    buzzing: stats?.vibeStats?.buzzing ?? 0,
    quiet: stats?.vibeStats?.quiet ?? 0,
    inspiring: stats?.vibeStats?.inspiring ?? 0,
  };

  /* --------- Handlers --------- */
  const { openSignInPrompt: signIn } = useAuth();
  const handleCheckInClick = () =>
    user ? setCheckInModalOpen(true) : signIn();
  const handleVerifyLocation = () => {
    setCheckInStep("verifying");
    setTimeout(() => setCheckInStep("verified"), 1200);
  };

  const handleConfirmCheckIn = async (e: React.FormEvent) => {
    e.preventDefault();
    setCheckInStep("checkingIn");
    try {
      const r = await fetch("/api/check-ins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          place_id: id,
          vibe: selectedVibe,
          comment: checkInComment.trim() || undefined,
        }),
      });
      if (!r.ok) throw new Error("check-in failed");
      setCheckInStep("checkedIn");
      setIsCheckedIn(true);
      await fetchSpot();
    } catch (e) {
      console.error(e);
      setCheckInStep("idle");
    }
  };

  const router = useRouter();
  const handleAddVibeCheckClick = () =>
    user ? router.push(`/add-spot?placeId=${id}`) : signIn();

  const handleDirectionsClick = async () => {
    if (!spotData?.latitude || !spotData?.longitude) return;
    try {
      const position = await new Promise<GeolocationPosition>((res, rej) =>
        navigator.geolocation.getCurrentPosition(res, rej, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        })
      );
      const u = `https://www.google.com/maps/dir/${position.coords.latitude},${position.coords.longitude}/${spotData.latitude},${spotData.longitude}`;
      window.open(u, "_blank");
    } catch {
      const u = `https://www.google.com/maps/search/?api=1&query=${spotData.latitude},${spotData.longitude}`;
      window.open(u, "_blank");
    }
  };

  const handleOpenAddNote = () => (user ? setIsAddNoteOpen(true) : signIn());

  const handleSaveNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!noteContent.trim()) {
      setNoteError("Please write something for your sticky note.");
      return;
    }
    setNoteSaving(true);
    setNoteError(null);
    try {
      const r = await fetch("/api/sticky-notes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ place_id: id, content: noteContent.trim() }),
      });
      if (!r.ok) throw new Error("Failed to save sticky note");
      await fetchSpot();
      setIsAddNoteOpen(false);
      setNoteContent("");
    } catch (err) {
      console.error(err);
      setNoteError("Failed to save sticky note. Please try again.");
    } finally {
      setNoteSaving(false);
    }
  };

  const openStickyNote = (note: StickyNote) => {
    setSelectedStickyNote(note);
    setIsStickyNotePopupOpen(true);
  };

  /* --------- Render --------- */
  if (loading) {
    return (
      <div className="bg-background min-h-screen font-handwritten text-foreground flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin text-primary mx-auto mb-4" />
        </div>
      </div>
    );
  }

  if (error || !spotData) {
    return (
      <div className="bg-background min-h-screen font-handwritten text-foreground">
        <div className="container mx-auto px-4 py-8 max-w-6xl">
          <header className="mb-6">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Explore
            </Link>
            <div className="mt-4 text-center">
              <h1 className="text-5xl md:text-6xl font-bold">Spot Details</h1>
              <p className="text-lg mt-1 text-muted-foreground">
                {error || "Loading spot information..."}
              </p>
            </div>
          </header>
        </div>
      </div>
    );
  }

  const photoCount = len(photos);
  const hasPhotos = photoCount > 0;
  const gallerySrc = hasPhotos ? photos[currentPhotoIndex] ?? "" : "";

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <header className="mb-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Explore
          </Link>
          <div className="mt-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold">{spotData.name}</h1>
            <p className="text-lg mt-1">
              Discovered by{" "}
              <span className="font-bold text-primary">
                {spotData.discovered_by}
              </span>
            </p>
          </div>
        </header>

        {/* Actions */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
          <Button
            size="lg"
            className="text-lg h-12 rounded-xl flex items-center gap-2"
            onClick={handleCheckInClick}
            disabled={isCheckedIn}
          >
            <CheckCircle className="w-6 h-6" />{" "}
            {isCheckedIn ? "Checked In!" : "Check In"}
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="text-lg h-12 rounded-xl flex items-center gap-2 bg-card"
            onClick={handleDirectionsClick}
          >
            <MapPin className="w-6 h-6" /> Directions
          </Button>
        </div>

        <div className="space-y-8">
          {/* Gallery + Right Column */}
          <div className="flex flex-col md:flex-row gap-6 items-stretch">
            {/* Left: Gallery */}
            <div className="w-full md:w-1/2">
              <Card className="overflow-hidden rounded-2xl border-2 border-border shadow-lg h-full">
                <div className="relative h-[380px] md:h-full min-h-[320px]">
                  {hasPhotos && gallerySrc ? (
                    <>
                      <div className="absolute inset-0">
                        <Image
                          src={gallerySrc}
                          alt={`Photo of ${spotData.name}`}
                          fill
                          className="object-cover"
                          onClick={() => setIsPhotoGalleryOpen(true)}
                          priority
                        />
                      </div>

                      {photoCount > 1 && (
                        <>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentPhotoIndex(
                                (p) => (p - 1 + photoCount) % photoCount
                              );
                            }}
                            aria-label="Previous photo"
                          >
                            <ChevronLeft className="h-6 w-6" />
                          </Button>

                          <Button
                            variant="ghost"
                            size="icon"
                            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 bg-black/50 hover:bg-black/70 text-white"
                            onClick={(e) => {
                              e.stopPropagation();
                              setCurrentPhotoIndex((p) => (p + 1) % photoCount);
                            }}
                            aria-label="Next photo"
                          >
                            <ChevronRight className="h-6 w-6" />
                          </Button>
                        </>
                      )}

                      {photoCount > 1 && (
                        <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                          {currentPhotoIndex + 1} / {photoCount}
                        </div>
                      )}
                    </>
                  ) : (
                    <Image
                      src="/cozy-cafe-hand-drawn.png"
                      alt={`Illustration of ${spotData.name}`}
                      fill
                      className="object-cover"
                      priority
                    />
                  )}
                </div>
              </Card>

              {(dominantWifi || dominantNoise || dominantComfort) && (
                <div className="mt-3 p-2 bg-green-50 border border-green-200 rounded-lg">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    {dominantWifi && (
                      <span className="text-green-600">
                        {dominantWifi === "fast"
                          ? "Fast WiFi"
                          : dominantWifi === "okay"
                          ? "Decent WiFi"
                          : "Poor WiFi"}
                      </span>
                    )}
                    {dominantNoise && (
                      <span className="text-green-600">
                        {dominantNoise === "silent"
                          ? "Quiet"
                          : dominantNoise === "quiet"
                          ? "Low noise"
                          : dominantNoise === "moderate"
                          ? "Moderate noise"
                          : "Loud"}
                      </span>
                    )}
                    {dominantComfort && (
                      <span className="text-green-600">
                        {dominantComfort === "comfortable"
                          ? "Comfortable"
                          : "Basic seating"}
                      </span>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Today's Vibe + Leaderboard */}
            <div className="w-full md:w-1/2 flex flex-col gap-6">
              <Card className="rounded-2xl border-2 border-border shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <PartyPopper className="text-primary" /> Today&apos;s Vibe
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {today > 0 ? (
                    <>
                      {[
                        { name: "😌 Relaxing", count: vibeStats.relaxing },
                        { name: "⚡️ Buzzing", count: vibeStats.buzzing },
                        { name: "🤫 Quiet", count: vibeStats.quiet },
                        { name: "✨ Inspiring", count: vibeStats.inspiring },
                      ]
                        .sort((a, b) => (b.count ?? 0) - (a.count ?? 0))
                        .map((vibe) => (
                          <div key={vibe.name}>
                            <div className="flex justify-between items-center mb-1 text-base">
                              <span className="font-bold">{vibe.name}</span>
                              <span className="text-muted-foreground font-sans font-semibold">
                                {vibe.count ?? 0}
                              </span>
                            </div>
                            <div className="w-full bg-muted rounded-full h-2.5">
                              <div
                                className="bg-secondary h-2.5 rounded-full"
                                style={{
                                  width: `${
                                    today
                                      ? ((vibe.count ?? 0) / today) * 100
                                      : 0
                                  }%`,
                                }}
                              />
                            </div>
                          </div>
                        ))}
                      <p className="text-center text-sm text-muted-foreground pt-2">
                        Based on {today} check-ins today.
                      </p>
                    </>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="text-lg">No check-ins today</p>
                      <p className="text-sm">Be the first to check in!</p>
                    </div>
                  )}
                </CardContent>
              </Card>

              <Card className="rounded-2xl border-2 border-border shadow-lg">
                <CardHeader>
                  <CardTitle className="text-2xl flex items-center gap-2">
                    <Crown className="text-yellow-500" /> Leaderboard
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {len(stats?.leaderboard) > 0 ? (
                    <ul className="space-y-3">
                      {arr(stats?.leaderboard).map((p, index) => (
                        <li
                          key={`${p?.name ?? "user"}-${index}`}
                          className="flex items-center justify-between text-lg"
                        >
                          <div className="flex items-center gap-3">
                            <span className="font-bold w-6 text-center">
                              {index === 0 ? "👑" : index + 1}
                            </span>
                            <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center font-bold text-muted-foreground">
                              {p?.name?.charAt(0)?.toUpperCase() ?? "?"}
                            </div>
                            <span className="font-bold">
                              {p?.name ?? "User"}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 text-muted-foreground">
                            <CheckCircle className="w-4 h-4" />
                            <span className="font-bold">{p?.count ?? 0}</span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground">
                      <p className="text-lg">No check-ins yet</p>
                      <p className="text-sm">Be the first to check in!</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Workability + tags */}
          <Card className="rounded-2xl border-2 border-border shadow-lg">
            <CardContent className="p-6 space-y-4">
              <div className="flex items-center gap-3">
                <Star className="w-7 h-7 text-yellow-400 fill-yellow-400" />
                <span className="text-3xl font-bold">
                  {derivedRating ? derivedRating.toFixed(1) : "N/A"}
                </span>
                <span className="text-lg text-muted-foreground">
                  ({reviewCount || 0} {reviewCount === 1 ? "review" : "reviews"}
                  )
                </span>
              </div>
              <div className="flex flex-wrap gap-3">
                {serviceTags.length ? (
                  serviceTags.map((t, i) => (
                    <span
                      key={i}
                      className="inline-block rounded-full px-4 py-1.5 bg-orange-200 text-foreground font-bold tracking-wide shadow-sm"
                    >
                      {t}
                    </span>
                  ))
                ) : (
                  <span className="text-muted-foreground">
                    No service info yet — add a vibe check!
                  </span>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Sticky notes */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-3xl font-bold">Sticky Note Feed</h2>
              <div className="flex gap-4">
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg h-12 rounded-xl flex items-center gap-2"
                  onClick={handleOpenAddNote}
                >
                  <Plus className="w-6 h-6" /> Add Sticky Note
                </Button>
                <Button
                  size="lg"
                  variant="secondary"
                  className="text-lg h-12 rounded-xl flex items-center gap-2"
                  onClick={handleAddVibeCheckClick}
                >
                  <Plus className="w-6 h-6" /> Add Vibe Check
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {len(stickyNotes) > 0 ? (
                arr(stickyNotes).map((n) => (
                  <StickyNoteCard
                    key={n.id}
                    note={n}
                    onClick={() => openStickyNote(n)}
                  />
                ))
              ) : (
                <div className="col-span-2 text-center py-8 text-muted-foreground">
                  <p className="text-lg">No vibe checks yet!</p>
                  <p className="text-sm">
                    Be the first to add a vibe check for this spot.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Check-in Modal */}
        <Dialog open={isCheckInModalOpen} onOpenChange={setCheckInModalOpen}>
          <DialogContent className="font-handwritten max-w-sm">
            <DialogHeader>
              <DialogTitle className="text-3xl text-center">
                Check In
              </DialogTitle>
              <DialogDescription className="text-center text-base">
                You&apos;re checking into <strong>{spotData?.name}</strong>
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleConfirmCheckIn}>
              {checkInStep === "idle" && (
                <div className="text-center py-8">
                  <p className="mb-4">
                    We need to verify you&apos;re actually here.
                  </p>
                  <Button
                    type="button"
                    onClick={handleVerifyLocation}
                    className="w-full"
                  >
                    <LocateFixed className="w-5 h-5 mr-2" /> Verify Location
                  </Button>
                </div>
              )}
              {checkInStep === "verifying" && (
                <div className="flex flex-col items-center justify-center py-8 space-y-3">
                  <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  <p className="text-lg">Verifying your location...</p>
                </div>
              )}
              {checkInStep === "verified" && (
                <div className="py-4 space-y-4">
                  <div className="text-center text-green-600 flex items-center justify-center gap-2">
                    <CheckCircle />
                    <p className="font-bold">Location Verified!</p>
                  </div>
                  <div>
                    <label className="text-lg font-bold">
                      How&apos;s the vibe?
                    </label>
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {[
                        "😌 Relaxing",
                        "⚡️ Buzzing",
                        "🤫 Quiet",
                        "✨ Inspiring",
                      ].map((v) => (
                        <Button
                          key={v}
                          type="button"
                          variant={selectedVibe === v ? "default" : "outline"}
                          className="h-12 text-base bg-card"
                          onClick={() => setSelectedVibe(v)}
                        >
                          {v}
                        </Button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label
                      htmlFor="checkin-comment"
                      className="text-lg font-bold"
                    >
                      Add a comment (optional)
                    </label>
                    <Textarea
                      id="checkin-comment"
                      placeholder="e.g., 'Perfectly quiet today!'"
                      className="mt-1 bg-card"
                      value={checkInComment}
                      onChange={(e) => setCheckInComment(e.target.value)}
                    />
                  </div>
                  <Button type="submit" className="w-full">
                    Confirm Check-in
                  </Button>
                </div>
              )}
              {(checkInStep === "checkingIn" ||
                checkInStep === "checkedIn") && (
                <div className="flex flex-col items-center justify-center py-8 space-y-3">
                  {checkInStep === "checkingIn" ? (
                    <Loader2 className="w-10 h-10 animate-spin text-primary" />
                  ) : (
                    <PartyPopper className="w-12 h-12 text-green-500" />
                  )}
                  <p className="text-lg font-bold">
                    {checkInStep === "checkingIn"
                      ? "Checking you in..."
                      : "You&apos;re all set!"}
                  </p>
                  {checkInStep === "checkedIn" && (
                    <Button onClick={() => setCheckInModalOpen(false)}>
                      Close
                    </Button>
                  )}
                </div>
              )}
            </form>
          </DialogContent>
        </Dialog>

        {/* Add Sticky Note Modal */}
        <Dialog open={isAddNoteOpen} onOpenChange={setIsAddNoteOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle className="text-2xl">Add Sticky Note</DialogTitle>
              <DialogDescription>
                Share a quick thought about <strong>{spotData?.name}</strong>.
              </DialogDescription>
            </DialogHeader>
            <form onSubmit={handleSaveNote} className="space-y-4">
              <div>
                <Textarea
                  value={noteContent}
                  onChange={(e) => setNoteContent(e.target.value)}
                  placeholder='e.g., "Great seating and fast WiFi!"'
                  className="bg-card min-h-[120px]"
                />
                {noteError && (
                  <p className="text-red-600 text-sm mt-2">{noteError}</p>
                )}
              </div>
              <div className="flex gap-2 justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddNoteOpen(false)}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={noteSaving}>
                  {noteSaving ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin mr-2" />
                      Saving...
                    </>
                  ) : (
                    "Save"
                  )}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>

        {/* Sticky Note Detail Popup (SAFE) */}
        <StickyNoteDetailPopup
          isOpen={isStickyNotePopupOpen}
          onClose={() => setIsStickyNotePopupOpen(false)}
          stickyNote={
            selectedStickyNote && spotData
              ? {
                  id: selectedStickyNote.id,
                  content: selectedStickyNote.content,
                  vibe_data: selectedStickyNote.vibe_data,
                  created_at: selectedStickyNote.created_at,
                  place_id: spotData.id,
                  place_name: spotData.name,
                }
              : null
          }
        />

        {/* Gallery Modal */}
        <Dialog open={isPhotoGalleryOpen} onOpenChange={setIsPhotoGalleryOpen}>
          <DialogContent className="max-w-7xl w-full h-[90vh] p-0 bg-black border-none">
            <DialogTitle className="sr-only">
              Photo Gallery - {spotData?.name}
            </DialogTitle>
            <div className="relative w-full h-full flex items-center justify-center">
              <Button
                variant="ghost"
                size="icon"
                className="absolute top-4 right-4 z-50 bg-black/50 hover:bg-black/70 text-white"
                onClick={() => setIsPhotoGalleryOpen(false)}
              >
                <X className="h-6 w-6" />
              </Button>

              {photoCount > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute left-4 top-1/2 -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white"
                  onClick={() =>
                    setCurrentPhotoIndex(
                      (p) => (p - 1 + photoCount) % photoCount
                    )
                  }
                >
                  <ChevronLeft className="h-8 w-8" />
                </Button>
              )}
              {photoCount > 1 && (
                <Button
                  variant="ghost"
                  size="icon"
                  className="absolute right-4 top-1/2 -translate-y-1/2 z-50 bg-black/50 hover:bg-black/70 text-white"
                  onClick={() =>
                    setCurrentPhotoIndex((p) => (p + 1) % photoCount)
                  }
                >
                  <ChevronRight className="h-8 w-8" />
                </Button>
              )}

              <div className="relative w-full h-full flex items-center justify-center">
                {photoCount > 0 && gallerySrc && (
                  <Image
                    src={gallerySrc}
                    alt={`Photo ${currentPhotoIndex + 1} of ${spotData?.name}`}
                    width={1200}
                    height={800}
                    className="max-w-full max-h-full object-contain"
                    priority
                  />
                )}
              </div>

              {photoCount > 1 && (
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/70 text-white px-4 py-2 rounded-full text-sm font-medium">
                  {currentPhotoIndex + 1} / {photoCount}
                </div>
              )}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
