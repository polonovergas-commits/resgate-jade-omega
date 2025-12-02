"use client"

import { useState } from "react"
import { FeedPage } from "@/components/feed/feed-page"
import { RadarPage } from "@/components/pages/radar-page"
import { StudioPage } from "@/components/pages/studio-page"
import { AgentJadePage } from "@/components/pages/agent-jade-page"
import { ProfilePage } from "@/components/pages/profile-page"
import { SearchPage } from "@/components/pages/search-page"
import { DashboardPage } from "@/components/pages/dashboard-page"
import { Home, Radar, Film, Bot, Search, User, BarChart3 } from "lucide-react"

type PageType = "dashboard" | "feed" | "radar" | "studio" | "agent" | "search" | "profile"

export function MainApp() {
  const [activePage, setActivePage] = useState<PageType>("dashboard")

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <DashboardPage />
      case "feed":
        return <FeedPage />
      case "radar":
        return <RadarPage />
      case "studio":
        return <StudioPage onClose={() => setActivePage("dashboard")} />
      case "agent":
        return <AgentJadePage onClose={() => setActivePage("dashboard")} />
      case "search":
        return <SearchPage />
      case "profile":
        return <ProfilePage />
      default:
        return <DashboardPage />
    }
  }

  return (
    <div className="min-h-screen bg-[#050810] flex flex-col">
      {/* Main Content */}
      <div className="flex-1 overflow-auto pb-20">
        {renderPage()}
      </div>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-[#0A0F1E] border-t border-white/5 z-50">
        <div className="flex items-center justify-around h-16 px-2">
          <button
            onClick={() => setActivePage("dashboard")}
            className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activePage === "dashboard" ? "text-[#3BFF9C]" : "text-gray-400 hover:text-white"
            }`}
          >
            <BarChart3 size={20} />
            <span className="text-xs font-medium">Control</span>
          </button>

          <button
            onClick={() => setActivePage("radar")}
            className={`flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-lg transition-colors ${
              activePage === "radar" ? "text-[#3BFF9C]" : "text-gray-400 hover:text-white"
            }`}
          >
            <Radar size={20} />
            <span className="text-xs font-medium">Radar</span>
          </button>

          <button
            onClick={() => setActivePage("studio")}
            className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activePage === "studio" ? "text-[#3BFF9C]" : "text-gray-400 hover:text-white"
            }`}
          >
            <Film size={20} />
            <span className="text-xs font-medium">Studio</span>
          </button>

          <button
            onClick={() => setActivePage("agent")}
            className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activePage === "agent" ? "text-[#3BFF9C]" : "text-gray-400 hover:text-white"
            }`}
          >
            <Bot size={20} />
            <span className="text-xs font-medium">Agent</span>
          </button>

          <button
            onClick={() => setActivePage("search")}
            className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activePage === "search" ? "text-[#3BFF9C]" : "text-gray-400 hover:text-white"
            }`}
          >
            <Search size={20} />
            <span className="text-xs font-medium">Buscar</span>
          </button>

          <button
            onClick={() => setActivePage("profile")}
            className={`flex flex-col items-center justify-center gap-1 px-4 py-2 rounded-lg transition-colors ${
              activePage === "profile" ? "text-[#3BFF9C]" : "text-gray-400 hover:text-white"
            }`}
          >
            <User size={20} />
            <span className="text-xs font-medium">Perfil</span>
          </button>
        </div>
      </nav>
    </div>
  )
}
