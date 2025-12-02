"use client"

import { useState, useRef, useEffect } from "react"
import { BottomNavigation } from "./bottom-navigation"
import { FeedItem } from "./feed-item"
import { FeedHeader } from "./feed-header"
import { RadarPage } from "../pages/radar-page"
import { StudioPage } from "../pages/studio-page"
import { SearchPage } from "../pages/search-page"
import { ProfilePage } from "../pages/profile-page"
import { AgentJadePage } from "../pages/agent-jade-page"

const MOCK_FEED = [
  {
    id: "1",
    username: "@mariashopper",
    avatar: "/diverse-woman-avatar.png",
    video: "/fashion-dress-product-video.jpg",
    productName: "Vestido Midi Floral",
    originalPrice: 189.9,
    discountPrice: 89.9,
    discount: 53,
    likes: 2340,
    comments: 156,
    shares: 89,
    saves: 234,
    affiliateLink: "https://exemplo.com/produto",
    description: "Esse vestido ta com 53% OFF e frete gratis! Corre que acaba rapido.",
    tags: ["#moda", "#promocao", "#achado"],
    store: "Shein",
    salesCount: "12K vendidos",
    rating: 4.8,
    freeShipping: true,
    couponCode: "JADE20",
    expiresIn: "2h",
  },
  {
    id: "2",
    username: "@techfinds",
    avatar: "/man-avatar-tech.jpg",
    video: "/wireless-earbuds.png",
    productName: "Fone Bluetooth TWS Pro",
    originalPrice: 299.9,
    discountPrice: 79.9,
    discount: 73,
    likes: 5621,
    comments: 342,
    shares: 201,
    saves: 567,
    affiliateLink: "https://exemplo.com/fone",
    description: "73% de desconto nesse fone! Qualidade incrivel por esse preco.",
    tags: ["#tech", "#fone", "#desconto"],
    store: "AliExpress",
    salesCount: "45K vendidos",
    rating: 4.6,
    freeShipping: true,
    couponCode: null,
    expiresIn: "5h",
  },
  {
    id: "3",
    username: "@casadecor",
    avatar: "/interior-design-avatar.jpg",
    video: "/led-strip-lights-room-decor.jpg",
    productName: "Fita LED RGB 5m Smart",
    originalPrice: 149.9,
    discountPrice: 34.9,
    discount: 77,
    likes: 8934,
    comments: 512,
    shares: 423,
    saves: 1204,
    affiliateLink: "https://exemplo.com/led",
    description: "Transforme seu quarto com essa LED! Preco mais baixo que ja vi.",
    tags: ["#decoracao", "#led", "#quarto"],
    store: "Shopee",
    salesCount: "89K vendidos",
    rating: 4.7,
    freeShipping: false,
    couponCode: "LED10",
    expiresIn: "12h",
  },
  {
    id: "4",
    username: "@fitnessmom",
    avatar: "/diverse-woman-avatar.png",
    video: "/air-fryer-kitchen-appliance.jpg",
    productName: "Air Fryer 4.5L Digital",
    originalPrice: 459.9,
    discountPrice: 189.9,
    discount: 59,
    likes: 12450,
    comments: 892,
    shares: 756,
    saves: 2340,
    affiliateLink: "https://exemplo.com/airfryer",
    description: "A melhor air fryer do mercado com quase 60% OFF! Nao perca.",
    tags: ["#airfryer", "#cozinha", "#oferta"],
    store: "Amazon",
    salesCount: "156K vendidos",
    rating: 4.9,
    freeShipping: true,
    couponCode: "AIRFRYER50",
    expiresIn: "1h",
  },
  {
    id: "5",
    username: "@sneakerhead",
    avatar: "/man-avatar-tech.jpg",
    video: "/chunky-white-sneakers.jpg",
    productName: "Tenis Chunky Branco",
    originalPrice: 349.9,
    discountPrice: 129.9,
    discount: 63,
    likes: 4521,
    comments: 234,
    shares: 189,
    saves: 876,
    affiliateLink: "https://exemplo.com/tenis",
    description: "Tenis estiloso com 63% de desconto! Poucos em estoque.",
    tags: ["#sneakers", "#tenis", "#moda"],
    store: "Shopee",
    salesCount: "23K vendidos",
    rating: 4.5,
    freeShipping: true,
    couponCode: null,
    expiresIn: "8h",
  },
]

interface AgentContext {
  title: string
  description: string
  cost: number
  type: "produto" | "conteudo" | "video" | "analise"
}

export function FeedPage() {
  const [currentTab, setCurrentTab] = useState<"home" | "radar" | "studio" | "search" | "profile">("home")
  const [currentIndex, setCurrentIndex] = useState(0)
  const [showAgentPage, setShowAgentPage] = useState(false)
  const [agentContext, setAgentContext] = useState<AgentContext | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const handleScroll = () => {
      const scrollTop = container.scrollTop
      const itemHeight = container.clientHeight
      const newIndex = Math.round(scrollTop / itemHeight)
      if (newIndex !== currentIndex && newIndex >= 0 && newIndex < MOCK_FEED.length) {
        setCurrentIndex(newIndex)
      }
    }

    container.addEventListener("scroll", handleScroll)
    return () => container.removeEventListener("scroll", handleScroll)
  }, [currentIndex])

  const handleOpenAgent = (context: AgentContext) => {
    setAgentContext(context)
    setShowAgentPage(true)
  }

  // Se a pagina do Agente JADE esta aberta, renderiza ela
  if (showAgentPage) {
    return (
      <AgentJadePage
        onClose={() => {
          setShowAgentPage(false)
          setAgentContext(null)
        }}
        initialContext={agentContext || undefined}
      />
    )
  }

  const renderContent = () => {
    switch (currentTab) {
      case "home":
        return (
          <>
            <FeedHeader />
            <div
              ref={containerRef}
              className="flex-1 overflow-y-scroll snap-y snap-mandatory"
              style={{
                scrollbarWidth: "none",
                msOverflowStyle: "none",
                WebkitOverflowScrolling: "touch",
              }}
            >
              <style jsx>{`
                div::-webkit-scrollbar {
                  display: none;
                }
              `}</style>
              {MOCK_FEED.map((item, index) => (
                <div key={item.id} className="h-full w-full">
                  <FeedItem item={item} isActive={index === currentIndex} onOpenAgent={handleOpenAgent} />
                </div>
              ))}
            </div>
          </>
        )
      case "radar":
        return <RadarPage onOpenAgent={handleOpenAgent} />
      case "studio":
        return <StudioPage onClose={() => setCurrentTab("home")} onOpenAgent={handleOpenAgent} />
      case "search":
        return <SearchPage onOpenAgent={handleOpenAgent} />
      case "profile":
        return <ProfilePage />
      default:
        return null
    }
  }

  return (
    <div className="h-screen bg-[#050810] flex flex-col overflow-hidden">
      {renderContent()}
      <BottomNavigation currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  )
}
