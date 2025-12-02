# JADE Ω - FINAL MONSOLE EDITION

Sistema avançado de orquestração multi-núcleo com Machine Learning, análise comercial, processamento ghost e inteligência emergente.

## 🏗️ Arquitetura

```
jade-omega/
├── nuclei/                 # Núcleos do sistema
│   ├── ml_brain.py        # Machine Learning Core (Scikit-learn)
│   ├── commercial.py      # Trade Engine (Apify + SSR)
│   ├── ghost.py           # Ghost Engine (Hash Bust + MiniMax)
│   ├── emergent.py        # Jade Coder (Auto-fix)
│   ├── replicate_engine.py # Replicate Integration
│   ├── deepseek_engine.py  # DeepSeek Copywriting
│   └── orchestrator.py    # Supra Orchestrator
├── api/
│   └── main.py            # FastAPI Application
├── config/
│   ├── strategies.yaml    # Configuração de estratégias
│   └── __init__.py
├── templates/
│   └── index.html         # Interface Web
├── static/                # Arquivos estáticos
├── requirements.txt       # Dependências Python
└── replit.nix            # Configuração Nix
```

## 🚀 Instalação

```bash
# 1. Instalar dependências
pip3 install -r requirements.txt

# 2. Configurar variáveis de ambiente
cp .env.example .env
# Edite .env com suas chaves de API

# 3. Executar servidor
python3.11 api/main.py
```

## 📋 Estratégias Pré-configuradas

### 1. **sora_jack**
- **Engine**: Ghost
- **Action**: hash_bust
- **Função**: Manipulação de hash para evitar detecção de duplicatas

### 2. **arbitrage_sniper**
- **Engine**: Commercial
- **Action**: analyze_viral_velocity
- **Função**: Análise de velocidade viral no TikTok (SSR)

### 3. **avatar_expert**
- **Engine**: Replicate
- **Model**: lucataco/live-portrait
- **Função**: Geração de avatares animados

### 4. **mythos_copy**
- **Engine**: DeepSeek
- **Type**: viral_hook
- **Função**: Geração de copy viral

## 🔌 API Endpoints

### Execução
- `POST /api/execute` - Executa estratégia única
- `POST /api/execute/multiple` - Executa múltiplas estratégias (paralelo/sequencial)

### Administração
- `GET /api/strategies` - Lista estratégias
- `POST /api/admin/add_strategy` - Adiciona estratégia
- `DELETE /api/admin/delete_strategy/{name}` - Remove estratégia
- `POST /api/admin/update_file` - Atualiza arquivo de configuração

### Machine Learning
- `POST /api/ml/train` - Treina modelo ML

### Sistema
- `GET /api/health` - Status do sistema
- `GET /api/stats` - Estatísticas de execução

## 💡 Recursos Principais

### Machine Learning Core
- **Cold Start Heurístico**: Sistema funciona mesmo sem modelo treinado
- **Auto-retreinamento**: Retreina automaticamente a cada 50 amostras
- **Predição de Performance**: Analisa e recomenda estratégias

### Commercial Engine
- **SSR (Social Signal Recognition)**: Análise de velocidade viral
- **Arbitragem Multi-plataforma**: TikTok, Instagram, YouTube
- **Integração Apify**: Scraping profissional de dados sociais

### Ghost Engine
- **Hash Busting**: Evita detecção de duplicatas
- **Metadata Cleaning**: Limpeza de metadados
- **MiniMax Integration**: Processamento stealth

### Emergent Intelligence
- **Auto-fix**: Correção automática de erros via LLM
- **Code Generation**: Geração de código sob demanda
- **Strategy Optimization**: Otimização emergente de estratégias

### Supra Orchestrator
- **Execução Paralela**: asyncio.gather para performance máxima
- **Execução Sequencial**: Para workflows dependentes
- **Histórico Completo**: Tracking de todas as execuções

## 🎮 Uso via Interface Web

1. Acesse `http://localhost:8000`
2. Visualize status e estratégias disponíveis
3. Execute estratégias individuais ou todas em paralelo
4. Monitore resultados em tempo real

## 🎮 Uso via API

### Executar estratégia única:
```bash
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"strategy_name": "sora_jack"}'
```

### Executar múltiplas em paralelo:
```bash
curl -X POST http://localhost:8000/api/execute/multiple \
  -H "Content-Type: application/json" \
  -d '{
    "strategy_names": ["sora_jack", "arbitrage_sniper", "mythos_copy"],
    "parallel": true
  }'
```

### Adicionar nova estratégia:
```bash
curl -X POST "http://localhost:8000/api/admin/add_strategy?strategy_name=my_strategy" \
  -H "Content-Type: application/json" \
  -d '{
    "engine": "commercial",
    "action": "arbitrage_opportunity",
    "params": {"platforms": ["tiktok", "youtube"]}
  }'
```

## 🔧 Configuração Avançada

### Adicionar nova estratégia no YAML:

```yaml
strategies:
  my_custom_strategy:
    engine: "ghost"
    action: "hash_bust"
    params:
      speed: 1.05
      metadata: "preserve"
```

### Treinar modelo ML:

```python
import requests

training_data = {
    "features": [
        [8000, 0.12, 0.8, 0.7, 0.4],  # [velocity, engagement, quality, trend, competition]
        [3000, 0.05, 0.5, 0.3, 0.6],
        # ... mais amostras
    ],
    "labels": [1, 0]  # 1 = sucesso, 0 = falha
}

response = requests.post("http://localhost:8000/api/ml/train", json=training_data)
print(response.json())
```

## 🛡️ Segurança

- Variáveis de ambiente para credenciais sensíveis
- Validação de arquivos permitidos em rotas admin
- CORS configurável
- Validação de YAML antes de salvar

## 📊 Monitoramento

O sistema mantém histórico completo de execuções com:
- Tempo de execução
- Taxa de sucesso
- Resultados detalhados
- Timestamps

## 🔄 Manutenção

### Atualizar estratégias via API:
Use o endpoint `/api/admin/update_file` para modificar `config/strategies.yaml`

### Limpar histórico:
Reinicie o servidor para limpar histórico em memória

## 🎯 Próximos Passos

1. Configurar chaves de API no `.env`
2. Testar cada estratégia individualmente
3. Coletar dados para treinar o ML Core
4. Criar estratégias customizadas
5. Monitorar performance e otimizar

---

**Desenvolvido como CTO Sênior e Arquiteto de Software Python**
