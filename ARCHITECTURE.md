# JADE Ω - Arquitetura Técnica

## 📐 Visão Geral da Arquitetura

O **JADE Ω - FINAL MONSOLE EDITION** é um sistema multi-núcleo orquestrado que combina Machine Learning, análise comercial, processamento ghost e inteligência emergente em uma arquitetura modular e escalável.

## 🧠 Núcleos do Sistema

### 1. Machine Learning Core (`ml_brain.py`)

**Responsabilidade**: Predição e aprendizado contínuo

**Componentes**:
- `MachineLearningCore`: Classe principal com Random Forest Classifier
- **Cold Start Heurístico**: Sistema funcional mesmo sem dados de treino
- **Auto-retreinamento**: Retreina automaticamente a cada 50 amostras
- **Persistência**: Salva/carrega modelos com joblib

**Fluxo de Cold Start**:
```
Input Features → Cold Start? → Sim → Heurística (regras) → Score
                              ↓ Não
                              ML Model → Predict → Score + Confidence
```

**Heurísticas de Cold Start**:
- Velocity > 10k: +0.3 score
- Velocity > 5k: +0.2 score
- Engagement > 10%: +0.2 score
- Source quality premium: +0.15 score

### 2. Commercial Engine (`commercial.py`)

**Responsabilidade**: Análise de mercado e arbitragem

**Componentes**:
- `TradeEngine`: Motor de análise comercial
- **SSR (Social Signal Recognition)**: Análise de velocidade viral
- **Integração Apify**: Scraping profissional de dados sociais
- **Multi-plataforma**: TikTok, Instagram, YouTube

**Métricas Analisadas**:
- Velocity (views/hora)
- Engagement Rate
- Trend Score
- Threshold Compliance

### 3. Ghost Engine (`ghost.py`)

**Responsabilidade**: Manipulação de metadata e stealth

**Componentes**:
- `GhostEngine`: Motor principal
- `MiniMaxWrapper`: Integração com MiniMax API
- **Hash Busting**: Alteração de hash sem mudança perceptível
- **Metadata Cleaning**: Remoção/preservação de metadados

**Técnicas de Hash Bust**:
1. Adição de comentários invisíveis
2. Ajuste de velocidade (speed factor)
3. Salt aleatório
4. SHA256 hashing

### 4. Emergent Intelligence (`emergent.py`)

**Responsabilidade**: Auto-correção e geração de código

**Componentes**:
- `JadeCoder`: Sistema de auto-correção
- **Auto-fix**: Correção automática de erros via LLM
- **Code Generation**: Geração de código sob demanda
- **Strategy Optimization**: Otimização emergente

**Processo de Auto-fix**:
```
Error → Context + Code → LLM Analysis → Diagnosis + Fixed Code + Explanation
```

### 5. Replicate Engine (`replicate_engine.py`)

**Responsabilidade**: Geração de mídia via Replicate

**Componentes**:
- `ReplicateEngine`: Wrapper da API Replicate
- **Live Portrait**: Animação de avatares
- **Async Polling**: Aguarda conclusão de predições
- **Timeout Handling**: Gerenciamento de timeouts

### 6. DeepSeek Engine (`deepseek_engine.py`)

**Responsabilidade**: Copywriting viral

**Componentes**:
- `DeepSeekEngine`: Motor de copy
- **Viral Hooks**: Geração de hooks de alta conversão
- **Script Generation**: Roteiros completos para vídeos
- **Platform-specific**: Otimizado por plataforma

## 🎭 Supra Orchestrator

**Arquivo**: `orchestrator.py`

**Responsabilidade**: Coordenação de todos os núcleos

### Funcionalidades Principais

#### 1. Execução de Estratégia Única
```python
result = await orchestrator.execute_strategy(name, config)
```

**Fluxo**:
1. Recebe estratégia e configuração
2. Roteia para núcleo apropriado baseado em `engine`
3. Executa ação específica
4. Adiciona análise ML se disponível
5. Registra no histórico
6. Retorna resultado

#### 2. Execução Paralela
```python
results = await orchestrator.execute_parallel(strategies)
```

**Implementação**:
- Usa `asyncio.gather()` para paralelismo real
- Executa todas as estratégias simultaneamente
- Coleta exceções com `return_exceptions=True`
- Processa resultados uniformemente

#### 3. Execução Sequencial
```python
results = await orchestrator.execute_sequential(strategies)
```

**Uso**: Para workflows com dependências entre estratégias

### Roteamento de Engines

| Engine | Núcleo | Métodos Principais |
|--------|--------|-------------------|
| `ghost` | GhostEngine | hash_bust, stealth_process |
| `commercial` | TradeEngine | analyze_viral_velocity, arbitrage_opportunity |
| `replicate` | ReplicateEngine | live_portrait, run_model |
| `deepseek` | DeepSeekEngine | viral_hook, script |
| `emergent` | JadeCoder | auto_fix, generate_code, optimize_strategy |

## 🌐 API FastAPI

**Arquivo**: `api/main.py`

### Endpoints Principais

#### Execução
- `POST /api/execute`: Executa estratégia única
- `POST /api/execute/multiple`: Executa múltiplas (paralelo/sequencial)

#### Administração
- `GET /api/strategies`: Lista estratégias
- `POST /api/admin/add_strategy`: Adiciona estratégia
- `DELETE /api/admin/delete_strategy/{name}`: Remove estratégia
- `POST /api/admin/update_file`: Atualiza YAML

#### Machine Learning
- `POST /api/ml/train`: Treina modelo com dados

#### Sistema
- `GET /api/health`: Status do sistema
- `GET /api/stats`: Estatísticas de execução
- `GET /`: Interface web

### Segurança

1. **Validação de Arquivos**: Apenas arquivos permitidos podem ser editados
2. **Validação YAML**: Verifica sintaxe antes de salvar
3. **CORS**: Configurável para ambientes específicos
4. **Exception Handling**: Tratamento robusto de erros

## 📊 Sistema de Estratégias

### Formato YAML

```yaml
strategies:
  strategy_name:
    engine: "nome_do_engine"
    action: "acao_especifica"  # ou model/prompt_type
    params:
      param1: value1
      param2: value2
```

### Estratégias Pré-configuradas

#### sora_jack
```yaml
engine: "ghost"
action: "hash_bust"
params:
  speed: 1.01
  metadata: "clean"
```

**Função**: Manipula hash de conteúdo para evitar detecção de duplicatas, útil para repostagem estratégica.

#### arbitrage_sniper
```yaml
engine: "commercial"
action: "analyze_viral_velocity"
params:
  source: "tiktok"
  min_velocity: 5000
```

**Função**: Analisa velocidade viral no TikTok, identifica conteúdo com potencial de arbitragem.

#### avatar_expert
```yaml
engine: "replicate"
model: "lucataco/live-portrait"
```

**Função**: Gera avatares animados usando Live Portrait da Replicate.

#### mythos_copy
```yaml
engine: "deepseek"
prompt_type: "viral_hook"
```

**Função**: Gera hooks virais otimizados para engajamento máximo.

## 🔄 Fluxo de Execução

### Execução Única

```
User Request
    ↓
FastAPI Endpoint (/api/execute)
    ↓
Load Strategy Config (YAML)
    ↓
SupraOrchestrator.execute_strategy()
    ↓
Route to Appropriate Engine
    ↓
Execute Engine-specific Action
    ↓
[Optional] ML Analysis
    ↓
Record in History
    ↓
Return Result
```

### Execução Paralela

```
User Request (multiple strategies)
    ↓
FastAPI Endpoint (/api/execute/multiple)
    ↓
Load All Strategy Configs
    ↓
SupraOrchestrator.execute_parallel()
    ↓
Create asyncio Tasks
    ↓
asyncio.gather(*tasks)
    ↓
    ├─→ Strategy 1 → Engine A → Result 1
    ├─→ Strategy 2 → Engine B → Result 2
    ├─→ Strategy 3 → Engine C → Result 3
    └─→ Strategy N → Engine X → Result N
    ↓
Aggregate Results
    ↓
Return All Results
```

## 🧪 Machine Learning Pipeline

### 1. Cold Start (Sem Modelo)
```
Features → Heuristic Rules → Score (0-1) → Recommendation
```

### 2. Com Modelo Treinado
```
Features → Feature Vector → Scaler → Model → Probability → Score + Confidence
```

### 3. Retreinamento
```
Execution → Outcome → Add Sample → 50 samples? → Yes → Retrain Model
                                                ↓ No
                                                Continue
```

## 🔌 Integrações Externas

### OpenAI API
- **Uso**: JadeCoder (auto-fix), DeepSeek (copywriting)
- **Modelos**: gpt-4.1-mini, gpt-4.1-nano
- **Configuração**: Via variável `OPENAI_API_KEY`

### Replicate API
- **Uso**: Geração de avatares e mídia
- **Modelos**: lucataco/live-portrait
- **Configuração**: Via variável `REPLICATE_API_TOKEN`

### Apify API
- **Uso**: Scraping de dados sociais
- **Atores**: TikTok Scraper, Instagram Scraper
- **Configuração**: Via variável `APIFY_API_TOKEN`

### MiniMax API (Opcional)
- **Uso**: Processamento stealth adicional
- **Configuração**: Via variável `MINIMAX_API_KEY`

## 📈 Performance

### Benchmarks (Ambiente de Teste)

| Operação | Tempo Médio | Throughput |
|----------|-------------|------------|
| Hash Bust | < 0.001s | ~10,000/s |
| Viral Analysis | < 0.001s | ~8,000/s |
| LLM Generation | ~1.4s | ~0.7/s |
| Replicate (mock) | < 0.001s | N/A |
| Execução Paralela (4x) | ~1.4s | ~2.8 strategies/s |

### Otimizações

1. **Async/Await**: Todas as operações são assíncronas
2. **Parallel Execution**: asyncio.gather para paralelismo
3. **Connection Pooling**: httpx.AsyncClient reutilizado
4. **Model Caching**: Modelos ML persistidos em disco

## 🛠️ Extensibilidade

### Adicionar Novo Engine

1. Criar arquivo `nuclei/my_engine.py`:
```python
class MyEngine:
    async def my_action(self, params):
        # Implementação
        return {"result": "data"}
    
    async def execute(self, action, params):
        if action == "my_action":
            return await self.my_action(params)
```

2. Importar no `orchestrator.py`:
```python
from .my_engine import MyEngine

class SupraOrchestrator:
    def __init__(self):
        self.my_engine = MyEngine()
```

3. Adicionar roteamento:
```python
elif engine == "my_engine":
    result = await self.my_engine.execute(action, params)
```

4. Criar estratégia no YAML:
```yaml
my_strategy:
  engine: "my_engine"
  action: "my_action"
  params: {}
```

### Adicionar Nova Action a Engine Existente

1. Implementar método na classe do engine
2. Adicionar roteamento no método `execute()`
3. Documentar no README

## 🔐 Segurança e Boas Práticas

### Variáveis de Ambiente
- Todas as credenciais via `.env`
- Nunca commitar `.env` (usar `.env.example`)
- Validação de presença de tokens

### Validação de Input
- Pydantic models para requests
- Validação YAML antes de salvar
- Whitelist de arquivos editáveis

### Error Handling
- Try/except em todas as operações críticas
- Auto-fix via JadeCoder quando possível
- Logging detalhado de erros

### Rate Limiting (Recomendado)
- Implementar rate limiting em produção
- Usar Redis para distributed rate limiting
- Configurar timeouts apropriados

## 📊 Monitoramento e Observabilidade

### Métricas Coletadas
- Total de execuções
- Taxa de sucesso
- Tempo médio de execução
- Histórico completo (últimas 10 execuções)

### Logs
- Stdout: Logs estruturados por núcleo
- Arquivo: `server.log` com output do Uvicorn
- Formato: `[NÚCLEO] Mensagem`

### Health Checks
- `/api/health`: Status de todos os núcleos
- Verificação de ML treinado
- Status operacional geral

## 🚀 Deployment

### Desenvolvimento Local
```bash
./run.sh
```

### Produção (Replit)
1. Configure `replit.nix` (já incluído)
2. Configure variáveis de ambiente no Secrets
3. Execute via `.replit` config

### Docker (Recomendado para Produção)
```dockerfile
FROM python:3.11-slim

WORKDIR /app

RUN apt-get update && apt-get install -y ffmpeg

COPY requirements.txt .
RUN pip install -r requirements.txt

COPY . .

CMD ["python", "api/main.py"]
```

## 🧪 Testes

### Teste Completo do Sistema
```bash
python3.11 test_system.py
```

**Valida**:
- Inicialização de todos os núcleos
- Carregamento de estratégias
- Execução individual de cada estratégia
- Execução paralela
- Estatísticas do sistema

### Teste de API
```bash
# Health check
curl http://localhost:8000/api/health

# Executar estratégia
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"strategy_name": "sora_jack"}'

# Estatísticas
curl http://localhost:8000/api/stats
```

## 🎯 Casos de Uso

### 1. Análise de Conteúdo Viral
```python
# Via API
POST /api/execute
{
  "strategy_name": "arbitrage_sniper",
  "params": {
    "source": "tiktok",
    "min_velocity": 10000
  }
}
```

### 2. Geração de Copy Viral
```python
POST /api/execute
{
  "strategy_name": "mythos_copy",
  "params": {
    "topic": "IA e Produtividade",
    "platform": "instagram"
  }
}
```

### 3. Pipeline Completo (Paralelo)
```python
POST /api/execute/multiple
{
  "strategy_names": [
    "arbitrage_sniper",  # Analisa viral
    "mythos_copy",       # Gera copy
    "sora_jack",         # Hash bust
    "avatar_expert"      # Gera avatar
  ],
  "parallel": true
}
```

## 🔮 Recursos Avançados

### Auto-fix de Erros
Quando uma estratégia falha, o JadeCoder automaticamente:
1. Captura erro e traceback
2. Envia para LLM com contexto
3. Recebe diagnóstico e código corrigido
4. Retorna sugestão de correção

### ML Adaptativo
O sistema aprende com execuções:
1. Cada execução gera features
2. Outcome é registrado
3. A cada 50 amostras, retreina
4. Modelo melhora continuamente

### Histórico Inteligente
- Mantém registro de todas as execuções
- Calcula métricas agregadas
- Permite análise de performance
- Base para otimizações futuras

## 🔧 Troubleshooting

### Erro: "Engine desconhecido"
- Verificar spelling do engine no YAML
- Engines válidos: ghost, commercial, replicate, deepseek, emergent

### Erro: "Estratégia não encontrada"
- Verificar nome da estratégia no YAML
- Usar endpoint `/api/strategies` para listar disponíveis

### ML não está treinado
- Normal no primeiro uso (usa Cold Start)
- Treinar com `/api/ml/train` ou aguardar 50 execuções

### API não responde
- Verificar se servidor está rodando: `ps aux | grep uvicorn`
- Verificar logs: `tail -f server.log`
- Verificar porta 8000: `netstat -tlnp | grep 8000`

## 📚 Referências Técnicas

- **FastAPI**: https://fastapi.tiangolo.com/
- **Scikit-learn**: https://scikit-learn.org/
- **Apify**: https://docs.apify.com/
- **Replicate**: https://replicate.com/docs
- **AsyncIO**: https://docs.python.org/3/library/asyncio.html

---

**Arquitetura projetada para escalabilidade, modularidade e performance máxima.**
