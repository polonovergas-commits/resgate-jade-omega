#!/bin/bash
# ============================================
# JADE X - Setup Rápido VPS
# ============================================

echo "🚀 JADE X - Configuração Automática VPS"
echo "========================================"

# 1. Pegar a URL do Replit
read -p "Cole a URL do seu Replit (ex: https://xxx.replit.dev): " REPLIT_URL

# 2. Pegar a API Key
read -p "Cole a VPS_API_KEY do Replit Secrets: " API_KEY

# 3. Baixar script de sync
echo ""
echo "📥 Baixando script de sync..."
wget -q -O sync_jade_v8.py "${REPLIT_URL}/api/download/sync_jade_v8.py"
if [ $? -ne 0 ]; then
    echo "❌ Erro ao baixar script. Verifique a URL."
    exit 1
fi

# 4. Criar arquivo de configuração
echo ""
echo "⚙️  Criando configuração..."
cat > .env_jade << EOF
JADE_X_URL=${REPLIT_URL}
VPS_API_KEY=${API_KEY}
EOF

# 5. Testar sync manual
echo ""
echo "🧪 Testando sync manual..."
python3 sync_jade_v8.py

# 6. Configurar cron (opcional)
read -p "Deseja configurar sync automático a cada 5min? (s/n): " SETUP_CRON

if [ "$SETUP_CRON" = "s" ] || [ "$SETUP_CRON" = "S" ]; then
    CRON_CMD="*/5 * * * * cd $(pwd) && python3 sync_jade_v8.py >> sync.log 2>&1"
    (crontab -l 2>/dev/null | grep -v sync_jade_v8.py; echo "$CRON_CMD") | crontab -
    echo "✅ Cron configurado! Sync roda a cada 5 minutos."
fi

echo ""
echo "✅ SETUP COMPLETO!"
echo ""
echo "📊 Para verificar:"
echo "   python3 sync_jade_v8.py        # Sync manual"
echo "   tail -f sync.log               # Ver logs"
echo "   crontab -l                     # Ver cron"
echo ""
echo "🌐 Dashboard: ${REPLIT_URL}"
