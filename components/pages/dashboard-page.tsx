"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import {
  Activity,
  AlertCircle,
  CheckCircle2,
  Database,
  RefreshCw,
  TrendingUp,
  Video,
  Package,
  DollarSign,
  Zap,
  Eye,
  Heart,
  Share2,
  Bookmark,
  BarChart3,
  Clock
} from "lucide-react"

export function DashboardPage() {
  const [stats, setStats] = useState<any>(null)
  const [videos, setVideos] = useState<any[]>([])
  const [produtos, setProdutos] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [syncing, setSyncing] = useState(false)
  const [lastUpdate, setLastUpdate] = useState<string>("")

  const fetchData = async () => {
    setLoading(true)
    try {
      const [statsRes, videosRes, produtosRes] = await Promise.all([
        api.vps.getStats(),
        api.vps.getVideos(10),
        api.vps.getProdutos(10)
      ])
      
      setStats(statsRes.data)
      setVideos(videosRes.data || [])
      setProdutos(produtosRes.data || [])
      setLastUpdate(new Date().toLocaleTimeString())
    } catch (error) {
      console.error("Erro ao buscar dados:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchData()
    const interval = setInterval(fetchData, 30000) // 30s
    return () => clearInterval(interval)
  }, [])

  const handleManualSync = async () => {
    setSyncing(true)
    // Simular sync manual - pode adicionar endpoint específico depois
    await new Promise(resolve => setTimeout(resolve, 2000))
    await fetchData()
    setSyncing(false)
  }

  const isDataAvailable = stats && (stats.videos > 0 || stats.produtos > 0)

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#050810]/95 backdrop-blur-lg pt-12 pb-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #8A5CFF 0%, #3BFF9C 100%)" }}
            >
              <BarChart3 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Control Center</h1>
              <p className="text-gray-400 text-xs">Dashboard de controle total</p>
            </div>
          </div>
          <button
            onClick={handleManualSync}
            disabled={syncing || loading}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all hover:scale-105 disabled:opacity-50"
            style={{
              background: "linear-gradient(135deg, rgba(138,92,255,0.2), rgba(59,255,156,0.1))",
              borderColor: "rgba(138,92,255,0.4)",
            }}
          >
            <RefreshCw className={`w-4 h-4 text-[#8A5CFF] ${syncing ? 'animate-spin' : ''}`} />
            <span className="text-white text-xs font-medium">
              {syncing ? "Sincronizando..." : "Sync Manual"}
            </span>
          </button>
        </div>
      </div>

      {/* Last Update */}
      <div className="text-center text-gray-400 text-xs mt-4 mb-4 flex items-center justify-center gap-2">
        <Clock className="w-3 h-3" />
        Atualizado: {lastUpdate || "Carregando..."}
      </div>

      {/* Main KPIs */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
        {/* Videos */}
        <div className="bg-gradient-to-br from-purple-500/10 to-purple-900/10 rounded-xl p-4 border border-purple-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Video className="w-4 h-4 text-purple-400" />
            <span className="text-gray-400 text-xs">Vídeos Virais</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {stats?.videos || 0}
          </div>
          <div className="text-[10px] text-purple-300">
            {stats?.total_views ? `${(stats.total_views / 1000000).toFixed(1)}M views` : "TikTok"}
          </div>
        </div>

        {/* Produtos */}
        <div className="bg-gradient-to-br from-green-500/10 to-green-900/10 rounded-xl p-4 border border-green-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Package className="w-4 h-4 text-green-400" />
            <span className="text-gray-400 text-xs">Produtos Hot</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {stats?.produtos || 0}
          </div>
          <div className="text-[10px] text-green-300">
            {stats?.total_sold ? `${stats.total_sold.toLocaleString()} vendas` : "Shopee Flash"}
          </div>
        </div>

        {/* Oportunidades */}
        <div className="bg-gradient-to-br from-yellow-500/10 to-yellow-900/10 rounded-xl p-4 border border-yellow-500/20">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-gray-400 text-xs">Oportunidades</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {stats?.oportunidades || 0}
          </div>
          <div className="text-[10px] text-yellow-300">Matches detectados</div>
        </div>

        {/* ROI Estimado */}
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-900/10 rounded-xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-2 mb-2">
            <DollarSign className="w-4 h-4 text-blue-400" />
            <span className="text-gray-400 text-xs">ROI Potencial</span>
          </div>
          <div className="text-3xl font-bold text-white mb-1">
            {stats?.total_views ? `${((stats.total_views / 1000000) * 0.5).toFixed(1)}k` : "0"}
          </div>
          <div className="text-[10px] text-blue-300">Alcance estimado</div>
        </div>
      </div>

      {/* Service Status */}
      <div className="bg-white/5 rounded-xl p-4 border border-white/10 mb-6">
        <h3 className="text-white font-medium mb-4 flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#3BFF9C]" />
          Status dos Serviços
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* TikTok Scraper */}
          <div className="flex items-center justify-between bg-black/30 rounded-lg p-3">
            <div className="flex items-center gap-2">
              {stats?.videos > 0 ? (
                <CheckCircle2 className="w-5 h-5 text-[#3BFF9C]" />
              ) : (
                <AlertCircle className="w-5 h-5 text-[#FFD93D]" />
              )}
              <div>
                <div className="text-sm text-white font-medium">TikTok Scraper</div>
                <div className="text-xs text-gray-400">
                  {stats?.videos || 0} vídeos coletados
                </div>
              </div>
            </div>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                stats?.videos > 0
                  ? "bg-[#3BFF9C]/20 text-[#3BFF9C]"
                  : "bg-[#FFD93D]/20 text-[#FFD93D]"
              }`}
            >
              {stats?.videos > 0 ? "OK" : "Aguardando"}
            </span>
          </div>

          {/* Shopee Scraper */}
          <div className="flex items-center justify-between bg-black/30 rounded-lg p-3">
            <div className="flex items-center gap-2">
              {stats?.produtos > 0 ? (
                <CheckCircle2 className="w-5 h-5 text-[#3BFF9C]" />
              ) : (
                <AlertCircle className="w-5 h-5 text-[#FF6B6B]" />
              )}
              <div>
                <div className="text-sm text-white font-medium">Shopee Scraper</div>
                <div className="text-xs text-gray-400">
                  {stats?.produtos || 0} produtos em flash
                </div>
              </div>
            </div>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                stats?.produtos > 0
                  ? "bg-[#3BFF9C]/20 text-[#3BFF9C]"
                  : "bg-[#FF6B6B]/20 text-[#FF6B6B]"
              }`}
            >
              {stats?.produtos > 0 ? "OK" : "Sem dados"}
            </span>
          </div>

          {/* VPS Sync */}
          <div className="flex items-center justify-between bg-black/30 rounded-lg p-3">
            <div className="flex items-center gap-2">
              {isDataAvailable ? (
                <CheckCircle2 className="w-5 h-5 text-[#3BFF9C]" />
              ) : (
                <AlertCircle className="w-5 h-5 text-[#FFD93D]" />
              )}
              <div>
                <div className="text-sm text-white font-medium">VPS Sync</div>
                <div className="text-xs text-gray-400">
                  {isDataAvailable ? "Conectado" : "Offline"}
                </div>
              </div>
            </div>
            <span
              className={`text-xs px-2 py-1 rounded-full ${
                isDataAvailable
                  ? "bg-[#3BFF9C]/20 text-[#3BFF9C]"
                  : "bg-[#FFD93D]/20 text-[#FFD93D]"
              }`}
            >
              {isDataAvailable ? "Online" : "Aguardando"}
            </span>
          </div>
        </div>
      </div>

      {/* Latest Activity */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        {/* Latest Videos */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Video className="w-4 h-4 text-purple-400" />
            Últimos Vídeos Virais
          </h3>
          
          {videos.length > 0 ? (
            <div className="space-y-2">
              {videos.slice(0, 5).map((video, i) => (
                <div key={i} className="bg-black/30 rounded-lg p-2">
                  <div className="text-xs text-white font-medium mb-1 truncate">
                    {video.description || video.desc || `Vídeo ${i + 1}`}
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-gray-400">
                    <span className="flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      {(video.views / 1000).toFixed(0)}k
                    </span>
                    <span className="flex items-center gap-1">
                      <Heart className="w-3 h-3" />
                      {(video.likes / 1000).toFixed(0)}k
                    </span>
                    {video.saves && (
                      <span className="flex items-center gap-1">
                        <Bookmark className="w-3 h-3" />
                        {(video.saves / 1000).toFixed(0)}k
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500 text-sm">
              <Video className="w-8 h-8 mx-auto mb-2 opacity-30" />
              Nenhum vídeo encontrado
            </div>
          )}
        </div>

        {/* Latest Products */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Package className="w-4 h-4 text-green-400" />
            Produtos em Flash Sale
          </h3>
          
          {produtos.length > 0 ? (
            <div className="space-y-2">
              {produtos.slice(0, 5).map((prod, i) => (
                <div key={i} className="bg-black/30 rounded-lg p-2">
                  <div className="text-xs text-white font-medium mb-1 truncate">
                    {prod.name || prod.nome || `Produto ${i + 1}`}
                  </div>
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-green-400 font-bold">
                      R$ {(prod.price || prod.preco || 0).toFixed(2)}
                    </span>
                    <span className="text-gray-400">
                      {prod.sold || prod.vendidos_total || 0} vendas
                    </span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-6 text-gray-500 text-sm">
              <Package className="w-8 h-8 mx-auto mb-2 opacity-30" />
              Nenhum produto encontrado
            </div>
          )}
        </div>
      </div>

      {/* Setup Instructions if no data */}
      {!isDataAvailable && (
        <div className="bg-[#FFD93D]/10 border border-[#FFD93D]/30 rounded-xl p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-[#FFD93D] flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <h4 className="text-white font-medium text-sm mb-1">VPS não está sincronizando dados</h4>
              <p className="text-gray-400 text-xs leading-relaxed mb-2">
                Configure a VPS com os scripts de scraping e sync para começar a receber dados virais.
              </p>
              <div className="text-xs text-gray-500 space-y-1">
                <div>1. Rode <code className="bg-black/30 px-1 rounded">jade_v8_final.py</code> na VPS</div>
                <div>2. Rode <code className="bg-black/30 px-1 rounded">setup_jade_v8.py</code> para sync</div>
                <div>3. Adicione <code className="bg-black/30 px-1 rounded">VPS_API_KEY</code> nos Secrets</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
