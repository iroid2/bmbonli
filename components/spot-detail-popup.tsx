// "use client"

// import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
// import { Card, CardContent } from "@/components/ui/card"
// import { Badge } from "@/components/ui/badge"
// import { MapPin, Calendar, User, Star, CheckCircle } from "lucide-react"
// import { useRouter } from "next/navigation"
// import { useState, useEffect } from "react"
// import { toast } from "sonner"

// interface SpotDetail {
//   id: string
//   name: string
//   address: string
//   category?: string
//   created_at: string
// }

// interface SpotDetailPopupProps {
//   isOpen: boolean
//   onClose: () => void
//   spot: SpotDetail | null
// }

// export function SpotDetailPopup({ isOpen, onClose, spot }: SpotDetailPopupProps) {
//   const router = useRouter()
//   const [checkInCount, setCheckInCount] = useState(0)
//   const [isCheckingIn, setIsCheckingIn] = useState(false)

//   // Load check-in count when popup opens
//   useEffect(() => {
//     if (isOpen && spot) {
//       const loadCheckInCount = async () => {
//         try {
//           const response = await fetch(`/api/check-ins?place_id=${spot.id}`)
//           if (response.ok) {
//             const data = await response.json()
//             setCheckInCount(data.checkInCount)
//           }
//         } catch (error) {
//           console.error('Error loading check-in count:', error)
//         }
//       }
//       loadCheckInCount()
//     }
//   }, [isOpen, spot])

//   if (!spot) return null

//   const formatDate = (dateString: string) => {
//     return new Date(dateString).toLocaleDateString('en-US', {
//       year: 'numeric',
//       month: 'long',
//       day: 'numeric',
//       hour: '2-digit',
//       minute: '2-digit'
//     })
//   }

//   const handleCheckIn = async () => {
//     setIsCheckingIn(true)
//     try {
//       const response = await fetch('/api/check-ins', {
//         method: 'POST',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           place_id: spot.id,
//         }),
//       })

//       if (response.ok) {
//         const data = await response.json()
//         setCheckInCount(data.checkInCount)
//         toast.success(`Checked in to ${spot.name}!`)
//       } else {
//         const error = await response.json()
//         toast.error(error.error || 'Failed to check in. Please try again.')
//       }
//     } catch (error) {
//       console.error('Check-in error:', error)
//       toast.error('Failed to check in. Please try again.')
//     } finally {
//       setIsCheckingIn(false)
//     }
//   }

//   const handleViewOnMap = () => {
//     // Navigate to home page
//     router.push('/')
//     onClose()
//   }

//   const getCategoryLabel = (category?: string) => {
//     if (!category) return 'General'
//     return category.charAt(0).toUpperCase() + category.slice(1).replace('_', ' ')
//   }

//   return (
//     <Dialog open={isOpen} onOpenChange={onClose}>
//       <DialogContent className="max-w-2xl">
//         <DialogHeader>
//           <DialogTitle className="text-2xl font-handwritten">
//             Spot Details
//           </DialogTitle>
//         </DialogHeader>

//         <div className="space-y-6">
//           {/* Spot Information */}
//           <Card>
//             <CardContent className="p-6">
//               <div className="space-y-4">
//                 <div className="flex items-start gap-3">
//                   <MapPin className="w-6 h-6 text-primary mt-1" />
//                   <div className="flex-1">
//                     <h3 className="font-semibold text-xl mb-2">{spot.name}</h3>
//                     <p className="text-muted-foreground mb-3">{spot.address}</p>
//                     {spot.category && (
//                       <Badge variant="outline" className="mb-3">
//                         {getCategoryLabel(spot.category)}
//                       </Badge>
//                     )}
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-2 text-green-600">
//                   <CheckCircle className="w-5 h-5" />
//                   <span className="font-medium">Added to your favorites</span>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Stats */}
//           <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//             <Card>
//               <CardContent className="p-4 text-center">
//                 <div className="flex items-center justify-center gap-2 mb-2">
//                   <Star className="w-5 h-5 text-yellow-500" />
//                   <span className="font-semibold">Average Rating</span>
//                 </div>
//                 <p className="text-2xl font-bold text-muted-foreground">-</p>
//                 <p className="text-sm text-muted-foreground">No ratings yet</p>
//               </CardContent>
//             </Card>

//             <Card>
//               <CardContent className="p-4 text-center">
//                 <div className="flex items-center justify-center gap-2 mb-2">
//                   <CheckCircle className="w-5 h-5 text-blue-500" />
//                   <span className="font-semibold">Check-ins</span>
//                 </div>
//                 <p className="text-2xl font-bold text-muted-foreground">{checkInCount}</p>
//                 <p className="text-sm text-muted-foreground">
//                   {checkInCount === 0 ? 'No check-ins yet' : `${checkInCount} check-in${checkInCount === 1 ? '' : 's'}`}
//                 </p>
//               </CardContent>
//             </Card>
//           </div>

//           {/* Metadata */}
//           <Card>
//             <CardContent className="p-4">
//               <div className="space-y-2 text-sm text-muted-foreground">
//                 <div className="flex items-center gap-2">
//                   <Calendar className="w-4 h-4" />
//                   <span>Added to favorites on {formatDate(spot.created_at)}</span>
//                 </div>
//                 <div className="flex items-center gap-2">
//                   <User className="w-4 h-4" />
//                   <span>Discovered by you</span>
//                 </div>
//               </div>
//             </CardContent>
//           </Card>

//           {/* Actions */}
//           <div className="flex gap-3 pt-4">
//             <button
//               className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
//               onClick={handleViewOnMap}
//             >
//               View on Map
//             </button>
//             <button
//               className="flex-1 border border-border px-4 py-2 rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
//               onClick={handleCheckIn}
//               disabled={isCheckingIn}
//             >
//               {isCheckingIn ? 'Checking In...' : 'Check In'}
//             </button>
//           </div>
//         </div>
//       </DialogContent>
//     </Dialog>
//   )
// }

"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  MapPin,
  Calendar,
  User,
  Star,
  CheckCircle,
  ImageIcon,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { getPlaceDetails } from "@/lib/google-places";

type SpotDetail = {
  id: string;
  name: string;
  address: string;
  category?: string;
  created_at: string;
};

type FullPlace = SpotDetail & {
  place_id?: string | null;
  vibe_data?: string | null; // JSON string
  photos?: { url: string }[]; // optional if you store your own uploads
};

interface SpotDetailPopupProps {
  isOpen: boolean;
  onClose: () => void;
  spot: SpotDetail | null;
}

export function SpotDetailPopup({
  isOpen,
  onClose,
  spot,
}: SpotDetailPopupProps) {
  const router = useRouter();
  const [checkInCount, setCheckInCount] = useState(0);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [loading, setLoading] = useState(false);
  const [full, setFull] = useState<FullPlace | null>(null);
  const [gmPhotos, setGmPhotos] = useState<string[]>([]);

  // hydrate full place + check-ins when opened
  useEffect(() => {
    if (!isOpen || !spot) return;

    let cancelled = false;
    (async () => {
      setLoading(true);
      try {
        // 1) load full place (includes vibe_data, place_id, etc.)
        const res = await fetch(`/api/places/${spot.id}`);
        const j = await res.json();
        if (!cancelled) {
          if (res.ok) {
            setFull(j.place as FullPlace);
          } else {
            console.error(j?.error);
            setFull({ ...spot, place_id: null, vibe_data: null });
          }
        }

        // 2) load check-in count
        try {
          const r2 = await fetch(`/api/check-ins?place_id=${spot.id}`);
          if (r2.ok) {
            const d2 = await r2.json();
            if (!cancelled) setCheckInCount(d2.checkInCount ?? 0);
          }
        } catch (e) {
          console.error("check-in count failed", e);
        }
      } catch (e) {
        console.error("load place failed", e);
        if (!cancelled) setFull({ ...spot, place_id: null, vibe_data: null });
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [isOpen, spot]);

  // pull up to 3 Google photos if place_id present
  useEffect(() => {
    if (!full?.place_id) {
      setGmPhotos([]);
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        const details = await getPlaceDetails(full.place_id as string);
        const urls =
          (details?.photos || [])
            .slice(0, 3)
            .map(
              (p: any) =>
                `https://maps.googleapis.com/maps/api/place/photo?maxwidth=400&photo_reference=${p.photo_reference}&key=${process.env.NEXT_PUBLIC_GOOGLE_PLACES_API_KEY}`
            ) || [];
        if (!cancelled) setGmPhotos(urls);
      } catch (e) {
        console.error("google photos failed", e);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [full?.place_id]);

  const vibe = useMemo(() => {
    if (!full?.vibe_data) return null;
    try {
      return JSON.parse(full.vibe_data);
    } catch {
      return null;
    }
  }, [full?.vibe_data]);

  if (!spot) return null;

  const formatDate = (dateString: string) =>
    new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });

  const handleCheckIn = async () => {
    setIsCheckingIn(true);
    try {
      const response = await fetch("/api/check-ins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ place_id: spot.id }),
      });
      if (response.ok) {
        const data = await response.json();
        setCheckInCount(data.checkInCount);
        toast.success(`Checked in to ${spot.name}!`);
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to check in. Please try again.");
      }
    } catch (error) {
      console.error("Check-in error:", error);
      toast.error("Failed to check in. Please try again.");
    } finally {
      setIsCheckingIn(false);
    }
  };

  const handleViewOnMap = () => {
    router.push("/");
    onClose();
  };

  const getCategoryLabel = (category?: string) => {
    if (!category) return "General";
    return (
      category.charAt(0).toUpperCase() + category.slice(1).replace("_", " ")
    );
  };

  const photoSources: string[] = (
    gmPhotos.length
      ? gmPhotos
      : (full?.photos || []).slice(0, 3).map((p) => p.url)
  ).filter(Boolean);

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle className="text-2xl font-handwritten">
            Spot Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Top: name, address & category + “added” banner */}
          <Card>
            <CardContent className="p-6">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-primary mt-1" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-xl mb-2 truncate">
                      {full?.name ?? spot.name}
                    </h3>
                    <p className="text-muted-foreground mb-3 truncate">
                      {full?.address ?? spot.address}
                    </p>
                    {(full?.category || spot.category) && (
                      <Badge variant="outline" className="mb-3">
                        {getCategoryLabel(full?.category ?? spot.category)}
                      </Badge>
                    )}

                    {/* Amenity badges under the labels */}
                    <div className="flex flex-wrap gap-2">
                      {vibe?.wifi && (
                        <Badge variant="secondary">WiFi: {vibe.wifi}</Badge>
                      )}
                      {vibe?.outlets && (
                        <Badge variant="secondary">
                          Outlets: {vibe.outlets}
                        </Badge>
                      )}
                      {vibe?.noise && (
                        <Badge variant="secondary">Noise: {vibe.noise}</Badge>
                      )}
                      {vibe?.comfort && (
                        <Badge variant="secondary">
                          Comfort: {vibe.comfort}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 text-green-600">
                  <CheckCircle className="w-5 h-5" />
                  <span className="font-medium">Added to your favorites</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Middle row: Photos (small + scrollable) ⟷ Today’s Vibe */}
          <div className="grid md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <ImageIcon className="w-4 h-4 text-muted-foreground" />
                  <span className="font-semibold">Photos</span>
                </div>

                {loading ? (
                  <div className="flex items-center justify-center h-[160px]">
                    <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
                  </div>
                ) : photoSources.length > 0 ? (
                  <div className="flex gap-2 overflow-x-auto pb-2 snap-x snap-mandatory">
                    {photoSources.map((src, i) => (
                      <Image
                        key={i}
                        src={src}
                        alt={`photo ${i + 1}`}
                        width={220}
                        height={160}
                        className="rounded-lg object-cover flex-none w-[220px] h-[160px] snap-start"
                      />
                    ))}
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground">
                    No photos yet.
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  <span className="font-semibold">Today’s Vibe</span>
                </div>
                <div className="rounded-md border p-3">
                  {vibe ? (
                    <ul className="text-sm space-y-1">
                      <li>
                        <strong>Workability:</strong>{" "}
                        {vibe.workability_rating
                          ? `${vibe.workability_rating}/5`
                          : "—"}
                      </li>
                      <li>
                        <strong>WiFi:</strong> {vibe.wifi ?? "—"}
                      </li>
                      <li>
                        <strong>Noise:</strong> {vibe.noise ?? "—"}
                      </li>
                      <li>
                        <strong>Outlets:</strong> {vibe.outlets ?? "—"}
                      </li>
                      <li>
                        <strong>Comfort:</strong> {vibe.comfort ?? "—"}
                      </li>
                    </ul>
                  ) : (
                    <div className="text-sm text-muted-foreground">
                      No vibe check yet.
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Star className="w-5 h-5 text-yellow-500" />
                  <span className="font-semibold">Average Rating</span>
                </div>
                <p className="text-2xl font-bold text-muted-foreground">-</p>
                <p className="text-sm text-muted-foreground">No ratings yet</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <CheckCircle className="w-5 h-5 text-blue-500" />
                  <span className="font-semibold">Check-ins</span>
                </div>
                <p className="text-2xl font-bold text-muted-foreground">
                  {checkInCount}
                </p>
                <p className="text-sm text-muted-foreground">
                  {checkInCount === 0
                    ? "No check-ins yet"
                    : `${checkInCount} check-in${
                        checkInCount === 1 ? "" : "s"
                      }`}
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Metadata */}
          <Card>
            <CardContent className="p-4">
              <div className="space-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>
                    Added to favorites on {formatDate(spot.created_at)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  <span>Discovered by you</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex gap-3 pt-2">
            <button
              className="flex-1 bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90 transition-colors"
              onClick={handleViewOnMap}
            >
              View on Map
            </button>
            <button
              className="flex-1 border border-border px-4 py-2 rounded-lg hover:bg-muted transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              onClick={handleCheckIn}
              disabled={isCheckingIn}
            >
              {isCheckingIn ? "Checking In..." : "Check In"}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
