"""
JADE Ω - Script de Teste do Sistema
Valida todos os componentes principais
"""
import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from nuclei.orchestrator import SupraOrchestrator
from config import load_strategies

async def test_system():
    """Testa todos os componentes do sistema"""
    
    print("\n" + "="*70)
    print("  JADE Ω - TESTE DO SISTEMA")
    print("="*70 + "\n")
    
    # 1. Inicializar Orchestrator
    print("1️⃣  Inicializando Orchestrator...")
    orchestrator = SupraOrchestrator()
    print(f"   ✅ Orchestrator inicializado")
    print(f"   📊 ML Trained: {orchestrator.ml_core.is_trained}")
    
    # 2. Carregar estratégias
    print("\n2️⃣  Carregando estratégias...")
    strategies_data = load_strategies()
    strategies = strategies_data.get("strategies", {})
    print(f"   ✅ {len(strategies)} estratégias carregadas")
    for name in strategies.keys():
        print(f"      - {name}")
    
    # 3. Testar cada estratégia
    print("\n3️⃣  Testando estratégias individuais...\n")
    
    for strategy_name, strategy_config in strategies.items():
        print(f"   🎯 Testando: {strategy_name}")
        result = await orchestrator.execute_strategy(strategy_name, strategy_config)
        
        if result.get("success"):
            print(f"      ✅ Sucesso (tempo: {result['execution_time']:.2f}s)")
        else:
            print(f"      ⚠️  Erro: {result.get('error', 'Unknown')}")
        print()
    
    # 4. Testar execução paralela
    print("\n4️⃣  Testando execução paralela...\n")
    
    strategy_list = [(name, config) for name, config in strategies.items()]
    parallel_results = await orchestrator.execute_parallel(strategy_list)
    
    successes = sum(1 for r in parallel_results if r.get("success"))
    print(f"   ✅ Execução paralela concluída: {successes}/{len(parallel_results)} sucessos")
    
    # 5. Estatísticas finais
    print("\n5️⃣  Estatísticas do Sistema:\n")
    stats = orchestrator.get_execution_stats()
    print(f"   Total de Execuções: {stats['total_executions']}")
    print(f"   Taxa de Sucesso: {stats['success_rate'] * 100:.0f}%")
    print(f"   Tempo Médio: {stats['avg_execution_time']:.2f}s")
    
    print("\n" + "="*70)
    print("  ✅ TODOS OS TESTES CONCLUÍDOS")
    print("="*70 + "\n")

if __name__ == "__main__":
    asyncio.run(test_system())
