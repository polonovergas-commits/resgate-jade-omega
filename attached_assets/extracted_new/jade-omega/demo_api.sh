#!/bin/bash

echo "================================"
echo "JADE Ω - DEMONSTRAÇÃO API"
echo "================================"
echo ""

echo "1. Health Check:"
curl -s http://localhost:8000/api/health | python3.11 -m json.tool
echo ""

echo "2. Listar Estratégias:"
curl -s http://localhost:8000/api/strategies | python3.11 -m json.tool
echo ""

echo "3. Executar sora_jack:"
curl -s -X POST http://localhost:8000/api/execute \
  -H "Content-Type: application/json" \
  -d '{"strategy_name": "sora_jack"}' | python3.11 -m json.tool
echo ""

echo "4. Estatísticas:"
curl -s http://localhost:8000/api/stats | python3.11 -m json.tool
echo ""

echo "================================"
echo "DEMONSTRAÇÃO CONCLUÍDA"
echo "================================"
