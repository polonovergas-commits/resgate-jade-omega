"use client"

import { useState } from "react"
import {
  Search,
  TrendingUp,
  X,
  SlidersHorizontal,
  Star,
  Truck,
  Tag,
  ShoppingBag,
  Percent,
  FileText,
  Music,
  Zap,
  Users,
} from "lucide-react"
import { AgentJade } from "@/components/shared/agent-jade"

const SEARCH_CATEGORIES = [
  { id: "all", name: "Todos", icon: Search },
  { id: "scripts", name: "Scripts", icon: FileText },
  { id: "hooks", name: "Hooks", icon: Zap },
  { id: "sons", name: "Sons", icon: Music },
  { id: "produtos", name: "Produtos", icon: ShoppingBag },
  { id: "criadores", name: "Criadores", icon: Users },
  { id: "tendencias", name: "Tendencias", icon: TrendingUp },
]

const TRENDING_SEARCHES = [
  "hook viral",
  "unboxing script",
  "som aesthetic",
  "pov review",
  "clean girl",
  "transicao viral",
  "asmr som",
  "grwm roteiro",
]

const RECENT_SEARCHES = ["som kreepa", "script unboxing", "hook atencao"]

const PRODUCT_RESULTS = [
  {
    id: "1",
    name: "Fone Bluetooth TWS Pro",
    image: "/wireless-earbuds.png",
    originalPrice: 299.9,
    discountPrice: 79.9,
    discount: 73,
    store: "AliExpress",
    rating: 4.6,
    sales: "45K",
    freeShipping: true,
    coupon: null,
  },
  {
    id: "2",
    name: "Vestido Midi Floral",
    image: "/fashion-dress-product-video.jpg",
    originalPrice: 189.9,
    discountPrice: 89.9,
    discount: 53,
    store: "Shein",
    rating: 4.8,
    sales: "12K",
    freeShipping: true,
    coupon: "JADE20",
  },
]

const SCRIPT_RESULTS = [
  {
    id: "1",
    title: "Hook Viral de Atencao",
    preview: "Voce NAO vai acreditar no que eu achei por R$20...",
    uses: "12K",
    difficulty: "Facil",
    niche: "Achadinhos",
    origin: "BR",
  },
  {
    id: "2",
    title: "Unboxing Suspense",
    preview: "Chegou a encomenda que eu tava esperando ha 2 meses...",
    uses: "8.5K",
    difficulty: "Medio",
    niche: "Review",
    origin: "US",
  },
  {
    id: "3",
    title: "POV Expectativa vs Realidade",
    preview: "O que eu pedi vs O que chegou...",
    uses: "23K",
    difficulty: "Facil",
    niche: "Humor",
    origin: "Global",
  },
]

const SOUND_RESULTS = [
  {
    id: "1",
    name: "Oh No - Kreepa",
    uses: "2.3M",
    origin: "CN",
    trending: true,
    category: "Trend",
  },
  {
    id: "2",
    name: "Aesthetic Morning",
    uses: "890K",
    origin: "KR",
    trending: true,
    category: "Lifestyle",
  },
  {
    id: "3",
    name: "Unboxing Suspense",
    uses: "456K",
    origin: "US",
    trending: false,
    category: "Review",
  },
]

const CREATOR_RESULTS = [
  {
    id: "1",
    name: "@achadinhosdalu",
    avatar: "/diverse-woman-avatar.png",
    followers: "234K",
    viralScore: 92,
    niche: "Moda",
  },
  {
    id: "2",
    name: "@techreviews",
    avatar: "/man-avatar-tech.jpg",
    followers: "156K",
    viralScore: 88,
    niche: "Tech",
  },
]

const FEATURED_COUPONS = [
  { code: "JADE20", discount: "20% OFF", store: "Shein", minPurchase: "R$100" },
  { code: "FRETE10", discount: "Frete Gratis", store: "Shopee", minPurchase: "R$50" },
  { code: "TECH30", discount: "R$30 OFF", store: "AliExpress", minPurchase: "R$150" },
]

const POPULAR_STORES = [
  { name: "Shopee", color: "#EE4D2D", products: 1234 },
  { name: "Amazon", color: "#FF9900", products: 892 },
  { name: "Shein", color: "#000000", products: 2341 },
  { name: "AliExpress", color: "#E62E04", products: 1567 },
]

export function SearchPage() {
  const [query, setQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [recentSearches, setRecentSearches] = useState(RECENT_SEARCHES)
  const [showFilters, setShowFilters] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState("all")

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    setIsSearching(true)
  }

  const clearSearch = () => {
    setQuery("")
    setIsSearching(false)
  }

  const removeRecentSearch = (index: number) => {
    setRecentSearches(recentSearches.filter((_, i) => i !== index))
  }

  const getDiscountColor = (discount: number) => {
    if (discount >= 70) return "#3BFF9C"
    if (discount >= 50) return "#FFD93D"
    return "#FF9F43"
  }

  const getOriginColor = (origin: string) => {
    switch (origin) {
      case "CN":
        return "#FF4D4D"
      case "KR":
        return "#4DA6FF"
      case "US":
        return "#FFD93D"
      case "BR":
        return "#3BFF9C"
      default:
        return "#8A5CFF"
    }
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      <div className="sticky top-0 z-20 bg-[#050810]/95 backdrop-blur-lg px-4 pt-12 pb-4 border-b border-white/5">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setIsSearching(e.target.value.length > 0)
            }}
            placeholder="Scripts, hooks, sons, produtos..."
            className="w-full pl-12 pr-12 py-3.5 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-gray-500 focus:border-[#3BFF9C] focus:outline-none transition-colors"
          />
          {query ? (
            <button
              onClick={clearSearch}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded-full"
            >
              <X className="w-4 h-4 text-gray-400" />
            </button>
          ) : (
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full transition-colors ${
                showFilters ? "bg-[#3BFF9C]/20 text-[#3BFF9C]" : "hover:bg-white/10 text-gray-400"
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="flex gap-2 overflow-x-auto mt-4 pb-1" style={{ scrollbarWidth: "none" }}>
          {SEARCH_CATEGORIES.map((cat) => {
            const Icon = cat.icon
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm whitespace-nowrap transition-all ${
                  selectedCategory === cat.id
                    ? "bg-[#3BFF9C] text-black font-medium"
                    : "bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {cat.name}
              </button>
            )
          })}
        </div>
      </div>

      {!isSearching ? (
        <div className="px-4 space-y-6 py-4">
          <AgentJade title="Pacote Viral Completo" description="Script + Hook + Som + Roteiro personalizado" cost={3} />

          {/* Scripts Populares */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-[#8A5CFF]" />
              <h2 className="text-sm font-medium text-gray-400">Scripts Populares</h2>
            </div>
            <div className="space-y-2">
              {SCRIPT_RESULTS.map((script) => (
                <div
                  key={script.id}
                  className="p-3 bg-[#0B1220] rounded-xl border border-white/10 hover:border-[#8A5CFF]/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-white font-medium text-sm">{script.title}</h3>
                      <p className="text-gray-400 text-xs italic mt-1">"{script.preview}"</p>
                    </div>
                    <div
                      className="px-2 py-1 rounded text-[10px] font-medium"
                      style={{ background: `${getOriginColor(script.origin)}20`, color: getOriginColor(script.origin) }}
                    >
                      {script.origin}
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-[10px]">
                    <span className="text-gray-500">{script.uses} usos</span>
                    <span className="px-1.5 py-0.5 bg-white/10 rounded text-white">{script.difficulty}</span>
                    <span className="text-[#3BFF9C]">{script.niche}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Sons Virais */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Music className="w-4 h-4 text-[#FFD93D]" />
              <h2 className="text-sm font-medium text-gray-400">Sons em Alta</h2>
            </div>
            <div className="space-y-2">
              {SOUND_RESULTS.map((sound) => (
                <div
                  key={sound.id}
                  className="flex items-center justify-between p-3 bg-[#0B1220] rounded-xl border border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FFD93D]/20 flex items-center justify-center">
                      <Music className="w-4 h-4 text-[#FFD93D]" />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{sound.name}</p>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-500 text-xs">{sound.uses}</span>
                        <span className="text-[10px] text-[#8A5CFF]">{sound.category}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-[10px] px-2 py-1 rounded"
                      style={{ background: `${getOriginColor(sound.origin)}20`, color: getOriginColor(sound.origin) }}
                    >
                      {sound.origin}
                    </span>
                    {sound.trending && <Zap className="w-4 h-4 text-[#FFD93D]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Cupons em Destaque */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Percent className="w-4 h-4 text-[#FFD93D]" />
              <h2 className="text-sm font-medium text-gray-400">Cupons em Destaque</h2>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
              {FEATURED_COUPONS.map((coupon, index) => (
                <div
                  key={index}
                  className="min-w-[160px] p-3 bg-gradient-to-br from-[#FFD93D]/20 to-[#FFD93D]/5 rounded-2xl border border-[#FFD93D]/30"
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[#FFD93D] text-xs font-medium">{coupon.store}</span>
                    <Tag className="w-4 h-4 text-[#FFD93D]" />
                  </div>
                  <p className="text-white font-bold text-lg mb-1">{coupon.discount}</p>
                  <p className="text-gray-400 text-xs mb-2">Min: {coupon.minPurchase}</p>
                  <div className="px-2 py-1.5 bg-black/30 rounded-lg text-center">
                    <span className="text-[#FFD93D] font-mono font-bold text-sm">{coupon.code}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Trending Searches */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp className="w-4 h-4 text-[#3BFF9C]" />
              <h2 className="text-sm font-medium text-gray-400">Em Alta</h2>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRENDING_SEARCHES.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleSearch(search)}
                  className="px-4 py-2 bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#3BFF9C]/30 rounded-full text-sm text-white transition-all"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>

          {/* Criadores Virais */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Users className="w-4 h-4 text-[#FF6B9C]" />
              <h2 className="text-sm font-medium text-gray-400">Criadores Virais</h2>
            </div>
            <div className="space-y-2">
              {CREATOR_RESULTS.map((creator) => (
                <div
                  key={creator.id}
                  className="flex items-center gap-3 p-3 bg-[#0B1220] rounded-xl border border-white/10"
                >
                  <img
                    src={creator.avatar || "/placeholder.svg"}
                    alt={creator.name}
                    className="w-12 h-12 rounded-full object-cover border-2 border-[#3BFF9C]/30"
                  />
                  <div className="flex-1">
                    <p className="text-white font-medium">{creator.name}</p>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-gray-400">{creator.followers} seguidores</span>
                      <span className="text-[#8A5CFF]">{creator.niche}</span>
                    </div>
                  </div>
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm"
                    style={{ background: "#3BFF9C", color: "#050810" }}
                  >
                    {creator.viralScore}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="px-4 py-4">
          <div className="flex items-center justify-between mb-4">
            <p className="text-gray-400 text-sm">
              Resultados para "<span className="text-white">{query}</span>"
            </p>
          </div>

          {/* Resultados mistos baseados na categoria selecionada */}
          <div className="space-y-3">
            {selectedCategory === "all" || selectedCategory === "scripts"
              ? SCRIPT_RESULTS.map((script) => (
                  <div
                    key={script.id}
                    className="p-3 bg-[#0B1220] rounded-xl border border-white/10 hover:border-[#8A5CFF]/30 transition-all"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="w-4 h-4 text-[#8A5CFF]" />
                      <span className="text-[10px] text-[#8A5CFF] font-medium uppercase">Script</span>
                    </div>
                    <h3 className="text-white font-medium text-sm">{script.title}</h3>
                    <p className="text-gray-400 text-xs italic mt-1">"{script.preview}"</p>
                    <div className="flex items-center gap-3 mt-2 text-[10px]">
                      <span className="text-gray-500">{script.uses} usos</span>
                      <span className="px-1.5 py-0.5 bg-white/10 rounded text-white">{script.difficulty}</span>
                      <span
                        className="px-1.5 py-0.5 rounded"
                        style={{
                          background: `${getOriginColor(script.origin)}20`,
                          color: getOriginColor(script.origin),
                        }}
                      >
                        {script.origin}
                      </span>
                    </div>
                  </div>
                ))
              : null}

            {selectedCategory === "all" || selectedCategory === "produtos"
              ? PRODUCT_RESULTS.map((product) => (
                  <div
                    key={product.id}
                    className="flex gap-3 p-3 bg-[#0B1220] rounded-2xl border border-white/10 hover:border-[#3BFF9C]/30 transition-all"
                  >
                    <div className="relative w-24 h-24 rounded-xl overflow-hidden bg-white/5 shrink-0">
                      <img
                        src={product.image || "/placeholder.svg"}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                      <div
                        className="absolute top-1 left-1 text-[10px] font-bold px-1.5 py-0.5 rounded"
                        style={{
                          background: getDiscountColor(product.discount),
                          color: "#050810",
                        }}
                      >
                        -{product.discount}%
                      </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[#8A5CFF] text-[10px] font-medium">{product.store}</span>
                        {product.freeShipping && (
                          <span className="flex items-center gap-0.5 text-[#3BFF9C] text-[10px]">
                            <Truck className="w-3 h-3" />
                            Frete Gratis
                          </span>
                        )}
                      </div>
                      <p className="text-white text-sm font-medium truncate">{product.name}</p>
                      <div className="flex items-center gap-1 mt-1">
                        <Star className="w-3 h-3 text-[#FFD93D]" fill="#FFD93D" />
                        <span className="text-white text-xs">{product.rating}</span>
                        <span className="text-gray-500 text-xs">({product.sales} vendidos)</span>
                      </div>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-gray-500 text-xs line-through">
                          R$ {product.originalPrice.toFixed(2)}
                        </span>
                        <span className="text-[#3BFF9C] font-bold text-lg">R$ {product.discountPrice.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                ))
              : null}
          </div>
        </div>
      )}
    </div>
  )
}
