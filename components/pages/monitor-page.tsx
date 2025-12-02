"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import { Activity, AlertCircle, CheckCircle2, Database, RefreshCw, TrendingUp } from "lucide-react"

export function MonitorPage() {
  const [vpsStats, setVpsStats] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [lastUpdate, setLastUpdate] = useState<string>("")

  const fetchStats = async () => {
    setLoading(true)
    try {
      const res = await api.vps.getStats()
      setVpsStats(res.data)
      setLastUpdate(new Date().toLocaleTimeString())
    } catch (error) {
      console.error("Erro ao buscar stats:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchStats()
    const interval = setInterval(fetchStats, 10000) // 10s
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="flex-1 overflow-y-auto pb-24 px-4">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#050810]/95 backdrop-blur-lg pt-12 pb-4 border-b border-white/5">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #3BFF9C 0%, #00D9FF 100%)" }}
            >
              <Activity className="w-5 h-5 text-black" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-white">Monitor VPS</h1>
              <p className="text-gray-400 text-xs">Status do scraper em tempo real</p>
            </div>
          </div>
          <button
            onClick={fetchStats}
            disabled={loading}
            className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all hover:scale-105"
            style={{
              background: "linear-gradient(135deg, rgba(59,255,156,0.2), rgba(0,217,255,0.1))",
              borderColor: "rgba(59,255,156,0.4)",
            }}
          >
            <RefreshCw className={`w-4 h-4 text-[#3BFF9C] ${loading ? 'animate-spin' : ''}`} />
            <span className="text-white text-xs font-medium">Atualizar</span>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="mt-6 space-y-4">
        {/* Last Update */}
        <div className="text-center text-gray-400 text-xs mb-4">
          Última atualização: {lastUpdate || "Carregando..."}
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-[#3BFF9C]" />
              <span className="text-gray-400 text-xs">Vídeos</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {vpsStats?.videos || 0}
            </div>
            <div className="text-[10px] text-gray-500 mt-1">TikTok virais</div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <Database className="w-4 h-4 text-[#FFD93D]" />
              <span className="text-gray-400 text-xs">Produtos</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {vpsStats?.produtos || 0}
            </div>
            <div className="text-[10px] text-gray-500 mt-1">Shopee Flash</div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#FF6B9C]" />
              <span className="text-gray-400 text-xs">Views Total</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {(vpsStats?.total_views || 0).toLocaleString()}
            </div>
            <div className="text-[10px] text-gray-500 mt-1">Alcance</div>
          </div>

          <div className="bg-white/5 rounded-xl p-4 border border-white/10">
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-4 h-4 text-[#8A5CFF]" />
              <span className="text-gray-400 text-xs">Vendas Total</span>
            </div>
            <div className="text-2xl font-bold text-white">
              {(vpsStats?.total_sold || 0).toLocaleString()}
            </div>
            <div className="text-[10px] text-gray-500 mt-1">Unidades</div>
          </div>
        </div>

        {/* Health Status */}
        <div className="bg-white/5 rounded-xl p-4 border border-white/10 mt-6">
          <h3 className="text-white font-medium mb-3 flex items-center gap-2">
            <Activity className="w-4 h-4 text-[#3BFF9C]" />
            Status dos Serviços
          </h3>

          <div className="space-y-3">
            {/* VPS Sync */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {vpsStats?.videos > 0 || vpsStats?.produtos > 0 ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3BFF9C]" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#FF6B6B]" />
                )}
                <span className="text-sm text-gray-300">VPS Sync</span>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  vpsStats?.videos > 0 || vpsStats?.produtos > 0
                    ? "bg-[#3BFF9C]/20 text-[#3BFF9C]"
                    : "bg-[#FF6B6B]/20 text-[#FF6B6B]"
                }`}
              >
                {vpsStats?.videos > 0 || vpsStats?.produtos > 0 ? "Online" : "Offline"}
              </span>
            </div>

            {/* Shopee Scraper */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {vpsStats?.produtos > 0 ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3BFF9C]" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#FFD93D]" />
                )}
                <span className="text-sm text-gray-300">Shopee Scraper</span>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  vpsStats?.produtos > 0
                    ? "bg-[#3BFF9C]/20 text-[#3BFF9C]"
                    : "bg-[#FFD93D]/20 text-[#FFD93D]"
                }`}
              >
                {vpsStats?.produtos > 0 ? "OK" : "Sem dados"}
              </span>
            </div>

            {/* TikTok Scraper */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                {vpsStats?.videos > 0 ? (
                  <CheckCircle2 className="w-4 h-4 text-[#3BFF9C]" />
                ) : (
                  <AlertCircle className="w-4 h-4 text-[#FFD93D]" />
                )}
                <span className="text-sm text-gray-300">TikTok Scraper</span>
              </div>
              <span
                className={`text-xs px-2 py-1 rounded-full ${
                  vpsStats?.videos > 0
                    ? "bg-[#3BFF9C]/20 text-[#3BFF9C]"
                    : "bg-[#FFD93D]/20 text-[#FFD93D]"
                }`}
              >
                {vpsStats?.videos > 0 ? "OK" : "Sem dados"}
              </span>
            </div>
          </div>
        </div>

        {/* Instructions */}
        {(!vpsStats?.videos && !vpsStats?.produtos) && (
          <div className="bg-[#FFD93D]/10 border border-[#FFD93D]/30 rounded-xl p-4 mt-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-[#FFD93D] flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="text-white font-medium text-sm mb-1">VPS não está enviando dados</h4>
                <p className="text-gray-400 text-xs leading-relaxed">
                  Configure a VPS e adicione a chave <code className="bg-black/30 px-1 rounded">VPS_API_KEY</code> nos Secrets do Replit.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
