"use client"

import type React from "react"

import { ArrowLeft, Wifi, Speaker, Zap, Sofa, MessageSquare, Camera, BatteryWarning, WifiOff, ThumbsUp, ThumbsDown } from 'lucide-react'
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import Link from "next/link"
import { StarRating } from "@/components/ui/star-rating"
import { useSearchParams, useRouter } from "next/navigation"
import { VibeSelector } from "@/components/ui/vibe-selector"
import { useAuth } from "@/hooks/use-auth"
import { useEffect, useState } from "react"

const wifiOptions = [
  { label: "Faster than ADHD thoughts", value: "fast", icon: Wifi },
  { label: "It works, mostly", value: "slow", icon: Wifi },
  { label: "Basically no WiFi", value: "none", icon: WifiOff },
];

const noiseOptions = [
  { label: "Dead Silent", value: "silent", icon: Speaker },
  { label: "Whisper Zone", value: "quiet", icon: Speaker },
  { label: "Noise Cancelling Required", value: "moderate", icon: Speaker },
  { label: "Straight Up Chaos", value: "loud", icon: Speaker },
];

const outletOptions = [
  { label: "Outlet Paradise", value: "many", icon: Zap },
  { label: "You might find one", value: "few", icon: Zap },
  { label: "Come with a full battery", value: "none", icon: BatteryWarning },
];

const comfortOptions = [
  { label: "Could nap here", value: "comfortable", icon: ThumbsUp },
  { label: "It's a seat", value: "not-comfortable", icon: ThumbsDown },
];

export default function ReviewPage({ params }: { params: { id: string } }) {
  const { user, openSignInPrompt } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const isNewSpot = searchParams.get("new") === "true"
  const [isSubmitting, setIsSubmitting] = useState(false)

  useEffect(() => {
    if (!user) {
      router.push(`/spot/${params.id}`)
      openSignInPrompt()
    }
  }, [user, router, openSignInPrompt, params.id])

  if (!user) {
    return null
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    const formData = new FormData(e.target as HTMLFormElement)
    const data = Object.fromEntries(formData.entries())
    
    try {
      // Save sticky note if provided
      if (data.stickyNote && data.stickyNote.trim()) {
        const stickyNoteResponse = await fetch('/api/places/sticky-notes', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            place_id: params.id,
            text: data.stickyNote.trim()
          }),
        })

        if (!stickyNoteResponse.ok) {
          throw new Error('Failed to save sticky note')
        }
      }

      // Save vibe check data (you can expand this to save ratings to a reviews table)
      console.log("Vibe Check Data:", data)
      
      // Show success message
      alert("Vibe Check submitted successfully!")
      
      // Redirect back to the spot page
      router.push(`/spot/${params.id}`)
    } catch (error) {
      console.error('Error submitting vibe check:', error)
      alert("Failed to submit vibe check. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="bg-background min-h-screen font-handwritten text-foreground">
      <div className="container mx-auto px-4 py-8 max-w-2xl">
        <header className="mb-6">
          <Link
            href={`/spot/${params.id}`}
            className="flex items-center gap-2 text-lg text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            Back to Spot
          </Link>
          <div className="mt-4 text-center">
            <h1 className="text-5xl md:text-6xl font-bold">Vibe Check</h1>
            <p className="text-lg mt-1">
              {isNewSpot ? "Leave the first review for this new spot!" : "How was your visit?"}
            </p>
          </div>
        </header>

        <form onSubmit={handleSubmit}>
          <Card className="rounded-2xl border-2 border-border shadow-lg">
            <CardContent className="p-6 space-y-8">
              <div className="space-y-3">
                <Label className="text-xl font-bold">Workability Rating</Label>
                <StarRating onRatingChange={(rating) => console.log(rating)} />
                <input type="hidden" name="workabilityRating" value="0" />
              </div>

              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-2">
                  <Label className="text-lg font-bold flex items-center gap-2">
                    <Wifi /> WiFi
                  </Label>
                  <VibeSelector name="wifi" options={wifiOptions} />
                </div>
                <div className="space-y-2">
                  <Label className="text-lg font-bold flex items-center gap-2">
                    <Speaker /> Noise Level
                  </Label>
                  <VibeSelector name="noise" options={noiseOptions} />
                </div>
                <div className="space-y-2">
                  <Label className="text-lg font-bold flex items-center gap-2">
                    <Zap /> Power Outlets
                  </Label>
                  <VibeSelector name="outlets" options={outletOptions} />
                </div>
                <div className="space-y-2">
                  <Label className="text-lg font-bold flex items-center gap-2">
                    <Sofa /> Comfort
                  </Label>
                  <VibeSelector name="comfort" options={comfortOptions} />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="sticky-note" className="text-xl font-bold flex items-center gap-2">
                  <MessageSquare /> Sticky Note
                </Label>
                <Textarea
                  id="sticky-note"
                  name="stickyNote"
                  placeholder="Share a secret tip or a quick thought... (140 chars)"
                  className="text-base rounded-xl min-h-[100px]"
                  maxLength={140}
                />
              </div>

              <div className="space-y-2">
                <Label className="text-xl font-bold flex items-center gap-2">
                  <Camera /> Add Photos
                </Label>
                <Button type="button" variant="outline" className="w-full h-20 border-dashed bg-card hover:bg-muted">
                  <Camera className="w-6 h-6 mr-2 text-muted-foreground" />
                  <span className="text-muted-foreground">Add Photos (Coming Soon)</span>
                </Button>
              </div>

              <Button 
                type="submit" 
                size="lg" 
                className="w-full text-xl h-14 rounded-xl"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Submitting..." : "Submit Vibe Check"}
              </Button>
            </CardContent>
          </Card>
        </form>
      </div>
    </div>
  )
}
