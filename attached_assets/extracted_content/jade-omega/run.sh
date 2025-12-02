#!/bin/bash

echo "================================================"
echo "  JADE Ω - FINAL MONSOLE EDITION"
echo "================================================"
echo ""

# Verificar se está no diretório correto
cd "$(dirname "$0")"

# Criar diretório de modelos se não existir
mkdir -p models

# Verificar Python
if ! command -v python3.11 &> /dev/null; then
    echo "❌ Python 3.11 não encontrado"
    exit 1
fi

echo "✅ Python 3.11 encontrado"

# Verificar dependências
if [ ! -d "venv" ]; then
    echo "📦 Criando ambiente virtual..."
    python3.11 -m venv venv
fi

echo "📦 Ativando ambiente virtual..."
source venv/bin/activate

echo "📦 Instalando dependências..."
pip install -q --upgrade pip
pip install -q -r requirements.txt

echo ""
echo "🚀 Iniciando JADE Ω..."
echo "📡 Servidor disponível em: http://localhost:8000"
echo "📚 Documentação API: http://localhost:8000/docs"
echo ""

# Executar servidor
python3.11 api/main.py
