// "use client"

// import type React from "react"

// import { useState, useEffect } from "react"
// import { ArrowLeft, Search, MapPin, Building, Star, Clock, Phone, Globe, Plus, Edit3 } from 'lucide-react'
// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
// import Link from "next/link"
// import Image from "next/image"
// import { useRouter } from "next/navigation"
// import { useAuth } from "@/hooks/use-auth"
// import { searchPlaces, getPlaceDetails, getPlacePhotoUrl, type PlaceResult, type PlaceDetails } from "@/lib/google-places"
// import { VibeCheckForm } from "@/components/vibe-check-form"
// import MiniMap from "@/components/mini-map"

// type FoundPlace = {
//   placeId: string
//   name: string
//   address: string
//   images: string[]
//   latitude?: number
//   longitude?: number
//   rating?: number
//   priceLevel?: number
//   formattedPhoneNumber?: string
//   website?: string
//   openingHours?: {
//     openNow: boolean
//     weekdayText: string[]
//   }
// }

// export default function AddSpotPage() {
//   const { user, openSignInPrompt } = useAuth()
//   const router = useRouter()
//   const [searchQuery, setSearchQuery] = useState("")
//   const [foundPlace, setFoundPlace] = useState<FoundPlace | null>(null)
//   const [searchResults, setSearchResults] = useState<PlaceResult[]>([])
//   const [isSearching, setIsSearching] = useState(false)
//   const [searchError, setSearchError] = useState<string | null>(null)
//   const [showVibeCheckForm, setShowVibeCheckForm] = useState(false)
//   const [savedPlaceId, setSavedPlaceId] = useState<string | null>(null)
//   const [isManualMode, setIsManualMode] = useState(false)
//   const [manualPlace, setManualPlace] = useState({
//     name: "",
//     address: "",
//     latitude: 0,
//     longitude: 0
//   })
//   const [existingPlaceId, setExistingPlaceId] = useState<string | null>(null)
//   const [showMiniMap, setShowMiniMap] = useState(false)

//   useEffect(() => {
//     console.log('[AddSpot] mount, user?', Boolean(user))
//     if (!user) {
//       console.log('[AddSpot] no user -> redirect + prompt')
//       router.push('/')
//       openSignInPrompt()
//     }
//   }, [user, router, openSignInPrompt])

//   // Check for existing place ID from URL params
//   useEffect(() => {
//     const urlParams = new URLSearchParams(window.location.search)
//     const placeId = urlParams.get('placeId')
//     if (placeId) {
//       setExistingPlaceId(placeId)
//       // Load existing place data and show vibe check form directly
//       loadExistingPlace(placeId)
//     }
//   }, [])

//   const loadExistingPlace = async (placeId: string) => {
//     try {
//       const response = await fetch(`/api/spots/${placeId}`)
//       if (response.ok) {
//         const data = await response.json()
//         const place = data.spot

//         // Set the found place data
//         setFoundPlace({
//           placeId: place.id,
//           name: place.name,
//           address: place.address,
//           images: ['/cozy-cafe-hand-drawn.png'], // Default image
//           latitude: place.latitude,
//           longitude: place.longitude,
//         })

//         // Set the saved place ID and show vibe check form
//         setSavedPlaceId(place.id)
//         setShowVibeCheckForm(true)
//       }
//     } catch (error) {
//       console.error('Error loading existing place:', error)
//     }
//   }

//   if (!user) {
//     // Render null or a loader while redirecting
//     return null
//   }

//   const handleSearch = async (e: React.FormEvent) => {
//     e.preventDefault()
//     if (searchQuery.trim().length < 3) return

//     setIsSearching(true)
//     setSearchError(null)
//     setSearchResults([])
//     setFoundPlace(null)

//     try {
//       console.log('[AddSpot] searching for:', searchQuery)
//       const results = await searchPlaces(searchQuery)
//       console.log('[AddSpot] search results:', results)
//       setSearchResults(results)
//     } catch (error) {
//       console.error('[AddSpot] search error:', error)
//       setSearchError(error instanceof Error ? error.message : 'Search failed')
//     } finally {
//       setIsSearching(false)
//     }
//   }

//   const handleSelectPlace = async (place: PlaceResult) => {
//     try {
//       console.log('[AddSpot] getting details for:', place.place_id)
//       const details = await getPlaceDetails(place.place_id)

//       const images = details.photos?.slice(0, 3).map(photo =>
//         getPlacePhotoUrl(photo.photo_reference, 400)
//       ) || ['/placeholder.svg']

//       const foundPlace: FoundPlace = {
//         placeId: details.place_id,
//         name: details.name,
//         address: details.formatted_address,
//         images,
//         latitude: details.geometry.location.lat,
//         longitude: details.geometry.location.lng,
//         rating: details.rating,
//         priceLevel: details.price_level,
//         formattedPhoneNumber: details.formatted_phone_number,
//         website: details.website,
//         openingHours: details.opening_hours ? {
//           openNow: details.opening_hours.open_now,
//           weekdayText: details.opening_hours.weekday_text
//         } : undefined
//       }

//       setFoundPlace(foundPlace)
//       setSearchResults([])
//     } catch (error) {
//       console.error('[AddSpot] error getting place details:', error)
//       setSearchError('Failed to get place details')
//     }
//   }

//   const handleGeocodeAddress = async () => {
//     if (!manualPlace.name.trim() || !manualPlace.address.trim()) {
//       setSearchError('Please enter both place name and address')
//       return
//     }

//     setIsSearching(true)
//     setSearchError(null)

//     try {
//       // Use Google Geocoding API to get coordinates
//       const response = await fetch(
//         `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(manualPlace.address)}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
//       )

//       const data = await response.json()

//       if (data.status === 'OK' && data.results.length > 0) {
//         const result = data.results[0]
//         const location = result.geometry.location

//         setManualPlace(prev => ({
//           ...prev,
//           latitude: location.lat,
//           longitude: location.lng
//         }))

//         // Create a FoundPlace object for consistency
//         const foundPlace: FoundPlace = {
//           placeId: `manual_${Date.now()}`, // Generate a unique ID
//           name: manualPlace.name,
//           address: result.formatted_address,
//           images: ['/placeholder.svg'],
//           latitude: location.lat,
//           longitude: location.lng
//         }

//         setFoundPlace(foundPlace)
//         setShowMiniMap(true)
//       } else {
//         setSearchError('Could not find coordinates for this address. Please check the address and try again.')
//       }
//     } catch (error) {
//       console.error('[AddSpot] geocoding error:', error)
//       setSearchError('Failed to geocode address. Please try again.')
//     } finally {
//       setIsSearching(false)
//     }
//   }

//   const handleConfirm = async () => {
//     if (!foundPlace) return

//     try {
//       console.log('[AddSpot] saving place:', foundPlace.name)

//       const response = await fetch('/api/places', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           name: foundPlace.name,
//           address: foundPlace.address,
//           latitude: foundPlace.latitude || 0,
//           longitude: foundPlace.longitude || 0,
//           placeId: foundPlace.placeId,
//           category: 'coffee_shop', // You can make this dynamic later
//         }),
//       })

//       const data = await response.json()

//       if (!response.ok) {
//         throw new Error(data.error || 'Failed to save place')
//       }

//       console.log('[AddSpot] place saved successfully:', data)

//       // Save the place ID and show vibe check form
//       setSavedPlaceId(data.placeId)
//       setShowVibeCheckForm(true)

//     } catch (error) {
//       console.error('[AddSpot] error saving place:', error)
//       alert('Failed to add place. Please try again.')
//     }
//   }

//   const handleVibeCheckComplete = () => {
//     // Redirect back to spot detail page if we came from an existing spot
//     if (existingPlaceId) {
//       router.push(`/spot/${existingPlaceId}`)
//     } else {
//       // Redirect to profile after vibe check completion for new spots
//       router.push('/profile')
//     }
//   }

//   const handleVibeCheckCancel = () => {
//     // Redirect back to spot detail page if we came from an existing spot
//     if (existingPlaceId) {
//       router.push(`/spot/${existingPlaceId}`)
//     } else {
//       // Just redirect to profile without vibe check for new spots
//       router.push('/profile')
//     }
//   }

//   return (
//     <div className="bg-background min-h-screen font-handwritten text-foreground">
//       <div className="container mx-auto px-4 py-8 max-w-2xl">
//         <header className="mb-6">
//           <Link
//             href="/"
//             className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
//           >
//             <ArrowLeft className="w-5 h-5" />
//             Back to Explore
//           </Link>
//           <div className="mt-4 text-center">
//             <h1 className="text-5xl md:text-6xl font-bold">
//               {existingPlaceId ? "Add Vibe Check" : "Add a New Spot"}
//             </h1>
//             <p className="text-lg mt-1">
//               {existingPlaceId ? "Share your experience at this spot." : "Find a place to put it on the map."}
//             </p>
//           </div>
//         </header>

//         {/* Mode Toggle - only show for new spots */}
//         {!existingPlaceId && (
//           <div className="flex gap-2 mb-6">
//             <Button
//               variant={!isManualMode ? "default" : "outline"}
//               onClick={() => {
//                 setIsManualMode(false)
//                 setSearchError(null)
//                 setFoundPlace(null)
//                 setSearchResults([])
//               }}
//               className="flex-1"
//             >
//               <Search className="w-4 h-4 mr-2" />
//               Search Google Maps
//             </Button>
//             <Button
//               variant={isManualMode ? "default" : "outline"}
//               onClick={() => {
//                 setIsManualMode(true)
//                 setSearchError(null)
//                 setFoundPlace(null)
//                 setSearchResults([])
//               }}
//               className="flex-1"
//             >
//               <Edit3 className="w-4 h-4 mr-2" />
//               Add Manual Address
//             </Button>
//           </div>
//         )}

//         {/* Search Form - only show for new spots */}
//         {!existingPlaceId && !isManualMode && (
//           <form onSubmit={handleSearch} className="relative mb-6">
//             <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
//             <Input
//               placeholder="Search for a cafe, library, or public space..."
//               className="w-full pl-12 pr-4 py-6 text-base rounded-full bg-card border-2 border-border focus:ring-primary"
//               value={searchQuery}
//               onChange={(e) => setSearchQuery(e.target.value)}
//               disabled={isSearching}
//             />
//             {isSearching && (
//               <div className="absolute right-4 top-1/2 -translate-y-1/2">
//                 <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
//               </div>
//             )}
//           </form>
//         )}

//         {/* Manual Address Form - only show for new spots */}
//         {!existingPlaceId && isManualMode && (
//           <div className="space-y-4 mb-6">
//             <div>
//               <label className="block text-sm font-medium mb-2">Place Name</label>
//               <Input
//                 placeholder="e.g., My Favorite Coffee Shop"
//                 className="w-full py-3 text-base rounded-lg bg-card border-2 border-border focus:ring-primary"
//                 value={manualPlace.name}
//                 onChange={(e) => setManualPlace(prev => ({ ...prev, name: e.target.value }))}
//                 disabled={isSearching}
//               />
//             </div>
//             <div>
//               <label className="block text-sm font-medium mb-2">Address</label>
//               <Input
//                 placeholder="e.g., 123 Main St, New York, NY 10001"
//                 className="w-full py-3 text-base rounded-lg bg-card border-2 border-border focus:ring-primary"
//                 value={manualPlace.address}
//                 onChange={(e) => setManualPlace(prev => ({ ...prev, address: e.target.value }))}
//                 disabled={isSearching}
//               />
//             </div>
//             <Button
//               onClick={handleGeocodeAddress}
//               disabled={isSearching || !manualPlace.name.trim() || !manualPlace.address.trim()}
//               className="w-full py-3 text-base"
//             >
//               {isSearching ? (
//                 <>
//                   <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
//                   Finding Location...
//                 </>
//               ) : (
//                 <>
//                   <MapPin className="w-4 h-4 mr-2" />
//                   Find Location & Add Place
//                 </>
//               )}
//             </Button>
//           </div>
//         )}

//         {/* Mini Map - show after successful geocoding */}
//         {showMiniMap && foundPlace && foundPlace.latitude && foundPlace.longitude && (
//           <div className="mb-6">
//             <h3 className="text-lg font-semibold mb-3">Location Preview</h3>
//             <MiniMap
//               latitude={foundPlace.latitude}
//               longitude={foundPlace.longitude}
//               name={foundPlace.name}
//               address={foundPlace.address}
//             />
//           </div>
//         )}

//         {searchError && (
//           <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
//             {searchError}
//           </div>
//         )}

//         {searchResults.length > 0 && (
//           <div className="mb-6 space-y-3">
//             <h3 className="text-lg font-semibold">Search Results</h3>
//             {searchResults.map((place) => (
//               <Card
//                 key={place.place_id}
//                 className="cursor-pointer hover:shadow-md transition-shadow"
//                 onClick={() => handleSelectPlace(place)}
//               >
//                 <CardContent className="p-4">
//                   <div className="flex items-start gap-3">
//                     <div className="flex-1">
//                       <h4 className="font-semibold text-lg">{place.name}</h4>
//                       <p className="text-muted-foreground text-sm flex items-center gap-1">
//                         <MapPin className="w-4 h-4" />
//                         {place.formatted_address}
//                       </p>
//                       <div className="flex items-center gap-1 mt-1">
//                         <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
//                         <span className="text-sm">N/A</span>
//                       </div>
//                     </div>
//                   </div>
//                 </CardContent>
//               </Card>
//             ))}
//           </div>
//         )}

//         {foundPlace && (
//           <Card className="rounded-2xl border-2 border-border shadow-lg">
//             <CardHeader>
//               <CardTitle className="text-2xl flex items-center gap-2">
//                 <Building className="w-6 h-6" /> Is this the place?
//               </CardTitle>
//             </CardHeader>
//             <CardContent>
//               <h3 className="text-3xl font-bold">{foundPlace.name}</h3>
//               <p className="text-lg text-muted-foreground flex items-center gap-2 mt-1">
//                 <MapPin className="w-5 h-5" /> {foundPlace.address}
//               </p>

//               <div className="flex items-center gap-4 mt-3">
//                 <div className="flex items-center gap-1">
//                   <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
//                   <span className="font-medium">N/A</span>
//                 </div>
//                 {foundPlace.openingHours && (
//                   <div className="flex items-center gap-1">
//                     <Clock className="w-5 h-5" />
//                     <span className={foundPlace.openingHours.openNow ? "text-green-600" : "text-red-600"}>
//                       {foundPlace.openingHours.openNow ? "Open" : "Closed"}
//                     </span>
//                   </div>
//                 )}
//                 {foundPlace.formattedPhoneNumber && (
//                   <div className="flex items-center gap-1">
//                     <Phone className="w-5 h-5" />
//                     <span className="text-sm">{foundPlace.formattedPhoneNumber}</span>
//                   </div>
//                 )}
//                 {foundPlace.website && (
//                   <div className="flex items-center gap-1">
//                     <Globe className="w-5 h-5" />
//                     <a
//                       href={foundPlace.website}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-sm text-blue-600 hover:underline"
//                     >
//                       Website
//                     </a>
//                   </div>
//                 )}
//               </div>

//               <div className="grid grid-cols-3 gap-2 mt-4">
//                 {foundPlace.images.map((src, i) => (
//                   <Image
//                     key={i}
//                     src={src || "/placeholder.svg"}
//                     alt={`${foundPlace.name} photo ${i + 1}`}
//                     width={200}
//                     height={150}
//                     className="rounded-lg object-cover aspect-[4/3]"
//                   />
//                 ))}
//               </div>
//             </CardContent>
//             <CardFooter className="flex justify-end gap-2">
//               <Button variant="ghost" onClick={() => {
//                 setFoundPlace(null)
//                 setSearchResults([])
//                 setSearchQuery("")
//                 setManualPlace({ name: "", address: "", latitude: 0, longitude: 0 })
//                 setIsManualMode(false)
//               }}>
//                 Start Over
//               </Button>
//               <Button onClick={handleConfirm}>Yes, Add Vibe Check</Button>
//             </CardFooter>
//           </Card>
//         )}

//         {/* Vibe Check Form */}
//         {showVibeCheckForm && foundPlace && savedPlaceId && (
//           <div className="mt-8">
//             <VibeCheckForm
//               placeName={foundPlace.name}
//               placeId={savedPlaceId}
//               onComplete={handleVibeCheckComplete}
//               onCancel={handleVibeCheckCancel}
//             />
//           </div>
//         )}
//       </div>
//     </div>
//   )
// }
"use client";

import type React from "react";
import { useState, useEffect } from "react";
import {
  ArrowLeft,
  Search,
  MapPin,
  Building,
  Star,
  Clock,
  Phone,
  Globe,
  Edit3,
  Locate,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useAuth } from "@/hooks/use-auth";
import {
  searchPlaces,
  getPlaceDetails,
  getPlacePhotoUrl,
  type PlaceResult,
} from "@/lib/google-places";
import { VibeCheckForm } from "@/components/vibe-check-form";
import MiniMap from "@/components/mini-map";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { toast } from "sonner";

type FoundPlace = {
  placeId: string;
  name: string;
  address: string;
  images: string[];
  latitude?: number;
  longitude?: number;
  rating?: number;
  priceLevel?: number;
  formattedPhoneNumber?: string;
  website?: string;
  openingHours?: {
    openNow: boolean;
    weekdayText: string[];
  };
};

export default function AddSpotPage() {
  const { user, openSignInPrompt } = useAuth();
  const router = useRouter();

  const [searchQuery, setSearchQuery] = useState("");
  const [foundPlace, setFoundPlace] = useState<FoundPlace | null>(null);
  const [searchResults, setSearchResults] = useState<PlaceResult[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);

  const [showVibeCheckForm, setShowVibeCheckForm] = useState(false);
  const [savedPlaceId, setSavedPlaceId] = useState<string | null>(null);

  const [isManualMode, setIsManualMode] = useState(false);
  const [manualPlace, setManualPlace] = useState({
    name: "",
    address: "",
    latitude: 0,
    longitude: 0,
  });

  const [existingPlaceId, setExistingPlaceId] = useState<string | null>(null);
  const [showMiniMap, setShowMiniMap] = useState(false);
  const [isGettingLocation, setIsGettingLocation] = useState(false);

  useEffect(() => {
    if (!user) {
      router.push("/");
      openSignInPrompt();
    }
  }, [user, router, openSignInPrompt]);

  // If we arrive with ?placeId=XYZ, load it and open Vibe Check directly
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const placeId = urlParams.get("placeId");
    if (placeId) {
      setExistingPlaceId(placeId);
      loadExistingPlace(placeId);
    }
  }, []);

  const loadExistingPlace = async (placeId: string) => {
    try {
      const response = await fetch(`/api/spots/${placeId}`);
      if (response.ok) {
        const data = await response.json();
        const place = data.spot;

        setFoundPlace({
          placeId: place.id,
          name: place.name,
          address: place.address,
          images: ["/cozy-cafe-hand-drawn.png"],
          latitude: place.latitude,
          longitude: place.longitude,
        });

        // we already have a stored place; open the Vibe Check modal
        setSavedPlaceId(String(place.id));
        setShowVibeCheckForm(true);
      }
    } catch (error) {
      console.error("Error loading existing place:", error);
    }
  };

  if (!user) return null;

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim().length < 3) return;

    setIsSearching(true);
    setSearchError(null);
    setSearchResults([]);
    setFoundPlace(null);

    try {
      const results = await searchPlaces(searchQuery);
      setSearchResults(results);
    } catch (error) {
      console.error("[AddSpot] search error:", error);
      setSearchError(error instanceof Error ? error.message : "Search failed");
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectPlace = async (place: PlaceResult) => {
    try {
      const details = await getPlaceDetails(place.place_id);
      const images = details.photos
        ?.slice(0, 3)
        .map((p) => getPlacePhotoUrl(p.photo_reference, 400)) || [
        "/placeholder.svg",
      ];

      const fp: FoundPlace = {
        placeId: details.place_id,
        name: details.name,
        address: details.formatted_address,
        images,
        latitude: details.geometry.location.lat,
        longitude: details.geometry.location.lng,
        rating: details.rating,
        priceLevel: details.price_level,
        formattedPhoneNumber: details.formatted_phone_number,
        website: details.website,
        openingHours: details.opening_hours
          ? {
              openNow: details.opening_hours.open_now,
              weekdayText: details.opening_hours.weekday_text,
            }
          : undefined,
      };

      setFoundPlace(fp);
      setSearchResults([]);
    } catch (error) {
      console.error("[AddSpot] error getting place details:", error);
      setSearchError("Failed to get place details");
    }
  };

  const handleGeocodeAddress = async () => {
    if (!manualPlace.name.trim() || !manualPlace.address.trim()) {
      setSearchError("Please enter both place name and address");
      return;
    }

    setIsSearching(true);
    setSearchError(null);

    try {
      const response = await fetch(
        `https://maps.googleapis.com/maps/api/geocode/json?address=${encodeURIComponent(
          manualPlace.address
        )}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
      );

      const data = await response.json();

      if (data.status === "OK" && data.results.length > 0) {
        const result = data.results[0];
        const location = result.geometry.location;

        setManualPlace((prev) => ({
          ...prev,
          latitude: location.lat,
          longitude: location.lng,
        }));

        setFoundPlace({
          placeId: `manual_${Date.now()}`,
          name: manualPlace.name,
          address: result.formatted_address,
          images: ["/placeholder.svg"],
          latitude: location.lat,
          longitude: location.lng,
        });

        setShowMiniMap(true);
      } else {
        setSearchError(
          "Could not find coordinates for this address. Please check and try again."
        );
      }
    } catch (error) {
      console.error("[AddSpot] geocoding error:", error);
      setSearchError("Failed to geocode address. Please try again.");
    } finally {
      setIsSearching(false);
    }
  };

  // NEW: Use current device location to fill manual address & coordinates
  const useCurrentLocationForManual = () => {
    if (!navigator.geolocation) {
      toast.error("Geolocation is not supported by your browser.");
      return;
    }

    setIsGettingLocation(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;

        try {
          // Reverse-geocode to a formatted address
          const res = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
          );

          let formattedAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(
            4
          )}`;

          if (res.ok) {
            const data = await res.json();
            if (data.results?.length > 0) {
              formattedAddress = data.results[0].formatted_address;
            }
          }

          // Update manual fields
          setManualPlace((prev) => ({
            ...prev,
            address: formattedAddress,
            latitude,
            longitude,
          }));

          // Prepare foundPlace so confirmation card and mini map appear
          setFoundPlace({
            placeId: `manual_${Date.now()}`,
            name: manualPlace.name || "Unnamed Spot",
            address: formattedAddress,
            images: ["/placeholder.svg"],
            latitude,
            longitude,
          });

          setShowMiniMap(true);
          setSearchError(null);
          toast.success(`Location set: ${formattedAddress}`);
        } catch (e) {
          console.error("Reverse geocoding error:", e);
          toast.error("Couldn't convert your location to an address.");
        } finally {
          setIsGettingLocation(false);
        }
      },
      (error) => {
        setIsGettingLocation(false);
        let msg = "Unable to get your location.";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            msg = "Location access denied. Please enable permissions.";
            break;
          case error.POSITION_UNAVAILABLE:
            msg = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            msg = "Location request timed out.";
            break;
        }
        toast.error(msg);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  // Save spot, then open Vibe Check as a POPUP
  const handleConfirm = async () => {
    if (!foundPlace) return;

    try {
      const response = await fetch("/api/places", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: foundPlace.name,
          address: foundPlace.address,
          latitude: foundPlace.latitude || 0,
          longitude: foundPlace.longitude || 0,
          placeId: foundPlace.placeId,
          category: "coffee_shop", // can be dynamic later
        }),
      });

      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Failed to save place");

      // Be robust with the ID key your API returns
      const createdId = String(
        data?.place?.id ?? data?.id ?? data?.placeId ?? ""
      );
      if (!createdId) throw new Error("No place id returned");

      setSavedPlaceId(createdId);
      setShowVibeCheckForm(true); // OPEN the modal
    } catch (error) {
      console.error("[AddSpot] error saving place:", error);
      alert("Failed to add place. Please try again.");
    }
  };

  const handleVibeCheckComplete = () => {
    // close modal and route away — only now is the spot “listed”
    setShowVibeCheckForm(false);

    // If editing an existing place, go back to its page; else profile
    if (existingPlaceId) {
      router.push(`/spot/${existingPlaceId}`);
    } else {
      router.push("/profile");
    }
  };

  const handleVibeCheckCancel = () => {
    // If they cancel, keep the spot effectively unlisted from the UI
    setShowVibeCheckForm(false);
    if (existingPlaceId) router.push(`/spot/${existingPlaceId}`);
    else router.push("/profile");
  };

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <header className="mb-6">
          <Link
            href="/"
            className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Explore
          </Link>
          <div className="mt-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold">
              {existingPlaceId ? "Add Vibe Check" : "Add a New Spot"}
            </h1>
            <p className="text-lg mt-1">
              {existingPlaceId
                ? "Share your experience at this spot."
                : "Find a place to put it on the map."}
            </p>
          </div>
        </header>

        {/* Mode Toggle (new spots only) */}
        {!existingPlaceId && (
          <div className="flex gap-2 mb-6">
            <Button
              variant={!isManualMode ? "default" : "outline"}
              onClick={() => {
                setIsManualMode(false);
                setSearchError(null);
                setFoundPlace(null);
                setSearchResults([]);
                setShowMiniMap(false);
              }}
              className="flex-1"
            >
              <Search className="w-4 h-4 mr-2" />
              Search Google Maps
            </Button>
            <Button
              variant={isManualMode ? "default" : "outline"}
              onClick={() => {
                setIsManualMode(true);
                setSearchError(null);
                setFoundPlace(null);
                setSearchResults([]);
                setShowMiniMap(false);
              }}
              className="flex-1"
            >
              <Edit3 className="w-4 h-4 mr-2" />
              Add Manual Address
            </Button>
          </div>
        )}

        {/* Search Form */}
        {!existingPlaceId && !isManualMode && (
          <form onSubmit={handleSearch} className="relative mb-6">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Search for a cafe, library, or public space..."
              className="w-full pl-12 pr-4 py-6 text-base rounded-full bg-card border-2 border-border focus:ring-primary"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              disabled={isSearching}
            />
            {isSearching && (
              <div className="absolute right-4 top-1/2 -translate-y-1/2">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-primary"></div>
              </div>
            )}
          </form>
        )}

        {/* Manual Address Form */}
        {!existingPlaceId && isManualMode && (
          <div className="space-y-4 mb-6">
            <div>
              <label className="block text-sm font-medium mb-2">
                Place Name
              </label>
              <Input
                placeholder="e.g., My Favorite Coffee Shop"
                className="w-full py-3 text-base rounded-lg bg-card border-2 border-border focus:ring-primary"
                value={manualPlace.name}
                onChange={(e) =>
                  setManualPlace((prev) => ({ ...prev, name: e.target.value }))
                }
                disabled={isSearching}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Address</label>
              <div className="relative">
                <Input
                  placeholder="e.g., 123 Main St, New York, NY 10001"
                  className="w-full py-3 text-base rounded-lg bg-card border-2 border-border focus:ring-primary pr-12"
                  value={manualPlace.address}
                  onChange={(e) =>
                    setManualPlace((prev) => ({
                      ...prev,
                      address: e.target.value,
                    }))
                  }
                  disabled={isSearching}
                />

                {/* Use current location (fills address + lat/lng) */}
                <Button
                  type="button"
                  onClick={useCurrentLocationForManual}
                  disabled={isGettingLocation}
                  className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full h-9 w-9 p-0 bg-blue-500 hover:bg-blue-600 text-white border-0"
                  title="Use current location"
                >
                  <Locate
                    className={`h-4 w-4 ${
                      isGettingLocation ? "animate-pulse" : ""
                    }`}
                  />
                </Button>
              </div>
            </div>

            <Button
              onClick={handleGeocodeAddress}
              disabled={
                isSearching ||
                !manualPlace.name.trim() ||
                !manualPlace.address.trim()
              }
              className="w-full py-3 text-base"
            >
              {isSearching ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Finding Location...
                </>
              ) : (
                <>
                  <MapPin className="w-4 h-4 mr-2" />
                  Find Location & Add Place
                </>
              )}
            </Button>
          </div>
        )}

        {/* Mini Map (manual) */}
        {/* {showMiniMap && foundPlace?.latitude && foundPlace?.longitude && (
          <div className="mb-6">
            <h3 className="text-lg font-semibold mb-3">Location Preview</h3>
            <MiniMap
              latitude={foundPlace.latitude}
              longitude={foundPlace.longitude}
              name={foundPlace.name}
              address={foundPlace.address}
            />
          </div>
        )} */}

        {searchError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg text-red-700">
            {searchError}
          </div>
        )}

        {/* Results */}
        {searchResults.length > 0 && (
          <div className="mb-6 space-y-3">
            <h3 className="text-lg font-semibold">Search Results</h3>
            {searchResults.map((place) => (
              <Card
                key={place.place_id}
                className="cursor-pointer hover:shadow-md transition-shadow"
                onClick={() => handleSelectPlace(place)}
              >
                <CardContent className="p-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-1">
                      <h4 className="font-semibold text-lg">{place.name}</h4>
                      <p className="text-muted-foreground text-sm flex items-center gap-1">
                        <MapPin className="w-4 h-4" />
                        {place.formatted_address}
                      </p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm">N/A</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

        {/* Selected place card */}
        {foundPlace && (
          <Card className="rounded-2xl border-2 border-border shadow-lg">
            <CardHeader>
              <CardTitle className="text-2xl flex items-center gap-2">
                <Building className="w-6 h-6" /> Is this the place?
              </CardTitle>
            </CardHeader>
            <CardContent>
              <h3 className="text-3xl font-bold">{foundPlace.name}</h3>
              <p className="text-lg text-muted-foreground flex items-center gap-2 mt-1">
                <MapPin className="w-5 h-5" /> {foundPlace.address}
              </p>

              <div className="flex items-center gap-4 mt-3">
                <div className="flex items-center gap-1">
                  <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                  <span className="font-medium">N/A</span>
                </div>
                {foundPlace.openingHours && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-5 h-5" />
                    <span
                      className={
                        foundPlace.openingHours.openNow
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {foundPlace.openingHours.openNow ? "Open" : "Closed"}
                    </span>
                  </div>
                )}
                {foundPlace.formattedPhoneNumber && (
                  <div className="flex items-center gap-1">
                    <Phone className="w-5 h-5" />
                    <span className="text-sm">
                      {foundPlace.formattedPhoneNumber}
                    </span>
                  </div>
                )}
                {foundPlace.website && (
                  <div className="flex items-center gap-1">
                    <Globe className="w-5 h-5" />
                    <a
                      href={foundPlace.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Website
                    </a>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-3 gap-2 mt-4">
                {foundPlace.images.map((src, i) => (
                  <Image
                    key={i}
                    src={src || "/placeholder.svg"}
                    alt={`${foundPlace.name} photo ${i + 1}`}
                    width={200}
                    height={150}
                    className="rounded-lg object-cover aspect-[4/3]"
                  />
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-end gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setFoundPlace(null);
                  setSearchResults([]);
                  setSearchQuery("");
                  setManualPlace({
                    name: "",
                    address: "",
                    latitude: 0,
                    longitude: 0,
                  });
                  setIsManualMode(false);
                  setShowMiniMap(false);
                }}
              >
                Start Over
              </Button>
              <Button onClick={handleConfirm}>Yes, Add Vibe Check</Button>
            </CardFooter>
          </Card>
        )}
      </div>

      {/* POPUP: Vibe Check */}
      <Dialog
        open={showVibeCheckForm && !!foundPlace && !!savedPlaceId}
        onOpenChange={(open) => {
          // If user closes the modal by clicking outside/esc, treat as cancel
          if (!open) handleVibeCheckCancel();
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
          <DialogHeader className="px-6 pt-6">
            {/* <DialogTitle className="text-2xl text-center">
              Vibe Check
            </DialogTitle> */}
          </DialogHeader>

          {foundPlace && savedPlaceId && (
            <div className="px-6 pb-6">
              <VibeCheckForm
                placeName={foundPlace.name}
                placeId={savedPlaceId}
                onComplete={handleVibeCheckComplete}
                onCancel={handleVibeCheckCancel}
              />
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
