"use client"

import { useState } from "react"
import { api } from "@/lib/api"
import {
  X,
  Video,
  Upload,
  Wand2,
  FileText,
  Shield,
  Scissors,
  Music,
  Sparkles,
  ChevronRight,
  Play,
  Check,
  AlertTriangle,
  Zap,
  ChevronLeft,
  Eraser,
  Eye,
  Folder,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { AgentJade } from "@/components/shared/agent-jade"

interface StudioPageProps {
  onClose: () => void
}

const TOOLS = [
  {
    id: "remix",
    name: "Remixar Video",
    description: "Combine clips e crie conteudo unico",
    icon: Scissors,
    color: "#3BFF9C",
  },
  {
    id: "watermark",
    name: "Limpar Marca D'agua",
    description: "Remova logos e watermarks de videos",
    icon: Eraser,
    color: "#FF9F43",
  },
  {
    id: "camouflage",
    name: "Camuflar Conteudo",
    description: "Anti-ForYou-Ban e protecao avancada",
    icon: Eye,
    color: "#FF6B6B",
  },
  {
    id: "anti-shadowban",
    name: "Anti-Shadowban",
    description: "Remova marcas e evite bloqueios",
    icon: Shield,
    color: "#4DCCFF",
  },
  {
    id: "roteiro",
    name: "Gerar Roteiro",
    description: "IA cria roteiros virais para voce",
    icon: FileText,
    color: "#8A5CFF",
  },
  {
    id: "sons",
    name: "Sons Virais",
    description: "Adicione audios trending",
    icon: Music,
    color: "#FFD93D",
  },
]

const STUDIO_TABS = [
  { id: "tools", name: "Ferramentas", icon: Sparkles },
  { id: "scripts", name: "Scripts", icon: FileText },
  { id: "audio", name: "Audio", icon: Music },
  { id: "videos", name: "Videos", icon: Video },
  { id: "library", name: "Biblioteca", icon: Folder },
]

const SCRIPT_TEMPLATES = [
  { id: "hook", name: "Hook Viral", example: "Voce NAO vai acreditar no que eu achei..." },
  { id: "unboxing", name: "Unboxing", example: "Chegou minha encomenda e olha isso..." },
  { id: "comparison", name: "Comparacao", example: "Original vs Replica - qual a diferenca?" },
  { id: "review", name: "Review Honesto", example: "Testei por 30 dias e o resultado foi..." },
]

const ANTI_SHADOWBAN_OPTIONS = [
  { id: "watermark", name: "Remover Marca D'agua", status: "ready" },
  { id: "metadata", name: "Limpar Metadados", status: "ready" },
  { id: "flip", name: "Espelhar Video", status: "ready" },
  { id: "speed", name: "Ajustar Velocidade", status: "ready" },
  { id: "filter", name: "Aplicar Filtro Unico", status: "ready" },
]

const CAMOUFLAGE_OPTIONS = [
  { id: "crop", name: "Cortar Bordas (5%)", status: "ready" },
  { id: "zoom", name: "Zoom Aleatorio", status: "ready" },
  { id: "color", name: "Ajuste de Cor Sutil", status: "ready" },
  { id: "audio", name: "Pitch de Audio", status: "ready" },
  { id: "frames", name: "Duplicar Frames", status: "ready" },
]

export function StudioPage({ onClose }: StudioPageProps) {
  const [selectedTool, setSelectedTool] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState("tools")
  const [videoUploaded, setVideoUploaded] = useState(false)
  const [processing, setProcessing] = useState(false)
  const [generatedScript, setGeneratedScript] = useState("")
  const [selectedTemplate, setSelectedTemplate] = useState<string | null>(null)
  const [appliedFilters, setAppliedFilters] = useState<string[]>([])
  const [appliedCamouflage, setAppliedCamouflage] = useState<string[]>([])

  const handleGenerateScript = () => {
    setProcessing(true)
    setTimeout(() => {
      const template = SCRIPT_TEMPLATES.find((t) => t.id === selectedTemplate)
      setGeneratedScript(
        template?.example ||
          "Ei, voce precisa ver isso! Achei o produto perfeito por um preco incrivel. Fica ate o final que eu mostro tudo!",
      )
      setProcessing(false)
    }, 1500)
  }

  const handleProcessVideo = async () => {
    if (!videoUploaded) return
    
    setProcessing(true)
    try {
      const result = await api.studio.process({
        user_id: "user_123",
        video_path: "/tmp/video_original.mp4"
      })
      console.log("Video processado:", result)
      alert(`✅ Video processado com sucesso!\n\nArquivo: ${result.output}\nDispositivo: ${result.meta}\nCusto: ${result.cost} JC`)
    } catch (error) {
      console.error("Erro ao processar video:", error)
      alert("❌ Erro ao processar video. Tente novamente.")
    } finally {
      setProcessing(false)
    }
  }

  const toggleFilter = (filterId: string) => {
    if (appliedFilters.includes(filterId)) {
      setAppliedFilters(appliedFilters.filter((f) => f !== filterId))
    } else {
      setAppliedFilters([...appliedFilters, filterId])
    }
  }

  const toggleCamouflage = (id: string) => {
    if (appliedCamouflage.includes(id)) {
      setAppliedCamouflage(appliedCamouflage.filter((f) => f !== id))
    } else {
      setAppliedCamouflage([...appliedCamouflage, id])
    }
  }

  const renderToolContent = () => {
    switch (selectedTool) {
      case "watermark":
        return (
          <div className="space-y-4">
            <div className="text-center py-6">
              <Eraser className="w-12 h-12 text-[#FF9F43] mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Limpar Marca D'agua</h3>
              <p className="text-gray-400 text-sm">Remova logos do TikTok, Kwai e outras plataformas</p>
            </div>

            <div
              className="border-2 border-dashed border-white/20 rounded-2xl p-6 text-center hover:border-[#FF9F43]/50 transition-colors cursor-pointer"
              onClick={() => setVideoUploaded(true)}
            >
              {videoUploaded ? (
                <div className="flex items-center justify-center gap-3">
                  <Check className="w-6 h-6 text-[#3BFF9C]" />
                  <span className="text-[#3BFF9C] font-medium">video_original.mp4</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3">
                  <Upload className="w-6 h-6 text-gray-400" />
                  <span className="text-gray-400">Selecionar video</span>
                </div>
              )}
            </div>

            {videoUploaded && (
              <Button 
                onClick={handleProcessVideo}
                disabled={processing}
                className="w-full py-6 bg-[#FF9F43] hover:bg-[#E8913D] text-black font-bold rounded-2xl disabled:opacity-50"
              >
                <Eraser className="w-5 h-5 mr-2" />
                {processing ? "Processando..." : "Remover Marca D'agua"}
              </Button>
            )}
          </div>
        )

      case "camouflage":
        return (
          <div className="space-y-4">
            <div className="text-center py-6">
              <Eye className="w-12 h-12 text-[#FF6B6B] mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Camuflar Conteudo</h3>
              <p className="text-gray-400 text-sm">Evite deteccao de conteudo duplicado</p>
            </div>

            <div
              className="border-2 border-dashed border-white/20 rounded-2xl p-6 text-center hover:border-[#FF6B6B]/50 transition-colors cursor-pointer"
              onClick={() => setVideoUploaded(true)}
            >
              {videoUploaded ? (
                <div className="flex items-center justify-center gap-3">
                  <Check className="w-6 h-6 text-[#3BFF9C]" />
                  <span className="text-[#3BFF9C] font-medium">video_original.mp4</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3">
                  <Upload className="w-6 h-6 text-gray-400" />
                  <span className="text-gray-400">Selecionar video</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-300 mb-3">Tecnicas de camuflagem:</p>
              {CAMOUFLAGE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => toggleCamouflage(option.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                    appliedCamouflage.includes(option.id)
                      ? "bg-[#FF6B6B]/20 border-[#FF6B6B] text-white"
                      : "bg-white/5 border-white/10 text-gray-300 hover:border-white/20"
                  }`}
                >
                  <span>{option.name}</span>
                  {appliedCamouflage.includes(option.id) ? (
                    <Check className="w-5 h-5 text-[#FF6B6B]" />
                  ) : (
                    <div className="w-5 h-5 rounded border border-white/30" />
                  )}
                </button>
              ))}
            </div>

            {appliedCamouflage.length > 0 && videoUploaded && (
              <Button 
                onClick={handleProcessVideo}
                disabled={processing}
                className="w-full py-6 bg-[#FF6B6B] hover:bg-[#FF5252] text-white font-bold rounded-2xl disabled:opacity-50"
              >
                <Eye className="w-5 h-5 mr-2" />
                {processing ? "Camuflando..." : "Camuflar Video"}
              </Button>
            )}
          </div>
        )

      case "remix":
        return (
          <div className="space-y-4">
            <div className="text-center py-8">
              <Scissors className="w-12 h-12 text-[#3BFF9C] mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Remixar Video</h3>
              <p className="text-gray-400 text-sm">Combine clips, adicione transicoes e crie conteudo unico</p>
            </div>

            <div
              className="border-2 border-dashed border-white/20 rounded-2xl p-8 text-center hover:border-[#3BFF9C]/50 transition-colors cursor-pointer"
              onClick={() => setVideoUploaded(true)}
            >
              {videoUploaded ? (
                <div className="flex flex-col items-center gap-3">
                  <div className="w-16 h-16 rounded-full bg-[#3BFF9C]/20 flex items-center justify-center">
                    <Check className="w-8 h-8 text-[#3BFF9C]" />
                  </div>
                  <span className="text-[#3BFF9C] font-medium">Video carregado!</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-3">
                  <Upload className="w-10 h-10 text-gray-400" />
                  <span className="text-gray-400">Arraste ou clique para upload</span>
                </div>
              )}
            </div>

            {videoUploaded && (
              <Button className="w-full py-6 bg-[#3BFF9C] hover:bg-[#2DD47A] text-black font-bold rounded-2xl">
                <Scissors className="w-5 h-5 mr-2" />
                Abrir Editor
              </Button>
            )}
          </div>
        )

      case "anti-shadowban":
        return (
          <div className="space-y-4">
            <div className="text-center py-6">
              <Shield className="w-12 h-12 text-[#4DCCFF] mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Anti-Shadowban</h3>
              <p className="text-gray-400 text-sm">Proteja seu video de bloqueios e remocoes</p>
            </div>

            <div
              className="border-2 border-dashed border-white/20 rounded-2xl p-6 text-center hover:border-[#4DCCFF]/50 transition-colors cursor-pointer"
              onClick={() => setVideoUploaded(true)}
            >
              {videoUploaded ? (
                <div className="flex items-center justify-center gap-3">
                  <Check className="w-6 h-6 text-[#3BFF9C]" />
                  <span className="text-[#3BFF9C] font-medium">video_original.mp4</span>
                </div>
              ) : (
                <div className="flex items-center justify-center gap-3">
                  <Upload className="w-6 h-6 text-gray-400" />
                  <span className="text-gray-400">Selecionar video</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-300 mb-3">Selecione os filtros:</p>
              {ANTI_SHADOWBAN_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  onClick={() => toggleFilter(option.id)}
                  className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all ${
                    appliedFilters.includes(option.id)
                      ? "bg-[#4DCCFF]/20 border-[#4DCCFF] text-white"
                      : "bg-white/5 border-white/10 text-gray-300 hover:border-white/20"
                  }`}
                >
                  <span>{option.name}</span>
                  {appliedFilters.includes(option.id) ? (
                    <Check className="w-5 h-5 text-[#4DCCFF]" />
                  ) : (
                    <div className="w-5 h-5 rounded border border-white/30" />
                  )}
                </button>
              ))}
            </div>

            {appliedFilters.length > 0 && videoUploaded && (
              <div className="p-4 bg-[#4DCCFF]/10 rounded-xl border border-[#4DCCFF]/30">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-[#4DCCFF]" />
                  <span className="text-[#4DCCFF] font-medium text-sm">Nivel de Protecao</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4DCCFF] rounded-full transition-all"
                    style={{ width: `${(appliedFilters.length / ANTI_SHADOWBAN_OPTIONS.length) * 100}%` }}
                  />
                </div>
                <p className="text-gray-400 text-xs mt-2">
                  {appliedFilters.length} de {ANTI_SHADOWBAN_OPTIONS.length} filtros aplicados
                </p>
              </div>
            )}

            {appliedFilters.length > 0 && videoUploaded && (
              <Button className="w-full py-6 bg-[#4DCCFF] hover:bg-[#3DB8E8] text-black font-bold rounded-2xl">
                <Shield className="w-5 h-5 mr-2" />
                Processar Video
              </Button>
            )}
          </div>
        )

      case "roteiro":
        return (
          <div className="space-y-4">
            <div className="text-center py-6">
              <FileText className="w-12 h-12 text-[#8A5CFF] mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Gerar Roteiro</h3>
              <p className="text-gray-400 text-sm">IA cria roteiros virais baseados em tendencias</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-300 mb-3">Escolha um estilo:</p>
              {SCRIPT_TEMPLATES.map((template) => (
                <button
                  key={template.id}
                  onClick={() => setSelectedTemplate(template.id)}
                  className={`w-full text-left p-4 rounded-xl border transition-all ${
                    selectedTemplate === template.id
                      ? "bg-[#8A5CFF]/20 border-[#8A5CFF]"
                      : "bg-white/5 border-white/10 hover:border-white/20"
                  }`}
                >
                  <span className="text-white font-medium block mb-1">{template.name}</span>
                  <span className="text-gray-400 text-sm italic">"{template.example}"</span>
                </button>
              ))}
            </div>

            {selectedTemplate && !generatedScript && (
              <Button
                onClick={handleGenerateScript}
                disabled={processing}
                className="w-full py-6 bg-[#8A5CFF] hover:bg-[#7A4CDF] text-white font-bold rounded-2xl"
              >
                {processing ? (
                  <>
                    <Sparkles className="w-5 h-5 mr-2 animate-spin" />
                    Gerando...
                  </>
                ) : (
                  <>
                    <Wand2 className="w-5 h-5 mr-2" />
                    Gerar Roteiro com IA
                  </>
                )}
              </Button>
            )}

            {generatedScript && (
              <div className="space-y-3">
                <div className="p-4 bg-[#8A5CFF]/10 rounded-xl border border-[#8A5CFF]/30">
                  <p className="text-white text-sm leading-relaxed">{generatedScript}</p>
                </div>
                <div className="flex gap-2">
                  <Button
                    variant="outline"
                    className="flex-1 border-white/20 text-white hover:bg-white/10 bg-transparent"
                    onClick={() => setGeneratedScript("")}
                  >
                    Gerar Outro
                  </Button>
                  <Button className="flex-1 bg-[#3BFF9C] hover:bg-[#2DD47A] text-black font-bold">Copiar</Button>
                </div>
              </div>
            )}
          </div>
        )

      case "sons":
        return (
          <div className="space-y-4">
            <div className="text-center py-6">
              <Music className="w-12 h-12 text-[#FFD93D] mx-auto mb-4" />
              <h3 className="text-white font-semibold text-lg mb-2">Sons Virais</h3>
              <p className="text-gray-400 text-sm">Adicione audios trending ao seu video</p>
            </div>

            <div className="space-y-2">
              <p className="text-sm font-medium text-gray-300 mb-3">Em alta agora:</p>
              {[
                { name: "Oh No - Kreepa", uses: "2.3M", trending: true },
                { name: "Aesthetic Vibes", uses: "1.8M", trending: true },
                { name: "Unboxing Sound", uses: "1.2M", trending: false },
                { name: "Money Rain Effect", uses: "890K", trending: false },
              ].map((sound, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/10 hover:border-[#FFD93D]/30 transition-all cursor-pointer"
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
                  {sound.trending && (
                    <span className="px-2 py-1 bg-[#FFD93D]/20 text-[#FFD93D] text-xs font-medium rounded-full flex items-center gap-1">
                      <Zap className="w-3 h-3" />
                      Viral
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="flex-1 overflow-y-auto bg-[#050810]">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-[#050810]/95 backdrop-blur-lg px-4 pt-12 pb-4 border-b border-white/5">
        <div className="flex items-center justify-between">
          <button onClick={selectedTool ? () => setSelectedTool(null) : onClose} className="p-2 -ml-2">
            {selectedTool ? <ChevronLeft className="w-6 h-6 text-white" /> : <X className="w-6 h-6 text-white" />}
          </button>
          <div className="flex items-center gap-2">
            <Video className="w-5 h-5 text-[#3BFF9C]" />
            <h1 className="text-lg font-bold text-white">Studio</h1>
          </div>
          <button className="flex items-center gap-1 px-3 py-1.5 bg-[#3BFF9C] rounded-lg text-black text-sm font-medium">
            <Upload className="w-4 h-4" />
            Importar
          </button>
        </div>

        {!selectedTool && (
          <div className="flex gap-1 mt-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
            {STUDIO_TABS.map((tab) => {
              const Icon = tab.icon
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm whitespace-nowrap transition-all ${
                    activeTab === tab.id
                      ? "bg-[#3BFF9C] text-black font-medium"
                      : "bg-white/5 text-gray-400 hover:text-white"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.name}
                </button>
              )
            })}
          </div>
        )}
      </div>

      <div className="px-4 py-4">
        {selectedTool ? (
          renderToolContent()
        ) : (
          <div className="space-y-6">
            <AgentJade
              title="Video Viral Completo"
              description="Roteiro + Edicao + Som + Anti-Shadowban automatizado"
              cost={5}
            />

            {activeTab === "tools" && (
              <div className="grid grid-cols-2 gap-3">
                {TOOLS.map((tool) => {
                  const Icon = tool.icon
                  return (
                    <button
                      key={tool.id}
                      onClick={() => setSelectedTool(tool.id)}
                      className="p-4 bg-[#0B1220] rounded-2xl border border-white/10 hover:border-white/20 transition-all text-left group active:scale-[0.98]"
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 transition-transform group-hover:scale-110"
                        style={{ backgroundColor: `${tool.color}20` }}
                      >
                        <Icon className="w-6 h-6" style={{ color: tool.color }} />
                      </div>
                      <h3 className="text-white font-medium text-sm mb-1">{tool.name}</h3>
                      <p className="text-gray-500 text-xs line-clamp-2">{tool.description}</p>
                    </button>
                  )
                })}
              </div>
            )}

            {activeTab === "scripts" && (
              <div className="space-y-3">
                <p className="text-gray-400 text-sm">Templates de roteiro prontos para usar:</p>
                {SCRIPT_TEMPLATES.map((template) => (
                  <button
                    key={template.id}
                    onClick={() => {
                      setSelectedTemplate(template.id)
                      setSelectedTool("roteiro")
                    }}
                    className="w-full text-left p-4 bg-[#0B1220] rounded-xl border border-white/10 hover:border-[#8A5CFF]/30 transition-all"
                  >
                    <span className="text-white font-medium block mb-1">{template.name}</span>
                    <span className="text-gray-400 text-sm italic">"{template.example}"</span>
                    <ChevronRight className="w-4 h-4 text-gray-500 absolute right-4 top-1/2 -translate-y-1/2" />
                  </button>
                ))}
              </div>
            )}

            {activeTab === "audio" && (
              <div className="space-y-3">
                <p className="text-gray-400 text-sm">Sons em alta para usar nos seus videos:</p>
                {[
                  { name: "Oh No - Kreepa", uses: "2.3M", trending: true },
                  { name: "Aesthetic Vibes", uses: "1.8M", trending: true },
                  { name: "Unboxing Sound", uses: "1.2M", trending: false },
                  { name: "Money Rain Effect", uses: "890K", trending: false },
                ].map((sound, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 bg-[#0B1220] rounded-xl border border-white/10 hover:border-[#FFD93D]/30 transition-all cursor-pointer"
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
                    {sound.trending && (
                      <span className="px-2 py-1 bg-[#FFD93D]/20 text-[#FFD93D] text-xs font-medium rounded-full flex items-center gap-1">
                        <Zap className="w-3 h-3" />
                        Viral
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}

            {activeTab === "videos" && (
              <div className="text-center py-12">
                <Video className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Nenhum video salvo ainda</p>
                <p className="text-gray-500 text-sm mt-1">Importe videos para comecar a editar</p>
              </div>
            )}

            {activeTab === "library" && (
              <div className="text-center py-12">
                <Folder className="w-12 h-12 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400">Sua biblioteca esta vazia</p>
                <p className="text-gray-500 text-sm mt-1">Salve scripts, sons e videos aqui</p>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
