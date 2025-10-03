"use client"

import { useEffect, useState, useCallback } from "react"
import { Card, CardContent } from "@/components/ui/card"

interface CardPosition {
  x: number
  y: number
  arrowDirection: "down" | "down-left" | "down-right"
}

interface TabPosition {
  x: number
  y: number
  width: number
  height: number
}

const explainerData = [
  {
    id: "explore",
    title: "explore",
    content:
      "Here there is both a map or list view. Scroll through all the spots people think are study-worthy. Tap a card to see full details. Every place is added by real people — not AI.",
    selector: '[data-tab="explore"]',
  },
  {
    id: "plus",
    title: "+",
    content:
      "Add your own spot. Could be through Google Maps, or just a random pin you drop at your favorite park bench.",
    selector: '[data-tab="plus"]',
  },
  {
    id: "profile",
    title: "profile",
    content:
      "Your bookmarks, comments, and check-ins live here. Every time you check in, it tracks how many times you've been there. There's even a leaderboard to see who's the top regular at each spot.",
    selector: '[data-tab="profile"]',
  },
]

// Squiggly arrow SVG component
const SquigglyArrow = ({
  direction,
  className,
}: { direction: "down" | "down-left" | "down-right"; className?: string }) => {
  const paths = {
    down: "M20 10 Q25 15 30 10 Q35 5 40 10 Q45 15 50 10 L50 40 L45 35 M50 40 L55 35",
    "down-left": "M20 10 Q15 15 10 20 Q5 25 10 30 L30 50 L25 45 M30 50 L35 45",
    "down-right": "M50 10 Q55 15 60 20 Q65 25 60 30 L40 50 L45 45 M40 50 L35 45",
  }

  return (
    <svg width="70" height="60" viewBox="0 0 70 60" className={className} aria-hidden="true">
      <path
        d={paths[direction]}
        stroke="currentColor"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

export default function ExplainerCards() {
  const [cardPositions, setCardPositions] = useState<Record<string, CardPosition>>({})
  const [isMobile, setIsMobile] = useState(false)

  const calculatePositions = useCallback(() => {
    const tabPositions: Record<string, TabPosition> = {}

    // Get tab positions
    explainerData.forEach(({ id, selector }) => {
      const element = document.querySelector(selector) as HTMLElement
      if (element) {
        const rect = element.getBoundingClientRect()
        tabPositions[id] = {
          x: rect.left + rect.width / 2,
          y: rect.top,
          width: rect.width,
          height: rect.height,
        }
      }
    })

    const mapContainer = document.querySelector(".relative.w-full.h-\\[70vh\\]") as HTMLElement
    if (!mapContainer) return

    const mapRect = mapContainer.getBoundingClientRect()
    const lockModal = document.querySelector(".absolute.inset-0.flex.items-center.justify-center") as HTMLElement
    const lockModalRect = lockModal?.getBoundingClientRect()

    const newPositions: Record<string, CardPosition> = {}
    const cardWidth = 240
    const cardHeight = 120
    const gap = 8

    // Check if mobile
    const mobile = window.innerWidth <= 420
    setIsMobile(mobile)

    if (mobile) {
      // Mobile: stack vertically above tabs
      const startY = mapRect.height - 280 // Start higher up
      explainerData.forEach(({ id }, index) => {
        const tab = tabPositions[id]
        if (tab) {
          newPositions[id] = {
            x: Math.max(gap, Math.min(mapRect.width - cardWidth - gap, tab.x - cardWidth / 2)),
            y: startY + index * (cardHeight + gap),
            arrowDirection: "down",
          }
        }
      })
    } else {
      // Desktop: horizontal layout
      explainerData.forEach(({ id }) => {
        const tab = tabPositions[id]
        if (tab) {
          let x = tab.x - cardWidth / 2
          let arrowDirection: "down" | "down-left" | "down-right" = "down"

          // Adjust for screen edges
          if (x < gap) {
            x = gap
            arrowDirection = "down-right"
          } else if (x + cardWidth > mapRect.width - gap) {
            x = mapRect.width - cardWidth - gap
            arrowDirection = "down-left"
          }

          // Avoid lock modal collision
          let y = mapRect.height - 200
          if (lockModalRect) {
            const modalBottom = lockModalRect.bottom - mapRect.top
            if (y + cardHeight > modalBottom - gap && y < modalBottom + lockModalRect.height + gap) {
              y = Math.max(gap, modalBottom - cardHeight - gap)
            }
          }

          newPositions[id] = { x, y, arrowDirection }
        }
      })
    }

    setCardPositions(newPositions)
  }, [])

  useEffect(() => {
    calculatePositions()

    const handleResize = () => calculatePositions()
    const handleOrientationChange = () => setTimeout(calculatePositions, 100)

    window.addEventListener("resize", handleResize)
    window.addEventListener("orientationchange", handleOrientationChange)

    // ResizeObserver for tab bar
    const tabBar = document.querySelector('nav[class*="fixed bottom-0"]')
    let resizeObserver: ResizeObserver | null = null

    if (tabBar && "ResizeObserver" in window) {
      resizeObserver = new ResizeObserver(calculatePositions)
      resizeObserver.observe(tabBar)
    }

    return () => {
      window.removeEventListener("resize", handleResize)
      window.removeEventListener("orientationchange", handleOrientationChange)
      if (resizeObserver) {
        resizeObserver.disconnect()
      }
    }
  }, [calculatePositions])

  return (
    <div className="absolute inset-0 pointer-events-none z-10" aria-hidden="true">
      {explainerData.map(({ id, title, content }) => {
        const position = cardPositions[id]
        if (!position) return null

        return (
          <div
            key={id}
            className="absolute"
            style={{
              left: `${position.x}px`,
              top: `${position.y}px`,
              maxWidth: "240px",
            }}
          >
            <Card className="bg-background/95 backdrop-blur-sm border shadow-lg">
              <CardContent className="p-3">
                <h4 className="font-semibold text-sm mb-1">{title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{content}</p>
              </CardContent>
            </Card>

            {/* Squiggly arrow */}
            <div className="flex justify-center mt-1">
              <SquigglyArrow direction={position.arrowDirection} className="text-muted-foreground" />
            </div>
          </div>
        )
      })}
    </div>
  )
}
