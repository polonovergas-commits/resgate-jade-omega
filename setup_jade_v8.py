#!/usr/bin/env python3
"""
JADE X - Integração Automática com JADE V8
Conecta o scraper V8 ao backend JADE X
"""

import sqlite3
import requests
import time
import os
from datetime import datetime

print("\n" + "="*60)
print("  🚀 JADE X - Integração JADE V8")
print("="*60 + "\n")

# CONFIGURAÇÃO AUTOMÁTICA JADE V8
JADE_URL = "https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev"
SQLITE_DB = "jade_master.db"
SYNC_INTERVAL = 300  # 5 minutos

# Pedir API Key
api_key = input("🔑 Escolha uma senha para sincronização: ").strip()

if not api_key:
    print("❌ Senha não pode ser vazia")
    exit(1)

print("\n✅ Senha configurada!")

# Verificar se banco existe
if not os.path.exists(SQLITE_DB):
    print(f"❌ Banco {SQLITE_DB} não encontrado!")
    print("   Primeiro rode o JADE V8 scraper para criar o banco.")
    exit(1)

print(f"✅ Banco {SQLITE_DB} encontrado!\n")

# Configurar campos do JADE V8
FIELD_MAPS = {
    "videos": {
        "video_id": "video_id",
        "url": None,  # não tem no V8
        "views": "views",
        "likes": "likes",
        "comments": "comments",
        "shares": "shares",
        "description": "desc",
        "author": None,
        "thumbnail": None,
        "created_at": "timestamp",
        # Campos extras do V8
        "saves": "saves",
        "pais": "pais",
        "match_shopee": "match_shopee"
    },
    "shopee_live": {
        "produto_id": "item_id",
        "name": "nome",
        "price": "preco",
        "original_price": None,
        "sold": "vendidos_total",
        "url": "link",
        "image": None,
        "category": None,
        "created_at": "timestamp",
        # Campos extras
        "velocidade_venda": "velocidade_venda",
        "tem_cupom": "tem_cupom"
    }
}

def get_last_sync_id(table_name):
    """Lê último ID sincronizado"""
    try:
        with open(f".last_sync_{table_name}.txt", "r") as f:
            return int(f.read().strip())
    except:
        return 0

def save_last_sync_id(table_name, last_id):
    """Salva último ID sincronizado"""
    with open(f".last_sync_{table_name}.txt", "w") as f:
        f.write(str(last_id))

def fetch_new_data(table_name, field_map, last_id):
    """Busca novos dados do SQLite"""
    conn = sqlite3.connect(SQLITE_DB)
    conn.row_factory = sqlite3.Row
    
    query = f"SELECT rowid, * FROM {table_name} WHERE rowid > ? ORDER BY rowid LIMIT 100"
    rows = conn.execute(query, (last_id,)).fetchall()
    conn.close()
    
    results = []
    for row in rows:
        item = {"id": row["rowid"]}
        for jade_field, db_field in field_map.items():
            if db_field and db_field in row.keys():
                item[jade_field] = row[db_field]
        results.append(item)
    
    return results

def sync_to_jade():
    """Sincroniza todos os dados"""
    print(f"\n🔄 Sync {datetime.now().strftime('%H:%M:%S')}")
    print("=" * 60)
    
    payload = {}
    
    # Sincronizar VÍDEOS
    last_id = get_last_sync_id("videos")
    new_videos = fetch_new_data("videos", FIELD_MAPS["videos"], last_id)
    
    if new_videos:
        payload["videos"] = new_videos
        max_id = max(v["id"] for v in new_videos)
        save_last_sync_id("videos", max_id)
        print(f"✓ videos: {len(new_videos)} novos")
    else:
        print(f"- videos: 0 novos")
    
    # Sincronizar PRODUTOS SHOPEE
    last_id = get_last_sync_id("shopee_live")
    new_produtos = fetch_new_data("shopee_live", FIELD_MAPS["shopee_live"], last_id)
    
    if new_produtos:
        payload["produtos"] = new_produtos
        max_id = max(p["id"] for p in new_produtos)
        save_last_sync_id("shopee_live", max_id)
        print(f"✓ produtos: {len(new_produtos)} novos")
    else:
        print(f"- produtos: 0 novos")
    
    # Enviar para JADE X
    if payload:
        try:
            response = requests.post(
                f"{JADE_URL}/api/v2/vps/sync",
                json=payload,
                headers={"X-API-Key": api_key},
                timeout=30
            )
            
            if response.status_code == 200:
                result = response.json()
                print(f"\n✅ Sincronizado: {result}")
            else:
                print(f"\n❌ Erro: {response.status_code} - {response.text}")
        except Exception as e:
            print(f"\n❌ Erro de conexão: {e}")
    else:
        print("\n⏸️  Nada para sincronizar")
    
    print("=" * 60)

# Gerar script permanente
script_content = f'''#!/usr/bin/env python3
"""JADE X - Sync JADE V8 (Auto-gerado)"""
import sqlite3
import requests
import time
from datetime import datetime

JADE_URL = "{JADE_URL}"
VPS_API_KEY = "{api_key}"
SQLITE_DB = "{SQLITE_DB}"
SYNC_INTERVAL = {SYNC_INTERVAL}

FIELD_MAPS = {FIELD_MAPS}

def get_last_sync_id(table_name):
    try:
        with open(f".last_sync_{{table_name}}.txt", "r") as f:
            return int(f.read().strip())
    except:
        return 0

def save_last_sync_id(table_name, last_id):
    with open(f".last_sync_{{table_name}}.txt", "w") as f:
        f.write(str(last_id))

def fetch_new_data(table_name, field_map, last_id):
    conn = sqlite3.connect(SQLITE_DB)
    conn.row_factory = sqlite3.Row
    query = f"SELECT rowid, * FROM {{table_name}} WHERE rowid > ? ORDER BY rowid LIMIT 100"
    rows = conn.execute(query, (last_id,)).fetchall()
    conn.close()
    
    results = []
    for row in rows:
        item = {{"id": row["rowid"]}}
        for jade_field, db_field in field_map.items():
            if db_field and db_field in row.keys():
                item[jade_field] = row[db_field]
        results.append(item)
    return results

def sync_to_jade():
    print(f"\\n🔄 Sync {{datetime.now().strftime('%H:%M:%S')}}")
    print("=" * 60)
    
    payload = {{}}
    
    for table_name, field_map in FIELD_MAPS.items():
        last_id = get_last_sync_id(table_name)
        new_data = fetch_new_data(table_name, field_map, last_id)
        
        if new_data:
            key = "videos" if table_name == "videos" else "produtos"
            payload[key] = new_data
            max_id = max(d["id"] for d in new_data)
            save_last_sync_id(table_name, max_id)
            print(f"✓ {{table_name}}: {{len(new_data)}} novos")
        else:
            print(f"- {{table_name}}: 0 novos")
    
    if payload:
        try:
            response = requests.post(
                f"{{JADE_URL}}/api/v2/vps/sync",
                json=payload,
                headers={{"X-API-Key": VPS_API_KEY}},
                timeout=30
            )
            if response.status_code == 200:
                print(f"\\n✅ Sincronizado: {{response.json()}}")
            else:
                print(f"\\n❌ Erro: {{response.status_code}}")
        except Exception as e:
            print(f"\\n❌ Erro: {{e}}")
    else:
        print("\\n⏸️  Nada para sincronizar")
    print("=" * 60)

if __name__ == "__main__":
    print("🚀 JADE X - Sync JADE V8")
    print(f"Backend: {{JADE_URL}}")
    print(f"Banco: {{SQLITE_DB}}")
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

with open("sync_jade_v8.py", "w") as f:
    f.write(script_content)

os.chmod("sync_jade_v8.py", 0o755)

print("\n" + "="*60)
print("  ✅ INTEGRAÇÃO CONFIGURADA!")
print("="*60)
print(f"\n🔑 ANOTE ESTA SENHA (adicionar no Replit):")
print(f"   {api_key}\n")
print("📝 Script criado: sync_jade_v8.py")
print("\n▶️  Para testar AGORA:")
print("   python3 sync_jade_v8.py\n")
print("💡 Para rodar automático (cron cada 5min):")
print("   (crontab -l 2>/dev/null; echo '*/5 * * * * cd $(pwd) && python3 sync_jade_v8.py >> sync.log 2>&1') | crontab -\n")
print("="*60 + "\n")

# Fazer primeira sincronização
print("🎬 Fazendo primeira sincronização de teste...\n")
sync_to_jade()

print("\n✅ Tudo pronto! O JADE V8 agora alimenta o JADE X automaticamente!")
