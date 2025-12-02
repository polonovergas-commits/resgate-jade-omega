"""
Sistema automático para puxar dados do VPS
Não requer configuração manual do usuário
"""
import requests
import os
from vps_sync import vps_manager

def pull_from_vps():
    """
    Tenta puxar dados do VPS automaticamente
    Retorna (sucesso, mensagem, dados)
    """
    vps_api_key = os.getenv("VPS_API_KEY", "")
    
    if not vps_api_key:
        return False, "VPS_API_KEY não configurada nos Secrets", None
    
    vps_urls = [
        os.getenv("VPS_URL"),
        "http://localhost:3000",
        "http://127.0.0.1:3000",
    ]
    
    for vps_url in vps_urls:
        if not vps_url:
            continue
            
        try:
            print(f"🔄 Tentando conectar ao VPS: {vps_url}")
            
            response = requests.get(
                f"{vps_url}/api/export",
                headers={"X-API-KEY": vps_api_key},
                timeout=10
            )
            
            if response.status_code == 200:
                data = response.json()
                
                videos = data.get("videos", [])
                produtos = data.get("produtos", [])
                oportunidades = data.get("oportunidades", [])
                
                if videos:
                    vps_manager.insert_videos(videos)
                if produtos:
                    vps_manager.insert_produtos(produtos)
                if oportunidades:
                    vps_manager.insert_oportunidades(oportunidades)
                
                msg = f"✅ Sync OK: {len(videos)} vídeos, {len(produtos)} produtos"
                print(msg)
                return True, msg, {"videos": len(videos), "produtos": len(produtos)}
                
        except Exception as e:
            print(f"❌ Erro ao conectar {vps_url}: {e}")
            continue
    
    return False, "Não foi possível conectar ao VPS. Configure VPS_URL nos Secrets", None


def auto_pull_on_startup():
    """Tenta fazer pull automático na inicialização"""
    try:
        stats = vps_manager.get_stats()
        
        if stats['videos'] == 0 and stats['produtos'] == 0:
            print("🔄 Banco vazio - tentando puxar dados do VPS automaticamente...")
            sucesso, msg, dados = pull_from_vps()
            if sucesso:
                print(f"✅ {msg}")
            else:
                print(f"⚠️ {msg}")
    except Exception as e:
        print(f"⚠️ Erro no auto-pull: {e}")
