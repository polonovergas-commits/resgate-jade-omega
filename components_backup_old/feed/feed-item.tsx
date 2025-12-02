"use client"

import { useState, useEffect } from "react"
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  ExternalLink,
  Volume2,
  VolumeX,
  Play,
  ShoppingBag,
  Star,
  Truck,
  Clock,
  Tag,
  Copy,
} from "lucide-react"
import { AgentJade } from "@/components/shared/agent-jade"

interface FeedItemProps {
  item: {
    id: string
    username: string
    avatar: string
    video: string
    productName: string
    originalPrice: number
    discountPrice: number
    discount: number
    likes: number
    comments: number
    shares: number
    saves: number
    affiliateLink: string
    description: string
    tags: string[]
    store: string
    salesCount: string
    rating: number
    freeShipping: boolean
    couponCode: string | null
    expiresIn: string
  }
  isActive: boolean
}

export function FeedItem({ item, isActive }: FeedItemProps) {
  const [liked, setLiked] = useState(false)
  const [saved, setSaved] = useState(false)
  const [muted, setMuted] = useState(true)
  const [showLikeAnimation, setShowLikeAnimation] = useState(false)
  const [progress, setProgress] = useState(0)
  const [copiedCoupon, setCopiedCoupon] = useState(false)

  useEffect(() => {
    if (!isActive) {
      setProgress(0)
      return
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 0
        return prev + 0.5
      })
    }, 100)

    return () => clearInterval(interval)
  }, [isActive])

  const formatNumber = (num: number) => {
    if (num >= 1000) return (num / 1000).toFixed(1) + "K"
    return num.toString()
  }

  const handleDoubleTap = () => {
    if (!liked) {
      setLiked(true)
      setShowLikeAnimation(true)
      setTimeout(() => setShowLikeAnimation(false), 800)
    }
  }

  const handleCopyCoupon = () => {
    if (item.couponCode) {
      navigator.clipboard.writeText(item.couponCode)
      setCopiedCoupon(true)
      setTimeout(() => setCopiedCoupon(false), 2000)
    }
  }

  const getDiscountColor = (discount: number) => {
    if (discount >= 70) return "#3BFF9C"
    if (discount >= 50) return "#FFD93D"
    return "#FF9F43"
  }

  return (
    <div
      className="h-full w-full snap-start snap-always relative flex items-center justify-center shrink-0"
      onDoubleClick={handleDoubleTap}
    >
      {/* Video/Image Background */}
      <div className="absolute inset-0 bg-[#0B1220]">
        <img src={item.video || "/placeholder.svg"} alt={item.productName} className="w-full h-full object-cover" />
        {/* Gradient overlays */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />

        {!isActive && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/30">
            <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
              <Play className="w-8 h-8 text-white ml-1" fill="white" />
            </div>
          </div>
        )}
      </div>

      {/* Progress bar */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-white/20 z-30">
        <div className="h-full bg-[#3BFF9C] transition-all duration-100" style={{ width: `${progress}%` }} />
      </div>

      {/* Like animation */}
      {showLikeAnimation && (
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none">
          <Heart className="w-24 h-24 text-red-500 animate-ping" fill="#ef4444" />
        </div>
      )}

      <div className="absolute top-16 left-4 z-20 flex flex-col gap-2">
        {/* Desconto badge */}
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-xl backdrop-blur-md"
          style={{
            background: `linear-gradient(135deg, ${getDiscountColor(item.discount)}20, transparent)`,
            border: `1px solid ${getDiscountColor(item.discount)}40`,
          }}
        >
          <div
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-lg"
            style={{
              background: `linear-gradient(135deg, ${getDiscountColor(item.discount)}, ${getDiscountColor(item.discount)}80)`,
              color: "#050810",
            }}
          >
            -{item.discount}%
          </div>
          <div className="flex flex-col">
            <span className="text-white/60 text-[10px] uppercase tracking-wide">Desconto</span>
            <span className="text-white text-xs font-semibold">Oferta Especial</span>
          </div>
        </div>

        {/* Tempo restante */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-md bg-red-500/20 border border-red-500/40">
          <Clock className="w-3.5 h-3.5 text-red-400" />
          <span className="text-red-400 text-[11px] font-medium">Expira em {item.expiresIn}</span>
        </div>
      </div>

      <div className="absolute top-16 right-16 z-20 flex flex-col gap-2">
        {/* Rating */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-md bg-[#FFD93D]/20 border border-[#FFD93D]/40">
          <Star className="w-3.5 h-3.5 text-[#FFD93D]" fill="#FFD93D" />
          <span className="text-white text-[11px] font-medium">{item.rating}</span>
        </div>

        {/* Vendidos */}
        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-md bg-white/10 border border-white/20">
          <ShoppingBag className="w-3.5 h-3.5 text-[#3BFF9C]" />
          <span className="text-white text-[10px] font-medium">{item.salesCount}</span>
        </div>

        {/* Frete gratis */}
        {item.freeShipping && (
          <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg backdrop-blur-md bg-[#3BFF9C]/20 border border-[#3BFF9C]/40">
            <Truck className="w-3.5 h-3.5 text-[#3BFF9C]" />
            <span className="text-[#3BFF9C] text-[10px] font-medium">Frete Gratis</span>
          </div>
        )}
      </div>

      {/* Right Side Actions */}
      <div className="absolute right-3 bottom-48 flex flex-col items-center gap-5 z-10">
        {/* Profile */}
        <button className="relative">
          <img
            src={item.avatar || "/placeholder.svg"}
            alt={item.username}
            className="w-12 h-12 rounded-full border-2 border-white object-cover"
          />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-[#3BFF9C] flex items-center justify-center">
            <span className="text-[10px] text-black font-bold">+</span>
          </div>
        </button>

        {/* Like */}
        <button
          className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
          onClick={() => setLiked(!liked)}
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
              liked ? "bg-red-500/20 scale-110" : "bg-white/10"
            }`}
          >
            <Heart
              className={`w-6 h-6 transition-all ${liked ? "fill-red-500 text-red-500 scale-110" : "text-white"}`}
            />
          </div>
          <span className="text-white text-xs font-medium">{formatNumber(item.likes + (liked ? 1 : 0))}</span>
        </button>

        {/* Comments */}
        <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform">
          <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs font-medium">{formatNumber(item.comments)}</span>
        </button>

        {/* Bookmark/Salvar */}
        <button
          className="flex flex-col items-center gap-1 active:scale-90 transition-transform"
          onClick={() => setSaved(!saved)}
        >
          <div
            className={`w-11 h-11 rounded-full flex items-center justify-center transition-all ${
              saved ? "bg-[#3BFF9C]/20 scale-110" : "bg-white/10"
            }`}
          >
            <Bookmark className={`w-6 h-6 transition-all ${saved ? "fill-[#3BFF9C] text-[#3BFF9C]" : "text-white"}`} />
          </div>
          <span className="text-white text-xs font-medium">{formatNumber(item.saves + (saved ? 1 : 0))}</span>
        </button>

        {/* Share */}
        <button className="flex flex-col items-center gap-1 active:scale-90 transition-transform">
          <div className="w-11 h-11 rounded-full bg-white/10 flex items-center justify-center">
            <Share2 className="w-6 h-6 text-white" />
          </div>
          <span className="text-white text-xs font-medium">{formatNumber(item.shares)}</span>
        </button>

        {/* Mute Button */}
        <button
          className="w-9 h-9 rounded-full bg-black/50 flex items-center justify-center active:scale-90 transition-transform"
          onClick={() => setMuted(!muted)}
        >
          {muted ? <VolumeX className="w-4 h-4 text-white" /> : <Volume2 className="w-4 h-4 text-white" />}
        </button>
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-20 left-0 right-16 px-4 z-10">
        {/* Username */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-white font-semibold text-base">{item.username}</span>
          <span className="px-2 py-0.5 rounded-full bg-[#8A5CFF]/20 text-[#8A5CFF] text-[10px] font-semibold uppercase tracking-wide">
            Verificado
          </span>
        </div>

        {/* Description */}
        <p className="text-white/90 text-sm mb-2 line-clamp-2 leading-relaxed">{item.description}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {item.tags.map((tag) => (
            <span key={tag} className="text-[#3BFF9C] text-xs font-medium">
              {tag}
            </span>
          ))}
        </div>

        <div className="mb-2">
          <AgentJade
            title="Transformar em dinheiro"
            description="Analise completa com roteiro, estrategia e metricas para monetizar essa tendencia"
            cost={3}
            variant="inline"
          />
        </div>

        <div
          className="p-3 rounded-2xl bg-[#0B1220]/95 border border-[#3BFF9C]/30 backdrop-blur-md"
          style={{ boxShadow: "0 0 30px rgba(59, 255, 156, 0.15)" }}
        >
          <div className="flex items-center gap-3">
            <div className="w-16 h-16 rounded-xl bg-[#151E2E] overflow-hidden shrink-0 border border-white/5">
              <img
                src={item.video || "/placeholder.svg"}
                alt={item.productName}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-0.5">
                <span className="text-[#8A5CFF] text-[10px] font-semibold uppercase tracking-wide">{item.store}</span>
                {item.freeShipping && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-bold uppercase bg-[#3BFF9C]/20 text-[#3BFF9C]">
                    Frete Gratis
                  </span>
                )}
              </div>
              <h4 className="text-white text-sm font-semibold truncate">{item.productName}</h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-[#3BFF9C] text-lg font-bold">R$ {item.discountPrice.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {item.couponCode && (
            <button
              onClick={handleCopyCoupon}
              className="w-full mt-2 py-2 rounded-xl border border-dashed border-[#FFD93D]/50 bg-[#FFD93D]/10 flex items-center justify-center gap-2 transition-all hover:bg-[#FFD93D]/20"
            >
              <Tag className="w-4 h-4 text-[#FFD93D]" />
              <span className="text-[#FFD93D] font-mono font-bold text-sm">{item.couponCode}</span>
              <Copy className="w-3.5 h-3.5 text-[#FFD93D]" />
              {copiedCoupon && <span className="text-[#3BFF9C] text-xs ml-1">Copiado!</span>}
            </button>
          )}

          <button
            className="w-full mt-2 py-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            style={{
              background: "linear-gradient(135deg, #3BFF9C 0%, #2DD47A 100%)",
              color: "#050810",
              boxShadow: "0 4px 20px rgba(59, 255, 156, 0.4)",
            }}
          >
            <ShoppingBag className="w-4 h-4" />
            Ver Oferta
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  )
}
