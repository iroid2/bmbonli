"use client"

import type React from "react"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface VibeOption {
  label: string
  value: string
  icon?: React.ElementType
}

interface VibeSelectorProps {
  options: VibeOption[]
  name: string
  onValueChange?: (value: string) => void
  initialValue?: string
}

export function VibeSelector({ options, name, onValueChange, initialValue }: VibeSelectorProps) {
  const [selectedValue, setSelectedValue] = useState(initialValue || "")

  const handleClick = (value: string) => {
    const newValue = selectedValue === value ? "" : value // Allow deselecting
    setSelectedValue(newValue)
    if (onValueChange) {
      onValueChange(newValue)
    }
  }

  return (
    <div className="flex flex-wrap gap-2">
      <input type="hidden" name={name} value={selectedValue} />
      {options.map(({ label, value, icon: Icon }) => (
        <Button
          key={value}
          type="button"
          onClick={() => handleClick(value)}
          variant="outline"
          className={cn(
            "h-auto py-3 px-4 text-base flex-grow text-left justify-start rounded-xl bg-card",
            "transition-all duration-200 ease-in-out",
            selectedValue === value
              ? "ring-2 ring-primary border-primary bg-primary/10 text-primary-foreground font-bold"
              : "hover:bg-muted/50 hover:border-border"
          )}
        >
          {Icon && <Icon className="w-5 h-5 mr-3 flex-shrink-0" />}
          <span className="flex-grow">{label}</span>
        </Button>
      ))}
    </div>
  )
}
