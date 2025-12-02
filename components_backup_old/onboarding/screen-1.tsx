"use client"

import { JadeLogo } from "./jade-logo"
import { SelectionCard } from "./selection-card"
import { ShoppingBag, Rocket, Brain, ArrowLeft } from "lucide-react"

interface Screen1Props {
  selectedMode: string | null
  onSelectMode: (mode: string) => void
  onContinue: () => void
  onBack: () => void
}

export function OnboardingScreen1({ selectedMode, onSelectMode, onContinue, onBack }: Screen1Props) {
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
          <p className="text-gray-500 text-xs">Passo 1 de 3</p>
          <div className="w-10" /> {/* Spacer for alignment */}
        </div>

        {/* Logo */}
        <div className="py-4">
          <JadeLogo />
        </div>

        {/* Title & Subtitle */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-white mb-2">Como você quer usar o JADE OS hoje?</h2>
          <p className="text-gray-400 text-sm">Escolha seu modo. A experiência vai se adaptar ao seu objetivo.</p>
        </div>

        {/* Cards */}
        <div className="flex flex-col gap-3 flex-1">
          <SelectionCard
            title="Comprar & Economizar"
            subtitle="Quero achar achadinhos, cupons e ofertas absurdas."
            badge="Modo Free"
            icon={<ShoppingBag className="w-5 h-5 text-[#3BFF9C]" />}
            selected={selectedMode === "comprar"}
            onSelect={() => onSelectMode("comprar")}
            variant="green"
          />

          <SelectionCard
            title="Lucrar & Criar"
            subtitle="Quero transformar tendências em conteúdo e ganhar dinheiro."
            badge="Criadores - Recomendado"
            icon={<Rocket className="w-5 h-5 text-[#3BFF9C]" />}
            selected={selectedMode === "lucrar"}
            onSelect={() => onSelectMode("lucrar")}
            variant="highlight"
          />

          <SelectionCard
            title="Ferramentas Avançadas"
            subtitle="Sou agência, gestor ou quero recursos profissionais."
            badge="Gestor / Pro"
            icon={<Brain className="w-5 h-5 text-[#8A5CFF]" />}
            selected={selectedMode === "avancado"}
            onSelect={() => onSelectMode("avancado")}
            variant="purple"
          />
        </div>

        {/* Footer */}
        <div className="pt-6 pb-4">
          <button
            onClick={onContinue}
            disabled={!selectedMode}
            className="w-full py-3.5 rounded-xl font-semibold text-[#050810] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            style={{
              background: selectedMode ? "linear-gradient(135deg, #3BFF9C 0%, #2DD47A 100%)" : "#1a1a1a",
              color: selectedMode ? "#050810" : "#666",
              boxShadow: selectedMode ? "0 0 20px rgba(59, 255, 156, 0.4)" : "none",
            }}
          >
            Continuar
          </button>

          <p className="text-center text-gray-600 text-xs mt-4">
            Ao continuar, você concorda com os Termos do JADE OS.
          </p>
        </div>
      </div>
    </div>
  )
}
