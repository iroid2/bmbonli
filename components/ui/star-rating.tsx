"use client"

import { useState } from "react"
import { Star } from "lucide-react"
import { cn } from "@/lib/utils"

interface StarRatingProps {
  count?: number
  initialRating?: number
  onRatingChange?: (rating: number) => void
}

export function StarRating({ count = 5, initialRating = 0, onRatingChange }: StarRatingProps) {
  const [rating, setRating] = useState(initialRating)
  const [hover, setHover] = useState(0)

  const handleRating = (rate: number) => {
    setRating(rate)
    if (onRatingChange) {
      onRatingChange(rate)
    }
  }

  return (
    <div className="flex items-center gap-1">
      {[...Array(count)].map((_, index) => {
        const ratingValue = index + 1
        return (
          <label key={index}>
            <input
              type="radio"
              name="rating"
              value={ratingValue}
              onClick={() => handleRating(ratingValue)}
              className="sr-only"
            />
            <Star
              className={cn(
                "h-8 w-8 cursor-pointer transition-colors",
                ratingValue <= (hover || rating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300",
              )}
              onMouseEnter={() => setHover(ratingValue)}
              onMouseLeave={() => setHover(0)}
            />
          </label>
        )
      })}
    </div>
  )
}
