"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import {
  TrendingUp,
  Globe,
  ChevronRight,
  Zap,
  Target,
  MapPin,
  Timer,
  Activity,
  ArrowUpRight,
  Brain,
  Package,
  Video,
  Music,
  Hash,
  Sparkles,
  DollarSign,
  BarChart3,
  Eye,
  Play,
} from "lucide-react"
import Image from "next/image"
import { AgentJade } from "@/components/shared/agent-jade"

const RADAR_TABS = [
  { id: "produtos", name: "Produtos", icon: Package, description: "Para Afiliados" },
  { id: "conteudo", name: "Conteudo", icon: Video, description: "Para Criadores" },
]

const PRODUCT_REGIONS = [
  { id: "china", name: "China", flag: "CN", color: "#FF4D4D", trending: 156, velocity: "50k/dia" },
  { id: "coreia", name: "Coreia", flag: "KR", color: "#4DA6FF", velocity: "+180%" },
  { id: "eua", name: "EUA", flag: "US", color: "#FFD93D", velocity: "12d p/ BR" },
  { id: "europa", name: "Europa", flag: "EU", color: "#8A5CFF", velocity: "18d p/ BR" },
]

const PRODUCT_TRENDS = [
  {
    id: "1",
    name: "Mini Bag Cruzada Y2K",
    origin: "China",
    originColor: "#FF4D4D",
    velocity: "50k/dia",
    growth: "+340%",
    daysToTrend: 5,
    status: "Explosivo",
    statusColor: "#3BFF9C",
    saturation: "Baixa",
    niche: "Moda Feminina",
    priceIdeal: "R$ 49-89",
    competition: "Media",
    image: "/crossbody-bag-fashion.jpg",
  },
  {
    id: "2",
    name: "Mini Projetores Portateis",
    origin: "EUA",
    originColor: "#FFD93D",
    velocity: "12k/dia",
    growth: "+180%",
    daysToTrend: 12,
    status: "Emergente",
    statusColor: "#FFD93D",
    saturation: "Baixa",
    niche: "Tech/Casa",
    priceIdeal: "R$ 150-250",
    competition: "Baixa",
    image: "/led-strip-lights-room-decor.jpg",
  },
  {
    id: "3",
    name: "Airfryer Slim Compacta",
    origin: "China",
    originColor: "#FF4D4D",
    velocity: "32k/dia",
    growth: "+220%",
    daysToTrend: 8,
    status: "Explosivo",
    statusColor: "#3BFF9C",
    saturation: "Media",
    niche: "Cozinha",
    priceIdeal: "R$ 180-280",
    competition: "Alta",
    image: "/air-fryer-kitchen-appliance.jpg",
  },
  {
    id: "4",
    name: "Y2K Accessories Kit",
    origin: "Coreia",
    originColor: "#4DA6FF",
    velocity: "+180%",
    growth: "+280%",
    daysToTrend: 6,
    status: "Explosivo",
    statusColor: "#3BFF9C",
    saturation: "Baixa",
    niche: "Acessorios",
    priceIdeal: "R$ 25-45",
    competition: "Baixa",
    image: "/chunky-white-sneakers.jpg",
  },
]

const CONTENT_CATEGORIES = [
  { id: "sons", name: "Sons Virais", icon: Music, color: "#FFD93D", count: 234 },
  { id: "formatos", name: "Formatos", icon: Video, color: "#3BFF9C", count: 89 },
  { id: "esteticas", name: "Esteticas", icon: Sparkles, color: "#FF6B9C", count: 56 },
  { id: "hashtags", name: "Hashtags", icon: Hash, color: "#8A5CFF", count: 178 },
]

const VIRAL_CONTENT = [
  {
    id: "1",
    type: "Som",
    name: "Kreepa - Oh No",
    origin: "China",
    originColor: "#FF4D4D",
    views: "12M",
    growth: "+340%",
    daysToTrend: 3,
    category: "Trend Audio",
  },
  {
    id: "2",
    type: "Estetica",
    name: "Clean Girl Morning",
    origin: "EUA",
    originColor: "#FFD93D",
    views: "8.5M",
    growth: "+180%",
    daysToTrend: 7,
    category: "Lifestyle",
  },
  {
    id: "3",
    type: "Formato",
    name: "POV Expectativa vs Realidade",
    origin: "Global",
    originColor: "#8A5CFF",
    views: "45M",
    growth: "+520%",
    daysToTrend: 2,
    category: "Humor",
  },
  {
    id: "4",
    type: "Formato",
    name: "Unboxing 0 a 100",
    origin: "Coreia",
    originColor: "#4DA6FF",
    views: "6.2M",
    growth: "+150%",
    daysToTrend: 5,
    category: "Review",
  },
]

const TRENDING_SOUNDS = [
  { id: "1", name: "Oh No - Kreepa", uses: "2.3M", origin: "CN", growing: true },
  { id: "2", name: "Aesthetic Vibes", uses: "1.8M", origin: "KR", growing: true },
  { id: "3", name: "Money Rain Effect", uses: "890K", origin: "US", growing: false },
]

const TRENDING_HASHTAGS = [
  { tag: "#cleangirlera", posts: "12M", growth: "+45%" },
  { tag: "#unboxing", posts: "89M", growth: "+12%" },
  { tag: "#achadinho", posts: "2.3M", growth: "+180%" },
  { tag: "#aliexpress", posts: "45M", growth: "+8%" },
]

export function RadarPage() {
  const [activeTab, setActiveTab] = useState<"produtos" | "conteudo">("produtos")
  const [activeFilter, setActiveFilter] = useState<"viral" | "emerging" | "forecast">("viral")
  const [radarData, setRadarData] = useState<any[]>([])
  const [vpsVideos, setVpsVideos] = useState<any[]>([])
  const [vpsProdutos, setVpsProdutos] = useState<any[]>([])
  const [vpsOportunidades, setVpsOportunidades] = useState<any[]>([])
  const [vpsStats, setVpsStats] = useState<any>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetchVPSData = async () => {
      try {
        const [videosRes, produtosRes, oportunidadesRes, statsRes] = await Promise.all([
          api.vps.getVideos(20),
          api.vps.getProdutos(20),
          api.vps.getOportunidades(20),
          api.vps.getStats(),
        ])
        
        console.log("[VPS] Vídeos:", videosRes.data?.length || 0)
        console.log("[VPS] Produtos:", produtosRes.data?.length || 0)
        console.log("[VPS] Oportunidades:", oportunidadesRes.data?.length || 0)
        console.log("[VPS] Stats:", statsRes.data)
        
        setVpsVideos(videosRes.data || [])
        setVpsProdutos(produtosRes.data || [])
        setVpsOportunidades(oportunidadesRes.data || [])
        setVpsStats(statsRes.data || null)
      } catch (error) {
        console.error("[VPS] Erro ao buscar dados:", error)
      }
    }
    
    fetchVPSData()
    const interval = setInterval(fetchVPSData, 30000)
    
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    const fetchRadarData = async () => {
      setLoading(true)
      try {
        const mode = activeTab === "produtos" ? "products" : "content"
        const data = await api.radar.getFeed(mode, "general")
        console.log("Dados do Radar (API):", data)
        setRadarData(data.data || [])
      } catch (error) {
        console.error("Erro ao buscar dados do Radar:", error)
        setRadarData([])
      } finally {
        setLoading(false)
      }
    }
    fetchRadarData()
  }, [activeTab])

  const getScoreColor = (status: string) => {
    if (status === "Explosivo") return "#3BFF9C"
    if (status === "Emergente") return "#FFD93D"
    return "#FF6B6B"
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#050810]/95 backdrop-blur-lg px-4 pt-12 pb-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #8A5CFF 0%, #3BFF9C 100%)" }}
            >
              <Target className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Radar</h1>
              <p className="text-gray-400 text-xs">Tendencias antes de todos</p>
            </div>
          </div>
          <button
            className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all"
            style={{
              background: "linear-gradient(135deg, rgba(138,92,255,0.2), rgba(59,255,156,0.1))",
              borderColor: "rgba(138,92,255,0.4)",
            }}
          >
            <Brain className="w-4 h-4 text-[#8A5CFF]" />
            <span className="text-white text-xs font-medium">Analisar</span>
            <span className="text-[#FFD93D] text-[10px] font-bold">2 JC</span>
          </button>
        </div>

        <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
          {RADAR_TABS.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex-1 flex flex-col items-center gap-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id ? "bg-[#3BFF9C] text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                <div className="flex items-center gap-2">
                  <Icon className="w-4 h-4" />
                  <span>{tab.name}</span>
                </div>
                <span className={`text-[10px] ${activeTab === tab.id ? "text-black/60" : "text-gray-500"}`}>
                  {tab.description}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {activeTab === "produtos" ? (
        <>
          {/* VPS Stats Badge */}
          {vpsStats && (vpsStats.videos > 0 || vpsStats.produtos > 0) && (
            <div className="px-4 pt-4">
              <div className="bg-gradient-to-r from-[#8A5CFF]/20 to-[#3BFF9C]/20 rounded-xl p-3 border border-[#8A5CFF]/30">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#3BFF9C] animate-pulse"></div>
                    <span className="text-white text-xs font-semibold">VPS Scraping Ativo</span>
                  </div>
                  <span className="text-[#3BFF9C] text-[10px] font-bold">LIVE</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <div className="text-center">
                    <div className="text-white text-lg font-bold">{vpsStats.videos.toLocaleString()}</div>
                    <div className="text-gray-400 text-[9px]">Vídeos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white text-lg font-bold">{vpsStats.produtos.toLocaleString()}</div>
                    <div className="text-gray-400 text-[9px]">Produtos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-white text-lg font-bold">{vpsStats.oportunidades.toLocaleString()}</div>
                    <div className="text-gray-400 text-[9px]">Matches</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Bloco A: Produtos para Afiliados */}
          <div className="px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Globe className="w-5 h-5 text-[#3BFF9C]" />
                Origem das Tendencias
              </h2>
            </div>
            <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
              {PRODUCT_REGIONS.map((region) => (
                <button key={region.id} className="flex flex-col items-center gap-2 min-w-[90px] group">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all group-hover:scale-105 group-active:scale-95"
                    style={{
                      backgroundColor: `${region.color}15`,
                      border: `1px solid ${region.color}40`,
                      boxShadow: `0 0 20px ${region.color}20`,
                    }}
                  >
                    <span className="text-2xl font-bold" style={{ color: region.color }}>
                      {region.flag}
                    </span>
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-gray-300 group-hover:text-white transition-colors block">
                      {region.name}
                    </span>
                    <span className="text-[10px] text-[#3BFF9C] font-medium">{region.velocity}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Filtros */}
          <div className="px-4 mb-4">
            <div className="flex gap-2">
              {[
                { id: "viral", label: "Explosivos", icon: Zap },
                { id: "emerging", label: "Emergentes", icon: Activity },
                { id: "forecast", label: "Previsao IA", icon: Brain },
              ].map((filter) => (
                <button
                  key={filter.id}
                  onClick={() => setActiveFilter(filter.id as typeof activeFilter)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                    activeFilter === filter.id
                      ? "bg-[#8A5CFF]/20 text-[#8A5CFF] border border-[#8A5CFF]/40"
                      : "bg-white/5 text-gray-400 border border-transparent hover:text-white"
                  }`}
                >
                  <filter.icon className="w-3.5 h-3.5" />
                  {filter.label}
                </button>
              ))}
            </div>
          </div>

          {/* Produtos Viralizando */}
          <div className="px-4 mb-6">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-[#3BFF9C]" />
                <h2 className="text-lg font-semibold text-white">Produtos Viralizando</h2>
                {vpsProdutos.length > 0 && (
                  <span className="px-2 py-0.5 bg-[#3BFF9C]/20 text-[#3BFF9C] text-[10px] font-bold rounded">
                    {vpsProdutos.length} DA VPS
                  </span>
                )}
              </div>
              <button className="text-[#3BFF9C] text-sm flex items-center gap-1 hover:underline">
                Ver todos <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-3">
              {loading && (
                <div className="text-center py-8 text-gray-400">
                  Carregando dados do radar...
                </div>
              )}
              
              {/* Produtos da VPS */}
              {vpsProdutos.length > 0 && vpsProdutos.slice(0, 5).map((produto) => (
                <div
                  key={produto.id}
                  className="bg-[#0B1220] rounded-2xl overflow-hidden border border-[#3BFF9C]/30 transition-all hover:border-[#3BFF9C]/50 active:scale-[0.98]"
                  style={{ boxShadow: "0 4px 20px rgba(59,255,156,0.1)" }}
                >
                  <div className="flex">
                    {produto.image && (
                      <div className="relative w-24 h-28 shrink-0 bg-gray-800">
                        <Image src={produto.image} alt={produto.name} fill className="object-cover" />
                        <div className="absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-bold bg-[#3BFF9C] text-black">
                          VPS LIVE
                        </div>
                      </div>
                    )}
                    <div className="flex-1 p-3">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h3 className="text-white font-semibold text-sm line-clamp-1">{produto.name}</h3>
                          <span className="text-gray-500 text-xs">{produto.category || "Shopee"}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                          <DollarSign className="w-3 h-3 text-[#3BFF9C]" />
                          <span className="text-[10px] text-gray-400">Preço:</span>
                          <span className="text-[10px] text-white font-medium">R$ {produto.price?.toFixed(2)}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                          <Package className="w-3 h-3 text-[#FFD93D]" />
                          <span className="text-[10px] text-gray-400">Vendidos:</span>
                          <span className="text-[10px] text-[#FFD93D] font-medium">{produto.sold?.toLocaleString()}</span>
                        </div>
                        {produto.discount > 0 && (
                          <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                            <BarChart3 className="w-3 h-3 text-[#8A5CFF]" />
                            <span className="text-[10px] text-gray-400">Desconto:</span>
                            <span className="text-[10px] text-white font-medium">{produto.discount}%</span>
                          </div>
                        )}
                        {produto.rating > 0 && (
                          <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                            <Sparkles className="w-3 h-3 text-[#3BFF9C]" />
                            <span className="text-[10px] text-gray-400">Rating:</span>
                            <span className="text-[10px] text-white font-medium">{produto.rating.toFixed(1)}★</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {/* Mock data fallback */}
              {!loading && vpsProdutos.length === 0 && PRODUCT_TRENDS.map((trend) => (
                <div
                  key={trend.id}
                  className="bg-[#0B1220] rounded-2xl overflow-hidden border border-white/10 transition-all hover:border-[#3BFF9C]/30 active:scale-[0.98]"
                  style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}
                >
                  <div className="flex">
                    <div className="relative w-24 h-28 shrink-0">
                      <Image src={trend.image || "/placeholder.svg"} alt={trend.name} fill className="object-cover" />
                      <div
                        className="absolute top-2 left-2 px-2 py-1 rounded-lg text-[10px] font-bold"
                        style={{
                          background: trend.statusColor,
                          color: "#050810",
                        }}
                      >
                        {trend.status}
                      </div>
                    </div>

                    <div className="flex-1 p-3">
                      <div className="flex items-start justify-between mb-1">
                        <div>
                          <h3 className="text-white font-semibold text-sm">{trend.name}</h3>
                          <span className="text-gray-500 text-xs">{trend.niche}</span>
                        </div>
                        <div
                          className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium"
                          style={{
                            background: `${trend.originColor}20`,
                            color: trend.originColor,
                          }}
                        >
                          <MapPin className="w-3 h-3" />
                          {trend.origin}
                        </div>
                      </div>

                      {/* Stats do produto */}
                      <div className="grid grid-cols-2 gap-2 mt-2">
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                          <Activity className="w-3 h-3 text-[#3BFF9C]" />
                          <span className="text-[10px] text-gray-400">Velocidade:</span>
                          <span className="text-[10px] text-white font-medium">{trend.velocity}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                          <Timer className="w-3 h-3 text-[#FFD93D]" />
                          <span className="text-[10px] text-gray-400">Chega em:</span>
                          <span className="text-[10px] text-[#FFD93D] font-medium">{trend.daysToTrend}d</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                          <DollarSign className="w-3 h-3 text-[#3BFF9C]" />
                          <span className="text-[10px] text-gray-400">Preco:</span>
                          <span className="text-[10px] text-white font-medium">{trend.priceIdeal}</span>
                        </div>
                        <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                          <BarChart3 className="w-3 h-3 text-[#8A5CFF]" />
                          <span className="text-[10px] text-gray-400">Saturacao:</span>
                          <span className="text-[10px] text-white font-medium">{trend.saturation}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-[#3BFF9C] text-xs font-bold">{trend.growth}</span>
                        <span className="text-gray-500 text-[10px]">Concorrencia: {trend.competition}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
              {!loading && radarData.length > 0 && radarData.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#0B1220] rounded-2xl overflow-hidden border border-white/10 transition-all hover:border-[#3BFF9C]/30 active:scale-[0.98] p-4"
                  style={{ boxShadow: "0 4px 20px rgba(0,0,0,0.3)" }}
                >
                  <h3 className="text-white font-semibold text-sm mb-2">{item.title || "Produto Viral"}</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                      <Eye className="w-3 h-3 text-[#3BFF9C]" />
                      <span className="text-[10px] text-gray-400">Views:</span>
                      <span className="text-[10px] text-white font-medium">{item.views?.toLocaleString() || "N/A"}</span>
                    </div>
                    {item.velocity && (
                      <div className="flex items-center gap-1.5 px-2 py-1 bg-white/5 rounded-lg">
                        <Activity className="w-3 h-3 text-[#FFD93D]" />
                        <span className="text-[10px] text-gray-400">Score:</span>
                        <span className="text-[10px] text-[#FFD93D] font-medium">{item.velocity}</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Agente JADE CTA */}
          <div className="px-4 mb-6">
            <AgentJade
              title="Analise Completa de Produto"
              description="Receba analise de saturacao, preco ideal, publico-alvo e estrategia de vendas"
              cost={3}
            />
          </div>
        </>
      ) : (
        <>
          {/* Bloco B: Conteudo para Criadores */}
          <div className="px-4 py-4">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-[#FF6B9C]" />
                Categorias de Conteudo
              </h2>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {CONTENT_CATEGORIES.map((cat) => {
                const Icon = cat.icon
                return (
                  <button
                    key={cat.id}
                    className="flex flex-col items-center gap-2 p-3 bg-white/5 rounded-xl border border-white/10 hover:border-white/20 transition-all"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${cat.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: cat.color }} />
                    </div>
                    <span className="text-white text-[10px] font-medium">{cat.name}</span>
                    <span className="text-gray-500 text-[9px]">{cat.count}</span>
                  </button>
                )
              })}
            </div>
          </div>

          {/* Sons Virais */}
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Music className="w-5 h-5 text-[#FFD93D]" />
                <h2 className="text-lg font-semibold text-white">Sons em Alta</h2>
              </div>
              <button className="text-[#3BFF9C] text-sm flex items-center gap-1 hover:underline">
                Ver todos <ChevronRight className="w-4 h-4" />
              </button>
            </div>
            <div className="space-y-2">
              {TRENDING_SOUNDS.map((sound) => (
                <div
                  key={sound.id}
                  className="flex items-center justify-between p-3 bg-[#0B1220] rounded-xl border border-white/10"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#FFD93D]/20 flex items-center justify-center">
                      <Play className="w-4 h-4 text-[#FFD93D] ml-0.5" fill="#FFD93D" />
                    </div>
                    <div>
                      <p className="text-white font-medium text-sm">{sound.name}</p>
                      <p className="text-gray-500 text-xs">{sound.uses} usos</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] px-2 py-1 rounded bg-white/10 text-white">{sound.origin}</span>
                    {sound.growing && <ArrowUpRight className="w-4 h-4 text-[#3BFF9C]" />}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Formatos e Esteticas Virais */}
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Video className="w-5 h-5 text-[#3BFF9C]" />
                <h2 className="text-lg font-semibold text-white">Formatos Virais</h2>
              </div>
            </div>
            <div className="space-y-3">
              {VIRAL_CONTENT.map((content) => (
                <div
                  key={content.id}
                  className="p-3 bg-[#0B1220] rounded-xl border border-white/10 hover:border-[#3BFF9C]/30 transition-all"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-[#8A5CFF]/20 text-[#8A5CFF] font-medium">
                        {content.type}
                      </span>
                      <h3 className="text-white font-medium text-sm mt-1">{content.name}</h3>
                      <span className="text-gray-500 text-xs">{content.category}</span>
                    </div>
                    <div
                      className="flex items-center gap-1 px-2 py-1 rounded-lg text-xs"
                      style={{ background: `${content.originColor}20`, color: content.originColor }}
                    >
                      <Globe className="w-3 h-3" />
                      {content.origin}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs">
                    <div className="flex items-center gap-1">
                      <Eye className="w-3 h-3 text-gray-400" />
                      <span className="text-white">{content.views}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-3 h-3 text-[#3BFF9C]" />
                      <span className="text-[#3BFF9C]">{content.growth}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Timer className="w-3 h-3 text-[#FFD93D]" />
                      <span className="text-[#FFD93D]">{content.daysToTrend}d para BR</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Hashtags Trending */}
          <div className="px-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Hash className="w-5 h-5 text-[#8A5CFF]" />
                <h2 className="text-lg font-semibold text-white">Hashtags Subindo</h2>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              {TRENDING_HASHTAGS.map((hashtag, index) => (
                <button
                  key={index}
                  className="flex items-center gap-2 px-3 py-2 bg-[#0B1220] rounded-xl border border-white/10 hover:border-[#8A5CFF]/30 transition-all"
                >
                  <span className="text-[#8A5CFF] font-medium text-sm">{hashtag.tag}</span>
                  <span className="text-[#3BFF9C] text-[10px] font-bold">{hashtag.growth}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Agente JADE CTA para Conteudo */}
          <div className="px-4 mb-6">
            <AgentJade
              title="Pacote Criador Viral"
              description="Script + Hook + Som + Roteiro personalizado para seu nicho"
              cost={5}
            />
          </div>
        </>
      )}
    </div>
  )
}
