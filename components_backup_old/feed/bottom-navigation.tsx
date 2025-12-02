"use client"

import { Home, Radar, Sparkles, Search, User, Crown } from "lucide-react"

interface BottomNavigationProps {
  currentTab: "home" | "radar" | "studio" | "search" | "profile"
  onTabChange: (tab: "home" | "radar" | "studio" | "search" | "profile") => void
}

export function BottomNavigation({ currentTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: "home" as const, icon: Home, label: "Ofertas" },
    { id: "radar" as const, icon: Radar, label: "Radar", isPremium: true },
    { id: "studio" as const, icon: Sparkles, label: "Studio", isSpecial: true, isPremium: true },
    { id: "search" as const, icon: Search, label: "Buscar" },
    { id: "profile" as const, icon: User, label: "Perfil" },
  ]

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-30 bg-[#050810]/95 backdrop-blur-lg border-t border-white/5">
      <div className="max-w-md mx-auto flex items-center justify-around py-2 px-2">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id
          const Icon = tab.icon

          if (tab.isSpecial) {
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="relative flex flex-col items-center justify-center gap-0.5 py-1 px-3"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center -mt-4 relative"
                  style={{
                    background: "linear-gradient(135deg, #3BFF9C 0%, #8A5CFF 100%)",
                    boxShadow: "0 0 20px rgba(59, 255, 156, 0.4)",
                  }}
                >
                  <Icon className="w-6 h-6 text-black" />
                  {tab.isPremium && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FFD93D] flex items-center justify-center">
                      <Crown className="w-2.5 h-2.5 text-black" />
                    </div>
                  )}
                </div>
                <span className="text-[10px] text-[#3BFF9C] font-medium mt-1">{tab.label}</span>
              </button>
            )
          }

          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="relative flex flex-col items-center justify-center gap-0.5 py-2 px-3 min-w-[56px]"
            >
              <div className="relative">
                <Icon className={`w-6 h-6 transition-colors ${isActive ? "text-[#3BFF9C]" : "text-gray-500"}`} />
                {tab.isPremium && (
                  <div className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-[#FFD93D] flex items-center justify-center">
                    <Crown className="w-2 h-2 text-black" />
                  </div>
                )}
              </div>
              <span
                className={`text-[10px] font-medium transition-colors ${isActive ? "text-[#3BFF9C]" : "text-gray-500"}`}
              >
                {tab.label}
              </span>
            </button>
          )
        })}
      </div>
      {/* Safe area for iOS */}
      <div className="h-safe-area-inset-bottom bg-[#050810]" />
    </nav>
  )
}
