"use client"

import { useState, useRef, useEffect, useCallback } from "react"
import { ArrowLeft, Brain, Send, Coins, Sparkles, Copy, Check, Zap, Search, Users, TrendingUp, Lightbulb, Target, Rocket, HelpCircle, FileText, BarChart3, Wrench, ArrowUpRight, Calendar, Shield, Scale, Flame, Trophy, BookOpen, Wand2, PieChart } from "lucide-react"
import { api } from "@/lib/api"

interface Message {
  id: string
  type: "user" | "agent" | "system"
  content: string
  timestamp: Date
  refinedData?: any
  isStreaming?: boolean
}

interface AgentJadePageProps {
  onClose: () => void
  initialContext?: {
    title: string
    description: string
    cost: number
    type: "produto" | "conteudo" | "video" | "analise"
  }
}

const THINKING_PHRASES = [
  "Analisando sua pergunta...",
  "Consultando base de conhecimento...",
  "Processando dados...",
  "Gerando resposta...",
  "Refinando insights...",
]

const COMMAND_CATEGORIES = {
  principais: {
    title: "COMANDOS PRINCIPAIS",
    commands: [
      { icon: HelpCircle, label: "Ver Todos", command: "/help", color: "#8A5CFF" },
      { icon: Search, label: "Validar", command: "/validar ", color: "#FFD93D" },
      { icon: Target, label: "3 Opções", command: "/v ", color: "#3BFF9C" },
      { icon: Rocket, label: "Rápido", command: "/r ", color: "#FF6B6B" },
      { icon: FileText, label: "Completo", command: "/completo ", color: "#4ECDC4" },
      { icon: Zap, label: "Executar", command: "/executar ", color: "#FF8C42" },
    ]
  },
  especializados: {
    title: "ESPECIALIZADOS",
    commands: [
      { icon: Users, label: "Debate 12x", command: "/debate ", color: "#E040FB" },
      { icon: Wrench, label: "Debugar", command: "/debugar ", color: "#FF5252" },
      { icon: TrendingUp, label: "Otimizar", command: "/otimizar ", color: "#69F0AE" },
      { icon: ArrowUpRight, label: "Escalar", command: "/escalar ", color: "#40C4FF" },
      { icon: Calendar, label: "Planejar", command: "/planejar ", color: "#FFAB40" },
      { icon: BarChart3, label: "Analisar", command: "/analisar ", color: "#7C4DFF" },
      { icon: Sparkles, label: "Refinar", command: "/refinar ", color: "#FF4081" },
    ]
  },
  tiers: {
    title: "PERFIS DE RISCO",
    commands: [
      { icon: Shield, label: "Conservador", command: "/c ", color: "#26A69A" },
      { icon: Scale, label: "Balanceado", command: "/b ", color: "#5C6BC0" },
      { icon: Flame, label: "Agressivo", command: "/a ", color: "#EF5350" },
    ]
  },
  ferramentas: {
    title: "FERRAMENTAS",
    commands: [
      { icon: Trophy, label: "Champion", command: "/champion", color: "#FFD700" },
      { icon: BookOpen, label: "Simples", command: "/simples ", color: "#81C784" },
      { icon: Wand2, label: "Criar", command: "/create ", color: "#F48FB1" },
      { icon: PieChart, label: "Métricas", command: "/analyze ", color: "#4DD0E1" },
    ]
  }
}

const QUICK_COMMANDS = [
  { icon: HelpCircle, label: "Ver Comandos", command: "/help", color: "#8A5CFF" },
  { icon: Target, label: "3 Opções", command: "/v ", color: "#3BFF9C" },
  { icon: Rocket, label: "Ação Rápida", command: "/r ", color: "#FF6B6B" },
  { icon: Search, label: "Validar Ideia", command: "/validar ", color: "#FFD93D" },
  { icon: Wrench, label: "Debugar", command: "/debugar ", color: "#FF5252" },
  { icon: Sparkles, label: "Refinar", command: "/refinar ", color: "#FF4081" },
]

export function AgentJadePage({ onClose, initialContext }: AgentJadePageProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isThinking, setIsThinking] = useState(false)
  const [isStreaming, setIsStreaming] = useState(false)
  const [thinkingPhrase, setThinkingPhrase] = useState("")
  const [jadeCoins, setJadeCoins] = useState(150)
  const [copied, setCopied] = useState(false)
  const [conversationId] = useState(`conv_${Date.now()}`)
  const [showRefinement, setShowRefinement] = useState(true)
  const [showWelcome, setShowWelcome] = useState(true)
  const [streamingMessageId, setStreamingMessageId] = useState<string | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const thinkingIntervalRef = useRef<NodeJS.Timeout | null>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (isThinking) {
      let index = 0
      setThinkingPhrase(THINKING_PHRASES[0])
      
      thinkingIntervalRef.current = setInterval(() => {
        index = (index + 1) % THINKING_PHRASES.length
        setThinkingPhrase(THINKING_PHRASES[index])
      }, 2000)

      return () => {
        if (thinkingIntervalRef.current) {
          clearInterval(thinkingIntervalRef.current)
        }
      }
    }
  }, [isThinking])

  const simulateTyping = useCallback((fullText: string, messageId: string, refinedData?: any) => {
    setIsThinking(false)
    setIsStreaming(true)
    setStreamingMessageId(messageId)
    
    const words = fullText.split(' ')
    let currentIndex = 0
    const baseSpeed = 30
    const variableSpeed = () => baseSpeed + Math.random() * 40
    
    const addAgentMessage = () => {
      setMessages(prev => {
        const exists = prev.find(m => m.id === messageId)
        if (!exists) {
          return [...prev, {
            id: messageId,
            type: "agent" as const,
            content: "",
            timestamp: new Date(),
            refinedData,
            isStreaming: true
          }]
        }
        return prev
      })
    }
    
    addAgentMessage()
    
    const typeNextWord = () => {
      if (currentIndex < words.length) {
        const wordsToAdd = Math.random() > 0.7 ? 2 : 1
        const chunk = words.slice(currentIndex, currentIndex + wordsToAdd).join(' ')
        
        setMessages(prev => prev.map(msg => {
          if (msg.id === messageId) {
            const newContent = msg.content + (msg.content ? ' ' : '') + chunk
            return { ...msg, content: newContent }
          }
          return msg
        }))
        
        currentIndex += wordsToAdd
        scrollToBottom()
        
        setTimeout(typeNextWord, variableSpeed())
      } else {
        setMessages(prev => prev.map(msg => {
          if (msg.id === messageId) {
            return { ...msg, isStreaming: false }
          }
          return msg
        }))
        setIsStreaming(false)
        setStreamingMessageId(null)
      }
    }
    
    setTimeout(typeNextWord, 100)
  }, [])

  const detectCommand = (text: string): { isCommand: boolean; command: string; args: string } => {
    const trimmed = text.trim()
    if (!trimmed.startsWith("/")) return { isCommand: false, command: "", args: "" }

    const parts = trimmed.split(" ")
    const command = parts[0]
    const args = parts.slice(1).join(" ")

    return { isCommand: true, command, args }
  }

  const handleSend = async () => {
    if (!inputValue.trim() || isThinking || isStreaming) return

    setShowWelcome(false)

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    const userInput = inputValue
    setInputValue("")
    setIsThinking(true)

    try {
      const { isCommand, command, args } = detectCommand(userInput)

      let response

      if (isCommand) {
        response = await api.auron.command({
          command,
          args,
          conversation_id: conversationId,
        })
      } else {
        const mode = userInput.toLowerCase().includes("criar") || 
                     userInput.toLowerCase().includes("gerar") || 
                     userInput.toLowerCase().includes("roteiro") 
                     ? "create" 
                     : "help"

        response = await api.auron.chat({
          message: userInput,
          conversation_id: conversationId,
          mode,
          use_refinement: showRefinement,
        })
      }

      if (response.success) {
        const messageId = `agent_${Date.now()}`
        
        simulateTyping(
          response.data.response,
          messageId,
          response.data.refined_data
        )

        const tokensUsed = response.data.tokens_used || 0
        const estimatedCost = Math.ceil(tokensUsed / 1000)
        setJadeCoins((prev) => Math.max(0, prev - estimatedCost))
      } else {
        throw new Error("Resposta inválida do servidor")
      }
    } catch (error) {
      console.error("Erro no chat:", error)
      setIsThinking(false)
      const errorMessage: Message = {
        id: `error_${Date.now()}`,
        type: "system",
        content: "Erro de conexão. Verifique sua internet e tente novamente.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    }
  }

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleQuickCommand = (cmd: string) => {
    setInputValue(cmd)
    setShowWelcome(false)
  }

  return (
    <div className="h-screen flex flex-col" style={{ backgroundColor: "#050810" }}>
      {/* Header */}
      <div
        className="flex items-center justify-between px-4 py-3 border-b"
        style={{ borderColor: "rgba(138, 92, 255, 0.2)" }}
      >
        <div className="flex items-center gap-3">
          <button onClick={onClose} className="p-2 rounded-full hover:bg-white/10 transition-colors">
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <div className="flex items-center gap-3">
            <div 
              className={`w-10 h-10 rounded-xl overflow-hidden flex items-center justify-center bg-[#0a0a0f] transition-all duration-300 ${
                isThinking ? 'animate-pulse shadow-lg shadow-[#8A5CFF]/50' : ''
              }`}
              style={{
                boxShadow: isThinking ? '0 0 20px rgba(138, 92, 255, 0.6), 0 0 40px rgba(138, 92, 255, 0.3)' : 'none'
              }}
            >
              <img 
                src="/otto-logo.png" 
                alt="OTTO" 
                className={`w-8 h-8 object-contain transition-transform duration-300 ${
                  isThinking ? 'scale-110' : ''
                }`}
              />
            </div>
            <div>
              <h1 className="text-white font-bold text-sm">OTTO AI</h1>
              <div className="flex items-center gap-1">
                {isThinking ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-[#8A5CFF] animate-ping" />
                    <span className="text-[#8A5CFF] text-xs animate-pulse">Pensando...</span>
                  </>
                ) : isStreaming ? (
                  <>
                    <div className="w-2 h-2 rounded-full bg-[#3BFF9C] animate-pulse" />
                    <span className="text-[#3BFF9C] text-xs">Digitando...</span>
                  </>
                ) : (
                  <>
                    <div className="w-2 h-2 rounded-full bg-[#3BFF9C]" />
                    <span className="text-[#3BFF9C] text-xs">Online</span>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowRefinement(!showRefinement)}
            className={`p-2 rounded-lg transition-all ${showRefinement ? "bg-[#8A5CFF]/30 ring-1 ring-[#8A5CFF]" : "bg-white/5"}`}
            title={showRefinement ? "Reescrita Automática ON" : "Reescrita Automática OFF"}
          >
            <Zap className={`w-4 h-4 ${showRefinement ? "text-[#8A5CFF]" : "text-gray-500"}`} />
          </button>

          <div
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
            style={{ backgroundColor: "rgba(255, 217, 61, 0.15)" }}
          >
            <Coins className="w-4 h-4 text-[#FFD93D]" />
            <span className="text-[#FFD93D] font-bold text-sm">{jadeCoins}</span>
          </div>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {/* Welcome Screen */}
        {showWelcome && messages.length === 0 && (
          <div className="flex flex-col items-center justify-center h-full py-8">
            {/* OTTO Avatar */}
            <div className="w-24 h-24 rounded-2xl flex items-center justify-center mb-6 bg-[#0a0a0f] border border-[#8A5CFF]/30">
              <img src="/otto-logo.png" alt="OTTO" className="w-20 h-20 object-contain" />
            </div>
            
            <h2 className="text-2xl font-bold text-white mb-2">Olá! Sou o OTTO</h2>
            <p className="text-gray-400 text-center mb-6 max-w-sm">
              Sua IA conversacional inteligente. Converse naturalmente ou use comandos para ações específicas.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-3 mb-6 w-full max-w-sm">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">
                <Search className="w-5 h-5 text-[#8A5CFF]" />
                <span className="text-white text-xs">Reescrita Automática</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">
                <Users className="w-5 h-5 text-[#3BFF9C]" />
                <span className="text-white text-xs">15+ Especialistas</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">
                <TrendingUp className="w-5 h-5 text-[#FFD93D]" />
                <span className="text-white text-xs">90% Economia</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-white/5">
                <Lightbulb className="w-5 h-5 text-[#FF6B6B]" />
                <span className="text-white text-xs">Insights Profundos</span>
              </div>
            </div>

            {/* All Command Categories */}
            <div className="w-full max-w-md space-y-4 max-h-[50vh] overflow-y-auto px-2">
              {Object.values(COMMAND_CATEGORIES).map((category, catIdx) => (
                <div key={catIdx}>
                  <p className="text-gray-500 text-xs mb-2 text-center font-semibold">{category.title}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {category.commands.map((cmd, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleQuickCommand(cmd.command)}
                        className="flex flex-col items-center gap-1.5 p-2.5 rounded-xl transition-all hover:scale-105"
                        style={{ backgroundColor: `${cmd.color}15`, border: `1px solid ${cmd.color}30` }}
                      >
                        <cmd.icon className="w-4 h-4" style={{ color: cmd.color }} />
                        <span className="text-white text-[10px]">{cmd.label}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-gray-500 text-xs mt-4 text-center">
              Ou simplesmente digite sua pergunta naturalmente!
            </p>
          </div>
        )}

        {/* Messages */}
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
            {message.type === "agent" && (
              <div 
                className={`w-8 h-8 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 bg-[#0a0a0f] border transition-all duration-300 ${
                  message.isStreaming 
                    ? 'border-[#3BFF9C]/50 shadow-lg shadow-[#3BFF9C]/30' 
                    : 'border-[#8A5CFF]/30'
                }`}
              >
                <img 
                  src="/otto-logo.png" 
                  alt="OTTO" 
                  className={`w-6 h-6 object-contain ${message.isStreaming ? 'animate-pulse' : ''}`}
                />
              </div>
            )}
            <div className="max-w-[85%]">
              <div
                className={`rounded-2xl px-4 py-3 ${
                  message.type === "user" ? "rounded-br-md" : "rounded-bl-md"
                }`}
                style={{
                  backgroundColor: message.type === "user" ? "#8A5CFF" : 
                                   message.type === "system" ? "rgba(255, 70, 70, 0.2)" :
                                   "rgba(255, 255, 255, 0.1)",
                }}
              >
                <p className="text-white text-sm whitespace-pre-line leading-relaxed">
                  {message.content}
                  {message.isStreaming && (
                    <span className="inline-block w-0.5 h-4 bg-[#3BFF9C] ml-1 animate-pulse" />
                  )}
                </p>

                {/* Refined Data Display - Visual Panel */}
                {message.refinedData && !message.refinedData.error && !message.isStreaming && (
                  <div 
                    className="mt-3 p-3 rounded-xl"
                    style={{ backgroundColor: "rgba(138, 92, 255, 0.15)", border: "1px solid rgba(138, 92, 255, 0.3)" }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-6 h-6 rounded-full bg-[#8A5CFF] flex items-center justify-center">
                        <Sparkles className="w-3 h-3 text-white" />
                      </div>
                      <span className="text-[#8A5CFF] text-xs font-bold uppercase">Reescrita OTTO</span>
                    </div>
                    
                    {message.refinedData.one_line && (
                      <div className="mb-2">
                        <span className="text-gray-400 text-xs">Sua pergunta otimizada:</span>
                        <p className="text-white text-sm font-medium mt-1">"{message.refinedData.one_line}"</p>
                      </div>
                    )}
                    
                    {message.refinedData.executive_brief && (
                      <div className="pt-2 border-t border-white/10">
                        <span className="text-gray-400 text-xs">Análise executiva:</span>
                        <p className="text-gray-300 text-xs mt-1">{message.refinedData.executive_brief}</p>
                      </div>
                    )}
                  </div>
                )}

                {/* Action Buttons */}
                {message.type === "agent" && !message.isStreaming && (
                  <div className="flex items-center gap-2 mt-3 pt-3 border-t border-white/10">
                    <button
                      onClick={() => handleCopy(message.content)}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
                    >
                      {copied ? (
                        <Check className="w-3.5 h-3.5 text-[#3BFF9C]" />
                      ) : (
                        <Copy className="w-3.5 h-3.5 text-white" />
                      )}
                      <span className="text-white text-xs">{copied ? "Copiado!" : "Copiar"}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        ))}

        {/* Thinking Indicator - Logo pulsando com frase */}
        {isThinking && (
          <div className="flex justify-start">
            <div 
              className="w-8 h-8 rounded-lg flex items-center justify-center mr-2 flex-shrink-0 bg-[#0a0a0f] border border-[#8A5CFF]/50 transition-all duration-300"
              style={{
                boxShadow: '0 0 15px rgba(138, 92, 255, 0.5), 0 0 30px rgba(138, 92, 255, 0.2)',
                animation: 'pulse 1.5s ease-in-out infinite'
              }}
            >
              <img 
                src="/otto-logo.png" 
                alt="OTTO" 
                className="w-6 h-6 object-contain"
                style={{ animation: 'pulse 1.5s ease-in-out infinite' }}
              />
            </div>
            <div
              className="rounded-2xl rounded-bl-md px-4 py-3"
              style={{ backgroundColor: "rgba(138, 92, 255, 0.15)" }}
            >
              <p className="text-[#8A5CFF] text-sm font-medium">{thinkingPhrase}</p>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Commands Bar (after first message) */}
      {!showWelcome && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
            {QUICK_COMMANDS.map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => handleQuickCommand(cmd.command)}
                className="flex items-center gap-1.5 flex-shrink-0 px-3 py-1.5 rounded-full transition-all hover:scale-105"
                style={{ backgroundColor: `${cmd.color}15`, border: `1px solid ${cmd.color}30` }}
              >
                <cmd.icon className="w-3.5 h-3.5" style={{ color: cmd.color }} />
                <span className="text-white text-xs">{cmd.label}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="px-4 pb-6 pt-2">
        <div
          className="flex items-center gap-2 p-2 rounded-2xl"
          style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Converse naturalmente ou use /comando..."
            className="flex-1 bg-transparent text-white text-sm placeholder:text-gray-500 outline-none px-2"
            disabled={isThinking || isStreaming}
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim() || isThinking || isStreaming}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
            style={{
              background: inputValue.trim() && !isThinking && !isStreaming
                ? "linear-gradient(135deg, #8A5CFF, #3BFF9C)" 
                : "rgba(255,255,255,0.1)",
            }}
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
        <div className="flex items-center justify-center gap-2 mt-2">
          <Sparkles className="w-3 h-3 text-[#8A5CFF]" />
          <span className="text-gray-500 text-xs">
            OTTO {showRefinement ? "• Reescrita Ativa" : "• Modo Direto"}
          </span>
        </div>
      </div>

      <style jsx>{`
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.7;
            transform: scale(1.05);
          }
        }
      `}</style>
    </div>
  )
}
