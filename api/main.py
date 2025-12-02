import uvicorn
import os
import shutil
import zipfile
import subprocess
import uuid
import random
import asyncio
import sys
from pathlib import Path
from fastapi import FastAPI, UploadFile, File, HTTPException, Header, Depends
from fastapi.responses import HTMLResponse, RedirectResponse
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional, List
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))
from auron import auron
from auron.strategies import StrategyRouter
from auron.signatures import signature_manager
from brightdata_scanner import get_usage_stats, scan_url, scan_google_trends, scan_tiktok_discover
from vps_sync import vps_manager
from video_downloader import download_video, get_video_info
from auto_vps_pull import pull_from_vps, auto_pull_on_startup

strategy_router = StrategyRouter(auron)

auto_pull_on_startup()

# --- 1. CONFIGURAÇÃO ---
TEMP_DIR = "data/temp_processing"
os.makedirs(TEMP_DIR, exist_ok=True)
os.makedirs("data/users", exist_ok=True)

# --- 2. LISTA DE DISPOSITIVOS ---
DEVICE_PROFILES = [{
    "model": "iPhone 15 Pro Max",
    "sw": "17.5.1"
}, {
    "model": "iPhone 15 Pro",
    "sw": "17.4.1"
}, {
    "model": "iPhone 14 Pro Max",
    "sw": "16.6.1"
}, {
    "model": "iPhone 13 Pro",
    "sw": "15.5"
}]


# --- 3. MOTOR DE VÍDEO (IPHONE) ---
async def process_video_upload(input_path: str) -> str:
    if not os.path.exists(input_path): return ""
    filename = os.path.basename(input_path)

    # Sorteio do iPhone
    device = random.choice(DEVICE_PROFILES)
    output_filename = f"IMG_{random.randint(1000,9999)}.MOV"
    output_path = os.path.join(TEMP_DIR, output_filename)
    gamma = random.uniform(0.99, 1.01)

    print(f"⚙️  Camuflando como: {device['model']}")

    command = [
        'ffmpeg', '-i', input_path, '-vf',
        f"eq=gamma={gamma}:saturation=1.02,unsharp=3:3:0.5:3:3:0.0", '-af',
        "loudnorm=I=-16:TP=-1.5:LRA=11", '-c:v', 'libx264', '-preset',
        'medium', '-crf', '19', '-c:a', 'aac', '-b:a', '192k', '-map_metadata',
        '-1', '-metadata', 'make=Apple', '-metadata',
        f'model={device["model"]}', '-metadata', f'software={device["sw"]}',
        output_path, '-y'
    ]

    try:
        proc = await asyncio.create_subprocess_exec(
            *command,
            stdout=asyncio.subprocess.DEVNULL,
            stderr=asyncio.subprocess.DEVNULL)
        await proc.communicate()
        return output_path if proc.returncode == 0 else ""
    except:
        return ""


# --- 4. CLASSES AUXILIARES ---
class WalletManager:

    def __init__(self, u):
        pass

    def check_balance(self):
        return 50

    def spend(self, a):
        return True


class RadarFusion:

    async def scan(self, m, n):
        return [{"id": "1", "title": "Viral #1", "views": 150000}]


# --- 5. API ---
app = FastAPI(title="JADE OS Fusion+")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
radar = RadarFusion()

# --- 6. INSTALADOR WEB ---
INSTALLER_HTML = """
<!DOCTYPE html><html lang="pt"><head><meta charset="UTF-8"><title>Instalador JADE OS</title>
<style>body{background:#050505;color:#00FF99;font-family:monospace;display:flex;flex-direction:column;align-items:center;justify-content:center;height:100vh;margin:0}.box{border:2px solid #00FF99;padding:40px;border-radius:10px;text-align:center}button{background:#00FF99;color:black;border:none;padding:15px 30px;font-weight:bold;cursor:pointer;margin-top:20px}input{margin-top:10px;color:white}</style></head>
<body><div class="box"><h1>⚠️ JADE OS: INSTALAÇÃO</h1><p>Motor iPhone: <b>ATIVO</b></p>
<form action="/upload_site" method="post" enctype="multipart/form-data">
<label>Selecione o ZIP do site:</label><br><input type="file" name="file" accept=".zip" required><br>
<button type="submit">🚀 INSTALAR SISTEMA</button></form></div></body></html>
"""


@app.get("/", response_class=HTMLResponse)
async def serve_frontend():
    if os.path.exists("templates/index.html"):
        with open("templates/index.html", "r") as f:
            return f.read()
    for root, dirs, files in os.walk("templates"):
        if "index.html" in files:
            with open(os.path.join(root, "index.html"), "r") as f:
                return f.read()
    return INSTALLER_HTML


@app.post("/upload_site")
async def upload_site(file: UploadFile = File(...)):
    with open("site.zip", "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)
    if os.path.exists("templates"): shutil.rmtree("templates")
    os.makedirs("templates", exist_ok=True)
    with zipfile.ZipFile("site.zip", 'r') as zip_ref:
        zip_ref.extractall("templates/")
    return RedirectResponse("/", status_code=303)


class StudioRequest(BaseModel):
    user_id: str
    video_path: str


@app.post("/api/v2/studio/process")
async def studio_process(req: StudioRequest):
    if not os.path.exists(req.video_path):
        with open(req.video_path, 'wb') as f:
            f.write(b'simulacao')
    clean = await process_video_upload(req.video_path) or "erro.mov"
    return {
        "status": "success",
        "output": clean,
        "meta": "iPhone Random",
        "cost": 3
    }


@app.get("/api/v2/radar/feed")
async def radar_feed(mode: str, niche: str = "general"):
    return {"data": await radar.scan(mode, niche)}


@app.get("/api/v2/wallet/{user_id}")
async def wallet(user_id: str):
    return {"balance": 50}


# --- 7. OTTO ENDPOINTS ---
class AuronRefineRequest(BaseModel):
    user_input: str
    mode: Optional[str] = "general"


class AuronChatRequest(BaseModel):
    message: str
    conversation_id: Optional[str] = "default"
    mode: Optional[str] = "help"
    use_refinement: Optional[bool] = True


class AuronCommandRequest(BaseModel):
    command: str
    args: str
    conversation_id: Optional[str] = "default"


@app.post("/api/v2/auron/refine")
async def auron_refine(req: AuronRefineRequest):
    """Refina prompts usando DeepSeek - modo debate/rewrite"""
    result = await auron.refine_prompt(req.user_input, req.mode or "general")
    return {"success": True, "data": result}


@app.post("/api/v2/auron/chat")
async def auron_chat(req: AuronChatRequest):
    """Chat conversacional com OTTO (OpenAI + DeepSeek refinement)"""
    result = await auron.chat_with_auron(req.message, req.conversation_id,
                                         req.mode, req.use_refinement)
    return {"success": True, "data": result}


@app.post("/api/v2/auron/command")
async def auron_command(req: AuronCommandRequest):
    """Executa comandos especiais: /debate, /rewrite, /create, /help"""
    result = await auron.execute_command(req.command, req.args,
                                         req.conversation_id or "default")
    return {"success": True, "data": result}


# --- 8. BRIGHTDATA SCANNER ENDPOINTS ---
@app.get("/api/v2/scanner/status")
async def scanner_status():
    """Retorna status de uso do BrightData Scanner"""
    return {"success": True, "data": get_usage_stats()}


class ScanUrlRequest(BaseModel):
    url: str
    wait_time: Optional[int] = 2000


@app.post("/api/v2/scanner/url")
async def scanner_url(req: ScanUrlRequest):
    """Escaneia uma URL específica via BrightData"""
    result = await scan_url(req.url, req.wait_time or 2000)
    return {"success": True, "data": result}


@app.get("/api/v2/scanner/trends/{country}")
async def scanner_trends(country: str = "BR"):
    """Escaneia Google Trends do país"""
    result = await scan_google_trends(country)
    return {"success": True, "data": result}


@app.get("/api/v2/scanner/tiktok")
async def scanner_tiktok():
    """Escaneia TikTok Discover para tendências"""
    result = await scan_tiktok_discover()
    return {"success": True, "data": result}


# --- 9. STRATEGY ROUTER ENDPOINTS ---
class StrategyRequest(BaseModel):
    strategy: str
    params: dict = {}


@app.post("/api/execute")
async def execute_strategy(req: StrategyRequest):
    """Executa strategy via router (Kinetic, Cognitive, Commercial, Emergent)"""
    result = await strategy_router.execute(req.strategy, req.params)
    return result


@app.get("/api/health")
async def api_health():
    """Health check com status de engines e assinaturas"""
    result = await strategy_router.execute("system_health", {})
    data = result.get("data", {})

    return {
        "status": "online",
        "engines": data.get("engines", {}),
        "api_keys": {
            "openai": bool(os.getenv("OPENAI_API_KEY")),
            "deepseek": bool(os.getenv("DEEPSEEK_API_KEY"))
        },
        "cognitive_signatures": data.get("cognitive_signatures", {})
    }


# --- 10. CHAT SIMPLES (STREAMLIT) ---
class SimpleChatRequest(BaseModel):
    message: str


class SimpleCommandRequest(BaseModel):
    command: str
    args: str = ""


@app.post("/chat")
async def simple_chat(req: SimpleChatRequest):
    """Chat simples para Streamlit"""
    result = await auron.chat(req.message, "streamlit_session")
    return {"response": result.get("response", "")}


@app.post("/command")
async def simple_command(req: SimpleCommandRequest):
    """Comando simples para Streamlit"""
    result = await auron.execute_command(req.command, req.args,
                                         "streamlit_session")
    return {"response": result.get("response", "")}


# --- 11. ASSINATURAS COGNITIVAS ---
@app.get("/api/v2/signatures/stats")
async def signatures_stats():
    """Estatísticas das assinaturas cognitivas"""
    return {"success": True, "data": signature_manager.get_stats()}


@app.get("/api/v2/signatures/recent")
async def signatures_recent(limit: int = 10):
    """Assinaturas recentes"""
    return {"success": True, "data": signature_manager.get_recent(limit)}


# --- 12. VPS ENDPOINTS ---
VPS_API_KEY = os.getenv("VPS_API_KEY", "change_this_key_123")


async def verify_vps_key(x_api_key: str = Header(None)):
    if not x_api_key or x_api_key != VPS_API_KEY:
        raise HTTPException(status_code=401, detail="API Key inválida")
    return x_api_key


class VPSBatch(BaseModel):
    videos: Optional[List[dict]] = None
    produtos: Optional[List[dict]] = None
    oportunidades: Optional[List[dict]] = None


@app.post("/api/v2/vps/sync")
async def vps_sync(batch: VPSBatch, api_key: str = Depends(verify_vps_key)):
    """Recebe dados da VPS"""
    result = {"videos": 0, "produtos": 0, "oportunidades": 0}

    if batch.videos:
        result["videos"] = vps_manager.insert_videos(batch.videos)
    if batch.produtos:
        result["produtos"] = vps_manager.insert_produtos(batch.produtos)
    if batch.oportunidades:
        result["oportunidades"] = vps_manager.insert_oportunidades(
            batch.oportunidades)

    return {"success": True, "synced": result}


@app.get("/api/v2/vps/videos")
async def vps_get_videos(limit: int = 50):
    return {"success": True, "data": vps_manager.get_videos(limit)}


@app.get("/api/v2/vps/produtos")
async def vps_get_produtos(limit: int = 50):
    return {"success": True, "data": vps_manager.get_produtos(limit)}


@app.get("/api/v2/vps/oportunidades")
async def vps_get_oportunidades(limit: int = 50):
    return {"success": True, "data": vps_manager.get_oportunidades(limit)}


@app.get("/api/v2/vps/stats")
async def vps_get_stats():
    return {"success": True, "data": vps_manager.get_stats()}


@app.post("/api/v2/vps/pull")
async def vps_manual_pull():
    """Endpoint para puxar dados do VPS manualmente"""
    sucesso, msg, dados = pull_from_vps()
    return {"success": sucesso, "message": msg, "data": dados}


@app.get("/api/download/sync_to_jade.py")
async def download_sync_script():
    """Download do script de sync para VPS"""
    from fastapi.responses import FileResponse
    script_path = Path(__file__).parent.parent / "sync_to_jade.py"
    if script_path.exists():
        return FileResponse(script_path,
                            filename="sync_to_jade.py",
                            media_type="text/plain")
    raise HTTPException(status_code=404, detail="Script não encontrado")


@app.get("/api/download/install_vps.sh")
async def download_install_script():
    """Download do instalador automático para VPS"""
    from fastapi.responses import FileResponse
    script_path = Path(__file__).parent.parent / "install_vps.sh"
    if script_path.exists():
        return FileResponse(script_path,
                            filename="install_vps.sh",
                            media_type="text/plain")
    raise HTTPException(status_code=404, detail="Instalador não encontrado")


@app.get("/api/download/setup_vps.py")
async def download_setup_script():
    """Download do setup inteligente para VPS"""
    from fastapi.responses import FileResponse
    script_path = Path(__file__).parent.parent / "setup_vps.py"
    if script_path.exists():
        return FileResponse(script_path,
                            filename="setup_vps.py",
                            media_type="text/plain")
    raise HTTPException(status_code=404, detail="Setup não encontrado")


@app.get("/api/download/setup_jade_v8.py")
async def download_jade_v8_setup():
    """Download do setup para integração JADE V8"""
    from fastapi.responses import FileResponse
    script_path = Path(__file__).parent.parent / "setup_jade_v8.py"
    if script_path.exists():
        return FileResponse(script_path,
                            filename="setup_jade_v8.py",
                            media_type="text/plain")
    raise HTTPException(status_code=404, detail="Setup JADE V8 não encontrado")


@app.get("/api/download/jade_v8_improved.py")
async def download_jade_v8_improved():
    """Download do scraper JADE V8 melhorado"""
    from fastapi.responses import FileResponse
    script_path = Path(__file__).parent.parent / "jade_v8_improved.py"
    if script_path.exists():
        return FileResponse(script_path,
                            filename="jade_v8_improved.py",
                            media_type="text/plain")
    raise HTTPException(status_code=404,
                        detail="Scraper melhorado não encontrado")


@app.get("/api/download/jade_v8_final.py")
async def download_jade_v8_final():
    """Download do scraper JADE V8 FINAL com seletores 2025"""
    from fastapi.responses import FileResponse
    script_path = Path(__file__).parent.parent / "jade_v8_final.py"
    if script_path.exists():
        return FileResponse(script_path,
                            filename="jade_v8_final.py",
                            media_type="text/plain")
    raise HTTPException(status_code=404, detail="Scraper final não encontrado")


# --- 13. VIDEO DOWNLOAD ENDPOINTS ---
class VideoDownloadRequest(BaseModel):
    url: str
    platform: Optional[str] = "tiktok"


@app.post("/api/v2/videos/download")
async def video_download(req: VideoDownloadRequest):
    """Baixa vídeo do TikTok/Instagram/YouTube"""
    result = await download_video(req.url, req.platform)
    return {"success": result.get("success", False), "data": result}


@app.post("/api/v2/videos/info")
async def video_info(req: VideoDownloadRequest):
    """Obtém informações do vídeo sem baixar"""
    result = await get_video_info(req.url)
    return {"success": result.get("success", False), "data": result}


if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)
