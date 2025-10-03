// // components/home-page-client.tsx
// // @ts-nocheck
// "use client";

// import type React from "react";
// import { useEffect, useMemo, useState } from "react";
// import { useRouter } from "next/navigation";
// import {
//   Map,
//   List,
//   Crown,
//   MapPin,
//   Locate,
//   Wifi,
//   Volume2,
//   ChevronDown,
//   Bookmark,
//   Plug,
//   Sofa,
//   CheckCircle,
//   Star,
//   Clock,
//   Phone,
//   Globe,
//   Building,
//   Lock,
// } from "lucide-react";
// import { Button } from "@/components/ui/button";
// import { Input } from "@/components/ui/input";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
// } from "@/components/ui/dialog";
// import Image from "next/image";
// import {
//   DropdownMenu,
//   DropdownMenuContent,
//   DropdownMenuLabel,
//   DropdownMenuRadioGroup,
//   DropdownMenuRadioItem,
//   DropdownMenuSeparator,
//   DropdownMenuTrigger,
// } from "@/components/ui/dropdown-menu";
// import { toast } from "sonner";
// import { useAuth } from "@/hooks/use-auth";
// import GoogleMap from "@/components/google-map";
// import { searchPlaces, getPlaceDetails } from "@/lib/google-places";

// /* -------------------- Explainer Cards -------------------- */
// const ExplainerCards = () => {
//   return (
//     <div className="absolute inset-0 pointer-events-none">
//       <div className="hidden sm:block">
//         {/* Desktop layout - spread out left/center/right */}
//         <div className="absolute bottom-20 left-8 max-w-[160px]">
//           <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
//             <h4 className="font-semibold text-xs mb-1">explore</h4>
//             <p className="text-xs text-muted-foreground leading-tight">
//               Map or list. Browse study-worthy spots from real people, not AI.
//               Tap a card for details.
//             </p>
//           </div>
//         </div>

//         <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2 max-w-[160px]">
//           <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
//             <h4 className="font-semibold text-xs mb-1">+</h4>
//             <p className="text-xs text-muted-foreground leading-tight">
//               Add a spot via Google Maps or drop a pin—yes, even your favorite
//               bench.
//             </p>
//           </div>
//         </div>

//         <div className="absolute bottom-20 right-8 max-w-[160px]">
//           <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
//             <h4 className="font-semibold text-xs mb-1">profile</h4>
//             <p className="text-xs text-muted-foreground leading-tight">
//               Your bookmarks, comments, and check-ins. Each check-in counts your
//               visits and feeds the leaderboard.
//             </p>
//           </div>
//         </div>
//       </div>

//       <div className="block sm:hidden">
//         <div className="absolute bottom-32 left-4 right-4 space-y-4">
//           <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
//             <h4 className="font-semibold text-xs mb-1">explore</h4>
//             <p className="text-xs text-muted-foreground leading-tight">
//               Map or list. Browse study-worthy spots from real people, not AI.
//               Tap a card for details.
//             </p>
//           </div>

//           <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
//             <h4 className="font-semibold text-xs mb-1">+</h4>
//             <p className="text-xs text-muted-foreground leading-tight">
//               Add a spot via Google Maps or drop a pin—yes, even your favorite
//               bench.
//             </p>
//           </div>

//           <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
//             <h4 className="font-semibold text-xs mb-1">profile</h4>
//             <p className="text-xs text-muted-foreground leading-tight">
//               Your bookmarks, comments, and check-ins. Each check-in counts your
//               visits and feeds the leaderboard.
//             </p>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };
// /* ------------------ End Explainer Cards ------------------ */

// type Spot = {
//   id: number;
//   name: string;
//   distance: string;
//   tags: string[];
//   imageUrl: string;
//   status: "claimed" | "unclaimed" | "gem";
//   champion?: string;
//   address: string;
//   checkIns: number;
//   isWantToGo: boolean;
//   vibe: {
//     wifi: string;
//     noise: string;
//     outlets: string;
//     comfort: string;
//   };
// };

// const initialSpots: Spot[] = [
//   {
//     id: 1,
//     name: "The Daily Grind",
//     distance: "3 min walk",
//     tags: ["Quiet", "Fast WiFi", "Comfortable"],
//     imageUrl: "/cozy-cafe-hand-drawn.png",
//     status: "claimed",
//     champion: "Alex",
//     address: "123 Lofi Lane, Chill City",
//     checkIns: 25,
//     isWantToGo: false,
//     vibe: { wifi: "Fast", noise: "Quiet", outlets: "Many", comfort: "Comfy" },
//   },
//   {
//     id: 2,
//     name: "Library of Whispers",
//     distance: "7 min walk",
//     tags: ["Silent", "Many Outlets", "Study Vibe"],
//     imageUrl: "/pastel-library.png",
//     status: "unclaimed",
//     address: "456 Knowledge Ave, Study Town",
//     checkIns: 7,
//     isWantToGo: true,
//     vibe: { wifi: "Okay", noise: "Silent", outlets: "Many", comfort: "Okay" },
//   },
//   {
//     id: 3,
//     name: "Creative Corner Cafe",
//     distance: "12 min walk",
//     tags: ["Vibey", "Community", "Art"],
//     imageUrl: "/artistic-cafe-plants.png",
//     status: "unclaimed",
//     address: "789 Artisan Way, Vibe Ville",
//     checkIns: 0,
//     isWantToGo: false,
//     vibe: { wifi: "Fast", noise: "Buzzing", outlets: "Few", comfort: "Comfy" },
//   },
//   {
//     id: 4,
//     name: "The Hidden Nook",
//     distance: "18 min walk",
//     tags: ["Secret", "Peaceful"],
//     imageUrl: "/hidden-alleyway-bookstore-cafe.png",
//     status: "gem",
//     address: "101 Secret St, Hidden Gem",
//     checkIns: 0,
//     isWantToGo: true,
//     vibe: { wifi: "None", noise: "Silent", outlets: "None", comfort: "Okay" },
//   },
// ];

// // Default places to show on map for all users (including non-authenticated)
// // Includes dummy vibe data so filters work for guests
// const defaultPlaces = [
//   {
//     id: "default-1",
//     name: "Blue Bottle Coffee",
//     address: "54 Mint St, New York, NY 10013",
//     latitude: 40.7074,
//     longitude: -74.0113,
//     category: "cafe",
//     vibe: {
//       wifi: "fast",
//       noise: "quiet",
//       outlets: "many",
//       comfort: "comfortable",
//     },
//   },
//   {
//     id: "default-2",
//     name: "New York Public Library",
//     address: "476 5th Ave, New York, NY 10018",
//     latitude: 40.7532,
//     longitude: -73.9822,
//     category: "library",
//     vibe: {
//       wifi: "fast",
//       noise: "silent",
//       outlets: "many",
//       comfort: "comfortable",
//     },
//   },
//   {
//     id: "default-3",
//     name: "Stumptown Coffee Roasters",
//     address: "30 W 8th St, New York, NY 10011",
//     latitude: 40.7336,
//     longitude: -73.9947,
//     category: "cafe",
//     vibe: {
//       wifi: "fast",
//       noise: "moderate",
//       outlets: "few",
//       comfort: "comfortable",
//     },
//   },
//   {
//     id: "default-4",
//     name: "Brooklyn Public Library",
//     address: "10 Grand Army Plaza, Brooklyn, NY 11238",
//     latitude: 40.6721,
//     longitude: -73.9681,
//     category: "library",
//     vibe: {
//       wifi: "fast",
//       noise: "silent",
//       outlets: "many",
//       comfort: "comfortable",
//     },
//   },
// ];

// const filterOptions = {
//   wifi: [
//     { label: "Any", value: "" },
//     { label: "Faster than ADHD thoughts", value: "fast" },
//     { label: "It works, mostly", value: "slow" },
//     { label: "Basically no WiFi", value: "none" },
//   ],
//   noise: [
//     { label: "Any", value: "" },
//     { label: "Dead Silent", value: "silent" },
//     { label: "Whisper Zone", value: "quiet" },
//     { label: "Noise Cancelling Required", value: "moderate" },
//     { label: "Straight Up Chaos", value: "loud" },
//   ],
//   outlets: [
//     { label: "Any", value: "" },
//     { label: "Outlet Paradise", value: "many" },
//     { label: "You might find one", value: "few" },
//     { label: "Come with a full battery", value: "none" },
//   ],
//   comfort: [
//     { label: "Any", value: "" },
//     { label: "Could nap here", value: "comfortable" },
//     { label: "It's a seat", value: "not-comfortable" },
//   ],
// };

// const filterCategories = [
//   { id: "wifi", label: "WiFi", icon: Wifi, options: filterOptions.wifi },
//   { id: "noise", label: "Noise", icon: Volume2, options: filterOptions.noise },
//   {
//     id: "outlets",
//     label: "Outlets",
//     icon: Plug,
//     options: filterOptions.outlets,
//   },
//   {
//     id: "comfort",
//     label: "Comfort",
//     icon: Sofa,
//     options: filterOptions.comfort,
//   },
// ] as const;

// const VibeItem = ({
//   icon: Icon,
//   text,
// }: {
//   icon: React.ElementType;
//   text: string;
// }) => (
//   <Badge
//     variant="secondary"
//     className="font-handwritten font-normal flex items-center gap-1 text-xs px-1.5 py-0.5"
//   >
//     <Icon className="w-3 h-3" />
//     <span>{text}</span>
//   </Badge>
// );

// type SearchResult = {
//   place_id: string;
//   name: string;
//   formatted_address: string;
//   rating?: number;
//   user_ratings_total?: number;
//   types: string[];
//   geometry?: {
//     location: {
//       lat: number;
//       lng: number;
//     };
//   };
// };

// // tiny helper to safely JSON.parse vibe blobs
// const safeParse = <T,>(s: string | null | undefined): T | null => {
//   if (!s) return null;
//   try {
//     return JSON.parse(s) as T;
//   } catch {
//     return null;
//   }
// };

// export default function HomePageClient() {
//   const router = useRouter();

//   // ✅ Hooks inside the component (fixes "Invalid hook call")
//   const { user, openSignInPrompt, openSignUpPrompt } = useAuth() as {
//     user: any;
//     openSignInPrompt?: () => void;
//     openSignUpPrompt?: () => void;
//   };

//   // nice fallbacks in case modal helpers aren’t wired
//   const openSignIn = () =>
//     openSignInPrompt ? openSignInPrompt() : router.push("/signin");
//   const openSignUp = () =>
//     openSignUpPrompt ? openSignUpPrompt() : router.push("/signup");

//   const [isMapView, setIsMapView] = useState(true);
//   const [searchLocation, setSearchLocation] = useState("");
//   const [currentLocation, setCurrentLocation] = useState<string | null>(null);
//   const [userLocation, setUserLocation] = useState<{
//     lat: number;
//     lng: number;
//   } | null>(null);
//   const [isGettingLocation, setIsGettingLocation] = useState(false);
//   const [hasGeolocationPermission, setHasGeolocationPermission] =
//     useState(false);
//   const [spots, setSpots] = useState(initialSpots);
//   const [bookmarks, setBookmarks] = useState<any[]>([]);
//   type Place = {
//     id: string | number;
//     name: string;
//     address: string;
//     latitude: number;
//     longitude: number;
//     category: string;
//     created_at?: string;
//     vibe_data?: string | null;
//     profiles?: { full_name?: string } | null;
//   };
//   const [allPlaces, setAllPlaces] = useState<Place[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
//   const [searchLoading, setSearchLoading] = useState(false);
//   const [showSearchResults, setShowSearchResults] = useState(false);
//   const [selectedPlace, setSelectedPlace] = useState<SearchResult | null>(null);
//   const [placeDetails, setPlaceDetails] = useState<any>(null);
//   const [loadingDetails, setLoadingDetails] = useState(false);
//   const [showComingSoonPopup, setShowComingSoonPopup] = useState(false);
//   const [activeFilters, setActiveFilters] = useState({
//     wifi: "",
//     noise: "",
//     outlets: "",
//     comfort: "",
//   });

//   // Compute filtered default places for guests using the active filters
//   const filteredDefaultPlaces = useMemo(() => {
//     return defaultPlaces.filter((p) => {
//       const wifiOk = !activeFilters.wifi || p.vibe.wifi === activeFilters.wifi;
//       const noiseOk =
//         !activeFilters.noise || p.vibe.noise === activeFilters.noise;
//       const outletsOk =
//         !activeFilters.outlets || p.vibe.outlets === activeFilters.outlets;
//       const comfortOk =
//         !activeFilters.comfort || p.vibe.comfort === activeFilters.comfort;
//       return wifiOk && noiseOk && outletsOk && comfortOk;
//     });
//   }, [activeFilters]);

//   // Compute filtered all places based on vibe data and active filters
//   const filteredAllPlaces = useMemo(() => {
//     const hasActiveFilters = Object.values(activeFilters).some((f) => f !== "");
//     return allPlaces.filter((place) => {
//       if (!hasActiveFilters) return true;
//       const vibeData = safeParse<any>(place.vibe_data);
//       if (!vibeData) return false;
//       const wifiOk =
//         !activeFilters.wifi || vibeData.wifi === activeFilters.wifi;
//       const noiseOk =
//         !activeFilters.noise || vibeData.noise === activeFilters.noise;
//       const outletsOk =
//         !activeFilters.outlets || vibeData.outlets === activeFilters.outlets;
//       const comfortOk =
//         !activeFilters.comfort || vibeData.comfort === activeFilters.comfort;
//       return wifiOk && noiseOk && outletsOk && comfortOk;
//     });
//   }, [allPlaces, activeFilters]);

//   useEffect(() => {
//     // Check for welcome parameter (new user just verified email)
//     const urlParams = new URLSearchParams(window.location.search);
//     if (urlParams.get("welcome") === "true") {
//       toast.success(
//         "🎉 Welcome to Beyond My Desk! Your account is now verified.",
//         { duration: 5000 }
//       );
//       // Clean up the URL
//       window.history.replaceState({}, "", window.location.pathname);
//     }
//   }, []);

//   // Automatically request location permission on app load
//   useEffect(() => {
//     const requestLocationPermission = () => {
//       if (!navigator.geolocation) {
//         console.log("Geolocation is not supported by this browser.");
//         return;
//       }

//       // Only request if we don't already have location
//       if (!userLocation) {
//         navigator.geolocation.getCurrentPosition(
//           async (position) => {
//             const { latitude, longitude } = position.coords;
//             setUserLocation({ lat: latitude, lng: longitude });
//             setHasGeolocationPermission(true);

//             try {
//               // Use reverse geocoding to get the actual address
//               const response = await fetch(
//                 `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
//               );

//               if (response.ok) {
//                 const data = await response.json();
//                 if (data.results && data.results.length > 0) {
//                   const address = data.results[0].formatted_address;
//                   setCurrentLocation(address);
//                   console.log("Location permission granted:", address);
//                 }
//               }
//             } catch (error) {
//               console.error("Reverse geocoding error:", error);
//             }
//           },
//           (error) => {
//             setHasGeolocationPermission(false);
//             console.log(
//               "Location permission denied or unavailable:",
//               error.message
//             );
//             // Don't show error toast for automatic request
//           },
//           {
//             enableHighAccuracy: true,
//             timeout: 10000,
//             maximumAge: 300000, // 5 minutes
//           }
//         );
//       }
//     };

//     // Request location after a short delay to let the app load
//     const timer = setTimeout(requestLocationPermission, 1000);
//     return () => clearTimeout(timer);
//   }, [userLocation]);

//   useEffect(() => {
//     if (user) {
//       fetchBookmarks();
//     }
//   }, [user]);

//   // Fetch all places on component mount
//   useEffect(() => {
//     fetchAllPlaces();
//   }, []);

//   // Load NYC places when app first opens (for non-authenticated users)
//   useEffect(() => {
//     const loadNYCDefaults = async () => {
//       if (!user && !showSearchResults && searchResults.length === 0) {
//         try {
//           const results = await searchPlaces("New York City");
//           setSearchResults(results);
//           setShowSearchResults(true);
//           setIsMapView(true);

//           if (results.length > 0) {
//             console.log(`Loaded ${results.length} NYC places on app start`);
//           }
//         } catch (error) {
//           console.error("Error loading NYC defaults:", error);
//         }
//       }
//     };

//     // Small delay to let the app fully load
//     const timer = setTimeout(loadNYCDefaults, 2000);
//     return () => clearTimeout(timer);
//   }, [user, showSearchResults, searchResults.length]);

//   const fetchBookmarks = async () => {
//     try {
//       setLoading(true);
//       const response = await fetch("/api/me/bookmarks");
//       const data = await response.json();

//       if (response.ok) {
//         setBookmarks(data.bookmarks || []);
//       } else {
//         console.error("Failed to fetch bookmarks:", data.error);
//       }
//     } catch (error) {
//       console.error("Error fetching bookmarks:", error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const fetchAllPlaces = async () => {
//     try {
//       const response = await fetch("/api/places/all");
//       const data = await response.json();

//       if (response.ok) {
//         setAllPlaces(data.places || []);
//         console.log(`Loaded ${data.places?.length || 0} user-added places`);
//       } else {
//         console.error("Failed to fetch all places:", data.error);
//       }
//     } catch (error) {
//       console.error("Error fetching all places:", error);
//     }
//   };

//   const handleFilterChange = (
//     category: (typeof filterCategories)[number]["id"],
//     value: string
//   ) => {
//     setActiveFilters((prev) => ({ ...prev, [category]: value }));
//   };

//   const handleToggleWantToGo = (spotId: number) => {
//     setSpots((prevSpots) => {
//       const newSpots = prevSpots.map((spot) => {
//         if (spot.id === spotId) {
//           const updatedSpot = { ...spot, isWantToGo: !spot.isWantToGo };
//           return updatedSpot;
//         }
//         return spot;
//       });
//       return newSpots;
//     });
//   };

//   const handleLocationSearch = async (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!searchLocation.trim()) return;

//     // Require authentication for search functionality
//     if (!user) {
//       openSignIn();
//       return;
//     }

//     try {
//       setSearchLoading(true);
//       const results = await searchPlaces(searchLocation.trim());
//       setSearchResults(results);
//       setShowSearchResults(true);
//       setIsMapView(true); // Automatically switch to map view when searching

//       if (results.length === 0) {
//         // No results found - show coming soon popup
//         setShowComingSoonPopup(true);
//       } else {
//         toast.success(`Found ${results.length} places near ${searchLocation}`);
//       }
//     } catch (error) {
//       console.error("Search error:", error);
//       toast.error("Failed to search for places. Please try again.");
//     } finally {
//       setSearchLoading(false);
//     }
//   };

//   // Calculate distance between two points in miles
//   const calculateDistance = (
//     lat1: number,
//     lng1: number,
//     lat2: number,
//     lng2: number
//   ): number => {
//     const R = 3959; // Earth's radius in miles
//     const dLat = ((lat2 - lat1) * Math.PI) / 180;
//     const dLng = ((lng2 - lng1) * Math.PI) / 180;
//     const a =
//       Math.sin(dLat / 2) * Math.sin(dLat / 2) +
//       Math.cos((lat1 * Math.PI) / 180) *
//         Math.cos((lat2 * Math.PI) / 180) *
//         Math.sin(dLng / 2) *
//         Math.sin(dLng / 2);
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     return R * c;
//   };

//   const handleAddPlace = async (place: SearchResult) => {
//     if (!user) {
//       toast.error("Please sign in to add places");
//       return;
//     }

//     setSelectedPlace(place);
//     setLoadingDetails(true);

//     try {
//       // Get detailed information about the place
//       const details = await getPlaceDetails(place.place_id);
//       setPlaceDetails(details);
//     } catch (error) {
//       console.error("Error getting place details:", error);
//       toast.error("Failed to get place details. Please try again.");
//       setSelectedPlace(null);
//     } finally {
//       setLoadingDetails(false);
//     }
//   };

//   const handleConfirmAddPlace = async () => {
//     if (!selectedPlace || !placeDetails || !user) return;

//     try {
//       // Add the place to the database
//       const response = await fetch("/api/places", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           name: placeDetails.name,
//           address: placeDetails.formatted_address,
//           latitude: placeDetails.geometry.location.lat,
//           longitude: placeDetails.geometry.location.lng,
//           placeId: placeDetails.place_id,
//           category: placeDetails.types?.[0] || "establishment",
//         }),
//       });

//       if (response.ok) {
//         toast.success(`${placeDetails.name} saved to your spots!`);
//         // Refresh bookmarks to show the new place
//         fetchBookmarks();
//         // Remove from search results
//         setSearchResults((prev) =>
//           prev.filter((p) => p.place_id !== selectedPlace.place_id)
//         );
//         // Close the modal
//         setSelectedPlace(null);
//         setPlaceDetails(null);
//       } else {
//         const error = await response.json();
//         toast.error(error.error || "Failed to add place");
//       }
//     } catch (error) {
//       console.error("Error adding place:", error);
//       toast.error("Failed to add place. Please try again.");
//     }
//   };

//   const getCurrentLocation = () => {
//     if (!navigator.geolocation) {
//       return;
//     }

//     setIsGettingLocation(true);

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const { latitude, longitude } = position.coords;
//         setHasGeolocationPermission(true);

//         try {
//           // Use reverse geocoding to get the actual address
//           const response = await fetch(
//             `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
//           );

//           if (response.ok) {
//             const data = await response.json();
//             if (data.results && data.results.length > 0) {
//               const address = data.results[0].formatted_address;
//               setCurrentLocation(address);
//               setSearchLocation(address);
//               setUserLocation({ lat: latitude, lng: longitude });

//               toast.success(`Location found: ${address}`);

//               // Check if the location is in NYC
//               const isInNYC =
//                 latitude >= 40.4774 &&
//                 latitude <= 40.9176 &&
//                 longitude >= -74.2591 &&
//                 longitude <= -73.7004;

//               if (isInNYC) {
//                 // Automatically search for nearby places if user is in NYC
//                 const results = await searchPlaces(address);
//                 setSearchResults(results);
//                 setShowSearchResults(true);
//                 setIsMapView(true);
//                 if (results.length > 0) {
//                   toast.success(`Found ${results.length} places near you!`);
//                 } else {
//                   setShowComingSoonPopup(true);
//                 }
//               } else {
//                 // User is outside NYC but can still search NYC locations
//                 toast.info(
//                   "You're outside NYC, but you can still search for places in New York City!"
//                 );
//               }
//             } else {
//               throw new Error("No address found");
//             }
//           } else {
//             throw new Error("Geocoding failed");
//           }
//         } catch (error) {
//           console.error("Reverse geocoding error:", error);
//           // Fallback to coordinates if geocoding fails
//           const fallbackAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(
//             4
//           )}`;
//           setCurrentLocation(fallbackAddress);
//           setSearchLocation(fallbackAddress);
//           setUserLocation({ lat: latitude, lng: longitude });
//           toast.success(`Location found: ${fallbackAddress}`);
//         }

//         setIsGettingLocation(false);
//       },
//       (error) => {
//         setIsGettingLocation(false);
//         setHasGeolocationPermission(false);
//         let errorMessage = "Unable to get your location.";

//         switch (error.code) {
//           case error.PERMISSION_DENIED:
//             errorMessage =
//               "Location access denied. Please enable location permissions.";
//             break;
//           case error.POSITION_UNAVAILABLE:
//             errorMessage = "Location information is unavailable.";
//             break;
//           case error.TIMEOUT:
//             errorMessage = "Location request timed out.";
//             break;
//         }

//         toast.error(errorMessage);
//       },
//       {
//         enableHighAccuracy: true,
//         timeout: 10000,
//         maximumAge: 300000, // 5 minutes
//       }
//     );
//   };

//   return (
//     <div className="bg-background min-h-screen font-handwritten text-foreground">
//       <div className="container mx-auto px-4 py-8 max-w-4xl">
//         <header className="text-center mb-8">
//           <h1 className="text-5xl md:text-6xl font-bold mb-2">
//             Beyond My Desk
//           </h1>
//           <p className="text-lg">
//             Find your next favorite spot to work or study.
//           </p>
//         </header>

//         <form onSubmit={handleLocationSearch} className="relative mb-4">
//           <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
//           <Input
//             placeholder="Enter an address to get sh't done..."
//             className="w-full pl-12 pr-32 py-6 text-base rounded-full bg-card border-2 border-border focus:ring-primary"
//             value={searchLocation}
//             onChange={(e) => setSearchLocation(e.target.value)}
//             disabled={!user}
//             onClick={!user ? openSignIn : undefined}
//           />
//           <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
//             {user && (
//               <Button
//                 type="button"
//                 onClick={getCurrentLocation}
//                 disabled={isGettingLocation}
//                 className="rounded-full h-10 w-10 p-0 bg-blue-500 hover:bg-blue-600 text-white border-0"
//                 title="Use current location"
//               >
//                 <Locate
//                   className={`h-4 w-4 ${
//                     isGettingLocation ? "animate-pulse" : ""
//                   }`}
//                 />
//               </Button>
//             )}
//           </div>
//         </form>

//         {/* Filters and View Toggle - aligned on same line */}
//         <div className="flex items-center justify-between mb-4 gap-4">
//           {/* Scrollable Filters Container */}
//           <div className="flex-1 overflow-x-auto scrollbar-hide">
//             <div className="flex items-center gap-2 min-w-max pb-1">
//               {filterCategories.map((category) => (
//                 <DropdownMenu key={category.id}>
//                   <DropdownMenuTrigger asChild>
//                     <Button
//                       variant={
//                         activeFilters[category.id] ? "secondary" : "outline"
//                       }
//                       className="rounded-full bg-card hover:bg-muted/50 transition-all duration-200 flex-shrink-0"
//                     >
//                       <category.icon className="mr-2 h-4 w-4" />
//                       {category.label}
//                       <ChevronDown className="ml-2 h-3 w-3 opacity-60" />
//                     </Button>
//                   </DropdownMenuTrigger>
//                   <DropdownMenuContent className="w-64 font-handwritten">
//                     <DropdownMenuLabel className="text-base">{`Filter by ${category.label}`}</DropdownMenuLabel>
//                     <DropdownMenuSeparator />
//                     <DropdownMenuRadioGroup
//                       value={activeFilters[category.id]}
//                       onValueChange={(value) => {
//                         handleFilterChange(category.id, value);
//                       }}
//                     >
//                       {category.options.map((option) => (
//                         <DropdownMenuRadioItem
//                           key={option.value}
//                           value={option.value}
//                           className="text-base cursor-pointer"
//                         >
//                           {option.label}
//                         </DropdownMenuRadioItem>
//                       ))}
//                     </DropdownMenuRadioGroup>
//                   </DropdownMenuContent>
//                 </DropdownMenu>
//               ))}
//             </div>
//           </div>

//           {/* View Toggle - fixed on the right */}
//           <div className="flex items-center gap-1 bg-muted p-1 rounded-xl flex-shrink-0">
//             <Button
//               variant={isMapView ? "default" : "ghost"}
//               size="sm"
//               onClick={user ? () => setIsMapView(true) : openSignIn}
//               className="rounded-lg flex items-center gap-2"
//               aria-pressed={isMapView}
//             >
//               <Map className="h-4 w-4" />
//               <span className="hidden sm:inline">Map</span>
//             </Button>
//             <Button
//               variant={!isMapView ? "default" : "ghost"}
//               size="sm"
//               onClick={user ? () => setIsMapView(false) : openSignIn}
//               className="rounded-lg flex items-center gap-2"
//               aria-pressed={!isMapView}
//             >
//               <List className="h-4 w-4" />
//               <span className="hidden sm:inline">List</span>
//             </Button>
//           </div>
//         </div>

//         {currentLocation && (
//           <div className="text-center mb-6">
//             <p className="text-sm text-muted-foreground">
//               📍 Current location:{" "}
//               <span className="font-bold">{currentLocation}</span>
//             </p>
//           </div>
//         )}

//         <div>
//           {isMapView ? (
//             <div className="relative w-full h-[70vh] min-h-[500px] max-h-[800px] rounded-2xl border-2 border-border shadow-lg overflow-hidden">
//               {!user && (
//                 <div
//                   className="absolute inset-0 z-20 bg-background/20 backdrop-blur-sm"
//                   onClick={openSignIn}
//                   role="button"
//                   aria-label="Sign in to explore places"
//                   tabIndex={0}
//                   onKeyDown={(e) =>
//                     e.key === "Enter" || e.key === " " ? openSignIn() : null
//                   }
//                 >
//                   <div className="absolute top-0 left-0 right-0 z-30">
//                     <div className="bg-background/95 backdrop-blur-sm border-b px-4 py-2">
//                       <div className="flex items-center justify-center gap-2">
//                         <Lock className="w-4 h-4 text-primary" />
//                         <span className="text-sm font-medium">
//                           Sign in to explore places
//                         </span>
//                         <div className="flex items-center gap-1 ml-2">
//                           <Button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               openSignIn();
//                             }}
//                             size="sm"
//                           >
//                             Sign in
//                           </Button>
//                           <span className="text-sm text-muted-foreground">
//                             /
//                           </span>
//                           <Button
//                             onClick={(e) => {
//                               e.stopPropagation();
//                               openSignUp();
//                             }}
//                             size="sm"
//                             variant="outline"
//                           >
//                             Sign up
//                           </Button>
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <ExplainerCards />
//                 </div>
//               )}

//               <GoogleMap
//                 key={`filtered-places-${
//                   filteredAllPlaces.length
//                 }-${JSON.stringify(activeFilters)}`}
//                 places={filteredAllPlaces.map((place) => ({
//                   id: place.id,
//                   name: place.name,
//                   address: place.address,
//                   latitude: place.latitude,
//                   longitude: place.longitude,
//                   category: place.category,
//                   vibe_data: safeParse(place.vibe_data) || undefined,
//                 }))}
//                 onPlaceClick={(place) => {
//                   console.log("Clicked on place:", place.name);
//                 }}
//                 userLocation={userLocation}
//                 searchResults={showSearchResults ? searchResults : undefined}
//                 className="w-full h-full"
//               />

//               <div
//                 className="absolute bottom-0 left-0 right-0 z-10 w-full bg-gradient-to-t from-background/80 via-background/50 to-transparent pointer-events-none"
//                 aria-label="Nearby places"
//               >
//                 <div className="flex overflow-x-auto space-x-3 p-2 scrollbar-hide pointer-events-auto">
//                   {showSearchResults ? (
//                     searchResults.length > 0 ? (
//                       searchResults.map((result) => (
//                         <div
//                           key={result.place_id}
//                           className="w-[80vw] max-w-[320px] sm:w-[320px] flex-shrink-0"
//                         >
//                           <div className="bg-card rounded-xl border-2 border-border shadow-md p-3">
//                             <h3 className="font-bold text-sm truncate">
//                               {result.name}
//                             </h3>
//                             <p className="text-xs text-muted-foreground truncate mt-1">
//                               {result.formatted_address}
//                             </p>
//                             <div className="flex items-center justify-between mt-2">
//                               <div className="flex items-center gap-2">
//                                 <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
//                                   {result.types?.[0] || "establishment"}
//                                 </span>
//                                 <button
//                                   type="button"
//                                   className="flex items-center gap-1 text-xs text-muted-foreground cursor-pointer hover:text-primary transition-colors"
//                                   onClick={() => {
//                                     if (userLocation && result.geometry) {
//                                       const distance = calculateDistance(
//                                         userLocation.lat,
//                                         userLocation.lng,
//                                         result.geometry.location.lat,
//                                         result.geometry.location.lng
//                                       );
//                                       const mapsUrl = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${result.geometry.location.lat},${result.geometry.location.lng}`;
//                                       window.open(mapsUrl, "_blank");
//                                       toast.success(
//                                         `${result.name} is ${distance.toFixed(
//                                           1
//                                         )} miles away`
//                                       );
//                                     } else {
//                                       toast.error(
//                                         "Please enable location access to see distance"
//                                       );
//                                     }
//                                   }}
//                                   aria-label={`Open directions to ${result.name}`}
//                                 >
//                                   <MapPin className="w-3 h-3 text-primary" />
//                                   <span>Location</span>
//                                 </button>
//                               </div>
//                               {user ? (
//                                 <Button
//                                   size="sm"
//                                   variant="default"
//                                   className="h-6 px-2 text-xs"
//                                   onClick={() => handleAddPlace(result)}
//                                 >
//                                   <Bookmark className="w-3 h-3 mr-1" />
//                                   Save
//                                 </Button>
//                               ) : (
//                                 <Button
//                                   size="sm"
//                                   variant="outline"
//                                   className="h-6 px-2 text-xs bg-transparent"
//                                   onClick={openSignIn}
//                                 >
//                                   Sign in to Save
//                                 </Button>
//                               )}
//                             </div>
//                           </div>
//                         </div>
//                       ))
//                     ) : (
//                       <div className="w-full text-center py-4">
//                         <p className="text-muted-foreground">
//                           No places found. Try a different search term.
//                         </p>
//                       </div>
//                     )
//                   ) : filteredAllPlaces.length > 0 ? (
//                     filteredAllPlaces.map((place) => {
//                       const vibeData = safeParse<any>(place.vibe_data);
//                       return (
//                         <div
//                           key={place.id}
//                           className="w-[80vw] max-w-[320px] sm:w-[320px] flex-shrink-0"
//                         >
//                           <div
//                             className="bg-card rounded-xl border-2 border-border shadow-md p-3 cursor-pointer hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 transition-shadow"
//                             role="link"
//                             tabIndex={0}
//                             aria-label={`View details for ${place.name}`}
//                             onClick={() =>
//                               (window.location.href = `/spot/${place.id}`)
//                             }
//                             onKeyDown={(e) => {
//                               if (e.key === "Enter" || e.key === " ") {
//                                 e.preventDefault();
//                                 window.location.href = `/spot/${place.id}`;
//                               }
//                             }}
//                           >
//                             <h3 className="font-bold text-sm truncate">
//                               {place.name}
//                             </h3>
//                             <p className="text-xs text-muted-foreground truncate mt-1">
//                               {place.address}
//                             </p>
//                             <div className="flex items-center justify-between mt-2">
//                               <div className="flex items-center gap-2">
//                                 <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
//                                   {place.category}
//                                 </span>
//                                 <button
//                                   type="button"
//                                   className="flex items-center gap-1 text-xs text-muted-foreground cursor-pointer hover:text-primary transition-colors"
//                                   onClick={(e) => {
//                                     e.stopPropagation();
//                                     if (userLocation) {
//                                       const distance = calculateDistance(
//                                         userLocation.lat,
//                                         userLocation.lng,
//                                         place.latitude,
//                                         place.longitude
//                                       );
//                                       const mapsUrl = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${place.latitude},${place.longitude}`;
//                                       window.open(mapsUrl, "_blank");
//                                       toast.success(
//                                         `${place.name} is ${distance.toFixed(
//                                           1
//                                         )} miles away`
//                                       );
//                                     } else {
//                                       toast.error(
//                                         "Please enable location access to see distance"
//                                       );
//                                     }
//                                   }}
//                                   aria-label={`Open directions to ${place.name}`}
//                                 >
//                                   <MapPin className="w-3 h-3 text-primary" />
//                                   <span>Location</span>
//                                 </button>
//                               </div>
//                             </div>
//                             {vibeData && (
//                               <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
//                                 <div className="flex flex-wrap items-center gap-1 text-xs">
//                                   {vibeData.wifi && (
//                                     <span className="text-green-600">
//                                       {vibeData.wifi === "fast"
//                                         ? "Fast WiFi"
//                                         : vibeData.wifi === "okay"
//                                         ? "Decent WiFi"
//                                         : "Poor WiFi"}
//                                     </span>
//                                   )}
//                                   {vibeData.noise && (
//                                     <span className="text-green-600">
//                                       {vibeData.noise === "silent"
//                                         ? "Quiet"
//                                         : vibeData.noise === "quiet"
//                                         ? "Low noise"
//                                         : vibeData.noise === "moderate"
//                                         ? "Moderate noise"
//                                         : "Loud"}
//                                     </span>
//                                   )}
//                                   {vibeData.comfort && (
//                                     <span className="text-green-600">
//                                       {vibeData.comfort === "comfortable"
//                                         ? "Comfortable"
//                                         : "Basic seating"}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                         </div>
//                       );
//                     })
//                   ) : (
//                     <div className="w-full text-center py-4">
//                       {Object.values(activeFilters).some(
//                         (filter) => filter !== ""
//                       ) ? (
//                         <p className="text-muted-foreground">
//                           No spots match your current filters.
//                         </p>
//                       ) : (
//                         <p className="text-muted-foreground">
//                           No spots added yet. Be the first to add a place!
//                         </p>
//                       )}
//                     </div>
//                   )}
//                 </div>
//               </div>
//             </div>
//           ) : (
//             <>
//               <h2 className="text-2xl font-bold mb-4">Spots Nearyby</h2>
//               <div className="space-y-4 mt-4 max-w-2xl mx-auto">
//                 {filteredAllPlaces.length > 0 ? (
//                   filteredAllPlaces.map((place) => {
//                     const vibeData = safeParse<any>(place.vibe_data);
//                     return (
//                       <div
//                         key={place.id}
//                         className="bg-card rounded-xl border-2 border-border shadow-md p-4"
//                       >
//                         <div className="flex items-start gap-3">
//                           <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
//                             <MapPin className="w-8 h-8 text-muted-foreground" />
//                           </div>
//                           <div className="flex-1">
//                             <h3 className="font-bold text-lg mb-1">
//                               {place.name}
//                             </h3>
//                             <p className="text-sm text-muted-foreground mb-2">
//                               {place.address}
//                             </p>
//                             <div className="flex items-center gap-2 mb-2">
//                               <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded-full">
//                                 {place.category}
//                               </span>
//                               <span className="text-xs text-muted-foreground">
//                                 {place.created_at
//                                   ? `Added ${new Date(
//                                       place.created_at
//                                     ).toLocaleDateString()}`
//                                   : ""}
//                               </span>
//                               {place.profiles && (
//                                 <span className="text-xs text-muted-foreground">
//                                   by {place.profiles.full_name}
//                                 </span>
//                               )}
//                               {userLocation && (
//                                 <span className="text-xs text-blue-600 font-medium">
//                                   📍{" "}
//                                   {calculateDistance(
//                                     userLocation.lat,
//                                     userLocation.lng,
//                                     place.latitude,
//                                     place.longitude
//                                   ).toFixed(1)}{" "}
//                                   miles away
//                                 </span>
//                               )}
//                             </div>
//                             {vibeData && (
//                               <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
//                                 <div className="flex flex-wrap items-center gap-2 text-xs">
//                                   {vibeData.workability_rating && (
//                                     <span className="text-green-700 font-medium">
//                                       ⭐ {vibeData.workability_rating}/5
//                                       workability
//                                     </span>
//                                   )}
//                                   {vibeData.wifi && (
//                                     <span className="text-green-600">
//                                       {vibeData.wifi === "fast"
//                                         ? "Fast WiFi"
//                                         : vibeData.wifi === "okay"
//                                         ? "Decent WiFi"
//                                         : "Poor WiFi"}
//                                     </span>
//                                   )}
//                                   {vibeData.noise && (
//                                     <span className="text-green-600">
//                                       {vibeData.noise === "silent"
//                                         ? "Quiet"
//                                         : vibeData.noise === "quiet"
//                                         ? "Low noise"
//                                         : vibeData.noise === "moderate"
//                                         ? "Moderate noise"
//                                         : "Loud"}
//                                     </span>
//                                   )}
//                                   {vibeData.comfort && (
//                                     <span className="text-green-600">
//                                       {vibeData.comfort === "comfortable"
//                                         ? "Comfortable"
//                                         : "Basic seating"}
//                                     </span>
//                                   )}
//                                 </div>
//                               </div>
//                             )}
//                           </div>
//                           <Button
//                             size="sm"
//                             variant="outline"
//                             onClick={() =>
//                               (window.location.href = `/spot/${place.id}`)
//                             }
//                           >
//                             View Reviews
//                           </Button>
//                         </div>
//                       </div>
//                     );
//                   })
//                 ) : (
//                   <div className="text-center py-8">
//                     <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
//                       <MapPin className="w-8 h-8 text-muted-foreground" />
//                     </div>
//                     {Object.values(activeFilters).some(
//                       (filter) => filter !== ""
//                     ) ? (
//                       <>
//                         <h3 className="text-lg font-semibold mb-2">
//                           No spots match your filters
//                         </h3>
//                         <p className="text-muted-foreground mb-4">
//                           Try adjusting your filter criteria or clear filters to
//                           see all spots.
//                         </p>
//                         <Button
//                           onClick={() =>
//                             setActiveFilters({
//                               wifi: "",
//                               noise: "",
//                               outlets: "",
//                               comfort: "",
//                             })
//                           }
//                         >
//                           Clear Filters
//                         </Button>
//                       </>
//                     ) : (
//                       <>
//                         <h3 className="text-lg font-semibold mb-2">
//                           No spots added yet
//                         </h3>
//                         <p className="text-muted-foreground mb-4">
//                           Be the first to add a place to the map!
//                         </p>
//                         <Button onClick={() => setIsMapView(true)}>
//                           <Map className="w-4 h-4 mr-2" />
//                           Explore Map
//                         </Button>
//                       </>
//                     )}
//                   </div>
//                 )}
//               </div>
//             </>
//           )}
//         </div>
//       </div>

//       {/* Place Details Modal */}
//       <Dialog
//         open={!!selectedPlace}
//         onOpenChange={() => {
//           setSelectedPlace(null);
//           setPlaceDetails(null);
//         }}
//       >
//         <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
//           <DialogHeader>
//             <DialogTitle className="text-2xl flex items-center gap-2">
//               <Building className="w-6 h-6" /> Is this the place?
//             </DialogTitle>
//           </DialogHeader>

//           {loadingDetails ? (
//             <div className="flex items-center justify-center py-8">
//               <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
//               <span className="ml-2">Loading place details...</span>
//             </div>
//           ) : placeDetails ? (
//             <div className="space-y-4">
//               <div>
//                 <h3 className="text-3xl font-bold">{placeDetails.name}</h3>
//                 <p className="text-lg text-muted-foreground flex items-center gap-2 mt-1">
//                   <MapPin className="w-5 h-5" />{" "}
//                   {placeDetails.formatted_address}
//                 </p>
//               </div>

//               <div className="flex items-center gap-4">
//                 {placeDetails.rating && (
//                   <div className="flex items-center gap-1">
//                     <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
//                     <span className="font-medium">
//                       {placeDetails.rating.toFixed(1)}
//                     </span>
//                   </div>
//                 )}
//                 {placeDetails.opening_hours && (
//                   <div className="flex items-center gap-1">
//                     <Clock className="w-5 h-5" />
//                     <span
//                       className={
//                         placeDetails.opening_hours.open_now
//                           ? "text-green-600"
//                           : "text-red-600"
//                       }
//                     >
//                       {placeDetails.opening_hours.open_now ? "Open" : "Closed"}
//                     </span>
//                   </div>
//                 )}
//                 {placeDetails.formatted_phone_number && (
//                   <div className="flex items-center gap-1">
//                     <Phone className="w-5 h-5" />
//                     <span className="text-sm">
//                       {placeDetails.formatted_phone_number}
//                     </span>
//                   </div>
//                 )}
//                 {placeDetails.website && (
//                   <div className="flex items-center gap-1">
//                     <Globe className="w-5 h-5" />
//                     <a
//                       href={placeDetails.website}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="text-sm text-blue-600 hover:underline"
//                     >
//                       Website
//                     </a>
//                   </div>
//                 )}
//               </div>

//               {placeDetails.photos && placeDetails.photos.length > 0 && (
//                 <div className="grid grid-cols-3 gap-2">
//                   {placeDetails.photos
//                     .slice(0, 3)
//                     .map((photo: any, i: number) => (
//                       <Image
//                         key={i}
//                         src={`https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${photo.photo_reference}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`}
//                         alt={`${placeDetails.name} photo ${i + 1}`}
//                         width={200}
//                         height={150}
//                         className="rounded-lg object-cover aspect-[4/3]"
//                       />
//                     ))}
//                 </div>
//               )}
//             </div>
//           ) : null}

//           <div className="flex justify-end gap-2 pt-4">
//             <Button
//               variant="ghost"
//               onClick={() => {
//                 setSelectedPlace(null);
//                 setPlaceDetails(null);
//               }}
//             >
//               Cancel
//             </Button>
//             <Button onClick={handleConfirmAddPlace} disabled={!placeDetails}>
//               <Bookmark className="w-4 h-4 mr-2" />
//               Yes, Save to My Spots
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>

//       {/* Coming Soon Popup */}
//       <Dialog open={showComingSoonPopup} onOpenChange={setShowComingSoonPopup}>
//         <DialogContent className="max-w-md">
//           <DialogHeader>
//             <DialogTitle className="text-2xl flex items-center gap-2">
//               <MapPin className="w-6 h-6" /> Coming Soon!
//             </DialogTitle>
//           </DialogHeader>

//           <div className="space-y-4">
//             <div className="text-center">
//               <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
//                 <Clock className="w-8 h-8 text-primary" />
//               </div>
//               <h3 className="text-lg font-semibold mb-2">We're expanding!</h3>
//               <p className="text-muted-foreground">
//                 Currently, we only support New York City. We're working hard to
//                 bring Beyond My Desk to more cities soon!
//               </p>
//             </div>

//             <div className="bg-muted/50 rounded-lg p-4">
//               <h4 className="font-medium mb-2">Available Cities:</h4>
//               <div className="flex items-center gap-4 text-sm">
//                 <div className="flex items-center gap-1">
//                   <MapPin className="w-4 h-4 text-primary" />
//                   <span>New York City</span>
//                 </div>
//               </div>
//             </div>
//           </div>

//           <div className="flex justify-end gap-2 pt-4">
//             <Button
//               variant="outline"
//               onClick={async () => {
//                 setShowComingSoonPopup(false);
//                 setSearchLocation("New York City");
//                 setIsMapView(true);

//                 try {
//                   const results = await searchPlaces("New York City");
//                   setSearchResults(results);
//                   setShowSearchResults(true);

//                   if (results.length > 0) {
//                     toast.success(`Found ${results.length} places in NYC!`);
//                   }
//                 } catch (error) {
//                   console.error("Error searching NYC:", error);
//                   toast.error("Failed to load NYC places. Please try again.");
//                 }
//               }}
//             >
//               Try NYC
//             </Button>
//             <Button onClick={() => setShowComingSoonPopup(false)}>
//               Got it
//             </Button>
//           </div>
//         </DialogContent>
//       </Dialog>
//     </div>
//   );
// }

// @ts-nocheck
// components/home-page-client.tsx
"use client";

import type React from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Map as MapIcon,
  List,
  MapPin,
  Locate,
  Wifi,
  Volume2,
  ChevronDown,
  Bookmark,
  Plug,
  Sofa,
  Star,
  Clock,
  Phone,
  Globe,
  Building,
  Lock,
  CheckCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { toast } from "sonner";
import { useAuth } from "@/hooks/use-auth";
import GoogleMap from "@/components/google-map";
import { searchPlaces, getPlaceDetails } from "@/lib/google-places";

/* -------------------- Inline Explainer Cards (overlay) -------------------- */
const ExplainerCards = () => {
  return (
    <div className="absolute inset-0 pointer-events-none">
      <h1 className="z-50 absolute bottom-4 rotate-3 left-30">
        <Image src={"/images/straiarro.png"} width={100} height={100} alt="" />
      </h1>
      <div className="hidden sm:block">
        <div className="absolute bottom-20 left-8 max-w-[160px]">
          <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
            <h4 className="font-semibold text-xs mb-1">explore</h4>
            <p className="text-xs text-muted-foreground leading-tight">
              Map or list. Browse study-worthy spots from real people, not AI.
              Tap a card for details.
            </p>
          </div>
        </div>
        <div className="absolute bottom-28 left-1/2 transform -translate-x-1/2 max-w-[160px]">
          <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
            <h4 className="font-semibold text-xs mb-1">+</h4>
            <p className="text-xs text-muted-foreground leading-tight">
              Add a spot via Google Maps or drop a pin—yes, even your favorite
              bench.
            </p>
          </div>
        </div>
        <div className="absolute bottom-20 right-8 max-w-[160px]">
          <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
            <h4 className="font-semibold text-xs mb-1">profile</h4>
            <p className="text-xs text-muted-foreground leading-tight">
              Your bookmarks, comments, and check-ins. Each check-in counts your
              visits and feeds the leaderboard.
            </p>
          </div>
        </div>
      </div>

      <div className="block sm:hidden">
        <div className="absolute bottom-32 left-4 right-4 space-y-4">
          <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
            <h4 className="font-semibold text-xs mb-1">explore</h4>
            <p className="text-xs text-muted-foreground leading-tight">
              Map or list. Browse study-worthy spots from real people, not AI.
              Tap a card for details.
            </p>
          </div>
          <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
            <h4 className="font-semibold text-xs mb-1">+</h4>
            <p className="text-xs text-muted-foreground leading-tight">
              Add a spot via Google Maps or drop a pin—yes, even your favorite
              bench.
            </p>
          </div>
          <div className="bg-background/95 backdrop-blur-sm rounded-lg p-2 border shadow-lg">
            <h4 className="font-semibold text-xs mb-1">profile</h4>
            <p className="text-xs text-muted-foreground leading-tight">
              Your bookmarks, comments, and check-ins. Each check-in counts your
              visits and feeds the leaderboard.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
/* ------------------ End Explainer Cards ------------------ */

const safeParse = <T,>(s: string | null | undefined): T | null => {
  if (!s) return null;
  try {
    return JSON.parse(s) as T;
  } catch {
    return null;
  }
};

// tiny array guards
const arr = <T,>(x: T[] | null | undefined): T[] => (Array.isArray(x) ? x : []);
const len = (x: unknown): number =>
  Array.isArray(x) ? (x as unknown[]).length : 0;

type SearchResult = {
  place_id: string;
  name: string;
  formatted_address: string;
  rating?: number;
  user_ratings_total?: number;
  types?: string[];
  geometry?: { location: { lat: number; lng: number } };
};

type Place = {
  id: string | number;
  name: string;
  address: string;
  latitude: number;
  longitude: number;
  category: string;
  created_at?: string;
  vibe_data?: string | null;
  profiles?: { full_name?: string } | null;
  // Optional stats
  checkIns?: number;
  check_ins?: number;
  totalCheckIns?: number;
  todayCheckIns?: number;
  stats?: { totalCheckIns?: number; todayCheckIns?: number };
};

const filterOptions = {
  wifi: [
    { label: "Any", value: "" },
    { label: "Faster than ADHD thoughts", value: "fast" },
    { label: "It works, mostly", value: "slow" },
    { label: "Basically no WiFi", value: "none" },
  ],
  noise: [
    { label: "Any", value: "" },
    { label: "Dead Silent", value: "silent" },
    { label: "Whisper Zone", value: "quiet" },
    { label: "Noise Cancelling Required", value: "moderate" },
    { label: "Straight Up Chaos", value: "loud" },
  ],
  outlets: [
    { label: "Any", value: "" },
    { label: "Outlet Paradise", value: "many" },
    { label: "You might find one", value: "few" },
    { label: "Come with a full battery", value: "none" },
  ],
  comfort: [
    { label: "Any", value: "" },
    { label: "Could nap here", value: "comfortable" },
    { label: "It's a seat", value: "not-comfortable" },
  ],
} as const;

const filterCategories = [
  { id: "wifi", label: "WiFi", icon: Wifi, options: filterOptions.wifi },
  { id: "noise", label: "Noise", icon: Volume2, options: filterOptions.noise },
  {
    id: "outlets",
    label: "Outlets",
    icon: Plug,
    options: filterOptions.outlets,
  },
  {
    id: "comfort",
    label: "Comfort",
    icon: Sofa,
    options: filterOptions.comfort,
  },
] as const;

export default function HomePageClient() {
  const router = useRouter();

  const { user, openSignInPrompt, openSignUpPrompt } = useAuth() as {
    user: any;
    openSignInPrompt?: () => void;
    openSignUpPrompt?: () => void;
  };

  const openSignIn = () =>
    openSignInPrompt ? openSignInPrompt() : router.push("/signin");
  const openSignUp = () =>
    openSignUpPrompt ? openSignUpPrompt() : router.push("/signup");

  const [isMapView, setIsMapView] = useState(true);
  const [searchLocation, setSearchLocation] = useState("");
  const [currentLocation, setCurrentLocation] = useState<string | null>(null);
  const [userLocation, setUserLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isGettingLocation, setIsGettingLocation] = useState(false);
  const [hasGeolocationPermission, setHasGeolocationPermission] =
    useState(false);

  const [allPlaces, setAllPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);

  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const bookmarkMap = useMemo(() => {
    const m = new Map<string | number, string | number>();
    for (const b of arr(bookmarks)) {
      const pid = b?.places?.id ?? b?.place_id;
      if (pid !== undefined) m.set(pid, b.id);
    }
    return m;
  }, [bookmarks]);

  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [showSearchResults, setShowSearchResults] = useState(false);

  const [selectedPlace, setSelectedPlace] = useState<SearchResult | null>(null);
  const [placeDetails, setPlaceDetails] = useState<any>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [bookmarkAfterAdd, setBookmarkAfterAdd] = useState(false);

  const [showComingSoonPopup, setShowComingSoonPopup] = useState(false);
  const [activeFilters, setActiveFilters] = useState({
    wifi: "",
    noise: "",
    outlets: "",
    comfort: "",
  });

  const WALK_SPEED_MPH = 3;
  const MAX_MINUTES = 20;
  const MAX_MILES = (WALK_SPEED_MPH * MAX_MINUTES) / 60;

  const requireAuth = (e?: React.SyntheticEvent) => {
    if (!user) {
      e?.preventDefault?.();
      e?.stopPropagation?.();
      openSignIn();
      return true;
    }
    return false;
  };

  const filteredAllPlaces = useMemo(() => {
    const hasActiveFilters = Object.values(activeFilters).some((f) => f !== "");
    return allPlaces.filter((place) => {
      if (!hasActiveFilters) return true;
      const vibeData = safeParse<any>(place.vibe_data);
      if (!vibeData) return false;
      const wifiOk =
        !activeFilters.wifi || vibeData.wifi === activeFilters.wifi;
      const noiseOk =
        !activeFilters.noise || vibeData.noise === activeFilters.noise;
      const outletsOk =
        !activeFilters.outlets || vibeData.outlets === activeFilters.outlets;
      const comfortOk =
        !activeFilters.comfort || vibeData.comfort === activeFilters.comfort;
      return wifiOk && noiseOk && outletsOk && comfortOk;
    });
  }, [allPlaces, activeFilters]);

  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("welcome") === "true") {
      toast.success(
        "🎉 Welcome to Beyond My Desk! Your account is now verified.",
        {
          duration: 5000,
        }
      );
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    const requestLocationPermission = () => {
      if (!navigator.geolocation) return;
      if (!userLocation) {
        navigator.geolocation.getCurrentPosition(
          async (position) => {
            const { latitude, longitude } = position.coords;
            setUserLocation({ lat: latitude, lng: longitude });
            setHasGeolocationPermission(true);
            try {
              const response = await fetch(
                `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
              );
              if (response.ok) {
                const data = await response.json();
                if (data.results && data.results.length > 0) {
                  setCurrentLocation(data.results[0].formatted_address);
                }
              }
            } catch {}
          },
          (error) => {
            setHasGeolocationPermission(false);
            console.log(
              "Location permission denied or unavailable:",
              error.message
            );
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
        );
      }
    };
    const timer = setTimeout(requestLocationPermission, 800);
    return () => clearTimeout(timer);
  }, [userLocation]);

  useEffect(() => {
    if (user) fetchBookmarks();
  }, [user]);

  useEffect(() => {
    fetchAllPlaces();
  }, []);

  // auto-refresh after profile/spot events
  useEffect(() => {
    const onUpdate = () => fetchAllPlaces();
    window.addEventListener("profile-updated", onUpdate);
    window.addEventListener("spot-updated", onUpdate);
    return () => {
      window.removeEventListener("profile-updated", onUpdate);
      window.removeEventListener("spot-updated", onUpdate);
    };
  }, []);

  // preload NYC suggestions for guests
  useEffect(() => {
    const loadNYCDefaults = async () => {
      if (!user && !showSearchResults && len(searchResults) === 0) {
        try {
          const results = await searchPlaces("New York City");
          setSearchResults(results);
          setShowSearchResults(true);
          setIsMapView(true);
        } catch {}
      }
    };
    const timer = setTimeout(loadNYCDefaults, 1500);
    return () => clearTimeout(timer);
  }, [user, showSearchResults, searchResults]);

  const fetchBookmarks = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/me/bookmarks");
      const data = await response.json();
      if (response.ok) {
        setBookmarks(data.bookmarks || []);
      } else {
        console.error("Failed to fetch bookmarks:", data.error);
      }
    } catch (error) {
      console.error("Error fetching bookmarks:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchAllPlaces = async () => {
    try {
      const response = await fetch("/api/places/all");
      const data = await response.json();
      if (response.ok) {
        setAllPlaces(data.places || []);
      } else {
        console.error("Failed to fetch all places:", data.error);
      }
    } catch (error) {
      console.error("Error fetching all places:", error);
    }
  };

  const handleFilterChange = (
    category: (typeof filterCategories)[number]["id"],
    value: string
  ) => {
    setActiveFilters((prev) => ({ ...prev, [category]: value }));
  };

  const handleLocationSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchLocation.trim()) return;

    if (!user) {
      openSignIn();
      return;
    }

    try {
      setSearchLoading(true);
      const results = await searchPlaces(searchLocation.trim());
      setSearchResults(results);
      setShowSearchResults(true);
      setIsMapView(true);
      if (results.length === 0) {
        setShowComingSoonPopup(true);
      } else {
        toast.success(`Found ${results.length} places near ${searchLocation}`);
      }
    } catch (error) {
      console.error("Search error:", error);
      toast.error("Failed to search for places. Please try again.");
    } finally {
      setSearchLoading(false);
    }
  };

  // Live type-ahead (signed-in only)
  useEffect(() => {
    if (!user) return;
    const q = searchLocation.trim();
    if (q.length < 3) return;

    const t = setTimeout(async () => {
      try {
        const results = await searchPlaces(q);
        setSearchResults(results);
        setShowSearchResults(true);
        setIsMapView(true);
      } catch (err) {
        console.error("Live search error:", err);
      }
    }, 500);

    return () => clearTimeout(t);
  }, [searchLocation, user]);

  const calculateDistance = (
    lat1: number,
    lng1: number,
    lat2: number,
    lng2: number
  ): number => {
    const R = 3959;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLng = ((lng2 - lng1) * Math.PI) / 180;
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLng / 2) *
        Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const minutesFromMiles = (miles: number) =>
    Math.round((miles / WALK_SPEED_MPH) * 60);

  const nearbySavedPlaces = useMemo(() => {
    if (!userLocation) return [];
    return filteredAllPlaces
      .map((p) => {
        const distance = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          p.latitude,
          p.longitude
        );
        return { place: p, distance };
      })
      .filter(({ distance }) => distance <= MAX_MILES)
      .sort((a, b) => a.distance - b.distance);
  }, [filteredAllPlaces, userLocation]);

  /* ========= UNIFIED CARD UI (saved + search) ========= */
  type NormalizedPlace = {
    id: string | number;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    category: string;
    isSaved: boolean;
    vibeData?: any | null;
    original: any;
    checkIns?: number;
  };

  const toCardFromSaved = (p: Place): NormalizedPlace => ({
    id: p.id,
    name: p.name,
    address: p.address,
    latitude: p.latitude,
    longitude: p.longitude,
    category: p.category,
    isSaved: true,
    vibeData: safeParse<any>(p.vibe_data),
    original: p,
    checkIns:
      p.checkIns ??
      p.check_ins ??
      p.totalCheckIns ??
      p.todayCheckIns ??
      p.stats?.totalCheckIns ??
      p.stats?.todayCheckIns ??
      0,
  });

  const toCardFromSearch = (r: SearchResult): NormalizedPlace => ({
    id: r.place_id,
    name: r.name,
    address: r.formatted_address,
    latitude: r.geometry?.location.lat ?? 0,
    longitude: r.geometry?.location.lng ?? 0,
    category: r.types?.[0] || "establishment",
    isSaved: false,
    vibeData: null,
    original: r,
    checkIns: 0,
  });

  const WIFI_LABELS: Record<string, string> = {
    fast: "Fast",
    okay: "Okay",
    slow: "Slow",
    none: "No WiFi",
  };
  const NOISE_LABELS: Record<string, string> = {
    silent: "Quiet",
    quiet: "Quiet",
    moderate: "Moderate",
    loud: "Loud",
  };

  const vibePills = (vibeData?: any) => {
    if (!vibeData)
      return [] as Array<{ key: string; label: string; icon: React.ReactNode }>;
    const out: Array<{ key: string; label: string; icon: React.ReactNode }> =
      [];
    if (vibeData.wifi && WIFI_LABELS[vibeData.wifi]) {
      out.push({
        key: "wifi",
        label: WIFI_LABELS[vibeData.wifi],
        icon: <Wifi className="w-3.5 h-3.5" />,
      });
    }
    if (vibeData.noise && NOISE_LABELS[vibeData.noise]) {
      out.push({
        key: "noise",
        label: NOISE_LABELS[vibeData.noise],
        icon: <Volume2 className="w-3.5 h-3.5" />,
      });
    }
    return out;
  };

  const PlaceCard: React.FC<{
    item: NormalizedPlace;
    userLocation: { lat: number; lng: number } | null;
    isBookmarked: boolean;
    onToggleBookmark: (place: NormalizedPlace) => void;
    onSaveSearch?: (result: SearchResult, bookmarkOnSave?: boolean) => void;
  }> = ({
    item,
    userLocation,
    isBookmarked,
    onToggleBookmark,
    onSaveSearch,
  }) => {
    const onCardClick = () => {
      if (item.isSaved) {
        window.location.href = `/spot/${item.id}`;
      } else if (onSaveSearch) {
        onSaveSearch(item.original as SearchResult, false);
      }
    };

    const onKey = (e: React.KeyboardEvent) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onCardClick();
      }
    };

    const openDirections = (e: React.MouseEvent) => {
      e.stopPropagation();
      if (userLocation && item.latitude && item.longitude) {
        const mapsUrl = `https://www.google.com/maps/dir/${userLocation.lat},${userLocation.lng}/${item.latitude},${item.longitude}`;
        const miles = calculateDistance(
          userLocation.lat,
          userLocation.lng,
          item.latitude,
          item.longitude
        );
        window.open(mapsUrl, "_blank");
        toast.success(`${item.name} is ${miles.toFixed(1)} miles away`);
      } else {
        toast.error("Please enable location access to see distance");
      }
    };

    const mins =
      userLocation && item.latitude && item.longitude
        ? minutesFromMiles(
            calculateDistance(
              userLocation.lat,
              userLocation.lng,
              item.latitude,
              item.longitude
            )
          )
        : null;
    const pills = vibePills(item.vibeData);
    const checkins = item.checkIns ?? 0;

    const cardBasis = {
      flex: "0 0 calc(100% / 2.5 - 12px)",
    } as React.CSSProperties;

    return (
      <div
        className="flex-shrink-0 w-[88%] sm:w-[70%] md:w-auto scroll-ml-4"
        style={cardBasis}
      >
        <div
          className="relative flex items-center h-28 rounded-2xl border border-border bg-card text-card-foreground shadow-sm hover:shadow-md transition-shadow cursor-pointer"
          role="link"
          tabIndex={0}
          aria-label={`View details for ${item.name}`}
          onClick={onCardClick}
          onKeyDown={onKey}
        >
          {/* Main content */}
          <div className="p-3 pr-16 flex-1 flex flex-col justify-between">
            <div>
              <h3 className="text-[1rem] font-bold leading-tight truncate">
                {item.name}
              </h3>
              <div className="mt-1 text-xs flex items-center gap-3 text-muted-foreground">
                {typeof mins === "number" && <span>{mins} min walk</span>}
                <span className="inline-flex items-center gap-1">
                  <CheckCircle className="w-3.5 h-3.5 text-sky-500" />
                  <span className="font-semibold text-foreground">
                    {checkins}
                  </span>
                </span>
              </div>
            </div>

            {!!pills.length && (
              <div className="mt-2 flex flex-wrap gap-2">
                {pills.map((p) => (
                  <span
                    key={p.key}
                    className="inline-flex items-center gap-1 rounded-full px-3 py-1 bg-orange-200 font-bold text-[11px] shadow-sm"
                  >
                    {p.icon}
                    {p.label}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Action capsule */}
          <div className="absolute right-2 top-1/2 -translate-y-1/2 bg-muted/80 backdrop-blur-sm border border-border rounded-xl p-1 flex flex-col gap-1">
            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-white"
              title="Get directions"
              onClick={openDirections}
            >
              <MapPin className="w-4 h-4" />
            </Button>

            <Button
              variant="outline"
              size="icon"
              className="h-8 w-8 bg-white"
              title={
                item.isSaved
                  ? isBookmarked
                    ? "Remove bookmark"
                    : "Save to 'Want to Go'"
                  : "Save & bookmark"
              }
              onClick={(e) => {
                e.stopPropagation();
                if (item.isSaved) {
                  onToggleBookmark(item);
                } else if (onSaveSearch) {
                  onSaveSearch(item.original as SearchResult, true);
                }
              }}
            >
              <Bookmark
                className={`w-4 h-4 ${
                  item.isSaved && isBookmarked
                    ? "fill-primary text-primary"
                    : "text-muted-foreground"
                }`}
              />
            </Button>
          </div>
        </div>
      </div>
    );
  };
  /* ========= /UNIFIED CARD UI ========= */

  const toggleBookmarkSavedPlace = async (
    placeId: string | number,
    isCurrentlyBookmarked: boolean
  ) => {
    if (!user) {
      openSignIn();
      return;
    }
    try {
      if (isCurrentlyBookmarked) {
        const res = await fetch(`/api/me/bookmarks?place_id=${placeId}`, {
          method: "DELETE",
        });
        if (res.ok) {
          toast.success("Removed from Want to Go");
          fetchBookmarks();
        } else {
          const j = await res.json().catch(() => ({}));
          toast.error(j?.error || "Failed to remove bookmark");
        }
      } else {
        const res = await fetch(`/api/me/bookmarks`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ place_id: placeId }),
        });
        if (res.ok) {
          toast.success("Saved to Want to Go");
          fetchBookmarks();
        } else {
          const j = await res.json().catch(() => ({}));
          toast.error(j?.error || "Failed to save bookmark");
        }
      }
    } catch (e) {
      console.error("toggleBookmark error:", e);
      toast.error("Something went wrong");
    }
  };

  const getCurrentLocation = () => {
    if (!navigator.geolocation) return;
    setIsGettingLocation(true);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        setHasGeolocationPermission(true);
        try {
          const response = await fetch(
            `https://maps.googleapis.com/maps/api/geocode/json?latlng=${latitude},${longitude}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
          );
          if (response.ok) {
            const data = await response.json();
            if (data.results && data.results.length > 0) {
              const address = data.results[0].formatted_address;
              setCurrentLocation(address);
              setSearchLocation(address);
              setUserLocation({ lat: latitude, lng: longitude });
              toast.success(`Location found: ${address}`);
            } else {
              throw new Error("No address found");
            }
          } else {
            throw new Error("Geocoding failed");
          }
        } catch (error) {
          const fallbackAddress = `${latitude.toFixed(4)}, ${longitude.toFixed(
            4
          )}`;
          setCurrentLocation(fallbackAddress);
          setSearchLocation(fallbackAddress);
          setUserLocation({ lat: latitude, lng: longitude });
          toast.success(`Location found: ${fallbackAddress}`);
        }
        setIsGettingLocation(false);
      },
      (error) => {
        setIsGettingLocation(false);
        setHasGeolocationPermission(false);
        let errorMessage = "Unable to get your location.";
        switch (error.code) {
          case error.PERMISSION_DENIED:
            errorMessage =
              "Location access denied. Please enable location permissions.";
            break;
          case error.POSITION_UNAVAILABLE:
            errorMessage = "Location information is unavailable.";
            break;
          case error.TIMEOUT:
            errorMessage = "Location request timed out.";
            break;
        }
        toast.error(errorMessage);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 300000 }
    );
  };

  const handleAddPlace = async (
    place: SearchResult,
    shouldBookmark = false
  ) => {
    if (!user) {
      toast.error("Please sign in to add places");
      openSignIn();
      return;
    }
    setBookmarkAfterAdd(!!shouldBookmark);
    setSelectedPlace(place);
    setLoadingDetails(true);
    try {
      const details = await getPlaceDetails(place.place_id);
      setPlaceDetails(details);
    } catch (error) {
      console.error("Error getting place details:", error);
      toast.error("Failed to get place details. Please try again.");
      setSelectedPlace(null);
      setBookmarkAfterAdd(false);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleConfirmAddPlace = async () => {
    if (!selectedPlace || !placeDetails || !user) return;
    try {
      const response = await fetch("/api/places", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: placeDetails.name,
          address: placeDetails.formatted_address,
          latitude: placeDetails.geometry.location.lat,
          longitude: placeDetails.geometry.location.lng,
          placeId: placeDetails.place_id,
          category: placeDetails.types?.[0] || "establishment",
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        toast.error(data?.error || "Failed to add place");
        return;
      }

      toast.success(`${placeDetails.name} saved to your spots!`);
      const newPlaceId = data?.place?.id ?? data?.id ?? data?.data?.id ?? null;

      if (bookmarkAfterAdd) {
        try {
          const pid =
            newPlaceId ??
            (() => {
              const byName = (allPlaces || []).find(
                (p) =>
                  p.name === placeDetails.name &&
                  p.address === placeDetails.formatted_address
              );
              return byName?.id;
            })();
          if (pid) {
            const bRes = await fetch("/api/me/bookmarks", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ place_id: pid }),
            });
            if (bRes.ok) {
              toast.success("Bookmarked!");
              fetchBookmarks();
            }
          }
        } catch (e) {
          console.error("Bookmark after add failed:", e);
        } finally {
          setBookmarkAfterAdd(false);
        }
      }

      fetchAllPlaces();
      setSearchResults((prev) =>
        prev.filter((p) => p.place_id !== selectedPlace.place_id)
      );
      setSelectedPlace(null);
      setPlaceDetails(null);
    } catch (error) {
      console.error("Error adding place:", error);
      toast.error("Failed to add place. Please try again.");
    }
  };

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <header className="text-center mb-6">
          <h1 className="text-5xl md:text-6xl font-bold mb-2">
            Beyond My Desk
          </h1>
          <p className="text-lg">
            Find your next favorite spot to work or study.
          </p>
        </header>

        {/* ===== STICKY SEARCH BAR ===== */}
        <div className="sticky top-0 z-40 -mx-4 px-4 py-3 bg-background/95 supports-[backdrop-filter]:bg-background/80 backdrop-blur border-b">
          <form onSubmit={handleLocationSearch} className="relative">
            <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              placeholder="Enter an address to get sh't done..."
              className="w-full pl-12 pr-32 py-6 text-base rounded-full bg-card border-2 border-border focus:ring-primary cursor-text"
              value={searchLocation}
              readOnly={!user}
              aria-disabled={!user}
              onChange={(e) => {
                if (!user) return;
                setSearchLocation(e.target.value);
              }}
              onMouseDown={(e) => {
                if (requireAuth(e)) e.preventDefault();
              }}
              onClick={(e) => {
                if (requireAuth(e)) (e.target as HTMLInputElement).blur();
              }}
              onFocus={(e) => {
                if (requireAuth(e)) (e.target as HTMLInputElement).blur();
              }}
              onKeyDown={(e) => {
                if (!user) {
                  e.preventDefault();
                  requireAuth(e);
                }
              }}
            />
            <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
              {user && (
                <Button
                  type="button"
                  onClick={getCurrentLocation}
                  disabled={isGettingLocation}
                  className="rounded-full h-10 w-10 p-0 bg-blue-500 hover:bg-blue-600 text-white border-0"
                  title="Use current location"
                >
                  <Locate
                    className={`h-4 w-4 ${
                      isGettingLocation ? "animate-pulse" : ""
                    }`}
                  />
                </Button>
              )}
            </div>
          </form>

          {/* Filters + View Toggle */}
          <div className="flex items-center justify-between mt-3 gap-4">
            <div className="flex-1 overflow-x-auto scrollbar-hide">
              <div className="flex items-center gap-2 min-w-max pb-1">
                {filterCategories.map((category) => (
                  <DropdownMenu key={category.id}>
                    <DropdownMenuTrigger asChild>
                      <Button
                        variant={
                          activeFilters[category.id] ? "secondary" : "outline"
                        }
                        className="rounded-full bg-card hover:bg-muted/50 transition-all duration-200 flex-shrink-0"
                      >
                        <category.icon className="mr-2 h-4 w-4" />
                        {category.label}
                        <ChevronDown className="ml-2 h-3 w-3 opacity-60" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-64 font-handwritten">
                      <DropdownMenuLabel className="text-base">{`Filter by ${category.label}`}</DropdownMenuLabel>
                      <DropdownMenuSeparator />
                      <DropdownMenuRadioGroup
                        value={
                          activeFilters[
                            category.id as keyof typeof activeFilters
                          ]
                        }
                        onValueChange={(value) => {
                          handleFilterChange(category.id, value);
                        }}
                      >
                        {category.options.map((option) => (
                          <DropdownMenuRadioItem
                            key={option.value}
                            value={option.value}
                            className="text-base cursor-pointer"
                          >
                            {option.label}
                          </DropdownMenuRadioItem>
                        ))}
                      </DropdownMenuRadioGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-1 bg-muted p-1 rounded-xl flex-shrink-0">
              <Button
                variant={isMapView ? "default" : "ghost"}
                size="sm"
                onClick={user ? () => setIsMapView(true) : openSignIn}
                className="rounded-lg flex items-center gap-2"
                aria-pressed={isMapView}
              >
                <MapIcon className="h-4 w-4" />
                <span className="hidden sm:inline">Map</span>
              </Button>
              <Button
                variant={!isMapView ? "default" : "ghost"}
                size="sm"
                onClick={user ? () => setIsMapView(false) : openSignIn}
                className="rounded-lg flex items-center gap-2"
                aria-pressed={!isMapView}
              >
                <List className="h-4 w-4" />
                <span className="hidden sm:inline">List</span>
              </Button>
            </div>
          </div>
        </div>
        {/* ===== /STICKY SEARCH BAR ===== */}

        {currentLocation && (
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground">
              📍 Current location:{" "}
              <span className="font-bold">{currentLocation}</span>
            </p>
          </div>
        )}

        <div>
          {isMapView ? (
            <div className="relative w-full h-[70vh] min-h-[500px] max-h-[800px] rounded-2xl border-2 border-border shadow-lg overflow-hidden">
              {!user && (
                <div
                  className="absolute inset-0 z-20 bg-background/20 backdrop-blur-sm"
                  onClick={openSignIn}
                  role="button"
                  aria-label="Sign in to explore places"
                  tabIndex={0}
                  onKeyDown={(e) =>
                    e.key === "Enter" || e.key === " " ? openSignIn() : null
                  }
                >
                  <div className="absolute top-0 left-0 right-0 z-30">
                    <div className="bg-background/95 backdrop-blur-sm border-b px-4 py-2">
                      <div className="flex items-center justify-center gap-2">
                        <Lock className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">
                          Sign in to explore places
                        </span>
                        <div className="flex items-center gap-1 ml-2">
                          <Button
                            onClick={(e) => {
                              e.stopPropagation();
                              openSignIn();
                            }}
                            size="sm"
                          >
                            Sign in
                          </Button>
                          <span className="text-sm text-muted-foreground">
                            /
                          </span>
                          <Button
                            onClick={(e) => {
                              e.stopPropagation();
                              openSignUp();
                            }}
                            size="sm"
                            variant="outline"
                          >
                            Sign up
                          </Button>
                        </div>
                      </div>
                    </div>
                  </div>

                  <ExplainerCards />
                </div>
              )}

              <GoogleMap
                key={`filtered-places-${
                  filteredAllPlaces.length
                }-${JSON.stringify(activeFilters)}`}
                places={filteredAllPlaces.map((place) => ({
                  id: place.id,
                  name: place.name,
                  address: place.address,
                  latitude: place.latitude,
                  longitude: place.longitude,
                  category: place.category,
                  vibe_data: safeParse(place.vibe_data) || undefined,
                }))}
                // ✅ ALWAYS pass an array (never undefined)
                searchResults={showSearchResults ? searchResults : []}
                userLocation={userLocation || undefined}
                className="w-full h-full"
                onPlaceClick={(place) => {
                  console.log("Clicked on place:", place.name);
                }}
              />

              {/* Unified card scroller */}
              <div className="absolute bottom-0 left-0 right-0 z-10 w-full bg-gradient-to-t from-background/80 via-background/50 to-transparent pointer-events-none">
                <div className="flex overflow-x-auto space-x-3 p-2 scrollbar-hide pointer-events-auto">
                  {(() => {
                    const cards: NormalizedPlace[] = showSearchResults
                      ? arr(searchResults).map(toCardFromSearch)
                      : arr(filteredAllPlaces).map(toCardFromSaved);

                    if (cards.length === 0) {
                      return (
                        <div className="w-full text-center py-4">
                          <p className="text-muted-foreground">
                            {showSearchResults
                              ? "No places found. Try a different search term."
                              : Object.values(activeFilters).some(
                                  (f) => f !== ""
                                )
                              ? "No spots match your current filters."
                              : "No spots added yet. Be the first to add a place!"}
                          </p>
                        </div>
                      );
                    }

                    return cards.map((item) => (
                      <PlaceCard
                        key={`${item.isSaved ? "saved" : "search"}-${item.id}`}
                        item={item}
                        userLocation={userLocation}
                        isBookmarked={
                          item.isSaved ? bookmarkMap.has(item.id) : false
                        }
                        onToggleBookmark={(pl) =>
                          toggleBookmarkSavedPlace(
                            pl.id,
                            bookmarkMap.has(pl.id)
                          )
                        }
                        onSaveSearch={(r, bookmarkOnSave) =>
                          handleAddPlace(r, !!bookmarkOnSave)
                        }
                      />
                    ));
                  })()}
                </div>
              </div>
            </div>
          ) : (
            <>
              <h2 className="text-2xl font-bold mb-2">Spots Nearby</h2>
              <p className="text-sm text-muted-foreground mb-4">
                Showing spots within ~20 minutes walk
              </p>

              {!userLocation ? (
                <div className="max-w-2xl mx-auto">
                  <Card>
                    <CardContent className="p-6 text-center">
                      <div className="flex items-center justify-center gap-2 mb-3">
                        <Locate className="w-5 h-5" />
                        <span className="font-medium">
                          Turn on location to see nearby spots
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4">
                        We’ll show places within a 20-minute walk once we have
                        your location.
                      </p>
                      <Button
                        onClick={getCurrentLocation}
                        disabled={isGettingLocation}
                        className="rounded-full"
                      >
                        {isGettingLocation
                          ? "Finding your location…"
                          : "Use current location"}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <div className="space-y-4 mt-4 max-w-2xl mx-auto">
                  {nearbySavedPlaces.length > 0 ? (
                    nearbySavedPlaces.map(({ place, distance }) => {
                      const vibeData = safeParse<any>(place.vibe_data);
                      const mins = minutesFromMiles(distance);
                      const isBm = bookmarkMap.has(place.id);

                      const checkins =
                        place.checkIns ??
                        place.check_ins ??
                        place.totalCheckIns ??
                        place.todayCheckIns ??
                        place.stats?.totalCheckIns ??
                        place.stats?.todayCheckIns ??
                        0;

                      return (
                        <div
                          key={place.id}
                          className="bg-card rounded-xl border-2 border-border shadow-md p-4 cursor-pointer"
                          onClick={() =>
                            (window.location.href = `/spot/${place.id}`)
                          }
                        >
                          <div className="flex items-start gap-3">
                            <div className="w-16 h-16 bg-muted rounded-lg flex items-center justify-center">
                              <MapPin className="w-8 h-8 text-muted-foreground" />
                            </div>
                            <div className="flex-1">
                              <h3 className="font-bold text-lg mb-1">
                                {place.name}
                              </h3>
                              <p className="text-sm text-muted-foreground mb-2">
                                {place.address}
                              </p>
                              <div className="flex items-center gap-3 mb-2 flex-wrap text-xs">
                                <span className="bg-primary/10 text-primary px-2 py-1 rounded-full">
                                  {place.category}
                                </span>
                                <span className="text-blue-600 font-medium">
                                  📍 {distance.toFixed(1)} miles • ~{mins} min
                                  walk
                                </span>

                                <span className="inline-flex items-center gap-1 text-foreground">
                                  <CheckCircle className="w-3.5 h-3.5 text-sky-500" />
                                  <span className="font-semibold">
                                    {checkins}
                                  </span>
                                </span>

                                {place.created_at && (
                                  <span className="text-muted-foreground">
                                    Added{" "}
                                    {new Date(
                                      place.created_at
                                    ).toLocaleDateString()}
                                  </span>
                                )}
                                {place.profiles?.full_name && (
                                  <span className="text-muted-foreground">
                                    by {place.profiles.full_name}
                                  </span>
                                )}
                              </div>
                              {vibeData && (
                                <div className="mt-2 p-2 bg-green-50 border border-green-200 rounded-lg">
                                  <div className="flex flex-wrap items-center gap-2 text-xs">
                                    {vibeData.workability_rating && (
                                      <span className="text-green-700 font-medium">
                                        ⭐ {vibeData.workability_rating}/5
                                        workability
                                      </span>
                                    )}
                                    {vibeData.wifi && (
                                      <span className="text-green-600">
                                        {vibeData.wifi === "fast"
                                          ? "Fast WiFi"
                                          : vibeData.wifi === "okay"
                                          ? "Decent WiFi"
                                          : "Poor WiFi"}
                                      </span>
                                    )}
                                    {vibeData.noise && (
                                      <span className="text-green-600">
                                        {vibeData.noise === "silent"
                                          ? "Quiet"
                                          : vibeData.noise === "quiet"
                                          ? "Low noise"
                                          : vibeData.noise === "moderate"
                                          ? "Moderate noise"
                                          : "Loud"}
                                      </span>
                                    )}
                                    {vibeData.comfort && (
                                      <span className="text-green-600">
                                        {vibeData.comfort === "comfortable"
                                          ? "Comfortable"
                                          : "Basic seating"}
                                      </span>
                                    )}
                                  </div>
                                </div>
                              )}
                            </div>
                            <div className="flex flex-col gap-2">
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  window.location.href = `/spot/${place.id}`;
                                }}
                              >
                                View Reviews
                              </Button>
                              <Button
                                size="icon"
                                variant="outline"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleBookmarkSavedPlace(place.id, isBm);
                                }}
                                title={
                                  isBm
                                    ? "Remove bookmark"
                                    : "Save to 'Want to Go'"
                                }
                              >
                                <Bookmark
                                  className={`w-4 h-4 ${
                                    isBm ? "fill-primary text-primary" : ""
                                  }`}
                                />
                              </Button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <MapPin className="w-8 h-8 text-muted-foreground" />
                      </div>
                      {Object.values(activeFilters).some(
                        (filter) => filter !== ""
                      ) ? (
                        <>
                          <h3 className="text-lg font-semibold mb-2">
                            No spots match your filters within 20 minutes
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            Try adjusting your filters or expanding your search
                            radius.
                          </p>
                          <Button
                            onClick={() =>
                              setActiveFilters({
                                wifi: "",
                                noise: "",
                                outlets: "",
                                comfort: "",
                              })
                            }
                          >
                            Clear Filters
                          </Button>
                        </>
                      ) : (
                        <>
                          <h3 className="text-lg font-semibold mb-2">
                            No spots within a 20-minute walk
                          </h3>
                          <p className="text-muted-foreground mb-4">
                            Try moving closer, widening your radius, or
                            exploring the map.
                          </p>
                          <Button onClick={() => setIsMapView(true)}>
                            <MapIcon className="w-4 h-4 mr-2" />
                            Explore Map
                          </Button>
                        </>
                      )}
                    </div>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>

      {/* Place Details Modal */}
      <Dialog
        open={!!selectedPlace}
        onOpenChange={() => {
          setSelectedPlace(null);
          setPlaceDetails(null);
          setBookmarkAfterAdd(false);
        }}
      >
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <Building className="w-6 h-6" /> Is this the place?
            </DialogTitle>
          </DialogHeader>

          {loadingDetails ? (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <span className="ml-2">Loading place details...</span>
            </div>
          ) : placeDetails ? (
            <div className="space-y-4">
              <div>
                <h3 className="text-3xl font-bold">{placeDetails.name}</h3>
                <p className="text-lg text-muted-foreground flex items-center gap-2 mt-1">
                  <MapPin className="w-5 h-5" />{" "}
                  {placeDetails.formatted_address}
                </p>
              </div>

              <div className="flex items-center gap-4">
                {typeof placeDetails.rating === "number" && (
                  <div className="flex items-center gap-1">
                    <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">
                      {placeDetails.rating.toFixed(1)}
                    </span>
                  </div>
                )}
                {placeDetails.opening_hours && (
                  <div className="flex items-center gap-1">
                    <Clock className="w-5 h-5" />
                    <span
                      className={
                        placeDetails.opening_hours.open_now
                          ? "text-green-600"
                          : "text-red-600"
                      }
                    >
                      {placeDetails.opening_hours.open_now ? "Open" : "Closed"}
                    </span>
                  </div>
                )}
                {placeDetails.formatted_phone_number && (
                  <div className="flex items-center gap-1">
                    <Phone className="w-5 h-5" />
                    <span className="text-sm">
                      {placeDetails.formatted_phone_number}
                    </span>
                  </div>
                )}
                {placeDetails.website && (
                  <div className="flex items-center gap-1">
                    <Globe className="w-5 h-5" />
                    <a
                      href={placeDetails.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-blue-600 hover:underline"
                    >
                      Website
                    </a>
                  </div>
                )}
              </div>
            </div>
          ) : null}

          <div className="flex justify-end gap-2 pt-4">
            <Button
              variant="ghost"
              onClick={() => {
                setSelectedPlace(null);
                setPlaceDetails(null);
                setBookmarkAfterAdd(false);
              }}
            >
              Cancel
            </Button>
            <Button onClick={handleConfirmAddPlace} disabled={!placeDetails}>
              <Bookmark className="w-4 h-4 mr-2" />
              Yes, Save{bookmarkAfterAdd ? " & Bookmark" : ""}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Coming Soon Popup */}
      <Dialog open={showComingSoonPopup} onOpenChange={setShowComingSoonPopup}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl flex items-center gap-2">
              <MapPin className="w-6 h-6" /> Coming Soon!
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold mb-2">We're expanding!</h3>
              <p className="text-muted-foreground">
                Currently, we only support New York City. We're working hard to
                bring Beyond My Desk to more cities soon!
              </p>
            </div>

            <div className="bg-muted/50 rounded-lg p-4">
              <h4 className="font-medium mb-2">Available Cities:</h4>
              <div className="flex items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>New York City</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button
              variant="outline"
              onClick={async () => {
                setShowComingSoonPopup(false);
                setSearchLocation("New York City");
                setIsMapView(true);
                try {
                  const results = await searchPlaces("New York City");
                  setSearchResults(results);
                  setShowSearchResults(true);
                  if (results.length > 0) {
                    toast.success(`Found ${results.length} places in NYC!`);
                  }
                } catch (error) {
                  console.error("Error searching NYC:", error);
                  toast.error("Failed to load NYC places. Please try again.");
                }
              }}
            >
              Try NYC
            </Button>
            <Button onClick={() => setShowComingSoonPopup(false)}>
              Got it
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
