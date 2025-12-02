"use client"

import { useState } from "react"
import { JadeLogo } from "./jade-logo"
import { Coins, Gift, ArrowLeft, Check } from "lucide-react"

interface Screen3Props {
  onBack: () => void
  onComplete?: () => void
  authMethod?: string | null
}

export function OnboardingScreen3({ onBack, onComplete, authMethod }: Screen3Props) {
  const [email, setEmail] = useState("")

  const isValidEmail = email.includes("@") && email.includes(".")
  const isOAuthAuth = authMethod === "google" || authMethod === "apple"

  const handleSubmit = () => {
    if (isValidEmail || isOAuthAuth) {
      onComplete?.()
    }
  }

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
          <p className="text-gray-500 text-xs">Passo 3 de 3</p>
          <div className="w-10" /> {/* Spacer for alignment */}
        </div>

        {/* Logo */}
        <div className="py-4">
          <JadeLogo />
        </div>

        {/* Title & Subtitle */}
        <div className="text-center mb-8">
          <h2 className="text-xl font-semibold text-white mb-2">
            {isOAuthAuth ? "Confirme sua conta" : "Crie sua conta em segundos"}
          </h2>
          <p className="text-gray-400 text-sm">
            {isOAuthAuth
              ? "Sua conta está quase pronta. Vamos liberar seus JadeCoins!"
              : "Vamos salvar sua configuração e liberar seus JadeCoins de boas-vindas."}
          </p>
        </div>

        {/* Form */}
        <div className="flex-1">
          {isOAuthAuth ? (
            <div className="mb-6 p-4 rounded-xl bg-[#0B1220] border border-[#3BFF9C]/20">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#3BFF9C]/20 flex items-center justify-center">
                  <Check className="w-5 h-5 text-[#3BFF9C]" />
                </div>
                <div>
                  <p className="text-white text-sm font-medium">
                    Conectado com {authMethod === "google" ? "Google" : "Apple"}
                  </p>
                  <p className="text-gray-400 text-xs">Sua conta será criada automaticamente</p>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-6">
              <label className="block text-gray-400 text-sm mb-2">E-mail de acesso</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="voce@exemplo.com"
                className="w-full px-4 py-3.5 rounded-xl bg-[#0B1220] border-2 border-[#3BFF9C]/20 text-white placeholder-gray-500 focus:outline-none focus:border-[#3BFF9C]/50 transition-colors"
                style={{
                  boxShadow: email ? "0 0 10px rgba(59, 255, 156, 0.1)" : "none",
                }}
              />
              <p className="text-gray-500 text-xs mt-2">Enviaremos um link mágico para você entrar sem senha.</p>
            </div>
          )}

          {/* Submit Button */}
          <button
            onClick={handleSubmit}
            disabled={!isValidEmail && !isOAuthAuth}
            className="w-full py-3.5 rounded-xl font-semibold transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
            style={{
              background: isValidEmail || isOAuthAuth ? "linear-gradient(135deg, #3BFF9C 0%, #2DD47A 100%)" : "#1a1a1a",
              color: isValidEmail || isOAuthAuth ? "#050810" : "#666",
              boxShadow: isValidEmail || isOAuthAuth ? "0 0 20px rgba(59, 255, 156, 0.4)" : "none",
            }}
          >
            {isOAuthAuth ? "Finalizar Cadastro" : "Continuar com e-mail"}
          </button>

          {/* JadeCoins Card */}
          <div
            className="mt-6 p-4 rounded-xl bg-[#0B1220] border border-[#3BFF9C]/20"
            style={{
              boxShadow: "0 0 15px rgba(59, 255, 156, 0.1)",
            }}
          >
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-lg bg-[#3BFF9C]/20 flex items-center justify-center shrink-0">
                <Coins className="w-5 h-5 text-[#3BFF9C]" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Gift className="w-4 h-4 text-[#3BFF9C]" />
                  <span className="text-white text-sm font-medium">Você começa com 50 JadeCoins de boas-vindas</span>
                </div>
                <p className="text-gray-400 text-xs">Use para testar o Radar, o Studio e ferramentas avançadas.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-6 pb-4">
          <p className="text-center text-gray-600 text-xs">Beta fechado do JADE OS - acesso antecipado.</p>
        </div>
      </div>
    </div>
  )
}
