"""
JADE Ω - Exemplo de Uso Completo
Demonstra como usar o sistema via código Python
"""
import asyncio
import sys
from pathlib import Path

sys.path.insert(0, str(Path(__file__).parent))

from nuclei.orchestrator import SupraOrchestrator
from config import load_strategies

async def exemplo_basico():
    """Exemplo básico: executar uma estratégia"""
    print("\n" + "="*70)
    print("EXEMPLO 1: Execução Básica de Estratégia")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    strategies = load_strategies()["strategies"]
    
    # Executar sora_jack
    result = await orchestrator.execute_strategy(
        "sora_jack",
        strategies["sora_jack"]
    )
    
    print(f"✅ Resultado:")
    print(f"   Hash Original: {result['result']['original_hash']}")
    print(f"   Hash Novo: {result['result']['new_hash']}")
    print(f"   Tempo: {result['execution_time']:.4f}s")

async def exemplo_paralelo():
    """Exemplo: execução paralela de múltiplas estratégias"""
    print("\n" + "="*70)
    print("EXEMPLO 2: Execução Paralela")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    strategies = load_strategies()["strategies"]
    
    # Preparar lista de estratégias
    strategy_list = [
        ("sora_jack", strategies["sora_jack"]),
        ("arbitrage_sniper", strategies["arbitrage_sniper"]),
        ("mythos_copy", strategies["mythos_copy"])
    ]
    
    # Executar em paralelo
    results = await orchestrator.execute_parallel(strategy_list)
    
    print(f"✅ Executadas {len(results)} estratégias em paralelo:")
    for result in results:
        status = "✅" if result.get("success") else "❌"
        print(f"   {status} {result['strategy']}: {result['execution_time']:.4f}s")

async def exemplo_comercial():
    """Exemplo: análise comercial detalhada"""
    print("\n" + "="*70)
    print("EXEMPLO 3: Análise Comercial")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    
    # Executar análise de velocidade viral
    result = await orchestrator.trade_engine.analyze_viral_velocity({
        "source": "tiktok",
        "min_velocity": 7000
    })
    
    print(f"📊 Análise Viral:")
    print(f"   Plataforma: {result['source']}")
    print(f"   Velocity: {result['velocity']:,} views/hora")
    print(f"   Engagement Rate: {result['engagement_rate']*100:.2f}%")
    print(f"   Trend Score: {result['trend_score']}")
    print(f"   Recomendação: {result['recommendation'].upper()}")

async def exemplo_ml_prediction():
    """Exemplo: predição com ML (Cold Start)"""
    print("\n" + "="*70)
    print("EXEMPLO 4: Predição ML (Cold Start)")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    
    # Features de exemplo
    features = {
        "velocity": 12000,
        "engagement_rate": 0.12,
        "source_quality_score": 0.8,
        "trend_score": 0.7,
        "competition_level": 0.4
    }
    
    prediction = orchestrator.ml_core.predict(features)
    
    print(f"🧠 Predição ML:")
    print(f"   Score: {prediction['score']:.2f}")
    print(f"   Confidence: {prediction['confidence']:.2f}")
    print(f"   Método: {prediction['method']}")
    print(f"   Recomendação: {prediction['recommendation'].upper()}")

async def exemplo_ghost():
    """Exemplo: hash busting"""
    print("\n" + "="*70)
    print("EXEMPLO 5: Ghost Engine - Hash Busting")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    
    # Conteúdo original
    original_content = "Este é meu conteúdo viral que quero repostar"
    
    result = await orchestrator.ghost_engine.hash_bust({
        "content": original_content,
        "speed": 1.03,
        "metadata": "clean"
    })
    
    print(f"👻 Hash Busting:")
    print(f"   Hash Original: {result['original_hash']}")
    print(f"   Hash Novo: {result['new_hash']}")
    print(f"   Speed Factor: {result['speed_factor']}")
    print(f"   Hashes Diferentes: {result['original_hash'] != result['new_hash']}")

async def exemplo_deepseek():
    """Exemplo: geração de copy viral"""
    print("\n" + "="*70)
    print("EXEMPLO 6: DeepSeek - Copy Viral")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    
    result = await orchestrator.deepseek_engine.generate_viral_hook({
        "topic": "Produtividade com IA",
        "style": "provocativo",
        "platform": "instagram"
    })
    
    print(f"✍️  Hooks Virais Gerados:")
    if result.get("hooks"):
        for i, hook in enumerate(result["hooks"][:3], 1):
            print(f"   {i}. {hook}")

async def exemplo_workflow_completo():
    """Exemplo: workflow completo de arbitragem"""
    print("\n" + "="*70)
    print("EXEMPLO 7: Workflow Completo de Arbitragem")
    print("="*70 + "\n")
    
    orchestrator = SupraOrchestrator()
    
    # 1. Analisar oportunidade
    print("1️⃣  Analisando oportunidade viral...")
    viral_analysis = await orchestrator.trade_engine.analyze_viral_velocity({
        "source": "tiktok",
        "min_velocity": 5000
    })
    
    print(f"   Velocity: {viral_analysis['velocity']:,}")
    print(f"   Recomendação: {viral_analysis['recommendation']}")
    
    if viral_analysis['recommendation'] == 'proceed':
        # 2. Gerar copy
        print("\n2️⃣  Gerando copy viral...")
        copy_result = await orchestrator.deepseek_engine.generate_viral_hook({
            "topic": "Tendência identificada",
            "platform": "tiktok"
        })
        
        if copy_result.get("hooks"):
            print(f"   Hook gerado: {copy_result['hooks'][0]}")
        
        # 3. Hash bust para repostagem
        print("\n3️⃣  Aplicando hash bust...")
        hash_result = await orchestrator.ghost_engine.hash_bust({
            "content": copy_result.get("hooks", [""])[0],
            "speed": 1.01,
            "metadata": "clean"
        })
        
        print(f"   Hash alterado: {hash_result['new_hash']}")
        
        print("\n✅ Workflow completo executado com sucesso!")
    else:
        print("\n⚠️  Oportunidade não atende critérios mínimos")

async def main():
    """Executa todos os exemplos"""
    
    print("\n" + "🌟"*35)
    print("  JADE Ω - EXEMPLOS DE USO")
    print("🌟"*35)
    
    await exemplo_basico()
    await asyncio.sleep(0.5)
    
    await exemplo_paralelo()
    await asyncio.sleep(0.5)
    
    await exemplo_comercial()
    await asyncio.sleep(0.5)
    
    await exemplo_ml_prediction()
    await asyncio.sleep(0.5)
    
    await exemplo_ghost()
    await asyncio.sleep(0.5)
    
    await exemplo_deepseek()
    await asyncio.sleep(0.5)
    
    await exemplo_workflow_completo()
    
    print("\n" + "🌟"*35)
    print("  ✅ TODOS OS EXEMPLOS CONCLUÍDOS")
    print("🌟"*35 + "\n")

if __name__ == "__main__":
    asyncio.run(main())
