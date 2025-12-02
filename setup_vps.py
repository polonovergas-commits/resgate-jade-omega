#!/usr/bin/env python3
"""
JADE X - Setup Automático VPS
Detecta tabelas do SQLite e configura sync automaticamente
"""

import sqlite3
import sys
import os

print("\n" + "="*50)
print("  🚀 JADE X - Setup VPS")
print("="*50 + "\n")

# 1. Pedir caminho do banco
db_path = input("📂 Caminho do banco SQLite (ex: scraping.db): ").strip()

if not os.path.exists(db_path):
    print(f"❌ Arquivo não encontrado: {db_path}")
    sys.exit(1)

print("✅ Banco encontrado!\n")

# 2. Conectar e listar tabelas
try:
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Listar todas as tabelas
    cursor.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
    tables = [row[0] for row in cursor.fetchall()]
    
    if not tables:
        print("❌ Nenhuma tabela encontrada no banco")
        sys.exit(1)
    
    print("📋 Tabelas encontradas no banco:")
    for i, table in enumerate(tables, 1):
        print(f"   {i}. {table}")
    
    print("\n" + "="*50)
    print("  Qual tabela tem os VÍDEOS VIRAIS?")
    print("="*50)
    
    video_table = None
    while True:
        choice = input("\nDigite o número da tabela (ou nome): ").strip()
        if choice.isdigit() and 1 <= int(choice) <= len(tables):
            video_table = tables[int(choice) - 1]
            break
        elif choice in tables:
            video_table = choice
            break
        else:
            print("❌ Opção inválida")
    
    # Mostrar colunas da tabela escolhida
    cursor.execute(f"PRAGMA table_info({video_table})")
    columns = [row[1] for row in cursor.fetchall()]
    
    print(f"\n✅ Tabela '{video_table}' selecionada")
    print(f"📊 Colunas disponíveis: {', '.join(columns)}\n")
    
    # Mapear campos
    print("="*50)
    print("  Mapeando campos (aperte Enter se não existir)")
    print("="*50 + "\n")
    
    field_map = {}
    required_fields = {
        "video_id": "ID do vídeo (TikTok/Instagram)",
        "url": "URL do vídeo",
        "views": "Visualizações",
        "likes": "Curtidas",
        "comments": "Comentários",
        "shares": "Compartilhamentos",
        "description": "Descrição/Caption",
        "author": "Nome do autor/criador",
        "thumbnail": "URL da thumbnail",
        "created_at": "Data de criação"
    }
    
    for jade_field, description in required_fields.items():
        suggestion = jade_field if jade_field in columns else ""
        user_input = input(f"{description} [{suggestion}]: ").strip()
        if user_input:
            field_map[jade_field] = user_input
        elif suggestion:
            field_map[jade_field] = suggestion
    
    conn.close()
    
    # 3. Pedir API Key
    print("\n" + "="*50)
    api_key = input("🔑 Escolha uma senha para sincronização: ").strip()
    
    if not api_key:
        print("❌ Senha não pode ser vazia")
        sys.exit(1)
    
    # 4. Gerar script configurado
    jade_url = "https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev"
    
    config = f'''#!/usr/bin/env python3
"""JADE X - VPS Sync (Auto-configurado)"""
import sqlite3
import requests
import time
from datetime import datetime

JADE_URL = "{jade_url}"
VPS_API_KEY = "{api_key}"
SQLITE_DB = "{db_path}"
VIDEO_TABLE = "{video_table}"
SYNC_INTERVAL = 300

FIELD_MAP = {field_map}

def get_last_sync_id():
    try:
        with open(".last_sync_videos.txt", "r") as f:
            return int(f.read().strip())
    except:
        return 0

def save_last_sync_id(last_id):
    with open(".last_sync_videos.txt", "w") as f:
        f.write(str(last_id))

def fetch_new_videos(last_id):
    conn = sqlite3.connect(SQLITE_DB)
    conn.row_factory = sqlite3.Row
    query = f"SELECT * FROM {{VIDEO_TABLE}} WHERE id > ? ORDER BY id LIMIT 100"
    rows = conn.execute(query, (last_id,)).fetchall()
    conn.close()
    
    videos = []
    for row in rows:
        video = {{"id": row["id"]}}
        for jade_field, db_field in FIELD_MAP.items():
            if db_field in row.keys():
                video[jade_field] = row[db_field]
        videos.append(video)
    
    return videos

def sync_to_jade():
    print(f"\\n🔄 Sync {{datetime.now().strftime('%H:%M:%S')}}")
    print("=" * 50)
    
    last_id = get_last_sync_id()
    new_videos = fetch_new_videos(last_id)
    
    if new_videos:
        print(f"✓ {{len(new_videos)}} vídeos novos")
        
        try:
            response = requests.post(
                f"{{JADE_URL}}/api/v2/vps/sync",
                json={{"videos": new_videos}},
                headers={{"X-API-Key": VPS_API_KEY}},
                timeout=30
            )
            
            if response.status_code == 200:
                max_id = max(v["id"] for v in new_videos)
                save_last_sync_id(max_id)
                print(f"✅ Sincronizado: {{response.json()}}")
            else:
                print(f"❌ Erro: {{response.status_code}} - {{response.text}}")
        except Exception as e:
            print(f"❌ Erro: {{e}}")
    else:
        print("⏸️  Nada para sincronizar")
    
    print("=" * 50)

if __name__ == "__main__":
    print("🚀 JADE X - VPS Sync")
    print(f"Backend: {{JADE_URL}}")
    print(f"Banco: {{SQLITE_DB}}")
    print(f"Tabela: {{VIDEO_TABLE}}")
    print("\\nPressione Ctrl+C para parar\\n")
    
    while True:
        try:
            sync_to_jade()
            time.sleep(SYNC_INTERVAL)
        except KeyboardInterrupt:
            print("\\n\\n👋 Sync parado")
            break
        except Exception as e:
            print(f"\\n⚠️  Erro: {{e}}")
            time.sleep(60)
'''
    
    with open("sync_to_jade.py", "w") as f:
        f.write(config)
    
    os.chmod("sync_to_jade.py", 0o755)
    
    print("\n" + "="*50)
    print("  ✅ CONFIGURADO COM SUCESSO!")
    print("="*50)
    print(f"\n🔑 ANOTE ESTA SENHA (vai precisar no Replit):")
    print(f"   {api_key}\n")
    print("▶️  Para testar:")
    print("   python3 sync_to_jade.py\n")
    print("="*50 + "\n")

except Exception as e:
    print(f"❌ Erro: {e}")
    sys.exit(1)
