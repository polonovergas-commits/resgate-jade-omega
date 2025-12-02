#!/bin/bash
# JADE X - Instalador Automático VPS

clear
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  🚀 JADE X - Instalador VPS"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""

# 1. Pergunta o caminho do banco
echo "📂 Onde está seu banco de dados SQLite?"
echo "   (exemplo: scraping.db ou /home/usuario/dados.db)"
read -p "Caminho: " SQLITE_PATH

if [ ! -f "$SQLITE_PATH" ]; then
    echo "❌ Arquivo não encontrado: $SQLITE_PATH"
    exit 1
fi

echo "✅ Banco encontrado!"
echo ""

# 2. Pergunta senha
echo "🔑 Escolha uma senha para sincronização:"
read -p "Senha: " API_KEY

if [ -z "$API_KEY" ]; then
    echo "❌ Senha não pode ser vazia"
    exit 1
fi

echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  ⚙️  Configurando..."
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"

# 3. Baixa o script
echo "📥 Baixando script..."
wget -q https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev/api/download/sync_to_jade.py -O sync_to_jade.py

if [ ! -f "sync_to_jade.py" ]; then
    echo "❌ Falha ao baixar script"
    exit 1
fi

# 4. Configura automaticamente
echo "⚙️  Configurando..."

JADE_URL="https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev"

sed -i "s|JADE_URL = \"https://sua-url-replit.dev\"|JADE_URL = \"$JADE_URL\"|g" sync_to_jade.py
sed -i "s|VPS_API_KEY = \"change_this_key_123\"|VPS_API_KEY = \"$API_KEY\"|g" sync_to_jade.py
sed -i "s|SQLITE_DB = \"scraping.db\"|SQLITE_DB = \"$SQLITE_PATH\"|g" sync_to_jade.py

chmod +x sync_to_jade.py

echo "✅ Configurado!"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo "  ✅ PRONTO!"
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
echo ""
echo "🔑 ANOTE ESSA SENHA (vai precisar no Replit):"
echo "   $API_KEY"
echo ""
echo "▶️  Para testar, rode:"
echo "   python3 sync_to_jade.py"
echo ""
echo "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━"
