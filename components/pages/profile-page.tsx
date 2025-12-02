"use client"

import { useState, useEffect } from "react"
import { api } from "@/lib/api"
import {
  Settings,
  Share2,
  Grid3X3,
  Bookmark,
  Video,
  Coins,
  TrendingUp,
  Award,
  ChevronRight,
  Zap,
  Crown,
  ExternalLink,
  Eye,
  Play,
  BarChart3,
  Target,
  Activity,
  Calendar,
  Download,
  Users,
  Percent,
  FileText,
  Music,
  Globe,
  ShoppingBag,
} from "lucide-react"
import Image from "next/image"
import { Button } from "@/components/ui/button"

const USER_PROFILE = {
  name: "Joao Silva",
  username: "@joaosilva",
  avatar: "/man-avatar-tech.jpg",
  bio: "Criador de conteudo viral | Especialista em tendencias | Top 10 JADE OS",
  followers: "12.5K",
  following: "234",
  posts: 47,
  jadeCoins: 2450,
  totalViews: "1.2M",
  avgViralScore: 84,
  viralRate: 34,
  level: 3,
  levelName: "Criador Ouro",
  xp: 2450,
  xpToNext: 3000,
  isManager: false,
  creatorStats: {
    totalVideos: 47,
    totalViews: "1.2M",
    avgEngagement: "8.5%",
    topViralScore: 95,
    viralRate: 34,
  },
  affiliateStats: {
    clicks: "8.2K",
    conversions: 156,
    conversionRate: "1.9%",
    earnings: "R$ 1.234,50",
    topProduct: "Fone TWS",
  },
  managerStats: {
    teamSize: 5,
    teamViews: "4.8M",
    teamEarnings: "R$ 8.950,00",
    avgTeamScore: 82,
  },
}

const ACHIEVEMENTS = [
  { id: "1", name: "Primeiro Video", icon: Video, unlocked: true, color: "#3BFF9C" },
  { id: "2", name: "10K Views", icon: Eye, unlocked: true, color: "#8A5CFF" },
  { id: "3", name: "Score 90+", icon: Target, unlocked: true, color: "#FF6B9C" },
  { id: "4", name: "Viral", icon: Zap, unlocked: true, color: "#FFD700" },
  { id: "5", name: "Top Creator", icon: Crown, unlocked: false, color: "#4DCCFF" },
  { id: "6", name: "Mestre", icon: Award, unlocked: false, color: "#FF4D6A" },
]

const COINS_HISTORY = [
  { id: "1", type: "earn", amount: 50, description: "Video viral (Score 90+)", date: "Hoje" },
  { id: "2", type: "earn", amount: 30, description: "10K novas views", date: "Ontem" },
  { id: "3", type: "spend", amount: -100, description: "Resgatou cupom", date: "3 dias" },
]

const USER_POSTS = [
  { id: "1", image: "/wireless-earbuds.png", views: "234K", viralScore: 92, growth: "+180%" },
  { id: "2", image: "/led-strip-lights-room-decor.jpg", views: "189K", viralScore: 87, growth: "+120%" },
  { id: "3", image: "/air-fryer-kitchen-appliance.jpg", views: "342K", viralScore: 95, growth: "+340%" },
  { id: "4", image: "/ring-light-photography.jpg", views: "98K", viralScore: 78, growth: "+85%" },
  { id: "5", image: "/chunky-white-sneakers.jpg", views: "156K", viralScore: 82, growth: "+95%" },
  { id: "6", image: "/crossbody-bag-fashion.jpg", views: "210K", viralScore: 88, growth: "+140%" },
]

const LIBRARY_CATEGORIES = [
  { id: "scripts", name: "Scripts", icon: FileText, count: 12, color: "#8A5CFF" },
  { id: "hooks", name: "Ganchos", icon: Zap, count: 8, color: "#3BFF9C" },
  { id: "sounds", name: "Sons", icon: Music, count: 23, color: "#FFD93D" },
  { id: "trends", name: "Tendencias", icon: Globe, count: 5, color: "#FF4D4D" },
  { id: "videos", name: "Videos Remixados", icon: Video, count: 7, color: "#4DCCFF" },
]

const SAVED_CONTENT = [
  { id: "1", image: "/fashion-dress-product-video.jpg", type: "script", title: "Hook Viral" },
  { id: "2", image: "/chunky-white-sneakers.jpg", type: "sound", title: "Oh No - Kreepa" },
  { id: "3", image: "/crossbody-bag-fashion.jpg", type: "trend", title: "Mini Bags" },
]

const DAILY_GROWTH = [
  { day: "Seg", views: 12000, score: 78 },
  { day: "Ter", views: 18000, score: 82 },
  { day: "Qua", views: 15000, score: 80 },
  { day: "Qui", views: 32000, score: 88 },
  { day: "Sex", views: 28000, score: 85 },
  { day: "Sab", views: 45000, score: 92 },
  { day: "Dom", views: 38000, score: 89 },
]

export function ProfilePage() {
  const [activeTab, setActiveTab] = useState<"videos" | "analytics" | "saved">("videos")
  const [showCoinsHistory, setShowCoinsHistory] = useState(false)
  const [profileMode, setProfileMode] = useState<"criador" | "afiliado" | "gestor">("criador")
  const [jadeCoins, setJadeCoins] = useState(USER_PROFILE.jadeCoins)

  useEffect(() => {
    const fetchWallet = async () => {
      try {
        const data = await api.wallet.getBalance("user_123")
        setJadeCoins(data.balance)
      } catch (error) {
        console.error("Erro ao buscar saldo:", error)
      }
    }
    fetchWallet()
  }, [])

  const tabs = [
    { id: "videos" as const, icon: Grid3X3, label: "Videos" },
    { id: "analytics" as const, icon: BarChart3, label: "Analytics" },
    { id: "saved" as const, icon: Bookmark, label: "Biblioteca" },
  ]

  const levelProgress = (USER_PROFILE.xp / USER_PROFILE.xpToNext) * 100

  const getScoreColor = (score: number) => {
    if (score >= 90) return "#3BFF9C"
    if (score >= 70) return "#FFD93D"
    return "#FF6B6B"
  }

  const maxViews = Math.max(...DAILY_GROWTH.map((d) => d.views))

  const renderTabContent = () => {
    switch (activeTab) {
      case "videos":
        return (
          <div className="grid grid-cols-2 gap-3 p-4">
            {USER_POSTS.map((post) => (
              <div key={post.id} className="relative rounded-2xl overflow-hidden group">
                <div className="relative aspect-[9/12]">
                  <Image src={post.image || "/placeholder.svg"} alt="Post" fill className="object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Play className="w-6 h-6 text-white ml-0.5" fill="white" />
                    </div>
                  </div>

                  <div
                    className="absolute top-2 right-2 w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs"
                    style={{
                      background: getScoreColor(post.viralScore),
                      color: "#050810",
                    }}
                  >
                    {post.viralScore}
                  </div>

                  <div className="absolute bottom-2 left-2 right-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Eye className="w-3 h-3 text-white" />
                        <span className="text-white text-xs font-medium">{post.views}</span>
                      </div>
                      <span className="text-[#3BFF9C] text-xs font-bold">{post.growth}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )

      case "analytics":
        return (
          <div className="p-4 space-y-4">
            <div className="p-4 bg-[#0B1220] rounded-2xl border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-[#3BFF9C]" />
                  <span className="text-white font-medium">Crescimento Semanal</span>
                </div>
                <div className="flex items-center gap-1 text-gray-400 text-xs">
                  <Calendar className="w-3 h-3" />
                  Ultima semana
                </div>
              </div>

              <div className="flex items-end justify-between gap-2 h-32">
                {DAILY_GROWTH.map((day, index) => (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div
                      className="w-full rounded-t-lg transition-all"
                      style={{
                        height: `${(day.views / maxViews) * 100}%`,
                        background: `linear-gradient(180deg, ${getScoreColor(day.score)} 0%, ${getScoreColor(day.score)}60 100%)`,
                      }}
                    />
                    <span className="text-gray-500 text-[10px]">{day.day}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/10">
                <div>
                  <p className="text-gray-400 text-xs">Total Views</p>
                  <p className="text-white font-bold">188K</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Media Score</p>
                  <p className="text-[#3BFF9C] font-bold">85</p>
                </div>
                <div>
                  <p className="text-gray-400 text-xs">Crescimento</p>
                  <p className="text-[#3BFF9C] font-bold">+156%</p>
                </div>
              </div>
            </div>

            <div className="p-4 bg-[#0B1220] rounded-2xl border border-white/10">
              <div className="flex items-center gap-2 mb-4">
                <Target className="w-4 h-4 text-[#8A5CFF]" />
                <span className="text-white font-medium">Seu Viral Score</span>
              </div>

              <div className="flex items-center gap-4">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold"
                  style={{
                    background: `conic-gradient(${getScoreColor(USER_PROFILE.avgViralScore)} ${USER_PROFILE.avgViralScore}%, #1a1a2e ${USER_PROFILE.avgViralScore}%)`,
                  }}
                >
                  <div className="w-16 h-16 rounded-full bg-[#0B1220] flex items-center justify-center">
                    <span style={{ color: getScoreColor(USER_PROFILE.avgViralScore) }}>
                      {USER_PROFILE.avgViralScore}
                    </span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-gray-400 text-sm mb-2">Comparado com outros criadores</p>
                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Voce esta no</span>
                      <span className="text-[#3BFF9C] font-bold">Top 15%</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-gray-400">Melhor score</span>
                      <span className="text-white font-bold">{USER_PROFILE.creatorStats.topViralScore}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Metricas detalhadas */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 bg-[#0B1220] rounded-2xl border border-white/10">
                <Eye className="w-5 h-5 text-[#3BFF9C] mb-2" />
                <p className="text-white font-bold text-lg">{USER_PROFILE.totalViews}</p>
                <p className="text-gray-400 text-xs">Views Totais</p>
              </div>
              <div className="p-4 bg-[#0B1220] rounded-2xl border border-white/10">
                <Video className="w-5 h-5 text-[#8A5CFF] mb-2" />
                <p className="text-white font-bold text-lg">{USER_PROFILE.creatorStats.totalVideos}</p>
                <p className="text-gray-400 text-xs">Videos Publicados</p>
              </div>
              <div className="p-4 bg-[#0B1220] rounded-2xl border border-white/10">
                <Percent className="w-5 h-5 text-[#FF6B9C] mb-2" />
                <p
                  className="text-white font-bold text-lg"
                  style={{ color: getScoreColor(USER_PROFILE.viralRate * 2.5) }}
                >
                  {USER_PROFILE.viralRate}%
                </p>
                <p className="text-gray-400 text-xs">Taxa de Viralizacao</p>
              </div>
              <div className="p-4 bg-[#0B1220] rounded-2xl border border-white/10">
                <Zap className="w-5 h-5 text-[#FFD93D] mb-2" />
                <p className="text-white font-bold text-lg">{USER_PROFILE.creatorStats.topViralScore}</p>
                <p className="text-gray-400 text-xs">Melhor Viral Score</p>
              </div>
            </div>

            <Button
              variant="outline"
              className="w-full border-[#3BFF9C]/30 text-[#3BFF9C] hover:bg-[#3BFF9C]/10 bg-transparent"
            >
              <Download className="w-4 h-4 mr-2" />
              Exportar Relatorio
            </Button>
          </div>
        )

      case "saved":
        return (
          <div className="p-4 space-y-4">
            <p className="text-gray-400 text-sm">Sua biblioteca de conteudos salvos</p>

            <div className="grid grid-cols-2 gap-3">
              {LIBRARY_CATEGORIES.map((cat) => {
                const Icon = cat.icon
                return (
                  <button
                    key={cat.id}
                    className="p-4 bg-[#0B1220] rounded-2xl border border-white/10 hover:border-white/20 transition-all text-left"
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-2"
                      style={{ backgroundColor: `${cat.color}20` }}
                    >
                      <Icon className="w-5 h-5" style={{ color: cat.color }} />
                    </div>
                    <p className="text-white font-medium text-sm">{cat.name}</p>
                    <p className="text-gray-500 text-xs">{cat.count} itens</p>
                  </button>
                )
              })}
            </div>

            {/* Ultimos salvos */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-white font-medium text-sm">Salvos Recentes</span>
                <button className="text-[#3BFF9C] text-xs">Ver todos</button>
              </div>
              <div className="flex gap-3 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
                {SAVED_CONTENT.map((item) => (
                  <div key={item.id} className="min-w-[100px] relative">
                    <div className="relative w-[100px] h-[100px] rounded-xl overflow-hidden bg-white/5 border border-white/10">
                      <Image src={item.image || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
                    </div>
                    <p className="text-white text-xs mt-1 truncate">{item.title}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex-1 overflow-y-auto pb-24">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#050810]/95 backdrop-blur-lg px-4 pt-12 pb-4 flex items-center justify-between border-b border-white/5">
        <h1 className="text-xl font-bold text-white">{USER_PROFILE.username}</h1>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setProfileMode("gestor")}
            className={`p-2 rounded-full transition-colors ${profileMode === "gestor" ? "bg-[#8A5CFF]/20 text-[#8A5CFF]" : "hover:bg-white/10 text-gray-400"}`}
          >
            <Users className="w-5 h-5" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Share2 className="w-5 h-5 text-white" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-full transition-colors">
            <Settings className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Profile Mode Selector */}
      <div className="px-4 mt-4">
        <div className="flex gap-2 p-1 bg-white/5 rounded-xl">
          {[
            { id: "criador", label: "Criador", icon: Video },
            { id: "afiliado", label: "Afiliado", icon: ShoppingBag },
            { id: "gestor", label: "Gestor", icon: Users },
          ].map((mode) => {
            const Icon = mode.icon
            return (
              <button
                key={mode.id}
                onClick={() => setProfileMode(mode.id as typeof profileMode)}
                className={`flex-1 flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium transition-all ${
                  profileMode === mode.id ? "bg-[#3BFF9C] text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {mode.label}
              </button>
            )
          })}
        </div>
      </div>

      {profileMode === "criador" && (
        <div className="flex items-center justify-between mb-4 py-3 px-4 bg-white/5 rounded-xl mx-4 mt-4">
          <div className="text-center">
            <p className="text-white font-bold">{USER_PROFILE.creatorStats.totalVideos}</p>
            <p className="text-gray-400 text-xs">videos</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-white font-bold">{USER_PROFILE.creatorStats.totalViews}</p>
            <p className="text-gray-400 text-xs">views</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="font-bold" style={{ color: getScoreColor(USER_PROFILE.creatorStats.viralRate * 2.5) }}>
              {USER_PROFILE.creatorStats.viralRate}%
            </p>
            <p className="text-gray-400 text-xs">viral rate</p>
          </div>
          <div className="w-px h-8 bg-white/10" />
          <div className="text-center">
            <p className="text-white font-bold">{USER_PROFILE.avgViralScore}</p>
            <p className="text-gray-400 text-xs">score</p>
          </div>
        </div>
      )}

      {profileMode === "afiliado" && (
        <div className="mx-4 mt-4 p-4 bg-[#0B1220] rounded-2xl border border-white/10">
          <div className="flex items-center gap-2 mb-3">
            <ShoppingBag className="w-4 h-4 text-[#3BFF9C]" />
            <span className="text-white font-medium">Performance de Afiliado</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Cliques</p>
              <p className="text-white font-bold text-lg">{USER_PROFILE.affiliateStats.clicks}</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Conversoes</p>
              <p className="text-white font-bold text-lg">{USER_PROFILE.affiliateStats.conversions}</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Taxa Conv.</p>
              <p className="text-[#FFD93D] font-bold text-lg">{USER_PROFILE.affiliateStats.conversionRate}</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Ganhos</p>
              <p className="text-[#3BFF9C] font-bold text-lg">{USER_PROFILE.affiliateStats.earnings}</p>
            </div>
          </div>
          <div className="mt-3 p-2 bg-[#3BFF9C]/10 rounded-lg">
            <p className="text-[#3BFF9C] text-xs text-center">
              Top Produto: <span className="font-bold">{USER_PROFILE.affiliateStats.topProduct}</span>
            </p>
          </div>
        </div>
      )}

      {profileMode === "gestor" && (
        <div className="mx-4 mt-4 p-4 bg-[#0B1220] rounded-2xl border border-[#8A5CFF]/30">
          <div className="flex items-center gap-2 mb-3">
            <Users className="w-4 h-4 text-[#8A5CFF]" />
            <span className="text-white font-medium">Modo Gestor</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Equipe</p>
              <p className="text-white font-bold text-lg">{USER_PROFILE.managerStats.teamSize} criadores</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Views Equipe</p>
              <p className="text-white font-bold text-lg">{USER_PROFILE.managerStats.teamViews}</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Score Medio</p>
              <p className="text-[#8A5CFF] font-bold text-lg">{USER_PROFILE.managerStats.avgTeamScore}</p>
            </div>
            <div className="p-3 bg-white/5 rounded-xl">
              <p className="text-gray-400 text-xs">Ganhos Equipe</p>
              <p className="text-[#3BFF9C] font-bold text-lg">{USER_PROFILE.managerStats.teamEarnings}</p>
            </div>
          </div>
        </div>
      )}

      {/* Profile Info */}
      <div className="px-4 py-4">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative">
            <div
              className="w-20 h-20 rounded-full overflow-hidden p-0.5"
              style={{ background: "linear-gradient(135deg, #3BFF9C 0%, #8A5CFF 100%)" }}
            >
              <div className="w-full h-full rounded-full overflow-hidden">
                <Image
                  src={USER_PROFILE.avatar || "/placeholder.svg"}
                  alt={USER_PROFILE.name}
                  width={80}
                  height={80}
                  className="object-cover w-full h-full"
                />
              </div>
            </div>
            <div
              className="absolute -bottom-1 -right-1 px-2 py-0.5 rounded-full flex items-center gap-1"
              style={{ background: "linear-gradient(135deg, #FFD700 0%, #FFA500 100%)" }}
            >
              <Crown className="w-3 h-3 text-black" />
              <span className="text-[10px] font-bold text-black">LV.{USER_PROFILE.level}</span>
            </div>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-bold text-white">{USER_PROFILE.name}</h2>
            <p className="text-sm text-[#FFD700] font-medium">{USER_PROFILE.levelName}</p>
            <div className="mt-2">
              <div className="flex items-center justify-between text-[10px] text-gray-400 mb-1">
                <span>{USER_PROFILE.xp} XP</span>
                <span>{USER_PROFILE.xpToNext} XP</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full transition-all"
                  style={{
                    width: `${levelProgress}%`,
                    background: "linear-gradient(90deg, #3BFF9C 0%, #8A5CFF 100%)",
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <p className="text-gray-300 text-sm mb-4">{USER_PROFILE.bio}</p>

        {/* JadeCoins Card */}
        <div
          className="p-4 rounded-2xl mb-4"
          style={{
            background: "linear-gradient(135deg, rgba(59, 255, 156, 0.1) 0%, rgba(138, 92, 255, 0.1) 100%)",
            border: "1px solid rgba(59, 255, 156, 0.3)",
          }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #3BFF9C 0%, #8A5CFF 100%)" }}
              >
                <Coins className="w-5 h-5 text-black" />
              </div>
              <div>
                <p className="text-white font-bold text-lg">{jadeCoins.toLocaleString()}</p>
                <p className="text-gray-400 text-xs">JadeCoins</p>
              </div>
            </div>
            <Button size="sm" className="bg-[#3BFF9C] hover:bg-[#2ee889] text-black font-semibold">
              Resgatar
            </Button>
          </div>

          <button
            onClick={() => setShowCoinsHistory(!showCoinsHistory)}
            className="w-full text-left text-xs text-gray-400 flex items-center justify-between py-2 border-t border-white/10 mt-2"
          >
            <span>Historico recente</span>
            <ChevronRight className={`w-4 h-4 transition-transform ${showCoinsHistory ? "rotate-90" : ""}`} />
          </button>

          {showCoinsHistory && (
            <div className="space-y-2 mt-2 animate-in slide-in-from-top-2">
              {COINS_HISTORY.map((item) => (
                <div key={item.id} className="flex items-center justify-between py-2 px-2 bg-white/5 rounded-lg">
                  <div className="flex items-center gap-2">
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center ${
                        item.type === "earn" ? "bg-[#3BFF9C]/20" : "bg-red-500/20"
                      }`}
                    >
                      {item.type === "earn" ? (
                        <TrendingUp className="w-3 h-3 text-[#3BFF9C]" />
                      ) : (
                        <ExternalLink className="w-3 h-3 text-red-400" />
                      )}
                    </div>
                    <div>
                      <p className="text-white text-xs">{item.description}</p>
                      <p className="text-gray-500 text-[10px]">{item.date}</p>
                    </div>
                  </div>
                  <span className={`font-bold text-sm ${item.type === "earn" ? "text-[#3BFF9C]" : "text-red-400"}`}>
                    {item.amount > 0 ? "+" : ""}
                    {item.amount}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Conquistas */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Award className="w-4 h-4 text-[#FFD700]" />
              <span className="text-sm font-medium text-white">Conquistas</span>
            </div>
            <span className="text-xs text-gray-400">
              {ACHIEVEMENTS.filter((a) => a.unlocked).length}/{ACHIEVEMENTS.length}
            </span>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {ACHIEVEMENTS.map((achievement) => {
              const Icon = achievement.icon
              return (
                <div key={achievement.id} className="flex flex-col items-center min-w-[60px]">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-1 transition-all ${
                      achievement.unlocked ? "" : "opacity-30 grayscale"
                    }`}
                    style={{ backgroundColor: `${achievement.color}20` }}
                  >
                    <Icon className="w-6 h-6" style={{ color: achievement.color }} />
                  </div>
                  <span className="text-[10px] text-gray-400 text-center">{achievement.name}</span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Tabs */}
        <div className="flex bg-white/5 rounded-xl p-1">
          {tabs.map((tab) => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id ? "bg-[#3BFF9C] text-black" : "text-gray-400 hover:text-white"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>
      </div>

      {/* Tab Content */}
      {renderTabContent()}
    </div>
  )
}
