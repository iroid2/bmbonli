// // "use client";

// import type React from "react";
// import { useEffect, useMemo, useState } from "react";
// import Image from "next/image";
// import { useRouter } from "next/navigation";
// import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
// import { Card, CardContent } from "@/components/ui/card";
// import { Badge } from "@/components/ui/badge";
// import {
//   Crown,
//   MapPin,
//   CheckCircle,
//   Edit,
//   MessageSquare,
//   Bookmark,
//   FileText,
//   Compass,
//   GraduationCap,
//   Briefcase,
// } from "lucide-react";
// import { SegmentedControl } from "@/components/ui/segmented-control";
// import { Button } from "@/components/ui/button";
// import { useAuth } from "@/hooks/use-auth";
// import { StickyNoteDetailPopup } from "@/components/sticky-note-detail-popup";

// /* ==========================
//    Types
// ========================== */
// type UserProfile = {
//   id: string;
//   email: string;
//   full_name: string;
//   avatar_url?: string;
//   bio?: string;
//   university?: string;
//   work?: string;
//   created_at: string;
// };

// type UserSpot = {
//   id: string;
//   name: string;
//   address: string;
//   category: string;
//   created_at?: string;
//   last_visited?: string;
//   check_ins?: number;
// };

// type CheckInEvent = {
//   id: string;
//   place_id: string;
//   created_at: string;
//   places?: {
//     id: string;
//     name: string;
//     address: string;
//     category: string;
//   };
// };

// type StickyNote = {
//   id: string;
//   place_id: string;
//   place_name: string;
//   content: string;
//   created_at: string;
//   author_name?: string;
//   vibe_data?: string;
// };

// type UserStats = {
//   checkIns: number;
//   spotsDiscovered: number;
//   wantToGo: number;
//   reviewsWritten: number;
// };

// /* ==========================
//    Small UI bits
// ========================== */
// const StatItem = ({
//   icon: Icon,
//   value,
//   label,
// }: {
//   icon: React.ElementType;
//   value: number;
//   label: string;
// }) => (
//   <div className="flex flex-col items-center gap-1 text-center">
//     <Icon className="w-6 h-6 text-primary" />
//     <span className="text-xl font-bold">{value}</span>
//     <span className="text-xs text-muted-foreground">{label}</span>
//   </div>
// );

// const SpotCard = ({
//   spot,
//   type,
//   onClick,
// }: {
//   spot: UserSpot;
//   type: "checked-in" | "discovered" | "to-go";
//   onClick: () => void;
// }) => {
//   const getStatusText = () => {
//     switch (type) {
//       case "checked-in":
//         return spot.last_visited
//           ? `Visited ${new Date(spot.last_visited).toLocaleDateString()}`
//           : `${spot.check_ins || 0} check-ins`;
//       case "discovered":
//         return spot.created_at
//           ? `Discovered ${new Date(spot.created_at).toLocaleDateString()}`
//           : "Discovered";
//       case "to-go":
//         return "Want to visit";
//       default:
//         return "";
//     }
//   };

//   const handleCardClick = (e: React.MouseEvent) => {
//     if ((e.target as HTMLElement).closest("button")) return;
//     onClick();
//   };

//   return (
//     <Card
//       onClick={handleCardClick}
//       className="overflow-hidden rounded-xl border-2 border-border shadow-md transition-transform hover:scale-[1.02] bg-card flex h-24 cursor-pointer"
//     >
//       <div className="w-24 flex-shrink-0 relative">
//         <Image
//           src="/placeholder.svg"
//           alt={`Illustration of ${spot.name}`}
//           fill
//           sizes="96px"
//           className="object-cover"
//         />
//       </div>
//       <CardContent className="p-2.5 flex-grow flex flex-col justify-between relative">
//         <div className="pr-12">
//           <h3 className="text-base font-bold leading-tight truncate">
//             {spot.name}
//           </h3>
//           <p className="text-xs text-muted-foreground mt-1">
//             {getStatusText()}
//           </p>
//         </div>

//         <div className="flex items-center gap-1 text-xs text-muted-foreground font-bold">
//           {type === "to-go" ? (
//             <>
//               <MessageSquare className="w-3 h-3 text-primary" />
//               <span>Want to Go</span>
//             </>
//           ) : (
//             <>
//               <CheckCircle className="w-3 h-3 text-primary" />
//               <span>{spot.check_ins || 0} Check-ins</span>
//             </>
//           )}
//         </div>

//         <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
//           <Button
//             variant="outline"
//             size="icon"
//             className="h-8 w-8 bg-card/80 backdrop-blur-sm"
//             title="Get directions"
//             onClick={(e) => {
//               e.stopPropagation();
//               window.open(
//                 `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
//                   spot.address
//                 )}`,
//                 "_blank"
//               );
//             }}
//           >
//             <MapPin className="w-4 h-4" />
//           </Button>
//         </div>
//       </CardContent>
//     </Card>
//   );
// };

// const StickyNoteCard = ({
//   note,
//   onClick,
// }: {
//   note: StickyNote;
//   onClick: () => void;
// }) => (
//   <Card
//     className="rounded-2xl border-2 border-border shadow-lg cursor-pointer transition-shadow"
//     onClick={onClick}
//   >
//     <CardContent className="p-4 space-y-2">
//       <p className="text-base italic text-foreground">"{note.content}"</p>
//       <div className="flex justify-between items-center text-sm">
//         <span className="font-bold text-primary">@{note.place_name}</span>
//         <div className="flex items-center gap-2 text-muted-foreground">
//           {note.author_name && (
//             <span className="font-bold">by {note.author_name}</span>
//           )}
//           <span>{new Date(note.created_at).toLocaleDateString()}</span>
//         </div>
//       </div>
//     </CardContent>
//   </Card>
// );

// /* ==========================
//    Page
// ========================== */
// export default function ProfilePage() {
//   const { user, openSignInPrompt, signOut, isLoading } = useAuth();
//   const router = useRouter();

//   // Tabs
//   const [activeTab, setActiveTab] = useState<
//     "checked-in" | "discovered" | "to-go"
//   >("checked-in");
//   const [stickyNoteView, setStickyNoteView] = useState<"my-notes" | "liked">(
//     "my-notes"
//   );

//   // UI state
//   const [loading, setLoading] = useState(true);
//   const [signingOut, setSigningOut] = useState(false);

//   // Data state
//   const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

//   const [checkInEvents, setCheckInEvents] = useState<CheckInEvent[]>([]);
//   const [checkInSpots, setCheckInSpots] = useState<UserSpot[]>([]);
//   const [discoveredSpots, setDiscoveredSpots] = useState<UserSpot[]>([]);
//   const [wantToGoSpots, setWantToGoSpots] = useState<UserSpot[]>([]);
//   const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([]);
//   const [likedStickyNotes, setLikedStickyNotes] = useState<StickyNote[]>([]);

//   const [selectedStickyNote, setSelectedStickyNote] =
//     useState<StickyNote | null>(null);
//   const [isStickyNotePopupOpen, setIsStickyNotePopupOpen] = useState(false);

//   // Redirect if unauthenticated
//   useEffect(() => {
//     if (!isLoading && !user) {
//       router.replace("/");
//     }
//   }, [user, isLoading, router]);

//   const handleSignOut = async () => {
//     setSigningOut(true);
//     try {
//       await signOut();
//     } catch (error) {
//       console.error("Sign out error:", error);
//       setSigningOut(false);
//     }
//   };

//   // Helpers
//   const safeJson = async (res: Response) => {
//     try {
//       return await res.json();
//     } catch {
//       return null;
//     }
//   };

//   const buildCheckInSpots = (events: CheckInEvent[]): UserSpot[] => {
//     // Group by place_id → accumulate count + last_visited
//     const map = new Map<string, UserSpot>();
//     for (const ev of events) {
//       const pid = ev.place_id;
//       const base = ev.places || ({} as any);
//       const current = map.get(pid);
//       const lastVisited = current?.last_visited
//         ? Math.max(Date.parse(current.last_visited), Date.parse(ev.created_at))
//         : Date.parse(ev.created_at);

//       map.set(pid, {
//         id: base.id || pid,
//         name: base.name || "Unknown",
//         address: base.address || "",
//         category: base.category || "Cafe",
//         last_visited: new Date(lastVisited).toISOString(),
//         check_ins: (current?.check_ins || 0) + 1,
//       });
//     }
//     return Array.from(map.values()).sort(
//       (a, b) =>
//         Date.parse(b.last_visited || "1970-01-01") -
//         Date.parse(a.last_visited || "1970-01-01")
//     );
//   };

//   const fetchUserData = async () => {
//     if (!user) return;

//     setLoading(true);
//     try {
//       // Profile
//       const profileRes = await fetch("/api/me/profile");
//       if (profileRes.ok) {
//         const data = await profileRes.json();
//         setUserProfile(data.profile as UserProfile);
//       }

//       // Parallel fetches (derive stats from real sources)
//       const [
//         checkInsRes,
//         discoveredRes,
//         bookmarksRes,
//         notesRes,
//         likedNotesRes,
//       ] = await Promise.allSettled([
//         fetch("/api/me/check-ins"), // must return array of check-in events with places relation
//         fetch("/api/me/discovered"), // array of places the user discovered/created
//         fetch("/api/me/bookmarks"), // array of bookmarks (want to go)
//         fetch("/api/me/sticky-notes"), // array of user's sticky notes
//         fetch("/api/me/liked-sticky-notes"), // optional: liked notes; return [] if not implemented
//       ]);

//       // Check-ins
//       if (checkInsRes.status === "fulfilled" && checkInsRes.value.ok) {
//         const j = await safeJson(checkInsRes.value);
//         const events: CheckInEvent[] =
//           j?.checkIns?.map((ci: any) => ({
//             id: ci.id,
//             place_id: ci.place_id,
//             created_at: ci.created_at,
//             places: ci.places,
//           })) || [];
//         setCheckInEvents(events);
//         setCheckInSpots(buildCheckInSpots(events));
//       } else {
//         setCheckInEvents([]);
//         setCheckInSpots([]);
//       }

//       // Discovered
//       if (discoveredRes.status === "fulfilled" && discoveredRes.value.ok) {
//         const j = await safeJson(discoveredRes.value);
//         const spots: UserSpot[] =
//           j?.spots?.map((p: any) => ({
//             id: p.id,
//             name: p.name,
//             address: p.address,
//             category: p.category,
//             created_at: p.created_at,
//             check_ins: 0,
//           })) || [];
//         setDiscoveredSpots(spots);
//       } else {
//         setDiscoveredSpots([]);
//       }

//       // Bookmarks (Want to Go)
//       if (bookmarksRes.status === "fulfilled" && bookmarksRes.value.ok) {
//         const j = await safeJson(bookmarksRes.value);
//         const spots: UserSpot[] =
//           j?.bookmarks?.map((b: any) => ({
//             id: b.places?.id ?? b.place_id,
//             name: b.places?.name ?? "Unknown",
//             address: b.places?.address ?? "",
//             category: b.places?.category ?? "Cafe",
//             created_at: b.created_at,
//             check_ins: 0,
//           })) || [];
//         setWantToGoSpots(spots);
//       } else {
//         setWantToGoSpots([]);
//       }

//       // Sticky notes (yours)
//       if (notesRes.status === "fulfilled" && notesRes.value.ok) {
//         const j = await safeJson(notesRes.value);
//         const notes: StickyNote[] =
//           (j?.stickyNotes || []).map((note: any) => ({
//             id: note.id,
//             place_id: note.place_id,
//             place_name: note.places?.name || "Unknown Place",
//             content: note.content,
//             created_at: note.created_at,
//             author_name: "You",
//             vibe_data:
//               typeof note.vibe_data === "string"
//                 ? note.vibe_data
//                 : JSON.stringify(note.vibe_data || {}),
//           })) || [];
//         setStickyNotes(notes);
//       } else {
//         setStickyNotes([]);
//       }

//       // Liked sticky notes (optional)
//       if (likedNotesRes.status === "fulfilled" && likedNotesRes.value.ok) {
//         const j = await safeJson(likedNotesRes.value);
//         const liked: StickyNote[] =
//           (j?.stickyNotes || []).map((note: any) => ({
//             id: note.id,
//             place_id: note.place_id,
//             place_name: note.places?.name || "Unknown Place",
//             content: note.content,
//             created_at: note.created_at,
//             author_name: note.profiles?.full_name || "Someone",
//             vibe_data:
//               typeof note.vibe_data === "string"
//                 ? note.vibe_data
//                 : JSON.stringify(note.vibe_data || {}),
//           })) || [];
//         setLikedStickyNotes(liked);
//       } else {
//         setLikedStickyNotes([]);
//       }
//     } catch (e) {
//       console.error("Error fetching profile data:", e);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Refresh hooks
//   useEffect(() => {
//     function onProfileUpdated() {
//       fetchUserData();
//     }
//     window.addEventListener("profile-updated", onProfileUpdated);
//     return () =>
//       window.removeEventListener("profile-updated", onProfileUpdated);
//   }, []);

//   useEffect(() => {
//     if (user) fetchUserData();
//   }, [user]);

//   // Accurate stats derived from real data
//   const derivedStats: UserStats = useMemo(() => {
//     return {
//       checkIns: checkInEvents.length, // total check-in events
//       spotsDiscovered: discoveredSpots.length,
//       wantToGo: wantToGoSpots.length,
//       reviewsWritten: stickyNotes.length, // sticky notes you've written
//     };
//   }, [
//     checkInEvents.length,
//     discoveredSpots.length,
//     wantToGoSpots.length,
//     stickyNotes.length,
//   ]);

//   // Rendering helpers
//   const renderSpots = () => {
//     if (loading)
//       return <div className="text-center py-8">Loading spots...</div>;

//     const go = (spot: UserSpot) => (window.location.href = `/spot/${spot.id}`);

//     if (activeTab === "checked-in") {
//       return checkInSpots.length ? (
//         checkInSpots.map((spot) => (
//           <SpotCard
//             key={spot.id}
//             spot={spot}
//             type="checked-in"
//             onClick={() => go(spot)}
//           />
//         ))
//       ) : (
//         <div className="text-center py-8 text-muted-foreground">
//           No check-ins yet
//         </div>
//       );
//     }

//     if (activeTab === "discovered") {
//       return discoveredSpots.length ? (
//         discoveredSpots.map((spot) => (
//           <SpotCard
//             key={spot.id}
//             spot={spot}
//             type="discovered"
//             onClick={() => go(spot)}
//           />
//         ))
//       ) : (
//         <div className="text-center py-8 text-muted-foreground">
//           No discovered spots yet
//         </div>
//       );
//     }

//     // to-go
//     return wantToGoSpots.length ? (
//       wantToGoSpots.map((spot) => (
//         <SpotCard
//           key={spot.id}
//           spot={spot}
//           type="to-go"
//           onClick={() => go(spot)}
//         />
//       ))
//     ) : (
//       <div className="text-center py-8 text-muted-foreground">
//         No spots in your want-to-go list
//       </div>
//     );
//   };

//   const renderStickyNotes = () => {
//     if (loading)
//       return <div className="text-center py-8">Loading sticky notes...</div>;
//     const notes = stickyNoteView === "liked" ? likedStickyNotes : stickyNotes;
//     return notes.length ? (
//       notes.map((note) => (
//         <StickyNoteCard
//           key={note.id}
//           note={note}
//           onClick={() => {
//             if (stickyNoteView === "liked") {
//               setSelectedStickyNote(note);
//               setIsStickyNotePopupOpen(true);
//             }
//           }}
//         />
//       ))
//     ) : (
//       <div className="text-center py-8 text-muted-foreground">
//         {stickyNoteView === "liked"
//           ? "No liked sticky notes yet"
//           : "No sticky notes written yet"}
//       </div>
//     );
//   };

//   // Auth guard screens
//   if (!user) {
//     if (isLoading) {
//       return (
//         <div className="bg-background min-h-screen font-handwritten text-foreground">
//           <div className="container mx-auto px-4 py-8 max-w-2xl">
//             <div className="text-center py-8">Loading...</div>
//           </div>
//         </div>
//       );
//     }
//     return (
//       <div className="bg-background min-h-screen font-handwritten text-foreground">
//         <div className="container mx-auto px-4 py-8 max-w-2xl text-center">
//           <p className="text-lg mb-4">Please sign in to view your profile</p>
//           <Button onClick={openSignInPrompt}>Sign In</Button>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="bg-background min-h-screen font-handwritten text-foreground">
//       <div className="container mx-auto px-4 py-8 max-w-2xl">
//         {/* Header */}
//         <header className="flex items-start justify-between mb-8">
//           <div className="flex items-center gap-4">
//             <Avatar className="w-20 h-20 border-4 border-card">
//               <AvatarImage
//                 src={
//                   userProfile?.avatar_url ||
//                   (user as any)?.avatar_url ||
//                   "/placeholder.svg"
//                 }
//                 alt={user?.full_name || "User"}
//               />
//               <AvatarFallback>
//                 {user?.full_name?.charAt(0) || "U"}
//               </AvatarFallback>
//             </Avatar>
//             <div>
//               <h1 className="text-4xl font-bold">
//                 {user?.full_name || "User"}
//               </h1>
//               <p className="text-md text-muted-foreground">
//                 {userProfile
//                   ? `Joined ${new Date(
//                       userProfile.created_at
//                     ).toLocaleDateString("en-US", {
//                       month: "long",
//                       year: "numeric",
//                     })}`
//                   : "Loading..."}
//               </p>
//               <Badge className="mt-1 bg-yellow-200 text-yellow-800 border-yellow-300 hover:bg-yellow-200">
//                 <Crown className="w-4 h-4 mr-1" />
//                 Local Explorer
//               </Badge>
//             </div>
//           </div>
//           <Button
//             variant="ghost"
//             onClick={handleSignOut}
//             disabled={signingOut}
//             className="flex items-center gap-2"
//           >
//             {signingOut ? (
//               <>
//                 <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
//                 Signing Out...
//               </>
//             ) : (
//               "Sign Out"
//             )}
//           </Button>
//         </header>

//         {/* Bio + quick edit */}
//         <div className="mb-8 space-y-4">
//           <div className="flex justify-between items-center">
//             <p className="text-lg italic text-foreground">
//               "{userProfile?.bio || "No bio yet. Click edit to add one!"}"
//             </p>
//             <Button
//               variant="ghost"
//               size="icon"
//               className="h-8 w-8"
//               onClick={() => {
//                 const evt = new CustomEvent("open-profile-completion");
//                 window.dispatchEvent(evt);
//               }}
//             >
//               <Edit className="w-4 h-4 text-muted-foreground" />
//             </Button>
//           </div>

//           <div className="flex gap-4">
//             <div className="flex items-center gap-2 bg-card rounded-lg px-3 py-2 border border-border">
//               <GraduationCap className="w-4 h-4 text-primary" />
//               <span className="text-sm font-medium">
//                 {userProfile?.university || "No university set"}
//               </span>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-6 w-6"
//                 onClick={() => {
//                   const evt = new CustomEvent("open-profile-completion");
//                   window.dispatchEvent(evt);
//                 }}
//               >
//                 <Edit className="w-3 h-3 text-muted-foreground" />
//               </Button>
//             </div>
//             <div className="flex items-center gap-2 bg-card rounded-lg px-3 py-2 border border-border">
//               <Briefcase className="w-4 h-4 text-primary" />
//               <span className="text-sm font-medium">
//                 {userProfile?.work || "No work set"}
//               </span>
//               <Button
//                 variant="ghost"
//                 size="icon"
//                 className="h-6 w-6"
//                 onClick={() => {
//                   const evt = new CustomEvent("open-profile-completion");
//                   window.dispatchEvent(evt);
//                 }}
//               >
//                 <Edit className="w-3 h-3 text-muted-foreground" />
//               </Button>
//             </div>
//           </div>
//         </div>

//         {/* Stats (accurate) */}
//         <Card className="rounded-2xl border-2 border-border shadow-lg">
//           <CardContent className="grid grid-cols-4 gap-4 p-4">
//             <StatItem
//               icon={CheckCircle}
//               value={derivedStats.checkIns}
//               label="Check-ins"
//             />
//             <StatItem
//               icon={Compass}
//               value={derivedStats.spotsDiscovered}
//               label="Spots Discovered"
//             />
//             <StatItem
//               icon={Bookmark}
//               value={derivedStats.wantToGo}
//               label="Want to Go"
//             />
//             <StatItem
//               icon={FileText}
//               value={derivedStats.reviewsWritten}
//               label="Sticky Notes"
//             />
//           </CardContent>
//           {/* If you want to force a UI refresh after a new check-in elsewhere in the app,
//               dispatch: window.dispatchEvent(new CustomEvent("profile-updated")) */}
//         </Card>

//         {/* Lists */}
//         <div className="space-y-8 mt-8">
//           <div>
//             <h2 className="text-3xl font-bold mb-4">My Spots</h2>
//             <SegmentedControl
//               name="spot-type"
//               options={[
//                 { label: "Check-ins", value: "checked-in" },
//                 { label: "Discovered", value: "discovered" },
//                 { label: "To Go", value: "to-go" },
//               ]}
//               initialValue={activeTab}
//               onValueChange={(v) => setActiveTab(v as any)}
//             />
//             <div className="space-y-4 mt-6">{renderSpots()}</div>
//           </div>

//           <div>
//             <h2 className="text-3xl font-bold mb-4">My Sticky Notes</h2>
//             <SegmentedControl
//               name="sticky-note-type"
//               options={[
//                 { label: "My Notes", value: "my-notes" },
//                 { label: "Liked Notes", value: "liked" },
//               ]}
//               initialValue={stickyNoteView}
//               onValueChange={(v) => setStickyNoteView(v as any)}
//             />
//             <div className="space-y-4 mt-6">{renderStickyNotes()}</div>
//           </div>
//         </div>
//       </div>

//       {/* Popup */}
//       <StickyNoteDetailPopup
//         isOpen={isStickyNotePopupOpen}
//         onClose={() => {
//           setIsStickyNotePopupOpen(false);
//           setSelectedStickyNote(null);
//         }}
//         stickyNote={selectedStickyNote}
//       />
//     </div>
//   );
// }
// @ts-nocheck
"use client";

import type React from "react";
import { useEffect, useMemo, useState, useCallback } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Crown,
  MapPin,
  CheckCircle,
  Edit,
  MessageSquare,
  Bookmark,
  FileText,
  Compass,
  GraduationCap,
  Briefcase,
} from "lucide-react";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { StickyNoteDetailPopup } from "@/components/sticky-note-detail-popup";

/* ==========================
   Types
========================== */
type UserProfile = {
  id: string;
  email: string;
  full_name: string;
  avatar_url?: string;
  bio?: string;
  university?: string;
  work?: string;
  created_at: string;
};

type UserSpot = {
  id: string;
  name: string;
  address: string;
  category: string;
  created_at?: string;
  last_visited?: string;
  check_ins?: number;
};

type CheckInEvent = {
  id: string;
  place_id: string;
  created_at: string;
  places?: {
    id: string;
    name: string;
    address: string;
    category: string;
  };
};

type StickyNote = {
  id: string;
  place_id: string;
  place_name: string;
  content: string;
  created_at: string;
  author_name?: string;
  vibe_data?: string;
};

type UserStats = {
  checkIns: number;
  spotsDiscovered: number;
  wantToGo: number;
  reviewsWritten: number;
};

/* ==========================
   Small UI bits
========================== */
const StatItem = ({
  icon: Icon,
  value,
  label,
}: {
  icon: React.ElementType;
  value: number;
  label: string;
}) => (
  <div className="flex flex-col items-center gap-1 text-center">
    <Icon className="w-6 h-6 text-primary" />
    <span className="text-xl font-bold">{value}</span>
    <span className="text-xs text-muted-foreground">{label}</span>
  </div>
);

const SpotCard = ({
  spot,
  type,
  onClick,
}: {
  spot: UserSpot;
  type: "checked-in" | "discovered" | "to-go";
  onClick: () => void;
}) => {
  const getStatusText = () => {
    switch (type) {
      case "checked-in":
        return spot.last_visited
          ? `Visited ${new Date(spot.last_visited).toLocaleDateString()}`
          : `${spot.check_ins || 0} check-ins`;
      case "discovered":
        return spot.created_at
          ? `Discovered ${new Date(spot.created_at).toLocaleDateString()}`
          : "Discovered";
      case "to-go":
        return "Want to visit";
      default:
        return "";
    }
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest("button")) return;
    onClick();
  };

  return (
    <Card
      onClick={handleCardClick}
      className="overflow-hidden rounded-xl border-2 border-border shadow-md transition-transform hover:scale-[1.02] bg-card flex h-24 cursor-pointer"
    >
      <div className="w-24 flex-shrink-0 relative">
        <Image
          src="/placeholder.svg"
          alt={`Illustration of ${spot.name}`}
          fill
          sizes="96px"
          className="object-cover"
        />
      </div>
      <CardContent className="p-2.5 flex-grow flex flex-col justify-between relative">
        <div className="pr-12">
          <h3 className="text-base font-bold leading-tight truncate">
            {spot.name}
          </h3>
          <p className="text-xs text-muted-foreground mt-1">
            {getStatusText()}
          </p>
        </div>

        <div className="flex items-center gap-1 text-xs text-muted-foreground font-bold">
          {type === "to-go" ? (
            <>
              <MessageSquare className="w-3 h-3 text-primary" />
              <span>Want to Go</span>
            </>
          ) : (
            <>
              <CheckCircle className="w-3 h-3 text-primary" />
              <span>{spot.check_ins || 0} Check-ins</span>
            </>
          )}
        </div>

        <div className="absolute top-2.5 right-2.5 flex flex-col gap-1.5">
          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 bg-card/80 backdrop-blur-sm"
            title="Get directions"
            onClick={(e) => {
              e.stopPropagation();
              window.open(
                `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
                  spot.address
                )}`,
                "_blank"
              );
            }}
          >
            <MapPin className="w-4 h-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

const StickyNoteCard = ({
  note,
  onClick,
}: {
  note: StickyNote;
  onClick: () => void;
}) => (
  <Card
    className="rounded-2xl border-2 border-border shadow-lg cursor-pointer transition-shadow"
    onClick={onClick}
  >
    <CardContent className="p-4 space-y-2">
      <p className="text-base italic text-foreground">"{note.content}"</p>
      <div className="flex justify-between items-center text-sm">
        <span className="font-bold text-primary">@{note.place_name}</span>
        <div className="flex items-center gap-2 text-muted-foreground">
          {note.author_name && (
            <span className="font-bold">by {note.author_name}</span>
          )}
          <span>{new Date(note.created_at).toLocaleDateString()}</span>
        </div>
      </div>
    </CardContent>
  </Card>
);

/* ==========================
   Page
========================== */
export default function ProfilePage() {
  const { user, openSignInPrompt, signOut, isLoading } = useAuth();
  const router = useRouter();

  // Tabs
  const [activeTab, setActiveTab] = useState<
    "checked-in" | "discovered" | "to-go"
  >("checked-in");
  const [stickyNoteView, setStickyNoteView] = useState<"my-notes" | "liked">(
    "my-notes"
  );

  // UI state
  const [loading, setLoading] = useState(true);
  const [signingOut, setSigningOut] = useState(false);

  // Data state - ALL INITIALIZED WITH EMPTY ARRAYS
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [checkInEvents, setCheckInEvents] = useState<CheckInEvent[]>([]);
  const [checkInSpots, setCheckInSpots] = useState<UserSpot[]>([]);
  const [discoveredSpots, setDiscoveredSpots] = useState<UserSpot[]>([]);
  const [wantToGoSpots, setWantToGoSpots] = useState<UserSpot[]>([]);
  const [stickyNotes, setStickyNotes] = useState<StickyNote[]>([]);
  const [likedStickyNotes, setLikedStickyNotes] = useState<StickyNote[]>([]);

  const [selectedStickyNote, setSelectedStickyNote] =
    useState<StickyNote | null>(null);
  const [isStickyNotePopupOpen, setIsStickyNotePopupOpen] = useState(false);

  // Redirect if unauthenticated
  useEffect(() => {
    if (!isLoading && !user) {
      router.replace("/");
    }
  }, [user, isLoading, router]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await signOut();
    } catch (error) {
      console.error("Sign out error:", error);
      setSigningOut(false);
    }
  };

  // Helpers
  const safeJson = async (res: Response) => {
    try {
      return await res.json();
    } catch {
      return null;
    }
  };

  const buildCheckInSpots = (events: CheckInEvent[]): UserSpot[] => {
    if (!events || !Array.isArray(events)) return [];

    const map = new Map<string, UserSpot>();
    for (const ev of events) {
      const pid = ev.place_id;
      const base = ev.places || ({} as any);
      const current = map.get(pid);
      const lastVisited = current?.last_visited
        ? Math.max(Date.parse(current.last_visited), Date.parse(ev.created_at))
        : Date.parse(ev.created_at);

      map.set(pid, {
        id: base.id || pid,
        name: base.name || "Unknown",
        address: base.address || "",
        category: base.category || "Cafe",
        last_visited: new Date(lastVisited).toISOString(),
        check_ins: (current?.check_ins || 0) + 1,
      });
    }
    return Array.from(map.values()).sort(
      (a, b) =>
        Date.parse(b.last_visited || "1970-01-01") -
        Date.parse(a.last_visited || "1970-01-01")
    );
  };

  // Wrap fetchUserData in useCallback to prevent unnecessary re-renders
  const fetchUserData = useCallback(async () => {
    if (!user) return;

    setLoading(true);
    try {
      // Profile
      const profileRes = await fetch("/api/me/profile");
      if (profileRes.ok) {
        const data = await safeJson(profileRes);
        if (data?.profile) {
          setUserProfile(data.profile as UserProfile);
        }
      }

      // Parallel fetches
      const [
        checkInsRes,
        discoveredRes,
        bookmarksRes,
        notesRes,
        likedNotesRes,
      ] = await Promise.allSettled([
        fetch("/api/me/check-ins"),
        fetch("/api/me/discovered"),
        fetch("/api/me/bookmarks"),
        fetch("/api/me/sticky-notes"),
        fetch("/api/me/liked-sticky-notes"),
      ]);

      // Check-ins
      if (checkInsRes.status === "fulfilled" && checkInsRes.value.ok) {
        const j = await safeJson(checkInsRes.value);
        const events: CheckInEvent[] = Array.isArray(j?.checkIns)
          ? j.checkIns.map((ci: any) => ({
              id: ci.id,
              place_id: ci.place_id,
              created_at: ci.created_at,
              places: ci.places,
            }))
          : [];
        setCheckInEvents(events);
        setCheckInSpots(buildCheckInSpots(events));
      }

      // Discovered
      if (discoveredRes.status === "fulfilled" && discoveredRes.value.ok) {
        const j = await safeJson(discoveredRes.value);
        const spots: UserSpot[] = Array.isArray(j?.spots)
          ? j.spots.map((p: any) => ({
              id: p.id,
              name: p.name,
              address: p.address,
              category: p.category,
              created_at: p.created_at,
              check_ins: 0,
            }))
          : [];
        setDiscoveredSpots(spots);
      }

      // Bookmarks
      if (bookmarksRes.status === "fulfilled" && bookmarksRes.value.ok) {
        const j = await safeJson(bookmarksRes.value);
        const spots: UserSpot[] = Array.isArray(j?.bookmarks)
          ? j.bookmarks.map((b: any) => ({
              id: b.places?.id ?? b.place_id,
              name: b.places?.name ?? "Unknown",
              address: b.places?.address ?? "",
              category: b.places?.category ?? "Cafe",
              created_at: b.created_at,
              check_ins: 0,
            }))
          : [];
        setWantToGoSpots(spots);
      }

      // Sticky notes
      if (notesRes.status === "fulfilled" && notesRes.value.ok) {
        const j = await safeJson(notesRes.value);
        const notes: StickyNote[] = Array.isArray(j?.stickyNotes)
          ? j.stickyNotes.map((note: any) => ({
              id: note.id,
              place_id: note.place_id,
              place_name: note.places?.name || "Unknown Place",
              content: note.content,
              created_at: note.created_at,
              author_name: "You",
              vibe_data:
                typeof note.vibe_data === "string"
                  ? note.vibe_data
                  : JSON.stringify(note.vibe_data || {}),
            }))
          : [];
        setStickyNotes(notes);
      }

      // Liked notes
      if (likedNotesRes.status === "fulfilled" && likedNotesRes.value.ok) {
        const j = await safeJson(likedNotesRes.value);
        const liked: StickyNote[] = Array.isArray(j?.stickyNotes)
          ? j.stickyNotes.map((note: any) => ({
              id: note.id,
              place_id: note.place_id,
              place_name: note.places?.name || "Unknown Place",
              content: note.content,
              created_at: note.created_at,
              author_name: note.profiles?.full_name || "Someone",
              vibe_data:
                typeof note.vibe_data === "string"
                  ? note.vibe_data
                  : JSON.stringify(note.vibe_data || {}),
            }))
          : [];
        setLikedStickyNotes(liked);
      }
    } catch (e) {
      console.error("Error fetching profile data:", e);
    } finally {
      setLoading(false);
    }
  }, [user]);

  // Refresh hooks
  useEffect(() => {
    function onProfileUpdated() {
      fetchUserData();
    }
    window.addEventListener("profile-updated", onProfileUpdated);
    return () =>
      window.removeEventListener("profile-updated", onProfileUpdated);
  }, [fetchUserData]);

  useEffect(() => {
    if (user) fetchUserData();
  }, [user, fetchUserData]);

  // FIXED: Safe stats calculation using lengths in dependency array
  const derivedStats: UserStats = useMemo(() => {
    const events = checkInEvents || [];
    const discovered = discoveredSpots || [];
    const wantTo = wantToGoSpots || [];
    const notes = stickyNotes || [];

    return {
      checkIns: events.length,
      spotsDiscovered: discovered.length,
      wantToGo: wantTo.length,
      reviewsWritten: notes.length,
    };
  }, [
    checkInEvents?.length,
    discoveredSpots?.length,
    wantToGoSpots?.length,
    stickyNotes?.length,
  ]);

  // Rendering helpers
  const renderSpots = () => {
    if (loading)
      return <div className="text-center py-8">Loading spots...</div>;

    const go = (spot: UserSpot) => (window.location.href = `/spot/${spot.id}`);

    if (activeTab === "checked-in") {
      const spots = checkInSpots || [];
      return spots.length ? (
        spots.map((spot) => (
          <SpotCard
            key={spot.id}
            spot={spot}
            type="checked-in"
            onClick={() => go(spot)}
          />
        ))
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          No check-ins yet
        </div>
      );
    }

    if (activeTab === "discovered") {
      const spots = discoveredSpots || [];
      return spots.length ? (
        spots.map((spot) => (
          <SpotCard
            key={spot.id}
            spot={spot}
            type="discovered"
            onClick={() => go(spot)}
          />
        ))
      ) : (
        <div className="text-center py-8 text-muted-foreground">
          No discovered spots yet
        </div>
      );
    }

    const spots = wantToGoSpots || [];
    return spots.length ? (
      spots.map((spot) => (
        <SpotCard
          key={spot.id}
          spot={spot}
          type="to-go"
          onClick={() => go(spot)}
        />
      ))
    ) : (
      <div className="text-center py-8 text-muted-foreground">
        No spots in your want-to-go list
      </div>
    );
  };

  const renderStickyNotes = () => {
    if (loading)
      return <div className="text-center py-8">Loading sticky notes...</div>;

    const notes =
      stickyNoteView === "liked" ? likedStickyNotes || [] : stickyNotes || [];

    return notes.length ? (
      notes.map((note) => (
        <StickyNoteCard
          key={note.id}
          note={note}
          onClick={() => {
            if (stickyNoteView === "liked") {
              setSelectedStickyNote(note);
              setIsStickyNotePopupOpen(true);
            }
          }}
        />
      ))
    ) : (
      <div className="text-center py-8 text-muted-foreground">
        {stickyNoteView === "liked"
          ? "No liked sticky notes yet"
          : "No sticky notes written yet"}
      </div>
    );
  };

  // Auth guard screens
  if (!user) {
    if (isLoading) {
      return (
        <div className="bg-background min-h-screen font-handwritten text-foreground">
          <div className="container mx-auto px-4 py-8 max-w-2xl">
            <div className="text-center py-8">Loading...</div>
          </div>
        </div>
      );
    }
    return (
      <div className="bg-background min-h-screen font-handwritten text-foreground">
        <div className="container mx-auto px-4 py-8 max-w-2xl text-center">
          <p className="text-lg mb-4">Please sign in to view your profile</p>
          <Button onClick={openSignInPrompt}>Sign In</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        {/* Header */}
        <header className="flex items-start justify-between mb-8">
          <div className="flex items-center gap-4">
            <Avatar className="w-20 h-20 border-4 border-card">
              <AvatarImage
                src={
                  userProfile?.avatar_url ||
                  (user as any)?.avatar_url ||
                  "/placeholder.svg"
                }
                alt={user?.full_name || "User"}
              />
              <AvatarFallback>
                {user?.full_name?.charAt(0) || "U"}
              </AvatarFallback>
            </Avatar>
            <div>
              <h1 className="text-4xl font-bold">
                {user?.full_name || "User"}
              </h1>
              <p className="text-md text-muted-foreground">
                {userProfile
                  ? `Joined ${new Date(
                      userProfile.created_at
                    ).toLocaleDateString("en-US", {
                      month: "long",
                      year: "numeric",
                    })}`
                  : "Loading..."}
              </p>
              <Badge className="mt-1 bg-yellow-200 text-yellow-800 border-yellow-300 hover:bg-yellow-200">
                <Crown className="w-4 h-4 mr-1" />
                Local Explorer
              </Badge>
            </div>
          </div>
          <Button
            variant="ghost"
            onClick={handleSignOut}
            disabled={signingOut}
            className="flex items-center gap-2"
          >
            {signingOut ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-current" />
                Signing Out...
              </>
            ) : (
              "Sign Out"
            )}
          </Button>
        </header>

        {/* Bio + quick edit */}
        <div className="mb-8 space-y-4">
          <div className="flex justify-between items-center">
            <p className="text-lg italic text-foreground">
              "{userProfile?.bio || "No bio yet. Click edit to add one!"}"
            </p>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => {
                const evt = new CustomEvent("open-profile-completion");
                window.dispatchEvent(evt);
              }}
            >
              <Edit className="w-4 h-4 text-muted-foreground" />
            </Button>
          </div>

          <div className="flex gap-4">
            <div className="flex items-center gap-2 bg-card rounded-lg px-3 py-2 border border-border">
              <GraduationCap className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">
                {userProfile?.university || "No university set"}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => {
                  const evt = new CustomEvent("open-profile-completion");
                  window.dispatchEvent(evt);
                }}
              >
                <Edit className="w-3 h-3 text-muted-foreground" />
              </Button>
            </div>
            <div className="flex items-center gap-2 bg-card rounded-lg px-3 py-2 border border-border">
              <Briefcase className="w-4 h-4 text-primary" />
              <span className="text-sm font-medium">
                {userProfile?.work || "No work set"}
              </span>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => {
                  const evt = new CustomEvent("open-profile-completion");
                  window.dispatchEvent(evt);
                }}
              >
                <Edit className="w-3 h-3 text-muted-foreground" />
              </Button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <Card className="rounded-2xl border-2 border-border shadow-lg">
          <CardContent className="grid grid-cols-4 gap-4 p-4">
            <StatItem
              icon={CheckCircle}
              value={derivedStats.checkIns}
              label="Check-ins"
            />
            <StatItem
              icon={Compass}
              value={derivedStats.spotsDiscovered}
              label="Spots Discovered"
            />
            <StatItem
              icon={Bookmark}
              value={derivedStats.wantToGo}
              label="Want to Go"
            />
            <StatItem
              icon={FileText}
              value={derivedStats.reviewsWritten}
              label="Sticky Notes"
            />
          </CardContent>
        </Card>

        {/* Lists */}
        <div className="space-y-8 mt-8">
          <div>
            <h2 className="text-3xl font-bold mb-4">My Spots</h2>
            <SegmentedControl
              name="spot-type"
              options={[
                { label: "Check-ins", value: "checked-in" },
                { label: "Discovered", value: "discovered" },
                { label: "To Go", value: "to-go" },
              ]}
              initialValue={activeTab}
              onValueChange={(v) => setActiveTab(v as any)}
            />
            <div className="space-y-4 mt-6">{renderSpots()}</div>
          </div>

          <div>
            <h2 className="text-3xl font-bold mb-4">My Sticky Notes</h2>
            <SegmentedControl
              name="sticky-note-type"
              options={[
                { label: "My Notes", value: "my-notes" },
                { label: "Liked Notes", value: "liked" },
              ]}
              initialValue={stickyNoteView}
              onValueChange={(v) => setStickyNoteView(v as any)}
            />
            <div className="space-y-4 mt-6">{renderStickyNotes()}</div>
          </div>
        </div>
      </div>

      {/* Popup */}
      <StickyNoteDetailPopup
        isOpen={isStickyNotePopupOpen}
        onClose={() => {
          setIsStickyNotePopupOpen(false);
          setSelectedStickyNote(null);
        }}
        stickyNote={selectedStickyNote}
      />
    </div>
  );
}
