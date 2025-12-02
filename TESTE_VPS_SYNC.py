#!/usr/bin/env python3
"""
Script de teste para verificar conexão VPS → JADE X
Execute ESTE arquivo no seu VPS para testar o sync
"""

import requests
import os

# Configure aqui a mesma chave que está nos Secrets do Replit
VPS_API_KEY = os.getenv("VPS_API_KEY", "SUA_CHAVE_AQUI")

# URL do JADE X no Replit
JADE_X_URL = "https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev"

# Teste de dados simples
test_data = {
    "videos": [
        {
            "video_id": "test_001",
            "url": "https://tiktok.com/test",
            "views": 100000,
            "likes": 5000,
            "comments": 200,
            "shares": 300,
            "description": "Teste de sincronização",
            "author": "@teste"
        }
    ],
    "produtos": [],
    "oportunidades": []
}

print("🔄 Testando sincronização VPS → JADE X...")
print(f"📍 URL: {JADE_X_URL}/api/v2/vps/sync")
print(f"🔑 Chave: {VPS_API_KEY[:10]}...")

try:
    response = requests.post(
        f"{JADE_X_URL}/api/v2/vps/sync",
        json=test_data,
        headers={"X-API-KEY": VPS_API_KEY},
        timeout=30
    )
    
    print(f"\n📡 Status: {response.status_code}")
    print(f"📄 Resposta: {response.text}")
    
    if response.status_code == 200:
        print("\n✅ SUCESSO! Agora sincronize seus 280 vídeos reais!")
    elif response.status_code == 401:
        print("\n❌ ERRO 401: Chave de API incorreta!")
        print("➡️  Configure VPS_API_KEY com o valor exato dos Secrets do Replit")
    else:
        print(f"\n❌ ERRO {response.status_code}")
        
except Exception as e:
    print(f"\n❌ ERRO de conexão: {e}")
    print("Verifique se a URL está acessível")
