# JADE X - Viral Intelligence Platform

## Overview
JADE X is an enterprise-grade Python platform for viral video analysis, AI-powered content generation, and market intelligence. It integrates various AI services (OpenAI, MiniMax, Replicate, DeepSeek) and data sources (Apify for TikTok scraping) with FFmpeg processing and machine learning for predictive analytics. Its core purpose is to identify viral trends, generate optimized content, and provide market insights for competitive advantage. The platform aims to revolutionize content creation and marketing strategies by leveraging AI and data-driven decisions.

## User Preferences
I want to interact with the AI agent conversationally and receive clear, concise explanations. I prefer an iterative development approach where I can provide feedback at various stages. Before any major changes or resource-intensive operations, I expect the agent to ask for confirmation and provide a preview of potential costs. I value detailed summaries of AI refinements and suggestions. I prefer not to make changes to folder `Z` and file `Y`.

## System Architecture

### UI/UX Design
The frontend adopts a professional SaaS dashboard design inspired by Brandwatch Vizia. It features a fixed sidebar navigation, a flexible main content area with a header bar, and a tab system for different functionalities (Command Center, Market Scanner, Content Studio, AI Assistant, Settings).

**Design Tokens:**
- `--jade: #00FF99` (Primary accent)
- `--surface-850: #121214` (Card backgrounds)
- `--surface-900: #09090b` (Main background)

**Components:** Metric cards with gradient backgrounds, dark data cards, primary (jade) and secondary (dark) buttons, modals, and bottom-right toasts.

**Accessibility:** WCAG AA compliant contrast ratios, ARIA labels, keyboard navigation, and focus visible indicators are implemented.

### Core Engines & Features
The platform is built around several core engines:
-   **KINETIC Engine:** Handles video processing, including FFmpeg hash busting and MiniMax AI video generation.
-   **COGNITIVE Engine:** Provides AI intelligence for viral hook generation, script creation, and avatar animation using various AI models.
-   **COMMERCIAL Engine:** Focuses on market analysis, including SSR velocity analysis and TikTok scanning to identify viral trends.
-   **EMERGENT Engine:** Manages ML predictions, cold start heuristics, and trend detection for virality potential.
-   **TURBO MODE:** Enables parallel execution of video, audio, text, and analysis pipelines using `asyncio.gather` for efficiency.

### Security and Cost Control
-   **BudgetGuard:** Implements a daily budget limit ($15/day) with cost tracking per service and warnings at 80% and 95% utilization.
-   **SafeMemory:** Provides PII (Personally Identifiable Information) redaction for emails, phone numbers, SSN, credit cards, and API keys.
-   **Simulation Mode:** Allows testing UI/UX without incurring API costs.

### Technical Implementation
-   **Backend:** FastAPI and Uvicorn.
-   **AI Distribution:** Utilizes OpenAI (gpt-4o-mini) for general AI assistance, and DeepSeek (deepseek-chat) for copy generation, viral hooks, and prompt optimization (OTTO refinement).
-   **Market Scanning:** Includes velocity scoring (`(views + 2*likes + 5*comments + 3*shares) / hours / sqrt(followers)`) and action recommendations (autoqueue, review, archive) based on scores.
-   **Prompt Refinement:** OTTO engine uses DeepSeek to transform simple questions into "Supreme Prompts" and provide executive briefs.

## Recent Changes (Nov 2025)

### Frontend Migration to React/Next.js (Nov 28, 2025)
- **Complete Frontend Overhaul**: Migrated from vanilla HTML/JS to React 19.2.0 + Next.js 16.0.3
- **Design System**: Professional v0.dev design with dark mode, onboarding flow, and modern UI components
- **Framework**: Next.js App Router with TypeScript, Tailwind CSS, shadcn/ui (50+ components)
- **Pages Implemented**:
  - Onboarding (4 screens): Login with Google, Apple, Email
  - Feed: TikTok-style product discovery with affiliate links
  - Radar: Market scanner with Products (afiliados) and Content (criadores) tabs
  - Studio: Video processing tools (watermark removal, camouflage, anti-shadowban, remix)
  - Agent JADE: AI chat interface
  - Search: Scripts, hooks, sounds, products
  - Profile: User stats, JadeCoins wallet, analytics

### API Integration (Nov 28, 2025)
- **Frontend-Backend Connection**: Next.js proxy configured (`/api/*` → `localhost:8000`)
- **Workflows Configured**: 
  - JADE Backend: FastAPI on port 8000 (python3 api/main.py)
  - JADE Frontend: Next.js on port 5000 (npm run dev -p 5000)
- **Connected Endpoints**:
  - `/api/v2/wallet/{user_id}` → Profile Page (JadeCoins real-time balance)
  - `/api/v2/studio/process` → Studio Page (iPhone video camouflage motor)
  - `/api/v2/radar/feed` → Radar Page (viral trends and products)
- **API Helper**: Centralized API client in `lib/api.ts` with TypeScript types
- **Status**: Both workflows running, all integrations tested and working

### Navigation System Implemented (Nov 29, 2025)
- **Complete Navigation Overhaul**: Implemented full navigation system to replace onboarding-locked UI
- **MainApp Component**: Central app shell (`components/main-app.tsx`) with state-based page routing
- **Bottom Navigation Bar**: 6 functional buttons (Feed, Radar, Studio, Agent, Buscar, Perfil) with active state indicators
- **Pages Accessible**: All 6 main pages now accessible via navigation (Feed, Radar, Studio, AgentJade, Search, Profile)
- **Dev Mode**: Onboarding bypass implemented for immediate app access during development
- **Real Data Integration**: Radar Page now renders live API data when available, with graceful fallback to mock data
- **Status**: Navigation fully functional, all pages accessible and working

### OTTO SUPREME AURON-NATIVE v2.0 (Nov 29, 2025)
- **Complete Fusion**: OTTO ULTIMATE + AURON 48 Nucleos + LEON + JADE X + Reasoner + Monte Carlo
- **Architecture** (`api/auron/` modular structure):
  - `engine.py` - Main pipeline: Rewrite → Debate → HERA Check
  - `prompts.py` - OTTO SUPREME AURON-NATIVE prompt (1500+ lines of strategic intelligence)
  - `context.py` - Conversation memory and context extraction
  - `commands.py` - 20+ specialized commands with cost tracking
  - `strategies.py` - Strategy Router connecting all 4 engines
  - `signatures.py` - Cognitive Signatures meta-tracking system
- **OTTO SUPREME Identity** (Ω-OTTO / Omega Otto):
  - NOT a generic ChatGPT - an ENTITY with proprietary arsenal
  - Hierarchy: TRUTH > LOGIC > RESULT > EFFICIENCY > COST > COMFORT
  - Brutally honest, focused on RESULTS not pleasing
  - Deep diagnosis: identifies real pain, missing pieces, invisible errors
  - Client archetype detection: beginner, intermediate, advanced, skeptic, impulsive, paralytic
  - Emotional state adjustment: frustrated, anxious, excited, suspicious, lost, desperate
- **48 Cognitive Nuclei (7 Families)**:
  - 🔵 PERCEPTION (N01-N08): Intent, Sentiment, Context, Market, Audience, Channel, Budget, Urgency
  - 🟢 INTERPRETATION (N09-N16): Diagnoser, Opportunity, Objection, Competitor, Trend, Pain, Value, Risk
  - 🟡 MEMORY (N17-N22): Episodic, Semantic, Procedural, Pattern, Context, DNA
  - 🔴 REASONING (N23-N30): Logical, Creative, Strategic, Mathematical, Causal, Analogical, Counterfactual, Meta
  - 🟣 PREDICTION (N31-N36): Outcome, Behavior, Market, Virality, Risk, Opportunity
  - 🟠 EXECUTION (N37-N42): Strategy Selector, Content Generator, Response Crafter, Action Planner, Template Selector, Output Formatter
  - ⚪ FEEDBACK (N43-N48): Performance, Quality, Learning, Feedback, Calibration, Evolution
- **16 Processing Layers**: Genesis → Perception → Interpretation → Memory → Reasoning → Prediction → Strategy → Debate → Validation → HERA → Quality → Risk → Generation → Formatting → Delivery → Feedback
- **LEON Module (Deep Analysis)**: 5 Whys + Ishikawa, Stakeholder Mapping, Competitive Analysis, Hidden Leverage Detection
- **Reasoner + Simulation**:
  - Δ-REASONER: ROI, CAC/LTV, Break-even, Unit Economics
  - Θ-SIMULATOR: Best Case (P95), Expected (P50), Worst Case (P5)
  - MONTE CARLO: 10k simulations, VaR, Expected Shortfall
- **HERA SUPREME (7 Modules)**: Error Detector → Auto Corrector → Internal Audit → Panel Debate → Arbiter → Post Improver → DNA Updater
- **50+ Invisible Strategies**: Acquisition (14), Conversion (15), Retention (8), Growth (6), Content (4), Copy (4), Psychological (6)
- **20+ Commands**: /v, /a, /debate, /auditoria, /r, /3, /escalar, /blueprint, /p, /criar, /hard, /arsenal, /simular, /roi, /funil
- **18 Experts Debate (3 Chambers)**:
  - Chamber 1 CONSTRUCTION: Growth Strategist, 7-digit Copywriter, Product Engineer, Marketing Head, UX Researcher, Futurist
  - Chamber 2 VALIDATION: Data Scientist, CFO, VC, Behavioral Economist, Algorithm Expert, 8-digit Mentor
  - Chamber 3 DESTRUCTION: Behavioral Psychologist, Neuromarketing Expert, Devil's Advocate, Stoic, Cultural Anthropologist, Military Strategist
  - ARBITER: Ethos (25%), Logos (30%), Pathos (25%), Mythos (20%)
- **Status**: OTTO SUPREME AURON-NATIVE v2.0 fully operational with all features

### Debug Completo e Correções de UX
- **Nomenclatura Unificada**: Substituído "Sora Jack/Recriar/Replicar" por "Gerar Video (MiniMax)" em toda interface
- **Painel de ROI**: Adicionado painel com Views Total, Likes Total, Score Médio e Custo/Video nos resultados de busca
- **Métricas em Tempo Real**: Taxa de Engajamento e Potencial Viral calculados para cada vídeo encontrado
- **Chat OTTO Melhorado**: Quick Actions para perguntas frequentes, diferenciação entre mode=help e mode=create
- **Galeria com Resumo**: Header com estatísticas (Prontos/Gerando/Erros/Investido), mensagem clara quando vazia
- **Confirmação de Duas Etapas**: Todos os custos mostram preview antes de cobrar (padrão de proteção de custo)
- **Removido Modo Demo**: Sistema usa apenas dados reais do Apify, sem fallback para dados simulados

## External Dependencies
-   **OpenAI:** Integrated via Replit AI Integrations for AI chat functionalities (gpt-4o-mini).
-   **MiniMax:** Used for AI video generation.
-   **Replicate:** Utilized for various AI models, including live portrait animations.
-   **Apify:** Employed for web scraping, specifically TikTok data for market analysis.
-   **DeepSeek:** Integrated for advanced copy generation, viral hook creation, and prompt optimization (deepseek-chat).
-   **FFmpeg:** Essential for video processing tasks like hash busting and manipulation.
-   **Chart.js:** Used for data visualization, such as velocity visualization.