"use client"

import { useState } from "react"
import { Clock, ChevronDown } from "lucide-react"
import { cn } from "@/lib/utils"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"

type DayHours = {
  day: string
  open: string
  close: string
}

interface HoursDisplayProps {
  hours: DayHours[]
}

// Helper to get today's hours and status
const getTodaysStatus = (hours: DayHours[]) => {
  const dayOfWeek = new Date().toLocaleDateString("en-US", { weekday: "long" })
  const todayHours = hours.find((h) => h.day === dayOfWeek)

  if (!todayHours || todayHours.open === "Closed") {
    return { status: "Closed today", isOpen: false, day: dayOfWeek }
  }

  // This is a simplified time check. A real app would need more robust logic.
  // For this mock, let's just assume it's open if it's not closed.
  return {
    status: `Open until ${todayHours.close}`,
    isOpen: true,
    day: dayOfWeek,
  }
}

export function HoursDisplay({ hours }: HoursDisplayProps) {
  const [isOpen, setIsOpen] = useState(false)
  const todaysStatus = getTodaysStatus(hours)
  const dayOfWeek = new Date().toLocaleDateString("en-US", { weekday: "long" })

  return (
    <Collapsible open={isOpen} onOpenChange={setIsOpen} className="w-full">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock className={cn("w-5 h-5", todaysStatus.isOpen ? "text-green-600" : "text-red-600")} />
          <span className={cn("font-bold text-lg", todaysStatus.isOpen ? "text-green-600" : "text-red-600")}>
            {todaysStatus.status}
          </span>
        </div>
        <CollapsibleTrigger asChild>
          <button className="flex items-center gap-1 text-sm text-muted-foreground font-bold hover:text-foreground transition-colors">
            Full hours
            <ChevronDown className={cn("w-4 h-4 transition-transform", isOpen && "rotate-180")} />
          </button>
        </CollapsibleTrigger>
      </div>

      <CollapsibleContent>
        <ul className="mt-4 space-y-1 text-base">
          {hours.map((item) => (
            <li
              key={item.day}
              className={cn("flex justify-between items-center p-2 rounded-md", item.day === dayOfWeek && "bg-muted")}
            >
              <span className={cn("font-bold", item.day === dayOfWeek && "text-primary")}>{item.day}</span>
              <span className={cn("font-bold", item.open === "Closed" ? "text-red-600" : "")}>
                {item.open === "Closed" ? "Closed" : `${item.open} - ${item.close}`}
              </span>
            </li>
          ))}
        </ul>
      </CollapsibleContent>
    </Collapsible>
  )
}
