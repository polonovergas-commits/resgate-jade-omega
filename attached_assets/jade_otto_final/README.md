# JADE X + OTTO SUPREME

Plataforma de inteligência viral com IA avançada.

## 🚀 Setup Rápido

```bash
# 1. Instalar dependências
pip install -r requirements.txt

# 2. Configurar .env
cp .env.example .env
# Editar .env com suas API keys

# 3. Rodar backend
uvicorn main:app --reload --port 8000

# 4. Rodar frontend (outro terminal)
streamlit run app.py
```

## 🎯 Engines

| Engine | Função |
|--------|--------|
| **OTTO Chat** | Assistente estratégico com comandos |
| **Kinetic** | Geração e processamento de vídeo |
| **Cognitive** | Copy, hooks, roteiros |
| **Commercial** | Trends, concorrência, produtos |
| **System** | Status e configurações |

## 💬 Comandos OTTO

```
/v [ideia]  → Valida ideia
/3 [tema]   → 3 estratégias
/p [nicho]  → 5 produtos
/clear      → Limpa histórico
```

## 📁 Estrutura

```
JADE_OTTO_FINAL/
├── main.py          ← API FastAPI
├── app.py           ← Frontend Streamlit
├── requirements.txt
├── .env.example
└── api/auron/
    ├── engine.py    ← OTTO Engine
    ├── strategies.py ← Roteador de strategies
    ├── commands.py  ← Comandos
    ├── prompts.py   ← Prompts
    └── context.py   ← Contexto
```
