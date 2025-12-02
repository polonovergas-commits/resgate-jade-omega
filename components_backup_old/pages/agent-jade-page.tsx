"use client"

import { useState, useRef, useEffect } from "react"
import { ArrowLeft, Brain, Send, Coins, Sparkles, Copy, Download, Share2, Check } from "lucide-react"

interface Message {
  id: string
  type: "user" | "agent"
  content: string
  timestamp: Date
  isTyping?: boolean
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

export function AgentJadePage({ onClose, initialContext }: AgentJadePageProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [inputValue, setInputValue] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [jadeCoins, setJadeCoins] = useState(150)
  const [copied, setCopied] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  // Mensagem inicial do agente baseada no contexto
  useEffect(() => {
    const initialMessage: Message = {
      id: "1",
      type: "agent",
      content: initialContext
        ? `Ola! Sou o Agente JADE, sua inteligencia artificial especializada em ${
            initialContext.type === "produto"
              ? "analise de produtos e tendencias de mercado"
              : initialContext.type === "conteudo"
                ? "criacao de conteudo viral"
                : initialContext.type === "video"
                  ? "edicao e otimizacao de videos"
                  : "analise de performance"
          }.\n\nVoce selecionou: **${initialContext.title}**\n\n${initialContext.description}\n\nCusto: ${initialContext.cost} JadeCoins\n\nDeseja que eu comece a analise agora?`
        : "Ola! Sou o Agente JADE, sua inteligencia artificial pessoal. Como posso ajudar voce hoje?\n\n- Analisar tendencias de produtos\n- Criar roteiros virais\n- Otimizar seus videos\n- Encontrar os melhores achadinhos",
      timestamp: new Date(),
    }
    setMessages([initialMessage])
  }, [initialContext])

  const simulateAgentResponse = (userMessage: string) => {
    setIsTyping(true)

    // Simula delay de resposta
    setTimeout(() => {
      let response = ""

      if (userMessage.toLowerCase().includes("sim") || userMessage.toLowerCase().includes("comecar")) {
        if (initialContext?.type === "produto") {
          response = `Perfeito! Analisando o produto...\n\n**Resultado da Analise:**\n\n- Velocidade de Vendas: Alta (12K/mes)\n- Margem Recomendada: R$ 45-65\n- Saturacao: Media (67%)\n- Concorrencia: 23 afiliados ativos\n\n**Recomendacao:**\nEste produto tem potencial ALTO para conversao. Sugiro criar um video mostrando o unboxing com foco nos diferenciais.\n\n**Proximos Passos:**\n1. Baixar material de divulgacao\n2. Gerar roteiro personalizado\n3. Agendar postagem\n\nDeseja que eu gere o roteiro agora?`
        } else if (initialContext?.type === "conteudo") {
          response = `Analisando tendencias de conteudo...\n\n**Sons Virais do Momento:**\n1. "Original Sound - @viral" (2.3M videos)\n2. "Trending Beat 2024" (1.8M videos)\n3. "POV Sound Effect" (980K videos)\n\n**Formatos em Alta:**\n- Unboxing com reacao genuina\n- Antes/Depois em 15s\n- Review honesto com prova social\n\n**Hashtags Recomendadas:**\n#achado #promocao #desconto #viral #fyp #compras\n\nQuer que eu crie um roteiro usando essas tendencias?`
        } else {
          response = `Entendido! Processando sua solicitacao...\n\n**Analise Concluida:**\n\n- Formato ideal: Video vertical 9:16\n- Duracao recomendada: 15-30 segundos\n- Melhor horario: 19h-22h\n- Engajamento esperado: Alto\n\n**Dicas de Otimizacao:**\n1. Use legendas automaticas\n2. Adicione CTA nos primeiros 3s\n3. Termine com pergunta para gerar comentarios\n\nPosso ajudar com mais alguma coisa?`
        }
        setJadeCoins((prev) => prev - (initialContext?.cost || 3))
      } else if (userMessage.toLowerCase().includes("roteiro")) {
        response = `**Roteiro Viral Gerado:**\n\n[HOOK - 0-3s]\n"Voce NAO vai acreditar nesse preco..."\n\n[CONTEUDO - 3-12s]\n*Mostrar produto de varios angulos*\n"Olha a qualidade desse [produto]! E o melhor: com [X]% de desconto!"\n\n[PROVA SOCIAL - 12-20s]\n"Ja vendeu mais de [X] mil unidades e tem 4.8 estrelas"\n\n[CTA - 20-25s]\n"Link na bio! Corre que acaba rapido!"\n\n---\nDeseja copiar este roteiro ou gerar uma variacao?`
        setJadeCoins((prev) => prev - 2)
      } else {
        response =
          "Entendi! Posso te ajudar com:\n\n1. **Analise de Produto** - Verifico vendas, saturacao e potencial\n2. **Roteiro Viral** - Crio scripts otimizados para conversao\n3. **Tendencias** - Mostro o que esta bombando agora\n4. **Otimizacao** - Melhoro seus videos existentes\n\nO que voce prefere?"
      }

      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          type: "agent",
          content: response,
          timestamp: new Date(),
        },
      ])
      setIsTyping(false)
    }, 1500)
  }

  const handleSend = () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInputValue("")
    simulateAgentResponse(inputValue)
  }

  const handleCopy = (content: string) => {
    navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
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
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #8A5CFF, #3BFF9C)" }}
            >
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-sm">Agente JADE</h1>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#3BFF9C] animate-pulse" />
                <span className="text-[#3BFF9C] text-xs">Online</span>
              </div>
            </div>
          </div>
        </div>

        {/* JadeCoins Balance */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full"
          style={{ backgroundColor: "rgba(255, 217, 61, 0.15)" }}
        >
          <Coins className="w-4 h-4 text-[#FFD93D]" />
          <span className="text-[#FFD93D] font-bold text-sm">{jadeCoins}</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message) => (
          <div key={message.id} className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}>
            {message.type === "agent" && (
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center mr-2 flex-shrink-0"
                style={{ background: "linear-gradient(135deg, #8A5CFF, #3BFF9C)" }}
              >
                <Brain className="w-4 h-4 text-white" />
              </div>
            )}
            <div
              className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                message.type === "user" ? "rounded-br-md" : "rounded-bl-md"
              }`}
              style={{
                backgroundColor: message.type === "user" ? "#8A5CFF" : "rgba(255, 255, 255, 0.1)",
              }}
            >
              <p className="text-white text-sm whitespace-pre-line">{message.content}</p>
              {message.type === "agent" && message.content.includes("**") && (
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
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                    <Download className="w-3.5 h-3.5 text-white" />
                    <span className="text-white text-xs">Salvar</span>
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 transition-colors">
                    <Share2 className="w-3.5 h-3.5 text-white" />
                    <span className="text-white text-xs">Compartilhar</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center mr-2 flex-shrink-0"
              style={{ background: "linear-gradient(135deg, #8A5CFF, #3BFF9C)" }}
            >
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div
              className="rounded-2xl rounded-bl-md px-4 py-3"
              style={{ backgroundColor: "rgba(255, 255, 255, 0.1)" }}
            >
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-[#8A5CFF] animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-2 h-2 rounded-full bg-[#8A5CFF] animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-2 h-2 rounded-full bg-[#8A5CFF] animate-bounce" style={{ animationDelay: "300ms" }} />
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions */}
      <div className="px-4 pb-2">
        <div className="flex gap-2 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {["Analisar produto", "Gerar roteiro", "Tendencias de hoje", "Sons virais"].map((action) => (
            <button
              key={action}
              onClick={() => {
                setInputValue(action)
                handleSend()
              }}
              className="flex-shrink-0 px-3 py-1.5 rounded-full border text-xs text-white hover:bg-white/10 transition-colors"
              style={{ borderColor: "rgba(138, 92, 255, 0.3)" }}
            >
              {action}
            </button>
          ))}
        </div>
      </div>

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
            placeholder="Digite sua mensagem..."
            className="flex-1 bg-transparent text-white text-sm placeholder:text-gray-500 outline-none px-2"
          />
          <button
            onClick={handleSend}
            disabled={!inputValue.trim()}
            className="w-10 h-10 rounded-xl flex items-center justify-center transition-all disabled:opacity-50"
            style={{
              background: inputValue.trim() ? "linear-gradient(135deg, #8A5CFF, #3BFF9C)" : "rgba(255,255,255,0.1)",
            }}
          >
            <Send className="w-5 h-5 text-white" />
          </button>
        </div>
        <p className="text-center text-gray-500 text-xs mt-2">
          <Sparkles className="w-3 h-3 inline mr-1" />
          Cada interacao consome JadeCoins
        </p>
      </div>
    </div>
  )
}
