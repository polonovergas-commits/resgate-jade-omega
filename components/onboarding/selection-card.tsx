"use client"

import { cn } from "@/lib/utils"
import { Check } from "lucide-react"
import type { ReactNode } from "react"

interface SelectionCardProps {
  title: string
  subtitle: string
  badge: string
  icon: ReactNode
  selected: boolean
  onSelect: () => void
  variant?: "green" | "purple" | "highlight"
}

export function SelectionCard({
  title,
  subtitle,
  badge,
  icon,
  selected,
  onSelect,
  variant = "green",
}: SelectionCardProps) {
  const borderColors = {
    green: "border-[#3BFF9C]/30",
    purple: "border-[#8A5CFF]/30",
    highlight: "border-transparent",
  }

  const selectedBorderColors = {
    green: "border-[#3BFF9C]",
    purple: "border-[#8A5CFF]",
    highlight: "border-[#3BFF9C]",
  }

  const glowColors = {
    green: "0 0 20px rgba(59, 255, 156, 0.3)",
    purple: "0 0 20px rgba(138, 92, 255, 0.3)",
    highlight: "0 0 25px rgba(59, 255, 156, 0.4), 0 0 50px rgba(138, 92, 255, 0.2)",
  }

  const badgeColors = {
    green: "bg-[#3BFF9C]/10 text-[#3BFF9C]",
    purple: "bg-[#8A5CFF]/10 text-[#8A5CFF]",
    highlight: "bg-gradient-to-r from-[#3BFF9C]/20 to-[#8A5CFF]/20 text-[#3BFF9C]",
  }

  const isHighlight = variant === "highlight"

  return (
    <button
      onClick={onSelect}
      className={cn(
        "relative w-full p-4 rounded-xl border-2 transition-all duration-300 text-left",
        isHighlight ? "bg-gradient-to-br from-[#3BFF9C]/10 via-[#0B1220] to-[#8A5CFF]/10" : "bg-[#0B1220]",
        selected ? selectedBorderColors[variant] : borderColors[variant],
      )}
      style={{
        boxShadow: selected ? glowColors[variant] : "none",
      }}
      role="button"
      aria-pressed={selected}
    >
      {/* Check icon when selected */}
      {selected && (
        <div className="absolute top-3 right-3 w-5 h-5 rounded-full bg-[#3BFF9C] flex items-center justify-center">
          <Check className="w-3 h-3 text-[#050810]" strokeWidth={3} />
        </div>
      )}

      <div className="flex items-start gap-3">
        {/* Icon */}
        <div
          className={cn(
            "w-10 h-10 rounded-lg flex items-center justify-center shrink-0",
            variant === "purple" ? "bg-[#8A5CFF]/20" : "bg-[#3BFF9C]/20",
          )}
        >
          {icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="text-white font-semibold text-base">{title}</h3>
            <span className={cn("text-[10px] font-medium px-2 py-0.5 rounded-full", badgeColors[variant])}>
              {badge}
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">{subtitle}</p>
        </div>
      </div>
    </button>
  )
}
