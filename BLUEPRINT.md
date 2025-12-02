# 📘 JADE X - Blueprint Técnico Completo

## 📋 Índice

1. [Visão Geral](#visão-geral)
2. [Arquitetura do Sistema](#arquitetura-do-sistema)
3. [APIs e Endpoints](#apis-e-endpoints)
4. [Integrações Externas](#integrações-externas)
5. [Sistema HERA SUPREME](#sistema-hera-supreme)
6. [Segurança e Controle de Custos](#segurança-e-controle-de-custos)
7. [UI/UX Design System](#uiux-design-system)
8. [Deployment e Configuração](#deployment-e-configuração)
9. [Tabelas de Custos](#tabelas-de-custos)
10. [Fluxos de Trabalho](#fluxos-de-trabalho)

---

## 🎯 Visão Geral

### Propósito
**JADE X** é uma plataforma SaaS enterprise-grade para análise de vídeos virais e geração de conteúdo com IA. Combina inteligência de mercado (TikTok/Instagram scanning) com geração automatizada de vídeos usando múltiplos modelos de IA.

### Objetivo Principal
Identificar tendências virais, analisar velocidade de engajamento e recriar conteúdo otimizado usando IA generativa com proteção de custos em duas etapas.

### Stack Tecnológico
- **Backend:** FastAPI + Uvicorn (Python 3.11+)
- **Frontend:** HTML5 + Vanilla JavaScript (sem frameworks)
- **AI Models:** OpenAI (gpt-4o-mini), DeepSeek (deepseek-chat), MiniMax (video gen)
- **Data Sources:** Apify (TikTok/Instagram scraping)
- **Video Processing:** FFmpeg
- **Storage:** JSON file-based (data/, Redis-ready)
- **Deployment:** Replit (Uvicorn server port 5000)

### Características Principais
✅ **Market Scanner** - Busca vídeos virais reais via Apify  
✅ **Velocity Analysis** - Score de viralidade baseado em engajamento/tempo  
✅ **AI Video Generation** - MiniMax API com polling assíncrono  
✅ **HERA SUPREME** - Multi-agent debate + DNA extraction ($0.05/analysis)  
✅ **Cost Protection** - Two-step confirmation em TODAS operações pagas  
✅ **Budget Guard** - Limite diário ($15/day default) com alertas  
✅ **Safe Memory** - PII redaction automática  
✅ **AURON Chat** - Assistente IA com refinamento DeepSeek  

---

## 🏗️ Arquitetura do Sistema

### Estrutura de Diretórios

```
jade-x/
├── api/                      # Rotas FastAPI
│   ├── main.py              # App principal + AGENTE_SUPREME + AURON
│   ├── mvp_router.py        # Endpoints MVP (chat, search, gallery, HERA)
│   ├── create_short_safe.py # Geração de shorts
│   └── video_patch.py       # Video actions (replicate, delete)
│
├── api_module_toggle.py     # Sub-app para toggle de módulos (montado em /toggle)
│
├── nuclei/                   # Engines principais
│   ├── hera.py              # HERA SUPREME (7-module pipeline)
│   ├── ghost.py             # MiniMax wrapper + hash busting
│   ├── deepseek_engine.py   # DeepSeek integration
│   ├── commercial.py        # Market analysis (TradeEngine)
│   ├── emergent.py          # ML predictions (JadeCoder)
│   ├── ml_brain.py          # Scikit-learn models (MachineLearningCore)
│   ├── replicate_engine.py  # Replicate API
│   ├── orchestrator.py      # SupraOrchestrator (parallel execution)
│   └── supreme_agent.py     # AGENTE_SUPREME (market scanner)
│
├── core/                     # Utilidades base
│   ├── security.py          # BudgetGuard + SafeMemory
│   ├── apify_integration.py # TikTok/Instagram scraping
│   └── debug_wrapper.py     # Debug utilities
│
├── templates/                # Frontend HTML
│   ├── index.html           # Dashboard principal
│   ├── jade_replit.html     # Layout v2
│   ├── pricing.html         # Página de preços
│   ├── features.html        # Features
│   └── about.html           # Sobre
│
├── static/                   # Assets estáticos
│   ├── js/
│   │   ├── agent_chat.js    # AURON chat + HERA toggle
│   │   ├── interactive_search.js  # Market scanner
│   │   └── gallery_loader.js      # Video gallery
│   ├── images/              # Imagens e logos
│   └── logos/               # Variações do logo JADE X
│
├── data/                     # Storage JSON
│   ├── budget_log.json      # Histórico de custos
│   ├── video_gallery.json   # Vídeos gerados
│   ├── chat_history.json    # Histórico do chat
│   ├── keyword_cache.json   # Cache de keywords (24h)
│   ├── module_state.json    # Estado dos módulos
│   ├── cost_log.json        # Legacy cost tracking
│   ├── scan_cache/          # Cache de scans Apify
│   └── supreme_cache/       # Cache AGENTE_SUPREME
│       └── daily_spend.json # Gasto diário do Supreme Agent
│
├── config/
│   └── strategies.yaml      # Configurações de estratégias
│
├── requirements.txt         # Dependências Python
└── replit.md               # Documentação do projeto
```

### Engines e Módulos

#### 🔷 KINETIC Engine (ghost.py)
**Função:** Processamento de vídeo e geração via MiniMax

**Capacidades:**
- Hash busting (FFmpeg: speed, audio shift, color adjust, metadata clean)
- Video generation via MiniMax API com polling assíncrono
- Prompt optimization automática
- File retrieval com múltiplos fallbacks

**Custo:** $0.25/video (6s duration default)

#### 🔷 COGNITIVE Engine (hera.py + deepseek_engine.py)
**Função:** Inteligência artificial e refinamento de prompts

**Capacidades HERA:**
- 7-module pipeline: ErrorDetector → AutoCorrector → InternalAudit → PanelDebate → Arbiter → PostImprover → DNAUpdater
- Multi-specialist debate (PRESIDENTE, VALE_SILICIO, CFO, LEGAL, CLIENTE)
- DNA extraction e pattern learning
- Quality score (EV: Expected Value 0-100)

**Capacidades DeepSeek:**
- Viral hook generation (5 hooks/call)
- Script generation para vídeos
- Copy viral com tom ajustável

**Custo:** $0.002-0.012/call (DeepSeek), $0.05/full pipeline (HERA)

#### 🔷 AGENTE_SUPREME (supreme_agent.py)
**Função:** Market scanner avançado com priorização de custos (DeepSeek → Apify → OpenAI)

**Capacidades:**
- Scan multi-país (US, BR, CN, KR, DE)
- Signal score calculation (velocity + engagement + creator reliability)
- Fingerprint generation (multimodal: thumbnail_hash + audio_id + caption_shingles)
- Budget tracking separado ($5/day default)
- Cache TTL (3600s)
- Prometheus metrics export

**Metrics Tracked:**
- deepseek_calls
- apify_calls  
- openai_tokens
- job_cost_est_usd
- cache_hits

**Custo:** $0.001-0.05/scan (dependendo de provider e cache hit)

#### 🔷 COMMERCIAL Engine (commercial.py + apify_integration.py)
**Função:** Market intelligence e viral scanning

**Capacidades:**
- TikTok scraping via Apify (clockworks/tiktok-scraper)
- Instagram scraping via Apify (apify/instagram-hashtag-scraper)
- Velocity score calculation: `(views + 2*likes + 5*comments + 3*shares) / hours / sqrt(followers)`
- Age filtering (max 7 days default)
- Engagement rate calculation

**Custo:** $0.02/scan (10 videos default)

#### 🔷 EMERGENT Engine (emergent.py + ml_brain.py)
**Função:** Predições ML e trend detection

**Capacidades:**
- Cold start heuristics
- Virality potential scoring
- Trend detection
- Feature engineering

**Modelo:** Scikit-learn RandomForest

#### 🔷 ORCHESTRATOR (SupraOrchestrator)
**Função:** Orquestração paralela e sequencial de múltiplos engines

**Engines Suportados:**
- `ghost` → GhostEngine (video processing)
- `commercial` → TradeEngine (market analysis)
- `replicate` → ReplicateEngine (AI models)
- `deepseek` → DeepSeekEngine (copy generation)
- `emergent` → JadeCoder (auto-fix)

**Modos de Execução:**
- **Parallel:** `asyncio.gather` para execução simultânea
- **Sequential:** Execução ordenada com dependências

**Tracking:**
- Execution history (últimas 10)
- Success rate
- Avg execution time
- Auto-fix suggestions on errors

---

## 🔌 APIs e Endpoints

### Base URL
```
https://[seu-repl].replit.dev
```

### Autenticação
Nenhuma autenticação externa requerida. Proteção via budget limits e confirmações.

### Endpoints Principais

#### **0. AGENTE_SUPREME Endpoints**

```http
POST /api/scan
Content-Type: application/json

{
  "country": "US",
  "source": "tiktok",
  "mode": "keyword",
  "query": "fitness motivation",
  "timeframe_hours": 24,
  "max_candidates": 25,
  "sample_rate": 0.2,
  "use_deepseek": true
}
```

**Resposta:**
```json
{
  "status": "scanning",
  "job_id": "scan_a1b2c3d4",
  "estimated_cost_usd": 0.05,
  "provider": "apify",
  "eta_seconds": 45
}
```

```http
GET /api/metrics
```
**Resposta (JSON):**
```json
{
  "deepseek_calls": 45,
  "apify_calls": 12,
  "openai_tokens": 8500,
  "job_cost_est_usd": 0.78,
  "jobs_total": 15,
  "cache_hits": 8
}
```

```http
GET /metrics
```
**Resposta (Prometheus format):**
```
jade_scan_jobs_total 15
jade_deepseek_calls_total 45
jade_apify_calls_total 12
jade_openai_tokens_total 8500
jade_job_cost_est_usd 0.78
jade_cache_hits_total 8
```

#### **0b. Module Toggle Endpoints** (Sub-app montado em /toggle)

```http
GET /toggle/api/modules/status
```
**Resposta:**
```json
{
  "market_scan": true,
  "sora_jack": false,
  "agent_chat": true,
  "tutorials": true,
  "gallery": true
}
```

```http
POST /toggle/api/modules/toggle
Content-Type: application/json

{
  "module": "sora_jack",
  "enable": true
}
```

**Resposta:**
```json
{
  "module": "sora_jack",
  "enabled": true
}
```

#### **0c. Test & Debug Endpoints**

```http
POST /api/test_openai
```
**Resposta:**
```json
{
  "openai": "ok"
}
```

```http
GET /api/ai/test
```
**Resposta:**
```json
{
  "status": "connected",
  "model": "gpt-4o-mini",
  "latency_ms": 245.67,
  "response": "pong"
}
```

```http
GET /api/debug/sora_jack/last
```
**Resposta:** Retorna última resposta raw do MiniMax + tentativas de parse
```json
{
  "timestamp": "2025-11-28T14:32:10",
  "files": {
    "sora_call_raw.json": {...},
    "minimax_raw_resp.json": {...},
    "minimax_poll_*.json": [...]
  },
  "minimax_wrapper_state": {
    "last_raw_response": {...},
    "last_parse_attempts": [...],
    "video_url_fields": ["video_url", "file_url", ...]
  }
}
```

#### **1. Budget & Health**

```http
GET /api/budget
```
**Resposta:**
```json
{
  "daily_total": 2.45,
  "daily_limit": 15.0,
  "remaining": 12.55,
  "percent_used": 16.33,
  "warning": false,
  "critical": false,
  "exceeded": false,
  "simulation_mode": false
}
```

```http
GET /api/budget/history
```
**Resposta:**
```json
{
  "daily_totals": {
    "2025-11-28": 2.45,
    "2025-11-27": 8.32
  },
  "recent_operations": [...]
}
```

```http
GET /api/health
```
**Resposta:**
```json
{
  "status": "operational",
  "version": "1.0.0",
  "ml_trained": true,
  "nuclei_active": {...},
  "apis": {
    "openai": true,
    "deepseek": true,
    "apify": true,
    "minimax": true
  }
}
```

#### **2. Market Scanning**

```http
POST /api/search_confirm
Content-Type: application/json

{
  "query": "fitness motivation",
  "mode": "keyword",
  "source": "tiktok",
  "max_days": 7,
  "confirm_cost": false
}
```

**Resposta (Preview):**
```json
{
  "status": "preview",
  "requires_confirmation": true,
  "estimated_cost_usd": 0.02
}
```

**Resposta (Confirmado):**
```json
{
  "status": "success",
  "summary": "10 videos virais encontrados...",
  "videos": [
    {
      "id": "vid_a1b2c3d4",
      "title": "Video viral sobre fitness motivation",
      "creator": "@fitcoach",
      "views": 125000,
      "likes": 8500,
      "comments": 342,
      "shares": 89,
      "score": 87.3,
      "velocity": "Alta",
      "posted": "2 dias atras",
      "thumbnail": "https://...",
      "url": "https://tiktok.com/@...",
      "source": "TikTok"
    }
  ],
  "cost_spent_usd": 0.02,
  "budget": {...}
}
```

#### **3. AURON Chat (AI Assistant)**

```http
POST /api/agent/chat
Content-Type: application/json

{
  "message": "Como criar um video viral sobre produto fitness?",
  "mode": "create",
  "use_auron": true,
  "use_hera": false,
  "confirm_cost": false
}
```

**Resposta (Preview):**
```json
{
  "status": "preview",
  "requires_confirmation": true,
  "estimated_cost_usd": 0.012,
  "features": ["AURON refinement", "DeepSeek chat"]
}
```

**Resposta (Confirmado):**
```json
{
  "status": "success",
  "reply": "Para criar um vídeo viral sobre produto fitness:\n\n1. Hook inicial (0-3s): \"Perdi 10kg em 30 dias com ESTE produto\"\n2. Demonstração (3-10s): Pessoa real mostrando o produto em uso\n3. Prova social (10-12s): Antes/depois ou testemunho\n4. CTA (12-15s): \"Link na bio para 40% OFF\"\n\nEstilo: UGC autêntico, vertical 9:16, música trending, transições rápidas.",
  "cost_spent_usd": 0.012,
  "budget": {...}
}
```

#### **4. HERA SUPREME Analysis**

```http
POST /api/hera/full_pipeline
Content-Type: application/json

{
  "text": "Descubra o segredo para emagrecer rápido sem dieta! Resultados em 7 dias garantidos!",
  "mode": "viral",
  "locale": "pt-BR",
  "confirm_cost": false
}
```

**Resposta (Preview):**
```json
{
  "status": "preview",
  "requires_confirmation": true,
  "estimated_cost_usd": 0.05,
  "pipeline_steps": [
    "ErrorDetector",
    "AutoCorrector",
    "InternalAudit",
    "PanelDebate (5 specialists)",
    "Arbiter",
    "PostImprover",
    "DNAUpdater"
  ]
}
```

**Resposta (Confirmado):**
```json
{
  "status": "completed",
  "original": "Descubra o segredo...",
  "errors": {
    "issues": [
      {
        "type": "compliance",
        "detail": "Promessa de resultados garantidos sem evidências",
        "severity": "high"
      }
    ],
    "has_critical": true
  },
  "corrected": {
    "corrected": "Descubra estratégias comprovadas para perda de peso saudável. Veja como outras pessoas alcançaram resultados em poucas semanas.",
    "changes_made": [
      "Removida promessa de garantia sem evidências",
      "Substituído 'emagrecer rápido' por 'perda de peso saudável'",
      "Adicionada prova social genérica"
    ]
  },
  "audit": {
    "scores": {
      "factuality": 0.65,
      "completeness": 0.70,
      "consistency": 0.85,
      "compliance": 0.90,
      "style_fit": 0.75
    },
    "ev": 0.77,
    "flags": ["removed_compliance_risk"]
  },
  "debate": {
    "panel": {
      "PRESIDENTE": "Importante remover garantias sem fundamento. Isso protege a marca.",
      "VALE_SILICIO": "Copy ainda pode ser mais ousado mantendo compliance. Testar A/B.",
      "CFO": "Redução de risco legal vale a pequena perda de conversão inicial.",
      "LEGAL": "Aprovado. Sem claims de saúde não comprovados.",
      "CLIENTE": "Mensagem mais confiável agora. Menos 'clickbait', mais credibilidade."
    },
    "consensus": "Copy melhorado mantém apelo com menos risco",
    "main_concern": "Balance entre conversão e compliance"
  },
  "arbiter": {
    "verdict": "aprovar",
    "confidence": 0.82,
    "improvements": [
      "Adicionar call-to-action específico",
      "Incluir timeframe realista",
      "Mencionar método (ex: 'com nutrição balanceada')"
    ]
  },
  "improved": {
    "improved": "Descubra estratégias comprovadas para perda de peso saudável com nutrição balanceada. Veja como outras pessoas alcançaram resultados visíveis em 4-8 semanas. Comece hoje gratuitamente!",
    "applied": [
      "Adicionado método específico",
      "Timeframe realista (4-8 semanas)",
      "CTA claro e sem pressão"
    ]
  },
  "dna": {
    "framework": "PAS (Problem-Agitation-Solution)",
    "hooks": [
      "Descubra estratégias comprovadas",
      "Veja como outras pessoas alcançaram",
      "Comece hoje gratuitamente"
    ],
    "ctas": ["Comece hoje gratuitamente"],
    "tone": "educativo",
    "emotion": "esperança",
    "power_words": ["comprovadas", "saudável", "resultados visíveis", "gratuitamente"],
    "numbers": ["4-8 semanas"],
    "structure": ["problema implícito", "prova social", "solução", "cta"],
    "length_words": 28
  },
  "final": "Descubra estratégias comprovadas...",
  "quality_score": 77,
  "dna_id": "dna_f4e8a2c1",
  "cost_spent_usd": 0.05,
  "budget": {...}
}
```

#### **5. Video Generation (MiniMax)**

```http
POST /api/execute
Content-Type: application/json

{
  "strategy": "sora_jack",
  "input": {
    "prompt": "Video vertical de 15 segundos: Pessoa mostrando produto fitness, alta energia, estilo UGC, transições dinâmicas, call-to-action no final"
  }
}
```

**Resposta:**
```json
{
  "status": "queued",
  "task_id": "vid_9a8b7c6d",
  "prompt": "Video vertical de 15 segundos...",
  "message": "Video em geracao via MiniMax AI. Aguarde alguns minutos.",
  "cost_spent_usd": 0.25,
  "budget": {...}
}
```

#### **6. Video Gallery**

```http
GET /api/videos
```

**Resposta:**
```json
{
  "videos": [
    {
      "id": "vid_9a8b7c6d",
      "title": "Produto Fitness UGC",
      "prompt": "Video vertical de 15 segundos...",
      "strategy": "sora_jack",
      "status": "ready",
      "progress": 100,
      "video_url": "https://file.minimax.chat/download/...",
      "created_at": "2025-11-28T14:32:10",
      "updated_at": "2025-11-28T14:38:45"
    }
  ],
  "stats": {
    "total": 15,
    "ready": 12,
    "generating": 2,
    "error": 1,
    "total_invested_usd": 3.75
  }
}
```

#### **7. Video Actions**

```http
POST /api/videos/action
Content-Type: application/json

{
  "video_id": "vid_9a8b7c6d",
  "action": "generate",
  "confirm_cost": true
}
```

**Actions disponíveis:**
- `replicate` - Replica o vídeo (hash busting)
- `delete` - Remove da galeria
- `analyze` - Análise detalhada (free)
- `generate` - Gera variação similar ($0.25)

---

## 🔗 Integrações Externas

### 1. **Apify** (TikTok/Instagram Scraping)

**Actors Utilizados:**
- `clockworks/tiktok-scraper` - Scraping de hashtags TikTok
- `apify/instagram-hashtag-scraper` - Instagram posts

**Configuração:**
```bash
# .env
APIFY_API_TOKEN=apify_api_xxx
```

**Custo:** ~$0.02/scan (10 videos)

**Limitações:**
- Credits compartilhados na conta Apify
- Rate limits aplicados pelo Apify
- Dados limitados aos últimos 7 dias (configurável)

**Exemplo de Uso:**
```python
from core.apify_integration import search_videos

videos = await search_videos(
    query="fitness",
    source="tiktok",
    max_results=10,
    max_days=7
)
```

---

### 2. **OpenAI** (gpt-4o-mini)

**Uso:**
- Chat assistente
- Análise de vídeos
- Fallback quando DeepSeek indisponível

**Configuração:**
```bash
# Via Replit AI Integrations
AI_INTEGRATIONS_OPENAI_API_KEY=sk-xxx
AI_INTEGRATIONS_OPENAI_BASE_URL=https://api.openai.com/v1
```

**Custo:**
- Input: $0.00015/1K tokens
- Output: $0.0006/1K tokens
- **Média:** ~$0.01/chat

---

### 3. **DeepSeek** (deepseek-chat)

**Uso:**
- Triagem inicial (cheap triage)
- AURON refinement
- Viral hook generation
- Copy generation

**Configuração:**
```bash
# .env
DEEPSEEK_API_KEY=sk-xxx
```

**API Endpoint:**
```
https://api.deepseek.com/chat/completions
```

**Custo:**
- Input: $0.00014/1K tokens (~99% cheaper than GPT-4)
- Output: $0.00028/1K tokens
- **Média:** ~$0.002/call

**Compatibilidade:** OpenAI SDK compatible

---

### 4. **MiniMax** (T2V-01-Director / Hailuo-2.3)

**Uso:**
- Video generation (text-to-video)
- Async polling para task status

**Configuração:**
```bash
# .env
MINIMAX_API_KEY=xxx
```

**API Endpoints:**
```
POST https://api.minimax.io/v1/video_generation
GET  https://api.minimax.io/v1/query/video_generation?task_id={id}
GET  https://api.minimax.io/v1/files/retrieve?file_id={id}
```

**Custo:** $0.20-0.25/video (6s duration)

**Polling Strategy:**
- Max 30 attempts
- Exponential backoff: 5s × 1.5^attempt
- Timeout: ~5 minutos

---

### 5. **Replicate** (Optional)

**Uso:**
- Live portrait animation
- Upscaling
- Alternative video generation

**Configuração:**
```bash
# .env
REPLICATE_API_TOKEN=r8_xxx
```

**Custo:** ~$0.01/run (model-dependent)

---

### 6. **FFmpeg** (Local Processing)

**Uso:**
- Hash busting (speed, audio shift, color adjust)
- Metadata stripping
- Video transformation

**Comando Exemplo:**
```bash
ffmpeg -i input.mp4 \
  -vf "setpts=0.98*PTS,eq=brightness=1.02" \
  -af "atempo=1.02,adelay=30|30" \
  -map_metadata -1 \
  -c:v libx264 -c:a aac \
  output_busted.mp4
```

**Custo:** Free (local processing)

---

## 🧠 Sistema HERA SUPREME

### Visão Geral
HERA (Heuristic Evaluation & Refinement Agent) é um pipeline de 7 módulos que aplica debate multi-especialista para refinar e melhorar copy/prompts virais.

### Arquitetura do Pipeline

```
Input Text
    ↓
┌─────────────────┐
│ 1. ErrorDetector│ → Identifica problemas
└────────┬────────┘
         ↓
┌─────────────────┐
│ 2. AutoCorrector│ → Corrige problemas detectados
└────────┬────────┘
         ↓
┌─────────────────┐
│ 3. InternalAudit│ → Scoring (factuality, completeness, etc)
└────────┬────────┘
         ↓
┌─────────────────┐
│ 4. PanelDebate  │ → 5 especialistas debatem
│   ├─PRESIDENTE  │   (pragmático, governança)
│   ├─VALE_SILICIO│   (moonshot, 10x thinking)
│   ├─CFO         │   (ROI, unit economics)
│   ├─LEGAL       │   (compliance, LGPD)
│   └─CLIENTE     │   (voz do usuário, clareza)
└────────┬────────┘
         ↓
┌─────────────────┐
│ 5. Arbiter      │ → Veredito (aprovar/revisar/rejeitar)
└────────┬────────┘
         ↓
┌─────────────────┐
│ 6. PostImprover │ → Aplica melhorias sugeridas
└────────┬────────┘
         ↓
┌─────────────────┐
│ 7. DNAUpdater   │ → Extrai DNA e salva patterns
└────────┬────────┘
         ↓
    Final Output + DNA
```

### Módulos Detalhados

#### **1. ErrorDetector**
**Função:** Detecta problemas de coerência, lacunas, ambiguidade, compliance e formato.

**Output:**
```json
{
  "issues": [
    {
      "type": "compliance",
      "detail": "Promessa de garantia sem evidências",
      "severity": "high"
    }
  ],
  "has_critical": true
}
```

#### **2. AutoCorrector**
**Função:** Corrige automaticamente os problemas identificados sem inventar informações.

**Output:**
```json
{
  "corrected": "Texto corrigido completo",
  "changes_made": [
    "Removida promessa sem fundamento",
    "Substituído termo exagerado"
  ]
}
```

#### **3. InternalAudit**
**Função:** Avalia o texto em 5 dimensões com pesos específicos:

| Dimensão | Peso | Descrição |
|----------|------|-----------|
| Factuality | 30% | Informações verificáveis |
| Completeness | 20% | Cobre todos os pontos necessários |
| Consistency | 20% | Sem contradições internas |
| Compliance | 15% | Sem claims ilegais |
| Style Fit | 15% | Adequado ao contexto/público |

**Output:**
```json
{
  "scores": {
    "factuality": 0.75,
    "completeness": 0.80,
    "consistency": 0.90,
    "compliance": 0.85,
    "style_fit": 0.70
  },
  "ev": 0.78,
  "flags": ["compliance_warning"],
  "notes": "Copy sólido com pequeno risco de compliance"
}
```

**Cálculo EV (Expected Value):**
```
EV = (factuality × 0.30) + (completeness × 0.20) + 
     (consistency × 0.20) + (compliance × 0.15) + 
     (style_fit × 0.15)
```

#### **4. PanelDebate**
**Função:** Simula debate entre 5 especialistas com perspectivas únicas.

**Especialistas:**

| Persona | Estilo | Foco |
|---------|--------|------|
| **PRESIDENTE** | Pragmático | Governança, responsabilidade |
| **VALE_SILICIO** | Moonshot | Inovação 10x, growth hacking |
| **CFO** | ROI-driven | Unit economics, risco vs retorno |
| **LEGAL** | Compliance | LGPD, claims legais |
| **CLIENTE** | User-centric | Clareza, emoção, fricção |

**Output:**
```json
{
  "panel": {
    "PRESIDENTE": "Fala do presidente (2-3 linhas)",
    "VALE_SILICIO": "Fala do vale",
    "CFO": "Fala do CFO",
    "LEGAL": "Fala do legal",
    "CLIENTE": "Fala do cliente"
  },
  "consensus": "Ponto de concordância geral",
  "main_concern": "Principal preocupação levantada"
}
```

#### **5. Arbiter**
**Função:** Produz veredito final e lista de melhorias prioritárias.

**Vereditos:**
- `aprovar` - Copy está pronto
- `revisar` - Requer ajustes menores
- `rejeitar` - Requer refactor completo

**Output:**
```json
{
  "verdict": "aprovar",
  "confidence": 0.85,
  "improvements": [
    "Adicionar CTA específico",
    "Incluir timeframe realista"
  ],
  "rationale": "Copy balanceado entre apelo e compliance"
}
```

#### **6. PostImprover**
**Função:** Aplica as melhorias sugeridas mantendo tom e estilo original.

**Output:**
```json
{
  "improved": "Texto final melhorado",
  "applied": [
    "CTA específico adicionado",
    "Timeframe ajustado para 4-8 semanas"
  ]
}
```

#### **7. DNAUpdater**
**Função:** Extrai o "DNA" do texto final para aprendizado de padrões.

**Output:**
```json
{
  "framework": "PAS",
  "hooks": ["hook1", "hook2", "hook3"],
  "ctas": ["cta1", "cta2"],
  "tone": "urgente",
  "emotion": "esperança",
  "power_words": ["comprovado", "garantido", "exclusivo"],
  "numbers": ["30 dias", "10kg", "40%"],
  "structure": ["problema", "agitação", "solução", "cta"],
  "length_words": 45
}
```

**Storage:** `data/hera_dna.json` (últimos 100 entries)

### Custos HERA

| Pipeline | OpenAI | DeepSeek (Futuro) | Speedup |
|----------|--------|-------------------|---------|
| Full Pipeline (7 modules) | **$0.050** | **$0.005** | 10x cheaper |
| Quick (debate + DNA) | $0.012 | $0.002 | 6x cheaper |
| Debate Only | $0.008 | $0.001 | 8x cheaper |

---

## 🔒 Segurança e Controle de Custos

### BudgetGuard (core/security.py)

**Função:** Proteção de budget diário com alertas progressivos.

#### Configuração
```bash
# .env
DAILY_BUDGET_USD=15.0  # Default
JADE_SIMULATION_MODE=false
```

#### Thresholds
| Status | % Usado | Ação |
|--------|---------|------|
| **OK** | 0-79% | Operação normal |
| **WARNING** | 80-94% | Alerta amarelo |
| **CRITICAL** | 95-99% | Alerta vermelho |
| **EXCEEDED** | 100%+ | Bloqueia operações pagas |

#### Atomic Reserve & Spend
```python
# Reserva budget de forma atômica (fcntl file locking)
budget_result = atomic_reserve_and_spend(
    operation="generate_video",
    provider="minimax",
    cost_usd=0.25
)

if not budget_result["success"]:
    return {"error": budget_result["error"]}
```

#### Pricing Table (Interno)
```python
COST_PER_1K_TOKENS = {
    "gpt-4o-mini": {"input": 0.00015, "output": 0.0006},
    "gpt-4o": {"input": 0.005, "output": 0.015},
    "deepseek-chat": {"input": 0.00014, "output": 0.00028},
    "minimax-video": {"per_second": 0.02},  # ~$0.12 for 6s
    "replicate": {"per_run": 0.01}
}
```

### SafeMemory (PII Redaction)

**Função:** Limpa dados sensíveis antes de enviar para APIs externas.

#### Patterns Detectados
```python
PII_PATTERNS = {
    "email": r'\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b',
    "phone_br": r'\b(?:\+55\s?)?(?:\(?\d{2}\)?[\s-]?)?\d{4,5}[\s-]?\d{4}\b',
    "cpf": r'\b\d{3}\.?\d{3}\.?\d{3}[-.]?\d{2}\b',
    "cnpj": r'\b\d{2}\.?\d{3}\.?\d{3}/?0001[-.]?\d{2}\b',
    "credit_card": r'\b(?:\d{4}[\s-]?){3}\d{4}\b',
    "api_key": r'\b(?:sk-|pk-|api[_-]?key[=:]?\s*)[a-zA-Z0-9]{20,}\b',
    "bearer_token": r'Bearer\s+[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+\.[a-zA-Z0-9\-_]+'
}
```

#### Uso
```python
from core.security import SafeMemory

safe = SafeMemory()
clean_text = safe.sanitize(user_input)
# "Meu email é [EMAIL_REDACTED] e CPF [CPF_REDACTED]"

is_safe = safe.is_safe(text)  # True/False
findings = safe.detect_pii(text)  # Lista de PII encontrados
```

### Two-Step Cost Confirmation

**Padrão Universal:** Todas operações com custo > $0.01 requerem confirmação.

#### Fluxo Frontend (agent_chat.js)
```javascript
// 1. Primeiro request: confirm_cost=false
await fetch('/api/agent/chat', {
  body: JSON.stringify({
    message: "...",
    confirm_cost: false
  })
})

// Response: preview com custo estimado
{
  "status": "preview",
  "requires_confirmation": true,
  "estimated_cost_usd": 0.012,
  "features": ["AURON refinement"]
}

// 2. User confirma → confirm_cost=true
await fetch('/api/agent/chat', {
  body: JSON.stringify({
    message: "...",
    confirm_cost: true
  })
})

// Response: execução real + budget deducted
```

#### Modal de Confirmação
```html
<div class="cost-confirm-modal">
  <div>⚠️ Confirmacao de Custo</div>
  <div>Custo estimado: <b>$0.012</b></div>
  <div>Funcoes: AURON refinement, DeepSeek chat</div>
  <button onclick="confirmAction()">✓ Confirmar</button>
  <button onclick="cancelAction()">✗ Cancelar</button>
</div>
```

---

## 🎨 UI/UX Design System

### Design Tokens

```css
:root {
  /* Colors */
  --jade: #00FF99;           /* Primary accent */
  --jade-dark: #00cc7a;
  --surface-900: #09090b;    /* Main background */
  --surface-850: #121214;    /* Card background */
  --surface-800: #1a1a1a;
  --text-primary: #ffffff;
  --text-secondary: #a1a1aa;
  --text-muted: #666666;
  
  /* Gradients */
  --gradient-jade: linear-gradient(135deg, #00FF99 0%, #00cc7a 100%);
  --gradient-dark: linear-gradient(135deg, #1a1a1a 0%, #0a0a0a 100%);
  
  /* Shadows */
  --shadow-sm: 0 2px 4px rgba(0,0,0,0.2);
  --shadow-md: 0 4px 8px rgba(0,0,0,0.3);
  --shadow-glow: 0 0 20px rgba(0,255,153,0.2);
  
  /* Border Radius */
  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  
  /* Spacing */
  --space-xs: 4px;
  --space-sm: 8px;
  --space-md: 16px;
  --space-lg: 24px;
  --space-xl: 32px;
}
```

### Componentes Principais

#### **1. Metric Card**
```html
<div class="metric-card">
  <div class="metric-icon">📊</div>
  <div class="metric-value">1,234</div>
  <div class="metric-label">Videos Analisados</div>
  <div class="metric-trend">+12% vs ontem</div>
</div>
```

**CSS:**
```css
.metric-card {
  background: var(--gradient-dark);
  border: 1px solid #333;
  border-radius: var(--radius-md);
  padding: var(--space-md);
  transition: all 0.3s ease;
}

.metric-card:hover {
  border-color: var(--jade);
  box-shadow: var(--shadow-glow);
  transform: translateY(-2px);
}
```

#### **2. Data Card (Dark)**
```html
<div class="data-card">
  <div class="data-header">
    <h3>Video Viral #1</h3>
    <span class="badge badge-high">Score: 92</span>
  </div>
  <div class="data-body">
    <p>125K views • 8.5K likes • 342 comments</p>
  </div>
  <div class="data-footer">
    <button class="btn-secondary">Analisar</button>
    <button class="btn-primary">Gerar Similar</button>
  </div>
</div>
```

#### **3. Buttons**
```css
/* Primary (Jade) */
.btn-primary {
  background: var(--jade);
  color: #000;
  border: none;
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-primary:hover {
  background: var(--jade-dark);
  transform: scale(1.05);
}

/* Secondary (Dark) */
.btn-secondary {
  background: #1a1a1a;
  color: var(--jade);
  border: 1px solid var(--jade);
  padding: 10px 20px;
  border-radius: var(--radius-sm);
  cursor: pointer;
}
```

#### **4. Toast Notifications**
```javascript
function showToast(message, type = 'info') {
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.classList.add('toast-show');
  }, 100);
  
  setTimeout(() => {
    toast.classList.remove('toast-show');
    setTimeout(() => toast.remove(), 300);
  }, 3000);
}
```

**Posição:** Bottom-right corner

### Layout Structure

```
┌────────────────────────────────────────┐
│ Header (Logo + Budget + User)         │
├──────┬─────────────────────────────────┤
│      │ Main Content Area               │
│ Side │                                 │
│ bar  │ ┌─────────────────────────────┐ │
│      │ │ Tab: Command Center         │ │
│ Nav  │ ├─────────────────────────────┤ │
│      │ │ [Metric Cards Grid]         │ │
│ ▸ C  │ │                             │ │
│   M  │ └─────────────────────────────┘ │
│   C  │                                 │
│   S  │ ┌─────────────────────────────┐ │
│   A  │ │ Chat AURON                  │ │
│   G  │ └─────────────────────────────┘ │
│      │                                 │
└──────┴─────────────────────────────────┘

Legend:
C - Command Center
M - Market Scanner
C - Content Studio
S - Settings
A - AI Assistant
G - Gallery
```

### Tabs Navigation

**HTML:**
```html
<div class="tabs">
  <button class="tab active" data-tab="command">📊 Command Center</button>
  <button class="tab" data-tab="scanner">🔍 Market Scanner</button>
  <button class="tab" data-tab="studio">🎬 Content Studio</button>
  <button class="tab" data-tab="ai">🤖 AI Assistant</button>
  <button class="tab" data-tab="gallery">🖼️ Gallery</button>
</div>

<div class="tab-content">
  <div id="command" class="tab-panel active">...</div>
  <div id="scanner" class="tab-panel">...</div>
  <div id="studio" class="tab-panel">...</div>
  <div id="ai" class="tab-panel">...</div>
  <div id="gallery" class="tab-panel">...</div>
</div>
```

### Accessibility (WCAG AA)

**Contrast Ratios:**
- Primary text (#fff) on dark bg (#09090b): **17.9:1** ✅
- Jade (#00FF99) on dark bg: **11.2:1** ✅
- Secondary text (#a1a1aa) on dark bg: **6.8:1** ✅

**ARIA Labels:**
```html
<button aria-label="Buscar videos virais">
  <svg aria-hidden="true">...</svg>
  Buscar
</button>

<div role="alert" aria-live="polite">
  Budget em 85% - atenção!
</div>
```

**Keyboard Navigation:**
- Tab order lógico
- Focus visible em todos botões
- Esc fecha modais
- Enter confirma ações

---

## 🚀 Deployment e Configuração

### Variáveis de Ambiente

#### **Obrigatórias**
```bash
# Apify (TikTok/Instagram scanning)
APIFY_API_TOKEN=apify_api_xxx

# Session security
SESSION_SECRET=your-secret-key-here-min-32-chars
```

#### **Opcionais (AI Models)**
```bash
# OpenAI (via Replit AI Integrations)
AI_INTEGRATIONS_OPENAI_API_KEY=sk-xxx
AI_INTEGRATIONS_OPENAI_BASE_URL=https://api.openai.com/v1

# DeepSeek (cheaper alternative)
DEEPSEEK_API_KEY=sk-xxx

# MiniMax (video generation)
MINIMAX_API_KEY=xxx

# Replicate (optional)
REPLICATE_API_TOKEN=r8_xxx
```

#### **Budget & Security**
```bash
# Daily budget limit (default: $15)
DAILY_BUDGET_USD=15.0

# Simulation mode (no API costs)
JADE_SIMULATION_MODE=false
```

### Replit Configuration

#### **replit.nix**
```nix
{ pkgs }: {
  deps = [
    pkgs.python311
    pkgs.ffmpeg
    pkgs.postgresql
  ];
}
```

#### **Workflow (Uvicorn Server)**
```yaml
name: JADE Frontend
command: python -m uvicorn api.main:app --host 0.0.0.0 --port 5000
output_type: webview
wait_for_port: 5000
```

### Instalação Local

```bash
# 1. Clone o repositório
git clone https://github.com/your-repo/jade-x.git
cd jade-x

# 2. Criar ambiente virtual
python3.11 -m venv venv
source venv/bin/activate  # Linux/Mac
# venv\Scripts\activate   # Windows

# 3. Instalar dependências
pip install -r requirements.txt

# 4. Configurar .env
cp .env.example .env
# Edite .env com suas API keys

# 5. Criar diretórios de dados
mkdir -p data/scan_cache data/supreme_cache

# 6. Iniciar servidor
python -m uvicorn api.main:app --host 0.0.0.0 --port 5000

# 7. Abrir navegador
open http://localhost:5000
```

### Docker (Opcional)

```dockerfile
FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y \
    ffmpeg \
    && rm -rf /var/lib/apt/lists/*

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 5000

CMD ["uvicorn", "api.main:app", "--host", "0.0.0.0", "--port", "5000"]
```

```bash
docker build -t jade-x .
docker run -p 5000:5000 --env-file .env jade-x
```

---

## 💰 Tabelas de Custos

### Pricing por Feature

| Feature | Provider | Custo Base | Observação |
|---------|----------|------------|------------|
| **Market Scan (10 videos)** | Apify | $0.02 | 7 dias de dados |
| **Keyword Generation** | DeepSeek | $0.005 | 10 keywords |
| **Chat Normal** | OpenAI | $0.01 | ~500 tokens |
| **Chat AURON** | DeepSeek | $0.012 | Refinement + chat |
| **HERA Quick** | OpenAI | $0.012 | Debate + DNA |
| **HERA Full** | OpenAI | **$0.05** | 7 módulos completos |
| **Video Generation** | MiniMax | **$0.12-0.16** | 6-8s duration ($0.02/sec) |
| **Video Replicate** | Internal | $0.12-0.16 | Hash bust + regen |

### Cenários de Uso

#### **Cenário 1: Pesquisa Básica**
```
1. Market scan (fitness)         → $0.02
2. Chat AURON (dicas)            → $0.012
3. Keyword gen                    → $0.005
──────────────────────────────────────────
Total:                             $0.037
```

**Cenário 1b: AGENTE_SUPREME Scan**
```
1. Supreme scan (US, 25 videos)   → $0.05
2. DeepSeek triage                → $0.001
3. Signal score calc              → Free (local)
──────────────────────────────────────────
Total:                              $0.051
```

#### **Cenário 2: Criação de Conteúdo**
```
1. Market scan                    → $0.02
2. HERA Full (refinar copy)       → $0.05
3. Video generation (6s)          → $0.12
──────────────────────────────────────────
Total:                             $0.19
```

#### **Cenário 3: Produção em Massa**
```
1. Market scan × 5                → $0.10
2. HERA Full × 3                  → $0.15
3. Video generation × 10 (6s)     → $1.20
──────────────────────────────────────────
Total:                             $1.45
(Budget diário: $15 → 9.6% usado)
```

### Comparação OpenAI vs DeepSeek

| Operação | OpenAI (atual) | DeepSeek (futuro) | Economia |
|----------|----------------|-------------------|----------|
| Chat simples | $0.010 | **$0.001** | 90% |
| AURON refinement | $0.012 | **$0.002** | 83% |
| HERA Full | $0.050 | **$0.005** | 90% |
| Keywords | $0.008 | **$0.001** | 87% |
| **Média Geral** | **$0.020** | **$0.002** | **90%** |

**Migração para DeepSeek:** Reduzirá custo operacional de ~$15/dia para **~$3/dia** mantendo mesma capacidade.

### ROI Estimado

**Cenário Médio (100 vídeos/mês):**

```
Custos:
- Scans (100×)              : $2.00
- HERA analysis (50×)       : $2.50
- Video generation (100× 6s): $12.00
─────────────────────────────────
Total mensal (OpenAI):        $16.50
Total mensal (DeepSeek):      $4.50  (↓ 72%)
```

**Receita Estimada (1 vídeo viral = 100K views):**
- CPM médio TikTok: $0.02-0.05
- 100K views → $2-5/vídeo
- 100 vídeos → **$200-500/mês**

**ROI:**
- OpenAI: 12.1x - 30.3x
- DeepSeek: **44.4x - 111.1x**

---

## 🔄 Fluxos de Trabalho

### Fluxo 1: Market Scanning → Video Generation

```
┌──────────────┐
│ User Input   │ "fitness motivation"
└──────┬───────┘
       ↓
┌──────────────────────┐
│ /api/search_confirm  │ confirm_cost=false
│ Mode: keyword        │
│ Source: tiktok       │
└──────┬───────────────┘
       ↓
┌─────────────────────────────┐
│ Preview Response            │
│ • Estimated cost: $0.02     │
│ • 10 videos expected        │
└──────┬──────────────────────┘
       ↓
┌──────────────┐
│ User Confirms│ ✓ Confirmar
└──────┬───────┘
       ↓
┌─────────────────────────────┐
│ Apify TikTok Scraper        │
│ • Search hashtag "fitness"  │
│ • Filter: last 7 days       │
│ • Velocity scoring          │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Results (10 videos)         │
│ Video #1: Score 92 (Alta)   │
│ Video #2: Score 87 (Alta)   │
│ Video #3: Score 73 (Media)  │
└──────┬──────────────────────┘
       ↓
┌──────────────┐
│ User Selects │ Video #1
└──────┬───────┘
       ↓
┌─────────────────────────────┐
│ /api/recreate_viral         │
│ Generates optimized prompt  │
│ Cost: $0.03                 │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Generated Prompt:           │
│ "Video vertical 15s: pessoa │
│  energética mostrando       │
│  resultado fitness, UGC..."│
└──────┬──────────────────────┘
       ↓
┌──────────────┐
│ User Reviews │
│ & Confirms   │
└──────┬───────┘
       ↓
┌─────────────────────────────┐
│ /api/execute                │
│ Strategy: sora_jack         │
│ Cost: $0.25                 │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ MiniMax API Call            │
│ • Task ID created           │
│ • Polling starts (5min)     │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Video Generation Complete   │
│ • Download URL available    │
│ • Added to gallery          │
│ • Total cost: $0.30         │
└─────────────────────────────┘
```

### Fluxo 2: AURON Chat → HERA Refinement

```
┌──────────────┐
│ User Opens   │ Chat tab → mode: "create"
│ AURON Chat   │
└──────┬───────┘
       ↓
┌──────────────────────┐
│ User Message         │
│ "Criar video sobre   │
│  produto fitness"    │
└──────┬───────────────┘
       ↓
┌─────────────────────────────┐
│ /api/agent/chat             │
│ • mode: create              │
│ • use_auron: true           │
│ • use_hera: false           │
│ • confirm_cost: false       │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Cost Preview                │
│ • AURON: $0.012             │
│ • Features: DeepSeek chat   │
└──────┬──────────────────────┘
       ↓
┌──────────────┐
│ User Confirms│ ✓
└──────┬───────┘
       ↓
┌─────────────────────────────┐
│ DeepSeek Refinement         │
│ Transforms simple question  │
│ into detailed prompt        │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ AURON Response              │
│ "Para criar video viral:    │
│  1. Hook inicial (0-3s)...  │
│  2. Demonstração (3-10s)... │
│  3. CTA (12-15s)..."        │
└──────┬──────────────────────┘
       ↓
┌──────────────────────┐
│ User Clicks          │
│ "🧠 HERA" Toggle ON  │
└──────┬───────────────┘
       ↓
┌─────────────────────────────┐
│ Next Message with HERA      │
│ "Refinar este copy:         │
│  'Perca 10kg em 7 dias!'"   │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Cost Preview                │
│ • HERA Full: $0.05          │
│ • 7 modules pipeline        │
└──────┬──────────────────────┘
       ↓
┌──────────────┐
│ User Confirms│ ✓
└──────┬───────┘
       ↓
┌─────────────────────────────────────┐
│ HERA Pipeline                       │
│ 1. ErrorDetector → finds compliance │
│ 2. AutoCorrector → fixes claim      │
│ 3. InternalAudit → scores 77/100    │
│ 4. PanelDebate → 5 specialists      │
│ 5. Arbiter → verdict: approve       │
│ 6. PostImprover → applies changes   │
│ 7. DNAUpdater → extracts pattern    │
└──────┬──────────────────────────────┘
       ↓
┌─────────────────────────────┐
│ Final Output                │
│ "Descubra estratégias       │
│  comprovadas para perda de  │
│  peso saudável com nutrição │
│  balanceada. Veja resultados│
│  em 4-8 semanas!"           │
│                             │
│ Quality Score: 77           │
│ DNA ID: dna_f4e8a2c1        │
└─────────────────────────────┘
```

### Fluxo 3: Budget Monitoring

```
┌──────────────┐
│ Daily Reset  │ 00:00 UTC
└──────┬───────┘
       ↓
┌─────────────────────────────┐
│ Budget Status               │
│ • daily_total: $0.00        │
│ • daily_limit: $15.00       │
│ • percent_used: 0%          │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Operations Throughout Day   │
│ 1. Market scan    → +$0.02  │
│ 2. HERA analysis  → +$0.05  │
│ 3. Video gen      → +$0.25  │
│ 4. Chat AURON     → +$0.012 │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Current Status              │
│ • daily_total: $0.332       │
│ • percent_used: 2.2%        │
│ • warning: false            │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ ... More Operations ...     │
│ Total: $12.50 (83%)         │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ WARNING Threshold (80%)     │
│ • Alert shown in UI         │
│ • Toast: "Budget em 83%"    │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ ... More Operations ...     │
│ Total: $14.30 (95.3%)       │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ CRITICAL Threshold (95%)    │
│ • Red alert in dashboard    │
│ • Email notification (future)│
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ User Tries $0.25 Operation  │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ atomic_reserve_and_spend()  │
│ • Check: $14.30 + $0.25     │
│ • Result: $14.55 < $15 ✓    │
│ • Allow operation           │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ New Total: $14.55 (97%)     │
│ Remaining: $0.45            │
└──────┬──────────────────────┘
       ↓
┌─────────────────────────────┐
│ Next $0.25 Operation        │
│ • Check: $14.55 + $0.25     │
│ • Result: $14.80 > $15 ✗    │
│ • BLOCK operation           │
│ • Error: "Budget exceeded"  │
└─────────────────────────────┘
```

---

## 📚 Referências e Recursos

### Documentação Externa

- **FastAPI:** https://fastapi.tiangolo.com
- **OpenAI API:** https://platform.openai.com/docs
- **DeepSeek API:** https://platform.deepseek.com/docs
- **MiniMax API:** https://api.minimax.io/docs
- **Apify Actors:** https://apify.com/store
- **FFmpeg:** https://ffmpeg.org/documentation.html

### Modelos de IA Utilizados

| Provider | Model | Context | Speed | Cost |
|----------|-------|---------|-------|------|
| OpenAI | gpt-4o-mini | 128K | Fast | $$ |
| DeepSeek | deepseek-chat | 32K | Very Fast | $ |
| MiniMax | T2V-01-Director | N/A | Slow | $$$ |

### Rate Limits

| Service | Limit | Window |
|---------|-------|--------|
| OpenAI | 10K tokens/min | Tier 1 |
| DeepSeek | 50 req/min | Free tier |
| MiniMax | 5 concurrent | Account |
| Apify | Based on credits | Monthly |

---

## 🔮 Roadmap Futuro

### ⏳ Próximas Funcionalidades

1. **DeepSeek Migration** (90% cost reduction)
   - Substituir OpenAI por DeepSeek em chat, HERA e keywords
   - Fallback para OpenAI se DeepSeek indisponível
   - Estimated savings: $12/day → $1.2/day

2. **Multi-Channel Support**
   - YouTube Shorts scraping
   - Instagram Reels deep analysis
   - LinkedIn video trends

3. **Advanced Analytics**
   - ML model training com dados históricos
   - Virality prediction (0-100 score)
   - Best time to post recommendation

4. **Batch Processing**
   - Generate 10 videos in parallel
   - Bulk keyword generation
   - Scheduled scans (daily/weekly)

5. **User Management**
   - Multi-user support
   - Team collaboration
   - Role-based access control

6. **Database Migration**
   - JSON → PostgreSQL/Redis
   - Better performance for large datasets
   - Real-time sync

---

## 📞 Suporte e Manutenção

### Logs e Debug

**Locations:**
```
/tmp/sora_call_raw.json         # MiniMax request
/tmp/minimax_raw_resp.json      # MiniMax response
/tmp/minimax_poll_*.json        # Polling history
```

**Debug Endpoint:**
```
GET /debug/sora_jack/last
```

### Troubleshooting

**Problema:** Apify retorna vazio
```
Causa: Créditos esgotados ou query sem resultados recentes
Solução: Verificar saldo Apify em https://console.apify.com
```

**Problema:** MiniMax timeout
```
Causa: Task leva >5 minutos ou API down
Solução: Verificar /debug/sora_jack/last para status real
```

**Problema:** Budget exceeded
```
Causa: Limite diário ($15) atingido
Solução: Aguardar reset (00:00 UTC) ou aumentar DAILY_BUDGET_USD
```

---

## ✅ Checklist de Deploy

- [ ] Configurar `APIFY_API_TOKEN`
- [ ] Configurar `SESSION_SECRET` (min 32 chars)
- [ ] Configurar AI keys (OpenAI ou DeepSeek)
- [ ] Configurar `MINIMAX_API_KEY` (opcional)
- [ ] Criar diretório `data/` com permissões
- [ ] Testar `/api/health` → status: operational
- [ ] Testar budget limit → verify alerts
- [ ] Testar market scan → real data from Apify
- [ ] Testar video generation → MiniMax integration
- [ ] Configurar workflow Replit (port 5000)
- [ ] Validar two-step confirmation em todas features
- [ ] Testar HERA pipeline completo
- [ ] Verificar logs de erro (`refresh_all_logs`)

---

**Última Atualização:** Novembro 2025  
**Versão:** 1.0.0  
**Mantido por:** Time JADE X

---

