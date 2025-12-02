"""
JADE X - Video Downloader
Download de vídeos do TikTok/Instagram/YouTube usando yt-dlp
"""

import os
import subprocess
import uuid
from pathlib import Path

DOWNLOAD_DIR = Path("data/downloads")
DOWNLOAD_DIR.mkdir(parents=True, exist_ok=True)

async def download_video(url: str, platform: str = "tiktok") -> dict:
    """
    Baixa vídeo de TikTok/Instagram/YouTube
    
    Args:
        url: URL do vídeo
        platform: tiktok, instagram, youtube
    
    Returns:
        dict com path do vídeo e metadata
    """
    
    video_id = str(uuid.uuid4())[:8]
    output_path = DOWNLOAD_DIR / f"{video_id}_%(title)s.%(ext)s"
    
    # Configuração yt-dlp
    cmd = [
        "yt-dlp",
        url,
        "-o", str(output_path),
        "--no-playlist",
        "--format", "best[ext=mp4]/best",
        "--merge-output-format", "mp4",
        "--quiet",
        "--no-warnings",
        "--print", "after_move:filepath"
    ]
    
    # Configurações específicas por plataforma
    if platform == "tiktok":
        cmd.extend([
            "--user-agent", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
        ])
    elif platform == "instagram":
        cmd.extend([
            "--cookies-from-browser", "chrome"  # se tiver cookies salvos
        ])
    
    try:
        # Executar download
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=120
        )
        
        if result.returncode != 0:
            return {
                "success": False,
                "error": "Falha no download",
                "details": result.stderr
            }
        
        # Pegar path do arquivo baixado
        downloaded_file = result.stdout.strip().split('\n')[-1]
        
        if not os.path.exists(downloaded_file):
            return {
                "success": False,
                "error": "Arquivo não encontrado após download"
            }
        
        # Obter metadata do vídeo
        file_size = os.path.getsize(downloaded_file)
        
        return {
            "success": True,
            "video_path": downloaded_file,
            "video_id": video_id,
            "size_mb": round(file_size / (1024 * 1024), 2),
            "platform": platform
        }
        
    except subprocess.TimeoutExpired:
        return {
            "success": False,
            "error": "Timeout no download (>2min)"
        }
    except Exception as e:
        return {
            "success": False,
            "error": str(e)
        }

async def get_video_info(url: str) -> dict:
    """
    Obtém informações do vídeo sem baixar
    """
    
    cmd = [
        "yt-dlp",
        url,
        "--dump-json",
        "--quiet",
        "--no-warnings"
    ]
    
    try:
        result = subprocess.run(
            cmd,
            capture_output=True,
            text=True,
            timeout=30
        )
        
        if result.returncode == 0:
            import json
            data = json.loads(result.stdout)
            return {
                "success": True,
                "title": data.get("title"),
                "duration": data.get("duration"),
                "thumbnail": data.get("thumbnail"),
                "uploader": data.get("uploader"),
                "views": data.get("view_count"),
                "likes": data.get("like_count")
            }
        else:
            return {"success": False, "error": "Não foi possível obter info"}
            
    except Exception as e:
        return {"success": False, "error": str(e)}
