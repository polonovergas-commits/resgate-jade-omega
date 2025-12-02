"use client"

import { Brain, Coins } from "lucide-react"

interface AgentJadeProps {
  title: string
  description: string
  cost: number
  onActivate?: () => void
  variant?: "inline" | "floating" | "card"
  contextType?: "produto" | "conteudo" | "video" | "analise"
}

export function AgentJade({
  title,
  description,
  cost,
  onActivate,
  variant = "card",
  contextType = "produto",
}: AgentJadeProps) {
  const handleClick = () => {
    onActivate?.()
  }

  if (variant === "inline") {
    return (
      <button
        onClick={handleClick}
        className="w-full py-2.5 rounded-xl flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        style={{
          background: "linear-gradient(135deg, rgba(138,92,255,0.2), rgba(59,255,156,0.1))",
          border: "1px solid rgba(138,92,255,0.4)",
        }}
      >
        <Brain className="w-4 h-4 text-[#8A5CFF]" />
        <span className="text-white text-xs font-medium">{title}</span>
        <div className="flex items-center gap-0.5 px-2 py-0.5 bg-[#FFD93D]/20 rounded">
          <Coins className="w-3 h-3 text-[#FFD93D]" />
          <span className="text-[#FFD93D] text-[10px] font-bold">{cost} JC</span>
        </div>
      </button>
    )
  }

  // Variant: card (default)
  return (
    <div
      className="p-4 rounded-2xl border cursor-pointer transition-all hover:border-[#8A5CFF]/50 active:scale-[0.98]"
      onClick={handleClick}
      style={{
        background: "linear-gradient(135deg, rgba(138,92,255,0.15), rgba(59,255,156,0.1))",
        borderColor: "rgba(138,92,255,0.3)",
      }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #8A5CFF, #3BFF9C)" }}
        >
          <Brain className="w-6 h-6 text-white" />
        </div>
        <div className="flex-1">
          <p className="text-white font-semibold text-sm">{title}</p>
          <p className="text-gray-400 text-xs">{description}</p>
        </div>
        <div className="flex items-center gap-1 px-3 py-2 bg-[#FFD93D] rounded-xl">
          <Coins className="w-4 h-4 text-black" />
          <span className="text-black font-bold text-sm">{cost} JC</span>
        </div>
      </div>
    </div>
  )
}
