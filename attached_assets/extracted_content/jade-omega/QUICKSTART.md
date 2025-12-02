# JADE Ω - Guia de Início Rápido

## ⚡ Instalação em 3 Passos

### 1. Clone e Configure
```bash
cd jade-omega

# Copie o arquivo de exemplo
cp .env.example .env

# Edite com suas chaves (opcional para teste)
# nano .env
```

### 2. Execute o Sistema
```bash
# Opção A: Script automático
./run.sh

# Opção B: Manual
python3.11 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python3.11 api/main.py
```

### 3. Acesse a Interface
```
Interface Web: http://localhost:8000
Documentação API: http://localhost:8000/docs
```

## 🎮 Primeiros Passos

### Via Interface Web

1. Abra http://localhost:8000 no navegador
2. Veja o status do sistema e estratégias disponíveis
3. Clique em qualquer botão "Executar" para testar
4. Observe os resultados em tempo real

### Via API (curl)

```bash
# 1. Verificar status
curl http://localhost:8000/api/health

# 2. Listar estratégias
curl http://localhost:8000/api/strategies

# 3. Executar estratégia
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"strategy_name": "sora_jack"}'

# 4. Executar múltiplas em paralelo
curl -X POST http://localhost:8000/api/execute/multiple \
  -H "Content-Type: application/json" \
  -d '{
    "strategy_names": ["sora_jack", "arbitrage_sniper", "mythos_copy"],
    "parallel": true
  }'
```

### Via Python

```python
import requests

# Executar estratégia
response = requests.post(
    "http://localhost:8000/api/execute",
    json={"strategy_name": "arbitrage_sniper"}
)

result = response.json()
print(f"Velocity: {result['result']['velocity']}")
print(f"Recommendation: {result['result']['recommendation']}")
```

## 🎯 Estratégias Disponíveis

### 1. **sora_jack** (Ghost Engine)
**O que faz**: Manipula hash de conteúdo para evitar detecção de duplicatas

**Quando usar**: Repostagem estratégica, evitar bloqueios de conteúdo duplicado

**Exemplo**:
```bash
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{
    "strategy_name": "sora_jack",
    "params": {
      "content": "Meu conteúdo original",
      "speed": 1.02,
      "metadata": "clean"
    }
  }'
```

### 2. **arbitrage_sniper** (Commercial Engine)
**O que faz**: Analisa velocidade viral no TikTok

**Quando usar**: Identificar conteúdo em alta para arbitragem

**Exemplo**:
```bash
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{
    "strategy_name": "arbitrage_sniper",
    "params": {
      "source": "tiktok",
      "min_velocity": 8000
    }
  }'
```

### 3. **avatar_expert** (Replicate Engine)
**O que faz**: Gera avatares animados com Live Portrait

**Quando usar**: Criar avatares realistas para vídeos

**Exemplo**:
```bash
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{
    "strategy_name": "avatar_expert",
    "params": {
      "source_image": "url_da_imagem",
      "driving_video": "url_do_video"
    }
  }'
```

### 4. **mythos_copy** (DeepSeek Engine)
**O que faz**: Gera hooks virais otimizados

**Quando usar**: Criar copy de alta conversão para redes sociais

**Exemplo**:
```bash
curl -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{
    "strategy_name": "mythos_copy",
    "params": {
      "topic": "Inteligência Artificial",
      "style": "provocativo",
      "platform": "tiktok"
    }
  }'
```

## 🔧 Configuração de APIs (Opcional)

O sistema funciona em **modo mock** sem APIs configuradas. Para funcionalidade completa:

### OpenAI (para LLM)
```bash
export OPENAI_API_KEY="sk-..."
```

### Replicate (para avatares)
```bash
export REPLICATE_API_TOKEN="r8_..."
```

### Apify (para scraping)
```bash
export APIFY_API_TOKEN="apify_api_..."
```

## 📊 Adicionar Nova Estratégia

### Via API
```bash
curl -X POST "http://localhost:8000/api/admin/add_strategy?strategy_name=my_strategy" \
  -H "Content-Type: application/json" \
  -d '{
    "engine": "commercial",
    "action": "arbitrage_opportunity",
    "params": {
      "platforms": ["tiktok", "youtube", "instagram"]
    }
  }'
```

### Via YAML (Edição Manual)
```yaml
# Edite config/strategies.yaml
strategies:
  my_custom_strategy:
    engine: "ghost"
    action: "hash_bust"
    params:
      speed: 1.05
      metadata: "preserve"
```

Depois reinicie o servidor.

## 🧠 Treinar Machine Learning

```python
import requests

# Dados de treino (features + labels)
training_data = {
    "features": [
        [12000, 0.15, 0.9, 0.8, 0.3],  # Alta performance
        [3000, 0.04, 0.5, 0.3, 0.7],   # Baixa performance
        [8000, 0.10, 0.7, 0.6, 0.5],   # Média performance
        # ... adicione mais amostras
    ],
    "labels": [1, 0, 1]  # 1 = sucesso, 0 = falha
}

response = requests.post(
    "http://localhost:8000/api/ml/train",
    json=training_data
)

print(response.json())
# {"success": true, "samples": 3, "message": "Dados insuficientes"}
# Mínimo: 10 amostras
```

## 📈 Monitorar Performance

### Via Interface Web
- Acesse http://localhost:8000
- Veja estatísticas em tempo real
- Auto-refresh a cada 30s

### Via API
```bash
curl http://localhost:8000/api/stats
```

**Retorna**:
- Total de execuções
- Taxa de sucesso
- Tempo médio de execução
- Últimas 10 execuções

## 🚨 Troubleshooting Rápido

### Servidor não inicia
```bash
# Verificar se porta 8000 está livre
netstat -tlnp | grep 8000

# Matar processo se necessário
pkill -f "python.*api/main.py"

# Reiniciar
./run.sh
```

### Erro de importação
```bash
# Reinstalar dependências
source venv/bin/activate
pip install -r requirements.txt
```

### Estratégia não encontrada
```bash
# Listar estratégias disponíveis
curl http://localhost:8000/api/strategies
```

## 🎓 Próximos Passos

1. **Explore a Interface**: Teste cada estratégia manualmente
2. **Configure APIs**: Adicione chaves reais para funcionalidade completa
3. **Crie Estratégias**: Adicione suas próprias combinações
4. **Treine o ML**: Colete dados e treine o modelo
5. **Automatize**: Integre com seus workflows

## 💡 Dicas Pro

- Use execução paralela para processar múltiplas estratégias rapidamente
- O sistema funciona sem APIs (modo mock) para testes
- Monitore `/api/stats` para otimizar estratégias
- Use auto-fix quando encontrar erros
- O ML melhora com uso contínuo

---

**Pronto para começar! Execute `./run.sh` e acesse http://localhost:8000**
