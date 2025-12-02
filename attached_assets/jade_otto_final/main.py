"""
JADE X + OTTO SUPREME — API Unificada
Adaptada para o frontend Streamlit
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import Optional, Dict, Any
import os
from dotenv import load_dotenv

load_dotenv()

from api.auron.engine import OttoSupremeEngine
from api.auron.strategies import StrategyRouter

app = FastAPI(title="JADE X + OTTO SUPREME")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Static files
app.mount("/static", StaticFiles(directory="static"), name="static")

# Engines
otto = OttoSupremeEngine()
strategies = StrategyRouter(otto)


# =============================================
# MODELOS
# =============================================

class ExecuteRequest(BaseModel):
    strategy: str
    params: Optional[Dict[str, Any]] = {}


class ChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = "default"


class CommandRequest(BaseModel):
    command: str
    args: Optional[str] = ""
    conversation_id: Optional[str] = "default"


# =============================================
# ROTAS PARA O FRONTEND STREAMLIT
# =============================================

@app.get("/")
async def root():
    return {
        "status": "JADE X + OTTO SUPREME ONLINE",
        "version": "2.0",
        "engines": ["kinetic", "cognitive", "commercial", "emergent"]
    }


@app.post("/api/execute")
async def execute_strategy(request: ExecuteRequest):
    """
    Rota principal do frontend Streamlit
    Roteia para as strategies corretas
    """
    try:
        result = await strategies.execute(
            strategy=request.strategy,
            params=request.params
        )
        return result
    except Exception as e:
        return {"status": "error", "message": str(e)}


@app.get("/api/health")
async def health():
    """Health check para o frontend"""
    return {
        "status": "healthy",
        "engines": {
            "kinetic": {"status": "online", "health": 95},
            "cognitive": {"status": "online", "health": 90},
            "commercial": {"status": "online", "health": 85},
            "emergent": {"status": "online", "health": 92}
        },
        "api_keys": {
            "openai": bool(os.getenv("OPENAI_API_KEY")),
            "deepseek": bool(os.getenv("DEEPSEEK_API_KEY")),
            "minimax": bool(os.getenv("MINIMAX_API_KEY"))
        }
    }


# =============================================
# ROTAS DO OTTO (CHAT DIRETO)
# =============================================

@app.post("/chat")
async def chat(request: ChatRequest):
    """Chat direto com OTTO"""
    try:
        result = await otto.chat(
            user_input=request.message,
            conversation_id=request.conversation_id
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.post("/command")
async def command(request: CommandRequest):
    """Comandos do OTTO"""
    try:
        result = await otto.execute_command(
            command=request.command,
            args=request.args,
            conversation_id=request.conversation_id
        )
        return result
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


# =============================================
# ROTAS ESPECÍFICAS POR ENGINE
# =============================================

@app.get("/api/engines/{engine_name}/status")
async def engine_status(engine_name: str):
    """Status de engine específica"""
    engines_data = {
        "kinetic": {"health": 95, "tasks_completed": 1247, "avg_time": "2.3s"},
        "cognitive": {"health": 90, "tasks_completed": 3891, "avg_time": "1.1s"},
        "commercial": {"health": 85, "tasks_completed": 892, "avg_time": "3.5s"},
        "emergent": {"health": 92, "tasks_completed": 156, "avg_time": "0.8s"}
    }

    if engine_name not in engines_data:
        raise HTTPException(status_code=404, detail="Engine not found")

    return {
        "engine": engine_name,
        "status": "online",
        **engines_data[engine_name]
    }


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
