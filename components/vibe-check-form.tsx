// // @ts-nocheck
// "use client";

// import { useState, useRef, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Star,
//   Wifi,
//   Volume2,
//   Plug,
//   Sofa,
//   Camera,
//   X,
//   Upload,
//   CameraIcon,
// } from "lucide-react";
// import { toast } from "sonner";
// import Image from "next/image";

// interface VibeCheckFormProps {
//   placeName: string;
//   placeId: string;
//   onComplete: () => void;
//   onCancel: () => void;
// }

// export function VibeCheckForm({
//   placeName,
//   placeId,
//   onComplete,
//   onCancel,
// }: VibeCheckFormProps) {
//   const [workabilityRating, setWorkabilityRating] = useState(0);
//   const [wifi, setWifi] = useState("");
//   const [noise, setNoise] = useState("");
//   const [outlets, setOutlets] = useState("");
//   const [comfort, setComfort] = useState("");
//   const [stickyNote, setStickyNote] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [photos, setPhotos] = useState<File[]>([]);
//   const [photoUrls, setPhotoUrls] = useState<string[]>([]);
//   const [isUploadingPhotos, setIsUploadingPhotos] = useState(false);
//   const [showCameraModal, setShowCameraModal] = useState(false);
//   const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const cameraInputRef = useRef<HTMLInputElement>(null);
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const wifiOptions = [
//     { label: "Faster than ADHD thoughts", value: "fast" },
//     { label: "It works, mostly", value: "okay" },
//     { label: "Basically no WiFi", value: "none" },
//   ];

//   const noiseOptions = [
//     { label: "Dead Silent", value: "silent" },
//     { label: "Whisper Zone", value: "quiet" },
//     { label: "Noise Cancelling Required", value: "moderate" },
//     { label: "Straight Up Chaos", value: "loud" },
//   ];

//   const outletOptions = [
//     { label: "Outlet Paradise", value: "many" },
//     { label: "You might find one", value: "few" },
//     { label: "Come with a full battery", value: "none" },
//   ];

//   const comfortOptions = [
//     { label: "Could nap here", value: "comfortable" },
//     { label: "It's a seat", value: "uncomfortable" },
//   ];

//   const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = Array.from(e.target.files || []);
//     if (files.length === 0) return;

//     // Validate file types and sizes
//     const validFiles = files.filter((file) => {
//       if (!file.type.startsWith("image/")) {
//         toast.error(`${file.name} is not an image file`);
//         return false;
//       }
//       if (file.size > 5 * 1024 * 1024) {
//         // 5MB limit
//         toast.error(`${file.name} is too large. Please choose files under 5MB`);
//         return false;
//       }
//       return true;
//     });

//     if (validFiles.length === 0) return;

//     // Limit to 3 photos total
//     const newPhotos = [...photos, ...validFiles].slice(0, 3);
//     setPhotos(newPhotos);

//     // Create preview URLs
//     const newUrls = validFiles.map((file) => URL.createObjectURL(file));
//     setPhotoUrls((prev) => [...prev, ...newUrls].slice(0, 3));

//     // Clear the input
//     if (fileInputRef.current) {
//       fileInputRef.current.value = "";
//     }
//     if (cameraInputRef.current) {
//       cameraInputRef.current.value = "";
//     }
//   };

//   const handleCameraCapture = async () => {
//     try {
//       // Check if getUserMedia is supported
//       if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
//         // Request camera permission and start camera
//         const stream = await navigator.mediaDevices.getUserMedia({
//           video: {
//             facingMode: "environment", // Use rear camera
//             width: { ideal: 1280 },
//             height: { ideal: 720 },
//           },
//         });

//         setCameraStream(stream);
//         setShowCameraModal(true);

//         // Set the video stream and wait for it to load
//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//           videoRef.current.onloadedmetadata = () => {
//             videoRef.current?.play();
//           };
//         }
//       } else {
//         // Fallback: just trigger the file input
//         if (cameraInputRef.current) {
//           cameraInputRef.current.click();
//         }
//       }
//     } catch (error) {
//       console.error("Camera access error:", error);
//       toast.error(
//         "Camera access denied. Please allow camera access in your browser settings."
//       );

//       // Fallback: still try the file input
//       if (cameraInputRef.current) {
//         cameraInputRef.current.click();
//       }
//     }
//   };

//   const capturePhoto = () => {
//     if (!videoRef.current || !canvasRef.current) return;

//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     const context = canvas.getContext("2d");

//     if (!context) return;

//     // Set canvas dimensions to match video
//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     // Draw the current video frame to canvas
//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     // Convert canvas to blob
//     canvas.toBlob(
//       (blob) => {
//         if (blob) {
//           // Create a File object from the blob
//           const file = new File([blob], `camera-photo-${Date.now()}.jpg`, {
//             type: "image/jpeg",
//           });

//           // Add to photos array
//           const newPhotos = [...photos, file].slice(0, 3);
//           setPhotos(newPhotos);

//           // Create preview URL
//           const url = URL.createObjectURL(blob);
//           setPhotoUrls((prev) => [...prev, url].slice(0, 3));

//           // Close camera modal
//           closeCamera();
//         }
//       },
//       "image/jpeg",
//       0.8
//     );
//   };

//   const closeCamera = () => {
//     if (cameraStream) {
//       cameraStream.getTracks().forEach((track) => track.stop());
//       setCameraStream(null);
//     }
//     setShowCameraModal(false);
//   };

//   // Handle video stream when modal opens
//   useEffect(() => {
//     if (showCameraModal && cameraStream && videoRef.current) {
//       videoRef.current.srcObject = cameraStream;
//       videoRef.current.onloadedmetadata = () => {
//         videoRef.current?.play().catch(console.error);
//       };
//     }
//   }, [showCameraModal, cameraStream]);

//   const removePhoto = (index: number) => {
//     setPhotos((prev) => prev.filter((_, i) => i !== index));
//     setPhotoUrls((prev) => {
//       const newUrls = prev.filter((_, i) => i !== index);
//       // Revoke the URL to free memory
//       URL.revokeObjectURL(prev[index]);
//       return newUrls;
//     });
//   };

//   const uploadPhotos = async (): Promise<string[]> => {
//     if (photos.length === 0) return [];

//     setIsUploadingPhotos(true);
//     const uploadedUrls: string[] = [];

//     try {
//       for (let i = 0; i < photos.length; i++) {
//         const photo = photos[i];
//         const formData = new FormData();
//         formData.append("file", photo);
//         formData.append("folder", "vibe-checks");

//         const response = await fetch("/api/upload/vibe-photo", {
//           method: "POST",
//           body: formData,
//         });

//         if (!response.ok) {
//           throw new Error(`Failed to upload photo ${i + 1}`);
//         }

//         const data = await response.json();
//         uploadedUrls.push(data.url);
//       }

//       return uploadedUrls;
//     } catch (error) {
//       console.error("Error uploading photos:", error);
//       throw error;
//     } finally {
//       setIsUploadingPhotos(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (workabilityRating === 0) {
//       toast.error("Please rate the workability");
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       // Upload photos first
//       let photoUrls: string[] = [];
//       if (photos.length > 0) {
//         photoUrls = await uploadPhotos();
//       }

//       // Submit the vibe check data
//       const response = await fetch("/api/vibe-checks", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           place_id: placeId,
//           workability_rating: workabilityRating,
//           wifi: wifi,
//           noise: noise,
//           outlets: outlets,
//           comfort: comfort,
//           sticky_note: stickyNote,
//           photos: photoUrls,
//         }),
//       });

//       if (response.ok) {
//         toast.success("Vibe check submitted successfully!");
//         // Small delay to show the success message
//         setTimeout(() => {
//           onComplete();
//         }, 1000);
//       } else {
//         const error = await response.json();
//         toast.error(error.error || "Failed to submit vibe check");
//       }
//     } catch (error) {
//       console.error("Error submitting vibe check:", error);
//       toast.error("Failed to submit vibe check. Please try again.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <Card className="w-full max-w-2xl mx-auto font-handwritten">
//       <CardHeader>
//         <CardTitle className="text-2xl text-center">Vibe Check</CardTitle>
//         <p className="text-center text-muted-foreground">
//           Leave the first review for this new spot!
//         </p>
//       </CardHeader>
//       <CardContent>
//         <form onSubmit={handleSubmit} className="space-y-6 ">
//           {/* Workability Rating */}
//           <div>
//             <label className="text-sm font-medium mb-2 block">
//               Workability Rating
//             </label>
//             <div className="flex gap-1">
//               {[1, 2, 3, 4, 5].map((rating) => (
//                 <button
//                   key={rating}
//                   type="button"
//                   onClick={() => setWorkabilityRating(rating)}
//                   className="p-1"
//                 >
//                   <Star
//                     className={`w-6 h-6 ${
//                       rating <= workabilityRating
//                         ? "fill-yellow-400 text-yellow-400"
//                         : "text-gray-300"
//                     }`}
//                   />
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* WiFi */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Wifi className="w-4 h-4" />
//               WIFI
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {wifiOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setWifi(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     wifi === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Noise Level */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Volume2 className="w-4 h-4" />
//               Noise Level
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {noiseOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setNoise(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     noise === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Power Outlets */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Plug className="w-4 h-4" />
//               Power Outlets
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {outletOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setOutlets(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     outlets === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Comfort */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Sofa className="w-4 h-4" />
//               Comfort
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {comfortOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setComfort(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     comfort === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Sticky Note */}
//           <div>
//             <label className="text-sm font-medium mb-2 block">
//               Sticky Note
//             </label>
//             <Textarea
//               placeholder="Share a secret tip or a quick thought... (140 chars)"
//               value={stickyNote}
//               onChange={(e) => setStickyNote(e.target.value)}
//               maxLength={140}
//               className="min-h-[80px]"
//             />
//             <p className="text-xs text-muted-foreground mt-1">
//               {stickyNote.length}/140 characters
//             </p>
//           </div>

//           {/* Add Photos */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Camera className="w-4 h-4" />
//               Add Photos
//             </label>

//             {/* Photo Preview Grid */}
//             {photoUrls.length > 0 && (
//               <div className="grid grid-cols-3 gap-2 mb-4">
//                 {photoUrls.map((url, index) => (
//                   <div key={index} className="relative group">
//                     <Image
//                       src={url}
//                       alt={`Preview ${index + 1}`}
//                       width={100}
//                       height={100}
//                       className="w-full h-24 object-cover rounded-lg"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removePhoto(index)}
//                       className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Upload Area */}
//             <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept="image/*"
//                 multiple
//                 onChange={handlePhotoSelect}
//                 className="hidden"
//                 disabled={photos.length >= 3 || isUploadingPhotos}
//               />

//               {/* Camera input for direct camera capture */}
//               <input
//                 ref={cameraInputRef}
//                 type="file"
//                 accept="image/*"
//                 capture="environment"
//                 onChange={handlePhotoSelect}
//                 className="hidden"
//                 disabled={photos.length >= 3 || isUploadingPhotos}
//                 webkitdirectory="false"
//                 multiple={false}
//               />

//               {photos.length < 3 ? (
//                 <div className="space-y-4">
//                   {isUploadingPhotos ? (
//                     <div className="flex flex-col items-center gap-2">
//                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
//                       <p>Uploading photos...</p>
//                     </div>
//                   ) : (
//                     <>
//                       {/* Gallery Selection */}
//                       <button
//                         type="button"
//                         onClick={() => fileInputRef.current?.click()}
//                         disabled={isUploadingPhotos}
//                         className="flex flex-col items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors"
//                       >
//                         <Upload className="w-8 h-8" />
//                         <p>Choose from Gallery</p>
//                         <p className="text-xs">JPG, PNG up to 5MB each</p>
//                       </button>

//                       {/* Camera Capture */}
//                       <button
//                         type="button"
//                         onClick={handleCameraCapture}
//                         disabled={isUploadingPhotos}
//                         className="flex flex-col items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors"
//                       >
//                         <CameraIcon className="w-8 h-8" />
//                         <p>Take Photo with Camera</p>
//                         <p className="text-xs">Capture directly from device</p>
//                       </button>
//                     </>
//                   )}
//                 </div>
//               ) : (
//                 <div className="text-muted-foreground">
//                   <Camera className="w-8 h-8 mx-auto mb-2" />
//                   <p>Maximum 3 photos reached</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Submit Button */}
//           <div className="flex justify-end gap-2 pt-4">
//             <Button type="button" variant="outline" onClick={onCancel}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting}>
//               {isSubmitting ? "Submitting..." : "Submit Vibe Check"}
//             </Button>
//           </div>
//         </form>
//       </CardContent>

//       {/* Camera Modal */}
//       {showCameraModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
//             <div className="text-center mb-4">
//               <h3 className="text-lg font-semibold">Take Photo</h3>
//               <p className="text-sm text-gray-600">
//                 Position your camera and tap capture
//               </p>
//             </div>

//             <div className="relative mb-4">
//               <video
//                 ref={videoRef}
//                 autoPlay
//                 playsInline
//                 muted
//                 className="w-full h-64 bg-gray-200 rounded-lg object-cover"
//                 style={{ transform: "scaleX(-1)" }} // Mirror the video for better UX
//               />
//               <canvas ref={canvasRef} className="hidden" />
//             </div>

//             <div className="flex gap-3">
//               <Button
//                 variant="outline"
//                 onClick={closeCamera}
//                 className="flex-1"
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={capturePhoto}
//                 className="flex-1 bg-green-600 hover:bg-green-700"
//               >
//                 <CameraIcon className="w-4 h-4 mr-2" />
//                 Capture
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </Card>
//   );
// }
// @ts-nocheck
// "use client";

// import { useState, useRef, useEffect } from "react";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
// import { Textarea } from "@/components/ui/textarea";
// import {
//   Star,
//   Wifi,
//   Volume2,
//   Plug,
//   Sofa,
//   Camera,
//   X,
//   Upload,
//   CameraIcon,
// } from "lucide-react";
// import { toast } from "sonner";
// import Image from "next/image";

// interface VibeCheckFormProps {
//   placeName: string;
//   placeId: string;
//   onComplete: () => void;
//   onCancel: () => void;
// }

// export function VibeCheckForm({
//   placeName,
//   placeId,
//   onComplete,
//   onCancel,
// }: VibeCheckFormProps) {
//   const [workabilityRating, setWorkabilityRating] = useState(0);
//   const [wifi, setWifi] = useState("");
//   const [noise, setNoise] = useState("");
//   const [outlets, setOutlets] = useState("");
//   const [comfort, setComfort] = useState("");
//   const [stickyNote, setStickyNote] = useState("");
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [photos, setPhotos] = useState<File[]>([]);
//   const [photoUrls, setPhotoUrls] = useState<string[]>([]);
//   const [isUploadingPhotos, setIsUploadingPhotos] = useState(false);
//   const [showCameraModal, setShowCameraModal] = useState(false);
//   const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
//   const fileInputRef = useRef<HTMLInputElement>(null);
//   const cameraInputRef = useRef<HTMLInputElement>(null);
//   const videoRef = useRef<HTMLVideoElement>(null);
//   const canvasRef = useRef<HTMLCanvasElement>(null);

//   const wifiOptions = [
//     { label: "Faster than ADHD thoughts", value: "fast" },
//     { label: "It works, mostly", value: "okay" },
//     { label: "Basically no WiFi", value: "none" },
//   ];

//   const noiseOptions = [
//     { label: "Dead Silent", value: "silent" },
//     { label: "Whisper Zone", value: "quiet" },
//     { label: "Noise Cancelling Required", value: "moderate" },
//     { label: "Straight Up Chaos", value: "loud" },
//   ];

//   const outletOptions = [
//     { label: "Outlet Paradise", value: "many" },
//     { label: "You might find one", value: "few" },
//     { label: "Come with a full battery", value: "none" },
//   ];

//   const comfortOptions = [
//     { label: "Could nap here", value: "comfortable" },
//     { label: "It's a seat", value: "uncomfortable" },
//   ];

//   // ---------- helpers ----------
//   const revokeAllPreviews = () => {
//     setPhotoUrls((prev) => {
//       prev.forEach((u) => URL.revokeObjectURL(u));
//       return [];
//     });
//   };

//   // compress big images before upload (keeps EXIF orientation as rendered by browser)
//   const preprocessImage = async (file: File): Promise<File> => {
//     try {
//       if (!file.type.startsWith("image/")) return file;

//       // small files: skip work
//       if (file.size <= 800 * 1024) return file;

//       const blobUrl = URL.createObjectURL(file);
//       const img = await new Promise<HTMLImageElement>((resolve, reject) => {
//         const i = new Image();
//         i.onload = () => resolve(i);
//         i.onerror = reject;
//         i.src = blobUrl;
//       });

//       const MAX_DIM = 1600; // cap largest dimension
//       let { width, height } = img;
//       const scale = Math.min(1, MAX_DIM / Math.max(width, height));
//       width = Math.round(width * scale);
//       height = Math.round(height * scale);

//       const canvas = document.createElement("canvas");
//       canvas.width = width;
//       canvas.height = height;
//       const ctx = canvas.getContext("2d");
//       if (!ctx) {
//         URL.revokeObjectURL(blobUrl);
//         return file;
//       }
//       ctx.drawImage(img, 0, 0, width, height);

//       const outType = file.type === "image/png" ? "image/png" : "image/jpeg";
//       const quality = outType === "image/png" ? undefined : 0.85;

//       const outBlob: Blob = await new Promise((res) =>
//         canvas.toBlob((b) => res(b || file), outType, quality as any)
//       );

//       URL.revokeObjectURL(blobUrl);

//       // if somehow bigger, keep original
//       if (outBlob.size >= file.size) return file;

//       const ext = outType === "image/png" ? "png" : "jpg";
//       return new File([outBlob], file.name.replace(/\.\w+$/, `.${ext}`), {
//         type: outType,
//       });
//     } catch {
//       return file; // on any error, fall back to original
//     }
//   };

//   const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const files = Array.from(e.target.files || []);
//     if (files.length === 0) return;

//     const validFiles = files.filter((file) => {
//       if (!file.type.startsWith("image/")) {
//         toast.error(`${file.name} is not an image file`);
//         return false;
//       }
//       if (file.type === "image/heic" || file.type === "image/heif") {
//         toast.error(
//           `${file.name} (HEIC/HEIF) is not supported by this uploader. Please use JPG or PNG.`
//         );
//         return false;
//       }
//       if (file.size > 5 * 1024 * 1024) {
//         toast.error(`${file.name} is too large. Please choose files under 5MB`);
//         return false;
//       }
//       return true;
//     });

//     if (validFiles.length === 0) return;

//     // Limit to 3 photos total
//     const newPhotos = [...photos, ...validFiles].slice(0, 3);
//     setPhotos(newPhotos);

//     // Previews
//     const newUrls = validFiles.map((file) => URL.createObjectURL(file));
//     setPhotoUrls((prev) => [...prev, ...newUrls].slice(0, 3));

//     // Clear the inputs
//     if (fileInputRef.current) fileInputRef.current.value = "";
//     if (cameraInputRef.current) cameraInputRef.current.value = "";
//   };

//   // drag & drop (optional but nice)
//   const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
//     e.preventDefault();
//     e.stopPropagation();
//     const items = Array.from(e.dataTransfer.files || []);
//     if (!items.length) return;
//     handlePhotoSelect({ target: { files: items } } as any);
//   };

//   const handleCameraCapture = async () => {
//     try {
//       if (navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
//         const stream = await navigator.mediaDevices.getUserMedia({
//           video: {
//             facingMode: "environment",
//             width: { ideal: 1280 },
//             height: { ideal: 720 },
//           },
//         });

//         setCameraStream(stream);
//         setShowCameraModal(true);

//         if (videoRef.current) {
//           videoRef.current.srcObject = stream;
//           videoRef.current.onloadedmetadata = () => {
//             videoRef.current?.play();
//           };
//         }
//       } else {
//         if (cameraInputRef.current) cameraInputRef.current.click();
//       }
//     } catch (error) {
//       console.error("Camera access error:", error);
//       toast.error(
//         "Camera access denied. Please allow camera access in your browser settings."
//       );
//       if (cameraInputRef.current) cameraInputRef.current.click();
//     }
//   };

//   const capturePhoto = () => {
//     if (!videoRef.current || !canvasRef.current) return;

//     const video = videoRef.current;
//     const canvas = canvasRef.current;
//     const context = canvas.getContext("2d");
//     if (!context) return;

//     // Set canvas dimensions to match video
//     canvas.width = video.videoWidth;
//     canvas.height = video.videoHeight;

//     context.drawImage(video, 0, 0, canvas.width, canvas.height);

//     canvas.toBlob(
//       (blob) => {
//         if (blob) {
//           const file = new File([blob], `camera-photo-${Date.now()}.jpg`, {
//             type: "image/jpeg",
//           });

//           const newPhotos = [...photos, file].slice(0, 3);
//           setPhotos(newPhotos);

//           const url = URL.createObjectURL(blob);
//           setPhotoUrls((prev) => [...prev, url].slice(0, 3));

//           closeCamera();
//         }
//       },
//       "image/jpeg",
//       0.85
//     );
//   };

//   const closeCamera = () => {
//     if (cameraStream) {
//       cameraStream.getTracks().forEach((track) => track.stop());
//       setCameraStream(null);
//     }
//     setShowCameraModal(false);
//   };

//   // Handle video stream when modal opens
//   useEffect(() => {
//     if (showCameraModal && cameraStream && videoRef.current) {
//       videoRef.current.srcObject = cameraStream;
//       videoRef.current.onloadedmetadata = () => {
//         videoRef.current?.play().catch(console.error);
//       };
//     }
//   }, [showCameraModal, cameraStream]);

//   // Cleanup object URLs and camera on unmount
//   useEffect(() => {
//     return () => {
//       revokeAllPreviews();
//       if (cameraStream) cameraStream.getTracks().forEach((t) => t.stop());
//     };
//   }, [cameraStream]);

//   const removePhoto = (index: number) => {
//     setPhotos((prev) => prev.filter((_, i) => i !== index));
//     setPhotoUrls((prev) => {
//       const url = prev[index];
//       if (url) URL.revokeObjectURL(url);
//       return prev.filter((_, i) => i !== index);
//     });
//   };

//   const uploadPhotos = async (): Promise<string[]> => {
//     if (photos.length === 0) return [];
//     setIsUploadingPhotos(true);

//     try {
//       // compress first (speed + bandwidth)
//       const prepared = await Promise.all(photos.map(preprocessImage));

//       // upload in parallel; if one fails, throw
//       const results = await Promise.all(
//         prepared.map(async (photo, i) => {
//           const formData = new FormData();
//           formData.append("file", photo, photo.name);
//           formData.append("folder", "vibe-checks");

//           const response = await fetch("/api/upload/vibe-photo", {
//             method: "POST",
//             body: formData,
//           });

//           if (!response.ok) {
//             let msg = `Failed to upload photo ${i + 1}`;
//             try {
//               const data = await response.json();
//               if (data?.error) msg = data.error;
//             } catch {}
//             throw new Error(msg);
//           }

//           const data = await response.json();
//           if (!data?.url) throw new Error("Upload did not return a URL");
//           return data.url as string;
//         })
//       );

//       return results;
//     } finally {
//       setIsUploadingPhotos(false);
//     }
//   };

//   const handleSubmit = async (e: React.FormEvent) => {
//     e.preventDefault();

//     if (workabilityRating === 0) {
//       toast.error("Please rate the workability");
//       return;
//     }

//     setIsSubmitting(true);

//     try {
//       let uploadedUrls: string[] = [];
//       if (photos.length > 0) {
//         uploadedUrls = await uploadPhotos();
//       }

//       const response = await fetch("/api/vibe-checks", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify({
//           place_id: placeId,
//           workability_rating: workabilityRating,
//           wifi,
//           noise,
//           outlets,
//           comfort,
//           sticky_note: stickyNote,
//           photos: uploadedUrls,
//         }),
//       });

//       if (response.ok) {
//         toast.success("Vibe check submitted successfully!");
//         // clear local images + previews to avoid leaks
//         setPhotos([]);
//         revokeAllPreviews();
//         setTimeout(() => onComplete(), 800);
//       } else {
//         const error = await response.json().catch(() => ({}));
//         toast.error(error?.error || "Failed to submit vibe check");
//       }
//     } catch (error: any) {
//       console.error("Error submitting vibe check:", error);
//       toast.error(
//         error?.message || "Failed to submit vibe check. Please try again."
//       );
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <Card className="w-full max-w-2xl mx-auto font-handwritten">
//       <CardHeader>
//         <CardTitle className="text-2xl text-center">Vibe Check</CardTitle>
//         <p className="text-center text-muted-foreground">
//           Leave the first review for this new spot!
//         </p>
//       </CardHeader>
//       <CardContent>
//         <form onSubmit={handleSubmit} className="space-y-6 ">
//           {/* Workability Rating */}
//           <div>
//             <label className="text-sm font-medium mb-2 block">
//               Workability Rating
//             </label>
//             <div className="flex gap-1">
//               {[1, 2, 3, 4, 5].map((rating) => (
//                 <button
//                   key={rating}
//                   type="button"
//                   onClick={() => setWorkabilityRating(rating)}
//                   className="p-1"
//                 >
//                   <Star
//                     className={`w-6 h-6 ${
//                       rating <= workabilityRating
//                         ? "fill-yellow-400 text-yellow-400"
//                         : "text-gray-300"
//                     }`}
//                   />
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* WiFi */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Wifi className="w-4 h-4" />
//               WIFI
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {wifiOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setWifi(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     wifi === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Noise Level */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Volume2 className="w-4 h-4" />
//               Noise Level
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {noiseOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setNoise(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     noise === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Power Outlets */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Plug className="w-4 h-4" />
//               Power Outlets
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {outletOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setOutlets(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     outlets === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Comfort */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Sofa className="w-4 h-4" />
//               Comfort
//             </label>
//             <div className="grid grid-cols-1 gap-2">
//               {comfortOptions.map((option) => (
//                 <button
//                   key={option.value}
//                   type="button"
//                   onClick={() => setComfort(option.value)}
//                   className={`p-3 text-left rounded-lg border transition-colors ${
//                     comfort === option.value
//                       ? "border-primary bg-primary/10 text-primary"
//                       : "border-border hover:bg-muted/50"
//                   }`}
//                 >
//                   {option.label}
//                 </button>
//               ))}
//             </div>
//           </div>

//           {/* Sticky Note */}
//           <div>
//             <label className="text-sm font-medium mb-2 block">
//               Sticky Note
//             </label>
//             <Textarea
//               placeholder="Share a secret tip or a quick thought... (140 chars)"
//               value={stickyNote}
//               onChange={(e) => setStickyNote(e.target.value)}
//               maxLength={140}
//               className="min-h-[80px]"
//             />
//             <p className="text-xs text-muted-foreground mt-1">
//               {stickyNote.length}/140 characters
//             </p>
//           </div>

//           {/* Add Photos */}
//           <div>
//             <label className="text-sm font-medium mb-2 block flex items-center gap-2">
//               <Camera className="w-4 h-4" />
//               Add Photos
//             </label>

//             {/* Photo Preview Grid */}
//             {photoUrls.length > 0 && (
//               <div className="grid grid-cols-3 gap-2 mb-4">
//                 {photoUrls.map((url, index) => (
//                   <div key={index} className="relative group">
//                     <Image
//                       src={url}
//                       alt={`Preview ${index + 1}`}
//                       width={100}
//                       height={100}
//                       unoptimized
//                       className="w-full h-24 object-cover rounded-lg"
//                     />
//                     <button
//                       type="button"
//                       onClick={() => removePhoto(index)}
//                       className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
//                     >
//                       <X className="w-3 h-3" />
//                     </button>
//                   </div>
//                 ))}
//               </div>
//             )}

//             {/* Upload Area */}
//             <div
//               className="border-2 border-dashed border-border rounded-lg p-6 text-center"
//               onDragOver={(e) => {
//                 e.preventDefault();
//                 e.stopPropagation();
//               }}
//               onDrop={onDrop}
//             >
//               <input
//                 ref={fileInputRef}
//                 type="file"
//                 accept="image/*"
//                 multiple
//                 onChange={handlePhotoSelect}
//                 className="hidden"
//                 disabled={photos.length >= 3 || isUploadingPhotos}
//               />

//               {/* Camera input for direct camera capture */}
//               <input
//                 ref={cameraInputRef}
//                 type="file"
//                 accept="image/*"
//                 capture="environment"
//                 onChange={handlePhotoSelect}
//                 className="hidden"
//                 disabled={photos.length >= 3 || isUploadingPhotos}
//               />

//               {photos.length < 3 ? (
//                 <div className="space-y-4">
//                   {isUploadingPhotos ? (
//                     <div className="flex flex-col items-center gap-2">
//                       <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
//                       <p>Uploading photos...</p>
//                     </div>
//                   ) : (
//                     <>
//                       {/* Gallery Selection */}
//                       <button
//                         type="button"
//                         onClick={() => fileInputRef.current?.click()}
//                         disabled={isUploadingPhotos}
//                         className="flex flex-col items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors"
//                       >
//                         <Upload className="w-8 h-8" />
//                         <p>Choose from Gallery</p>
//                         <p className="text-xs">JPG, PNG up to 5MB each</p>
//                       </button>

//                       {/* Camera Capture */}
//                       <button
//                         type="button"
//                         onClick={handleCameraCapture}
//                         disabled={isUploadingPhotos}
//                         className="flex flex-col items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors"
//                       >
//                         <CameraIcon className="w-8 h-8" />
//                         <p>Take Photo with Camera</p>
//                         <p className="text-xs">Capture directly from device</p>
//                       </button>
//                     </>
//                   )}
//                 </div>
//               ) : (
//                 <div className="text-muted-foreground">
//                   <Camera className="w-8 h-8 mx-auto mb-2" />
//                   <p>Maximum 3 photos reached</p>
//                 </div>
//               )}
//             </div>
//           </div>

//           {/* Submit Button */}
//           <div className="flex justify-end gap-2 pt-4">
//             <Button type="button" variant="outline" onClick={onCancel}>
//               Cancel
//             </Button>
//             <Button type="submit" disabled={isSubmitting || isUploadingPhotos}>
//               {isSubmitting ? "Submitting..." : "Submit Vibe Check"}
//             </Button>
//           </div>
//         </form>
//       </CardContent>

//       {/* Camera Modal */}
//       {showCameraModal && (
//         <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
//           <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
//             <div className="text-center mb-4">
//               <h3 className="text-lg font-semibold">Take Photo</h3>
//               <p className="text-sm text-gray-600">
//                 Position your camera and tap capture
//               </p>
//             </div>

//             <div className="relative mb-4">
//               <video
//                 ref={videoRef}
//                 autoPlay
//                 playsInline
//                 muted
//                 className="w-full h-64 bg-gray-200 rounded-lg object-cover"
//                 style={{ transform: "scaleX(-1)" }}
//               />
//               <canvas ref={canvasRef} className="hidden" />
//             </div>

//             <div className="flex gap-3">
//               <Button
//                 variant="outline"
//                 onClick={closeCamera}
//                 className="flex-1"
//               >
//                 Cancel
//               </Button>
//               <Button
//                 onClick={capturePhoto}
//                 className="flex-1 bg-green-600 hover:bg-green-700"
//               >
//                 <CameraIcon className="w-4 h-4 mr-2" />
//                 Capture
//               </Button>
//             </div>
//           </div>
//         </div>
//       )}
//     </Card>
//   );
// }
// @ts-nocheck
// @ts-nocheck
"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import {
  Star,
  Wifi,
  Volume2,
  Plug,
  Sofa,
  Camera,
  X,
  Upload,
  CameraIcon,
} from "lucide-react";
import { toast } from "sonner";
import Image from "next/image";

interface VibeCheckFormProps {
  placeName: string;
  placeId: string;
  onComplete: () => void;
  onCancel: () => void;
}

const MIN_PHOTOS = 3;

export function VibeCheckForm({
  placeName,
  placeId,
  onComplete,
  onCancel,
}: VibeCheckFormProps) {
  const router = useRouter();

  const [workabilityRating, setWorkabilityRating] = useState(0);
  const [wifi, setWifi] = useState("");
  const [noise, setNoise] = useState("");
  const [outlets, setOutlets] = useState("");
  const [comfort, setComfort] = useState("");
  const [stickyNote, setStickyNote] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [photos, setPhotos] = useState<File[]>([]);
  const [photoUrls, setPhotoUrls] = useState<string[]>([]);
  const [isUploadingPhotos, setIsUploadingPhotos] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{
    current: number;
    total: number;
  } | null>(null);

  const [showCameraModal, setShowCameraModal] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const wifiOptions = [
    { label: "Faster than ADHD thoughts", value: "fast" },
    { label: "It works, mostly", value: "okay" },
    { label: "Basically no WiFi", value: "none" },
  ];
  const noiseOptions = [
    { label: "Dead Silent", value: "silent" },
    { label: "Whisper Zone", value: "quiet" },
    { label: "Noise Cancelling Required", value: "moderate" },
    { label: "Straight Up Chaos", value: "loud" },
  ];
  const outletOptions = [
    { label: "Outlet Paradise", value: "many" },
    { label: "You might find one", value: "few" },
    { label: "Come with a full battery", value: "none" },
  ];
  const comfortOptions = [
    { label: "Could nap here", value: "comfortable" },
    { label: "It's a seat", value: "uncomfortable" },
  ];

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const validFiles = files.filter((file) => {
      if (!file.type.startsWith("image/")) {
        toast.error(`${file.name} is not an image file`);
        return false;
      }
      if (file.size > 40 * 1024 * 1024) {
        toast.error(
          `${file.name} is too large. Please choose files under 30MB`
        );
        return false;
      }
      return true;
    });
    if (!validFiles.length) return;

    setPhotos((prev) => [...prev, ...validFiles]);
    const newUrls = validFiles.map((f) => URL.createObjectURL(f));
    setPhotoUrls((prev) => [...prev, ...newUrls]);

    if (fileInputRef.current) fileInputRef.current.value = "";
    if (cameraInputRef.current) cameraInputRef.current.value = "";
  };

  const handleCameraCapture = async () => {
    try {
      if (navigator.mediaDevices?.getUserMedia) {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            facingMode: "environment",
            width: { ideal: 1280 },
            height: { ideal: 720 },
          },
        });
        setCameraStream(stream);
        setShowCameraModal(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.onloadedmetadata = () => videoRef.current?.play();
        }
      } else {
        cameraInputRef.current?.click();
      }
    } catch (err) {
      console.error("Camera access error:", err);
      toast.error(
        "Camera access denied. Please allow camera access in your browser settings."
      );
      cameraInputRef.current?.click();
    }
  };

  const capturePhoto = () => {
    if (!videoRef.current || !canvasRef.current) return;
    const video = videoRef.current;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

    canvas.toBlob(
      (blob) => {
        if (!blob) return;
        const file = new File([blob], `camera-photo-${Date.now()}.jpg`, {
          type: "image/jpeg",
        });
        setPhotos((prev) => [...prev, file]);
        const url = URL.createObjectURL(blob);
        setPhotoUrls((prev) => [...prev, url]);
        closeCamera();
      },
      "image/jpeg",
      0.8
    );
  };

  const closeCamera = () => {
    if (cameraStream) {
      cameraStream.getTracks().forEach((t) => t.stop());
      setCameraStream(null);
    }
    setShowCameraModal(false);
  };

  useEffect(() => {
    if (showCameraModal && cameraStream && videoRef.current) {
      videoRef.current.srcObject = cameraStream;
      videoRef.current.onloadedmetadata = () => {
        videoRef.current?.play().catch(console.error);
      };
    }
  }, [showCameraModal, cameraStream]);

  const removePhoto = (index: number) => {
    setPhotos((prev) => prev.filter((_, i) => i !== index));
    setPhotoUrls((prev) => {
      const url = prev[index];
      if (url) URL.revokeObjectURL(url);
      return prev.filter((_, i) => i !== index);
    });
  };

  const uploadPhotos = async (): Promise<string[]> => {
    if (photos.length === 0) return [];
    setIsUploadingPhotos(true);
    setUploadProgress({ current: 0, total: photos.length });
    const uploadedUrls: string[] = [];

    try {
      // Sequential upload to keep the UI progress simple & predictable
      for (let i = 0; i < photos.length; i++) {
        // update progress to “about to upload #i+1”
        setUploadProgress({ current: i, total: photos.length });

        const photo = photos[i];
        const formData = new FormData();
        formData.append("file", photo);
        formData.append("folder", "vibe-checks");

        const response = await fetch("/api/upload/vibe-photo", {
          method: "POST",
          body: formData,
        });
        if (!response.ok) {
          throw new Error(`Failed to upload photo ${i + 1}`);
        }
        const data = await response.json();
        uploadedUrls.push(data.url);

        // mark finished this one
        setUploadProgress({ current: i + 1, total: photos.length });
      }

      return uploadedUrls;
    } finally {
      setIsUploadingPhotos(false);
      // keep final progress visible for a beat; will clear after submit completes
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (workabilityRating === 0) {
      toast.error("Please rate the workability");
      return;
    }
    if (photos.length < MIN_PHOTOS) {
      toast.error(`Please add at least ${MIN_PHOTOS} photos`);
      return;
    }

    setIsSubmitting(true);
    try {
      let uploadedPhotoUrls: string[] = [];
      if (photos.length > 0) {
        uploadedPhotoUrls = await uploadPhotos();
      }

      const response = await fetch("/api/vibe-checks", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          place_id: placeId,
          workability_rating: workabilityRating,
          wifi,
          noise,
          outlets,
          comfort,
          sticky_note: stickyNote,
          photos: uploadedPhotoUrls,
        }),
      });

      if (response.ok) {
        toast.success("Vibe check submitted successfully!");
        // clear progress once submit is done
        setUploadProgress(null);
        setTimeout(() => {
          onComplete?.();
          router.push(`/spot/${placeId}#vibes`);
        }, 800);
      } else {
        const error = await response.json();
        toast.error(error.error || "Failed to submit vibe check");
      }
    } catch (error) {
      console.error("Error submitting vibe check:", error);
      toast.error("Failed to submit vibe check. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const countPercent =
    uploadProgress && uploadProgress.total > 0
      ? Math.round((uploadProgress.current / uploadProgress.total) * 100)
      : 0;

  return (
    <Card className="w-full max-w-2xl mx-auto font-handwritten">
      <CardHeader>
        <CardTitle className="text-2xl text-center">Vibe Check</CardTitle>
        <p className="text-center text-muted-foreground">
          Leave the first review for this new spot!
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6 ">
          {/* Workability Rating */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Workability Rating
            </label>
            <div className="flex gap-1">
              {[1, 2, 3, 4, 5].map((rating) => (
                <button
                  key={rating}
                  type="button"
                  onClick={() => setWorkabilityRating(rating)}
                  className="p-1"
                >
                  <Star
                    className={`w-6 h-6 ${
                      rating <= workabilityRating
                        ? "fill-yellow-400 text-yellow-400"
                        : "text-gray-300"
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* WiFi */}
          <div>
            <label className="text-sm font-medium mb-2 block flex items-center gap-2">
              <Wifi className="w-4 h-4" />
              WIFI
            </label>
            <div className="grid grid-cols-1 gap-2">
              {wifiOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setWifi(option.value)}
                  className={`p-3 text-left rounded-lg border transition-colors ${
                    wifi === option.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted/50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Noise Level */}
          <div>
            <label className="text-sm font-medium mb-2 block flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              Noise Level
            </label>
            <div className="grid grid-cols-1 gap-2">
              {noiseOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setNoise(option.value)}
                  className={`p-3 text-left rounded-lg border transition-colors ${
                    noise === option.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted/50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Power Outlets */}
          <div>
            <label className="text-sm font-medium mb-2 block flex items-center gap-2">
              <Plug className="w-4 h-4" />
              Power Outlets
            </label>
            <div className="grid grid-cols-1 gap-2">
              {outletOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setOutlets(option.value)}
                  className={`p-3 text-left rounded-lg border transition-colors ${
                    outlets === option.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted/50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Comfort */}
          <div>
            <label className="text-sm font-medium mb-2 block flex items-center gap-2">
              <Sofa className="w-4 h-4" />
              Comfort
            </label>
            <div className="grid grid-cols-1 gap-2">
              {comfortOptions.map((option) => (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setComfort(option.value)}
                  className={`p-3 text-left rounded-lg border transition-colors ${
                    comfort === option.value
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border hover:bg-muted/50"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {/* Sticky Note */}
          <div>
            <label className="text-sm font-medium mb-2 block">
              Sticky Note
            </label>
            <Textarea
              placeholder="Share a secret tip or a quick thought... (140 chars)"
              value={stickyNote}
              onChange={(e) => setStickyNote(e.target.value)}
              maxLength={140}
              className="min-h-[80px]"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {stickyNote.length}/140 characters
            </p>
          </div>

          {/* Add Photos */}
          <div>
            <label className="text-sm font-medium mb-2 block flex items-center gap-2">
              <Camera className="w-4 h-4" />
              Add Photos{" "}
              <span className="text-xs text-muted-foreground">
                (minimum {MIN_PHOTOS})
              </span>
            </label>

            {/* Previews */}
            {photoUrls.length > 0 && (
              <div className="grid grid-cols-3 md:grid-cols-4 gap-2 mb-4">
                {photoUrls.map((url, index) => (
                  <div key={index} className="relative group">
                    <Image
                      src={url}
                      alt={`Preview ${index + 1}`}
                      width={120}
                      height={120}
                      unoptimized
                      className="w-full h-24 object-cover rounded-lg"
                    />
                    <button
                      type="button"
                      onClick={() => removePhoto(index)}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label="Remove photo"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handlePhotoSelect}
                className="hidden"
                disabled={isUploadingPhotos}
              />
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handlePhotoSelect}
                className="hidden"
                disabled={isUploadingPhotos}
              />

              <div className="space-y-4">
                {/* Progress state */}
                {isUploadingPhotos || uploadProgress ? (
                  <div className="space-y-2">
                    <div className="text-sm font-medium">
                      Uploading {uploadProgress?.current ?? 0} of{" "}
                      {uploadProgress?.total ?? photos.length}
                      {uploadProgress
                        ? ` (${Math.max(0, Math.min(100, countPercent))}%)`
                        : ""}
                    </div>
                    <div
                      className="w-full bg-muted rounded-full h-2.5 overflow-hidden"
                      role="progressbar"
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-valuenow={countPercent}
                    >
                      <div
                        className="h-2.5 bg-primary rounded-full transition-all"
                        style={{ width: `${countPercent}%` }}
                      />
                    </div>
                    <p className="text-xs text-muted-foreground">
                      Please keep this tab open while we upload your photos.
                    </p>
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="flex flex-col items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <Upload className="w-8 h-8" />
                      <p>Choose from Gallery</p>
                      <p className="text-xs">JPG, PNG up to 5MB each</p>
                    </button>

                    <button
                      type="button"
                      onClick={handleCameraCapture}
                      className="flex flex-col items-center gap-2 w-full text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <CameraIcon className="w-8 h-8" />
                      <p>Take Photo with Camera</p>
                      <p className="text-xs">Capture directly from device</p>
                    </button>
                  </>
                )}
              </div>

              <p className="text-xs text-muted-foreground mt-4">
                {photos.length} photo{photos.length === 1 ? "" : "s"} selected.
                {photos.length < MIN_PHOTOS && (
                  <> Add at least {MIN_PHOTOS} to continue.</>
                )}
              </p>
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={onCancel}>
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={
                isSubmitting || isUploadingPhotos || photos.length < MIN_PHOTOS
              }
              title={
                photos.length < MIN_PHOTOS
                  ? `Add at least ${MIN_PHOTOS} photos`
                  : undefined
              }
            >
              {isSubmitting ? "Submitting..." : "Submit Vibe Check"}
            </Button>
          </div>
        </form>
      </CardContent>

      {/* Camera Modal */}
      {showCameraModal && (
        <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="text-center mb-4">
              <h3 className="text-lg font-semibold">Take Photo</h3>
              <p className="text-sm text-gray-600">
                Position your camera and tap capture
              </p>
            </div>

            <div className="relative mb-4">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full h-64 bg-gray-200 rounded-lg object-cover"
                style={{ transform: "scaleX(-1)" }}
              />
              <canvas ref={canvasRef} className="hidden" />
            </div>

            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={closeCamera}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={capturePhoto}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                <CameraIcon className="w-4 h-4 mr-2" />
                Capture
              </Button>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
