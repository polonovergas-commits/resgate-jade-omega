"use client"

import { useState } from "react"
import { Bell, Coins, Flame, Sparkles, Percent } from "lucide-react"

export function FeedHeader() {
  const [activeTab, setActiveTab] = useState<"paravoce" | "ofertas" | "cupons">("paravoce")

  return (
    <header className="absolute top-0 left-0 right-0 z-20 px-4 pt-12 pb-3 flex items-center justify-between bg-gradient-to-b from-black/70 via-black/40 to-transparent">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center"
          style={{
            background: "linear-gradient(135deg, #3BFF9C 0%, #8A5CFF 100%)",
            boxShadow: "0 0 15px rgba(59, 255, 156, 0.3)",
          }}
        >
          <span className="text-black font-bold text-base">J</span>
        </div>
      </div>

      <div className="flex items-center gap-0.5 bg-white/5 rounded-full p-1">
        <button
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            activeTab === "paravoce" ? "bg-[#3BFF9C]/20 text-[#3BFF9C]" : "text-white/50 hover:text-white/70"
          }`}
          onClick={() => setActiveTab("paravoce")}
        >
          <Sparkles className="w-3 h-3" />
          Para Voce
        </button>
        <button
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            activeTab === "ofertas" ? "bg-[#FF6B6B]/20 text-[#FF6B6B]" : "text-white/50 hover:text-white/70"
          }`}
          onClick={() => setActiveTab("ofertas")}
        >
          <Flame className="w-3 h-3" />
          Ofertas
        </button>
        <button
          className={`flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
            activeTab === "cupons" ? "bg-[#FFD93D]/20 text-[#FFD93D]" : "text-white/50 hover:text-white/70"
          }`}
          onClick={() => setActiveTab("cupons")}
        >
          <Percent className="w-3 h-3" />
          Cupons
        </button>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-[#3BFF9C]/10 border border-[#3BFF9C]/20">
          <Coins className="w-4 h-4 text-[#3BFF9C]" />
          <span className="text-[#3BFF9C] text-xs font-bold">50</span>
        </button>
        <button className="relative w-9 h-9 rounded-full bg-white/5 flex items-center justify-center text-white/70 hover:text-white transition-colors">
          <Bell className="w-5 h-5" />
          <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-500" />
        </button>
      </div>
    </header>
  )
}
