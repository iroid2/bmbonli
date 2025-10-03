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
  Star,
  Wifi,
  Volume2,
  Plug,
  Sofa,
  MapPin,
  Calendar,
  User,
} from "lucide-react";

interface VibeData {
  workability_rating?: number;
  wifi?: string;
  noise?: string;
  outlets?: string;
  comfort?: string;
  photos?: string[];
}

interface StickyNoteDetail {
  id: string;
  content: string;
  vibe_data?: string;
  created_at: string;
  place_id: string;
  place_name: string;
}

interface StickyNoteDetailPopupProps {
  isOpen: boolean;
  onClose: () => void;
  stickyNote: StickyNoteDetail | null;
}

export function StickyNoteDetailPopup({
  isOpen,
  onClose,
  stickyNote,
}: StickyNoteDetailPopupProps) {
  if (!stickyNote) return null;

  const vibeData: VibeData = stickyNote.vibe_data
    ? JSON.parse(stickyNote.vibe_data)
    : {};

  const getWifiLabel = (wifi?: string) => {
    switch (wifi) {
      case "fast":
        return "Faster than ADHD thoughts";
      case "okay":
        return "It works, mostly";
      case "none":
        return "Basically no WiFi";
      default:
        return "Not rated";
    }
  };

  const getNoiseLabel = (noise?: string) => {
    switch (noise) {
      case "silent":
        return "Dead Silent";
      case "quiet":
        return "Whisper Zone";
      case "moderate":
        return "Noise Cancelling Required";
      case "loud":
        return "Straight Up Chaos";
      default:
        return "Not rated";
    }
  };

  const getOutletsLabel = (outlets?: string) => {
    switch (outlets) {
      case "many":
        return "Outlet Paradise";
      case "few":
        return "You might find one";
      case "none":
        return "Come with a full battery";
      default:
        return "Not rated";
    }
  };

  const getComfortLabel = (comfort?: string) => {
    switch (comfort) {
      case "comfortable":
        return "Could nap here";
      case "uncomfortable":
        return "It's a seat";
      default:
        return "Not rated";
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl font-handwritten">
            Vibe Check Details
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Place Information */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-1" />
                <div>
                  <h3 className="font-semibold text-lg">
                    {stickyNote.place_name}
                  </h3>
                  <p className="text-muted-foreground">
                    @{stickyNote.place_name}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Vibe Ratings */}
          {vibeData.workability_rating && (
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3 flex items-center gap-2">
                  <Star className="w-4 h-4" />
                  Workability Rating
                </h4>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <Star
                      key={rating}
                      className={`w-6 h-6 ${
                        rating <= (vibeData.workability_rating || 0)
                          ? "fill-yellow-400 text-yellow-400"
                          : "text-gray-300"
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm text-muted-foreground">
                    {vibeData.workability_rating}/5
                  </span>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Vibe Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {vibeData.wifi && (
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Wifi className="w-4 h-4" />
                    WiFi
                  </h4>
                  <Badge variant="secondary">
                    {getWifiLabel(vibeData.wifi)}
                  </Badge>
                </CardContent>
              </Card>
            )}

            {vibeData.noise && (
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Volume2 className="w-4 h-4" />
                    Noise Level
                  </h4>
                  <Badge variant="secondary">
                    {getNoiseLabel(vibeData.noise)}
                  </Badge>
                </CardContent>
              </Card>
            )}

            {vibeData.outlets && (
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Plug className="w-4 h-4" />
                    Power Outlets
                  </h4>
                  <Badge variant="secondary">
                    {getOutletsLabel(vibeData.outlets)}
                  </Badge>
                </CardContent>
              </Card>
            )}

            {vibeData.comfort && (
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-semibold mb-2 flex items-center gap-2">
                    <Sofa className="w-4 h-4" />
                    Comfort
                  </h4>
                  <Badge variant="secondary">
                    {getComfortLabel(vibeData.comfort)}
                  </Badge>
                </CardContent>
              </Card>
            )}
          </div>

          {/* Photos */}
          {vibeData.photos && vibeData.photos.length > 0 && (
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3">Photos</h4>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {vibeData.photos.map((photoUrl, index) => (
                    <div key={index} className="relative group">
                      <img
                        src={photoUrl}
                        alt={`Vibe check photo ${index + 1}`}
                        className="w-full h-48 object-cover rounded-lg border-2 border-gray-200 hover:border-primary transition-colors cursor-pointer"
                        onClick={() => window.open(photoUrl, "_blank")}
                      />
                      <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-10 transition-all rounded-lg flex items-center justify-center">
                        <span className="text-white opacity-0 group-hover:opacity-100 text-sm font-medium">
                          Click to view full size
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}

          {/* Sticky Note Content */}
          {stickyNote.content && (
            <Card>
              <CardContent className="p-4">
                <h4 className="font-semibold mb-3">Sticky Note</h4>
                <p className="text-muted-foreground italic">
                  "{stickyNote.content}"
                </p>
              </CardContent>
            </Card>
          )}

          {/* Metadata */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="w-4 h-4" />
                  <span>Posted {formatDate(stickyNote.created_at)}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  );
}
