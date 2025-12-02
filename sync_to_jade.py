#!/usr/bin/env python3
"""
JADE X - VPS Sync Script
Sincroniza dados do SQLite da VPS para o backend JADE
"""

import sqlite3
import requests
import time
import json
from datetime import datetime

# ========== CONFIGURAÇÃO ==========
JADE_URL = "https://sua-url-replit.replit.dev"  # MUDE AQUI
VPS_API_KEY = "change_this_key_123"  # MUDE AQUI (mesma chave do backend)
SQLITE_DB = "scraping.db"  # Path do seu banco SQLite
SYNC_INTERVAL = 300  # 5 minutos

# Mapeamento de tabelas (ajuste conforme seu banco)
TABLE_CONFIG = {
    "videos": {
        "table": "videos",  # nome da tabela no seu SQLite
        "id_field": "id",
        "fields": {
            "video_id": "video_id",
            "url": "url",
            "views": "views",
            "likes": "likes",
            "comments": "comments",
            "shares": "shares",
            "description": "description",
            "author": "author",
            "thumbnail": "thumbnail",
            "created_at": "created_at"
        }
    },
    "produtos": {
        "table": "produtos",
        "id_field": "id",
        "fields": {
            "produto_id": "produto_id",
            "name": "name",
            "price": "price",
            "original_price": "original_price",
            "sold": "sold",
            "url": "url",
            "image": "image",
            "category": "category",
            "created_at": "created_at"
        }
    },
    "oportunidades": {
        "table": "oportunidades",
        "id_field": "id",
        "fields": {
            "video_id": "video_id",
            "produto_id": "produto_id",
            "score": "score",
            "recommendation": "recommendation",
            "created_at": "created_at"
        }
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

def fetch_new_data(table_config, last_id):
    """Busca novos dados do SQLite"""
    conn = sqlite3.connect(SQLITE_DB)
    conn.row_factory = sqlite3.Row
    
    table_name = table_config["table"]
    id_field = table_config["id_field"]
    
    query = f"SELECT * FROM {table_name} WHERE {id_field} > ? ORDER BY {id_field}"
    rows = conn.execute(query, (last_id,)).fetchall()
    conn.close()
    
    # Mapeia campos
    results = []
    for row in rows:
        item = {}
        for jade_field, db_field in table_config["fields"].items():
            item[jade_field] = row[db_field] if db_field in row.keys() else None
        results.append(item)
    
    return results

def sync_to_jade():
    """Sincroniza todos os dados"""
    print(f"\n🔄 Sync {datetime.now().strftime('%H:%M:%S')}")
    print("=" * 50)
    
    payload = {}
    
    for data_type, config in TABLE_CONFIG.items():
        last_id = get_last_sync_id(data_type)
        new_data = fetch_new_data(config, last_id)
        
        if new_data:
            payload[data_type] = new_data
            max_id = max(int(item.get(config["fields"][config["id_field"]], 0)) for item in new_data)
            save_last_sync_id(data_type, max_id)
            print(f"✓ {data_type}: {len(new_data)} novos")
        else:
            print(f"- {data_type}: 0 novos")
    
    if payload:
        try:
            response = requests.post(
                f"{JADE_URL}/api/v2/vps/sync",
                json=payload,
                headers={"X-API-Key": VPS_API_KEY},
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
    
    print("=" * 50)

if __name__ == "__main__":
    print("🚀 JADE X - VPS Sync")
    print(f"Backend: {JADE_URL}")
    print(f"Banco: {SQLITE_DB}")
    print(f"Intervalo: {SYNC_INTERVAL}s")
    print("\nPressione Ctrl+C para parar\n")
    
    while True:
        try:
            sync_to_jade()
            time.sleep(SYNC_INTERVAL)
        except KeyboardInterrupt:
            print("\n\n👋 Sync parado")
            break
        except Exception as e:
            print(f"\n⚠️  Erro: {e}")
            time.sleep(60)
