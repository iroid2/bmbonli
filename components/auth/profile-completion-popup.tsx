"use client"

import type React from "react"
import { useState, useRef, useEffect } from "react"
import { useAuth } from "@/hooks/use-auth"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Camera, Upload, AlertCircle, CheckCircle } from "lucide-react"
import { toast } from "sonner"

interface ProfileCompletionPopupProps {
  isOpen: boolean
  onClose: () => void
  onComplete: () => void
  initialUniversity?: string
  initialWork?: string
  initialBio?: string
  initialAvatarUrl?: string
}

export function ProfileCompletionPopup({ isOpen, onClose, onComplete, initialUniversity, initialWork, initialBio, initialAvatarUrl }: ProfileCompletionPopupProps) {
  const { user, setUser } = useAuth()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)
  
  const [formData, setFormData] = useState({
    university: initialUniversity || "",
    work: initialWork || "",
    bio: initialBio || "",
    profilePicture: null as File | null,
    profilePictureUrl: initialAvatarUrl || user?.avatar_url || ""
  })

  // Keep form values in sync when opening with different initial data
  useEffect(() => {
    if (isOpen) {
      setFormData((prev) => ({
        ...prev,
        university: initialUniversity || prev.university || "",
        work: initialWork || prev.work || "",
        bio: initialBio || prev.bio || "",
        profilePicture: null,
        profilePictureUrl: initialAvatarUrl || user?.avatar_url || prev.profilePictureUrl || "",
      }))
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, initialUniversity, initialWork, initialBio, initialAvatarUrl])

  const isFormValid = Boolean(
    (formData.university.trim() || formData.work.trim()) &&
    formData.bio.trim() &&
    (formData.profilePictureUrl && formData.profilePictureUrl.length > 0)
  )

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError("Please select an image file")
        return
      }
      
      // Validate file size (5MB max)
      if (file.size > 5 * 1024 * 1024) {
        setError("Image must be smaller than 5MB")
        return
      }
      
      setFormData(prev => ({
        ...prev,
        profilePicture: file,
        profilePictureUrl: URL.createObjectURL(file)
      }))
      setError("")
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setError("")

    try {
      // Validate required fields: bio and (university OR work), and a profile photo
      if (!formData.bio.trim()) {
        setError("Please add a short bio.")
        setIsLoading(false)
        return
      }
      if (!formData.university.trim() && !formData.work.trim()) {
        setError("Please enter either your university or your work/company.")
        setIsLoading(false)
        return
      }
      if (!formData.profilePictureUrl) {
        setError("Please add a profile picture.")
        setIsLoading(false)
        return
      }

      // Upload profile picture if selected
      let avatarUrl = formData.profilePictureUrl
      console.log('Initial avatar URL:', avatarUrl)
      
      if (formData.profilePicture) {
        console.log('Uploading new profile picture:', formData.profilePicture.name)
        const formDataUpload = new FormData()
        formDataUpload.append('file', formData.profilePicture)
        formDataUpload.append('bucket', 'avatars')
        
        const uploadResponse = await fetch('/api/upload/avatar', {
          method: 'POST',
          body: formDataUpload,
        })
        
        if (uploadResponse.ok) {
          const uploadData = await uploadResponse.json()
          avatarUrl = uploadData.url
          console.log('Avatar uploaded successfully:', avatarUrl)
        } else {
          const errorData = await uploadResponse.json()
          console.error('Failed to upload avatar:', errorData)
          setError('Failed to upload avatar. Please try again.')
          setIsLoading(false)
          return
        }
      }
      
      console.log('Final avatar URL to save:', avatarUrl)

      // Update profile
      const response = await fetch('/api/me/profile', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          university: formData.university || null,
          work: formData.work || null,
          bio: formData.bio || null,
          avatar_url: avatarUrl,
        }),
      })

      if (response.ok) {
        setSuccess(true)
        toast.success("Profile completed successfully!")
        // Update auth store avatar so header/nav reflect immediately
        try {
          const refreshed = await fetch('/api/me/profile')
          if (refreshed.ok) {
            const { profile } = await refreshed.json()
            if (profile) {
              console.log('Updating auth user with new profile:', profile)
              setUser({
                id: profile.id,
                email: profile.email,
                full_name: profile.full_name,
                avatar_url: profile.avatar_url,
              })
              // Dispatch event after updating local state
              window.dispatchEvent(new CustomEvent('profile-updated'))
            }
          }
        } catch (error) {
          console.error('Error updating auth user:', error)
        }
        setTimeout(() => {
          // Force a page refresh to ensure auth state is properly updated
          window.location.reload()
        }, 800)
      } else {
        const errorData = await response.json()
        setError(errorData.error || "Failed to update profile")
      }
    } catch (error) {
      console.error('Profile completion error:', error)
      setError("Something went wrong. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handleSkip = () => {
    onComplete()
  }

  if (success) {
    return (
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="font-handwritten max-w-md">
          <div className="text-center space-y-4 py-4">
            <div className="mx-auto w-16 h-16 bg-green-100 rounded-full flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-green-600" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-green-600">Profile Complete!</h3>
              <p className="text-muted-foreground">Welcome to Beyond My Desk!</p>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    )
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="font-handwritten max-w-md">
        <DialogHeader className="text-center">
          <DialogTitle className="text-2xl">Complete Your Profile</DialogTitle>
          <DialogDescription className="text-base">
            Help others get to know you better by adding some details about yourself.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Error Message */}
          {error && (
            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Profile Picture */}
          <div className="space-y-3">
            <Label>Profile Picture</Label>
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20 border-4 border-border">
                <AvatarImage src={formData.profilePictureUrl} alt="Profile" />
                <AvatarFallback>{user?.full_name?.charAt(0) || "U"}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isLoading}
                  className="flex items-center gap-2"
                >
                  <Camera className="w-4 h-4" />
                  {formData.profilePicture ? "Change Photo" : "Add Photo"}
                </Button>
                <p className="text-xs text-muted-foreground">
                  JPG, PNG up to 5MB
                </p>
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>
          </div>

          {/* University */}
          <div className="space-y-2">
            <Label htmlFor="university">University</Label>
            <Input
              id="university"
              type="text"
              placeholder="e.g., Stanford University"
              value={formData.university}
              onChange={(e) => setFormData({ ...formData, university: e.target.value })}
              disabled={isLoading}
            />
          </div>

          {/* Work */}
          <div className="space-y-2">
            <Label htmlFor="work">Work/Company</Label>
            <Input
              id="work"
              type="text"
              placeholder="e.g., Software Engineer at Google"
              value={formData.work}
              onChange={(e) => setFormData({ ...formData, work: e.target.value })}
              disabled={isLoading}
            />
          </div>

          {/* Bio */}
          <div className="space-y-2">
            <Label htmlFor="bio">Bio</Label>
            <Textarea
              id="bio"
              placeholder="Tell us a bit about yourself..."
              value={formData.bio}
              onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              disabled={isLoading}
              rows={3}
              maxLength={200}
            />
            <p className="text-xs text-muted-foreground">
              {formData.bio.length}/200 characters
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={handleSkip}
              disabled
              className="flex-1"
            >
              Skip for Now
            </Button>
            <Button
              type="submit"
              disabled={isLoading || !isFormValid}
              className="flex-1"
            >
              {isLoading ? "Saving..." : "Complete Profile"}
            </Button>
          </div>
        </form>

        <p className="text-xs text-center text-muted-foreground">
          You can always update these details later in your profile.
        </p>
      </DialogContent>
    </Dialog>
  )
}
