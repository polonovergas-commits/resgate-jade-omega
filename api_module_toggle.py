from typing import Optional
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import os, uuid, time

app = FastAPI(title="JADE X Modules")

STATE = {
    "market_scan": True,
    "sora_jack": False,
    "agent_chat": True,
    "tutorials": True,
    "gallery": True,
}

class ToggleReq(BaseModel):
    module: str
    enable: bool

@app.get("/api/modules/status")
async def modules_status():
    return STATE

@app.post("/api/modules/toggle")
async def modules_toggle(req: ToggleReq):
    if req.module not in STATE:
        raise HTTPException(status_code=404, detail="Módulo desconhecido")
    STATE[req.module] = bool(req.enable)
    return {"module": req.module, "enabled": STATE[req.module]}

class SearchReq(BaseModel):
    q: str
    country: str = "BR"
    mode: str = "auto"

@app.post("/api/search_interactive")
async def search_interactive(body: SearchReq):
    q = body.q
    country = body.country
    if q.startswith("http"):
        description = f"Análise automática do conteúdo da URL fornecida ({country}). Resumo curto e tags."
    else:
        description = f"Prompt inicial para criação de vídeo com foco em '{q}' para {country} — 1 frase, 6 tags."
    estimated_cost_usd = round(max(0.01, len(description)/200 * 0.5),3)
    task_id = str(uuid.uuid4())
    return {
        "task_id": task_id,
        "preview": description,
        "tags": ["tag1","tag2"],
        "estimated_cost_usd": estimated_cost_usd,
        "status": "preview_ready"
    }

class KeywordReq(BaseModel):
    seed: str
    country: str = "BR"
    limit: int = 20

@app.post("/api/keyword_gen")
async def keyword_gen(req: KeywordReq):
    seed = req.seed
    country = req.country
    limit = min(50, max(5, req.limit))
    keywords = [f"{seed} {i} {country}" for i in range(1, limit+1)]
    return {"seed": seed, "country": country, "keywords": keywords}

@app.get("/api/videos")
async def videos_list():
    return {"videos": [
        {"id":"v1","title":"Hero sample","status":"ready","thumb":"/static/thumbs/v1.jpg"},
        {"id":"v2","title":"Teste 720->4K","status":"processing","progress":45}
    ]}

class ChatReq(BaseModel):
    message: str
    session_id: Optional[str] = None

@app.post("/api/agent/chat")
async def agent_chat(req: ChatReq):
    session = req.session_id or str(uuid.uuid4())
    reply = f"[AURON] Recebi: '{req.message[:200]}'. Estou analisando e retorno plano de ação curto."
    return {"session_id": session, "reply": reply}
