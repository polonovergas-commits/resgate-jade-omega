"use client"

import { JadeLogo } from "./jade-logo"
import { SelectionCard } from "./selection-card"
import { TrendingUp, Play, Search, ArrowLeft } from "lucide-react"

interface Screen2Props {
  selectedFocus: string | null
  onSelectFocus: (focus: string) => void
  onContinue: () => void
  onBack: () => void
}

export function OnboardingScreen2({ selectedFocus, onSelectFocus, onContinue, onBack }: Screen2Props) {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#050810] via-[#070B14] to-[#050810] flex flex-col">
      {/* Container mobile */}
      <div className="flex-1 flex flex-col max-w-md mx-auto w-full px-5 py-8">
        <div className="flex items-center justify-between pt-4 pb-2">
          <button
            onClick={onBack}
            className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 active:scale-95 transition-all"
          >
            <ArrowLeft className="w-5 h-5 text-gray-400" />
          </button>
          <p className="text-gray-500 text-xs">Passo 2 de 3</p>
          <div className="w-10" /> {/* Spacer for alignment */}
        </div>

        {/* Logo */}
        <div className="py-4">
          <JadeLogo />
        </div>

        {/* Title & Subtitle */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-white mb-2">Qual é o seu foco principal?</h2>
          <p className="text-gray-400 text-sm">Vamos ajustar o JADE OS ao tipo de dinheiro que você quer fazer.</p>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-3 flex-1">
          <SelectionCard
            title="Aumentar Minhas Vendas"
            subtitle="Quero tráfego para produtos, links de afiliado e loja."
            badge="Afiliado / Loja"
            icon={<TrendingUp className="w-5 h-5 text-[#3BFF9C]" />}
            selected={selectedFocus === "vendas"}
            onSelect={() => onSelectFocus("vendas")}
            variant="green"
          />

          <SelectionCard
            title="Viralizar Conteúdos"
            subtitle="Quero vídeos prontos para postar e scripts que engajam."
            badge="Criador de Conteúdo"
            icon={<Play className="w-5 h-5 text-[#8A5CFF]" />}
            selected={selectedFocus === "viralizar"}
            onSelect={() => onSelectFocus("viralizar")}
            variant="purple"
          />

          <SelectionCard
            title="Achar Produtos que Vão Bombar"
            subtitle="Quero descobrir tendências na China, Coreia e EUA antes do Brasil."
            badge="Investigador"
            icon={<Search className="w-5 h-5 text-[#3BFF9C]" />}
            selected={selectedFocus === "produtos"}
            onSelect={() => onSelectFocus("produtos")}
            variant="highlight"
          />
        </div>

        {/* Footer */}
        <div className="pt-6 pb-4">
          <button
            onClick={onContinue}
            disabled={!selectedFocus}
            className="w-full py-3.5 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            style={{
              background: selectedFocus ? "linear-gradient(135deg, #3BFF9C 0%, #2DD47A 100%)" : "#1a1a1a",
              color: selectedFocus ? "#050810" : "#666",
              boxShadow: selectedFocus ? "0 0 20px rgba(59, 255, 156, 0.4)" : "none",
            }}
          >
            Continuar
          </button>
        </div>
      </div>
    </div>
  )
}
