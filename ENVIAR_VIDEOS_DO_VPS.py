#!/usr/bin/env python3
"""
🚀 SCRIPT SUPER SIMPLES - ENVIAR SEUS 320 VÍDEOS PARA O JADE X

COMO USAR:
1. Copie este arquivo para o seu VPS (onde está rodando JADE V8)
2. Execute: python3 ENVIAR_VIDEOS_DO_VPS.py
3. Pronto! Os vídeos vão aparecer no dashboard

IMPORTANTE:
- Este script vai procurar automaticamente seus vídeos
- Não precisa configurar nada manualmente
- Funciona com TikTok e Shopee
"""

import requests
import json
import sqlite3
import os

# URL do JADE X no Replit
JADE_X_URL = "https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev"

# Chave de API (vai pedir automaticamente)
VPS_API_KEY = None

def encontrar_banco_dados():
    """Encontra automaticamente o banco de dados do JADE V8"""
    locais_possiveis = [
        "data/jade_vps.db",
        "jade_vps.db",
        "../data/jade_vps.db",
        "../../data/jade_vps.db",
    ]
    
    for local in locais_possiveis:
        if os.path.exists(local):
            print(f"✅ Banco encontrado: {local}")
            return local
    
    print("❌ Banco de dados não encontrado!")
    print("   Por favor, execute este script na pasta do JADE V8")
    return None

def pegar_videos_do_banco(db_path):
    """Pega todos os vídeos do banco"""
    conn = sqlite3.connect(db_path)
    conn.row_factory = sqlite3.Row
    
    videos = []
    produtos = []
    
    try:
        # Pegar vídeos
        rows = conn.execute("SELECT * FROM videos LIMIT 500").fetchall()
        for row in rows:
            videos.append(dict(row))
        
        print(f"📹 Encontrados: {len(videos)} vídeos")
        
        # Pegar produtos (se existir tabela)
        try:
            rows = conn.execute("SELECT * FROM produtos LIMIT 500").fetchall()
            for row in rows:
                produtos.append(dict(row))
            print(f"📦 Encontrados: {len(produtos)} produtos")
        except:
            pass
            
    finally:
        conn.close()
    
    return videos, produtos

def enviar_para_jade_x(videos, produtos):
    """Envia os dados para o JADE X"""
    global VPS_API_KEY
    
    if not VPS_API_KEY:
        print("\n🔑 CHAVE DE API NECESSÁRIA")
        print("=" * 60)
        print("1. No Replit, clique em 'Secrets' (🔒 no menu)")
        print("2. Copie o valor de: VPS_API_KEY")
        print("3. Cole aqui:")
        VPS_API_KEY = input(">>> ").strip()
        print()
    
    dados = {
        "videos": videos,
        "produtos": produtos,
        "oportunidades": []
    }
    
    print(f"🚀 Enviando {len(videos)} vídeos e {len(produtos)} produtos...")
    
    try:
        response = requests.post(
            f"{JADE_X_URL}/api/v2/vps/sync",
            json=dados,
            headers={"X-API-KEY": VPS_API_KEY},
            timeout=60
        )
        
        if response.status_code == 200:
            print("\n✅ SUCESSO!")
            print("=" * 60)
            print(f"✅ {len(videos)} vídeos enviados")
            print(f"✅ {len(produtos)} produtos enviados")
            print("\n🌐 Veja seus dados em:")
            print(f"   {JADE_X_URL}")
            return True
        elif response.status_code == 401:
            print("\n❌ ERRO: Chave de API incorreta!")
            print("   Por favor, copie o valor EXATO dos Secrets do Replit")
            return False
        else:
            print(f"\n❌ ERRO {response.status_code}: {response.text}")
            return False
            
    except Exception as e:
        print(f"\n❌ ERRO de conexão: {e}")
        return False

def main():
    print("=" * 60)
    print("  🚀 ENVIAR VÍDEOS DO VPS PARA JADE X")
    print("=" * 60)
    print()
    
    # 1. Encontrar banco
    db_path = encontrar_banco_dados()
    if not db_path:
        return
    
    # 2. Pegar vídeos
    videos, produtos = pegar_videos_do_banco(db_path)
    
    if not videos and not produtos:
        print("\n⚠️  Nenhum dado encontrado no banco!")
        return
    
    # 3. Enviar
    enviar_para_jade_x(videos, produtos)

if __name__ == "__main__":
    main()
