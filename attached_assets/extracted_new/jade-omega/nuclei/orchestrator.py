"""
JADE Ω - Supra Orchestrator
Orquestração paralela de múltiplos núcleos e estratégias
"""
import asyncio
from typing import Dict, Any, List, Optional
from datetime import datetime
import traceback

from .ml_brain import MachineLearningCore
from .commercial import TradeEngine
from .ghost import GhostEngine
from .emergent import JadeCoder
from .replicate_engine import ReplicateEngine
from .deepseek_engine import DeepSeekEngine

class SupraOrchestrator:
    """Orquestrador supremo do sistema JADE Ω"""
    
    def __init__(self):
        # Inicializar todos os núcleos
        self.ml_core = MachineLearningCore()
        self.trade_engine = TradeEngine()
        self.ghost_engine = GhostEngine()
        self.jade_coder = JadeCoder()
        self.replicate_engine = ReplicateEngine()
        self.deepseek_engine = DeepSeekEngine()
        
        self.execution_history = []
    
    async def execute_strategy(self, strategy_name: str, strategy_config: Dict[str, Any]) -> Dict[str, Any]:
        """
        Executa uma estratégia específica
        """
        start_time = datetime.now()
        
        print(f"\n{'='*60}")
        print(f"[ORCHESTRATOR] Executando estratégia: {strategy_name}")
        print(f"{'='*60}\n")
        
        try:
            engine = strategy_config.get("engine")
            result = {}
            
            # Roteamento para o núcleo apropriado
            if engine == "ghost":
                action = strategy_config.get("action", "hash_bust")
                params = strategy_config.get("params", {})
                result = await self.ghost_engine.execute(action, params)
            
            elif engine == "commercial":
                action = strategy_config.get("action", "analyze_viral_velocity")
                params = strategy_config.get("params", {})
                result = await self.trade_engine.execute(action, params)
            
            elif engine == "replicate":
                model = strategy_config.get("model", "")
                params = strategy_config.get("params", {})
                result = await self.replicate_engine.execute(model, params)
            
            elif engine == "deepseek":
                prompt_type = strategy_config.get("prompt_type", "viral_hook")
                params = strategy_config.get("params", {})
                result = await self.deepseek_engine.execute(prompt_type, params)
            
            elif engine == "emergent":
                action = strategy_config.get("action", "auto_fix")
                params = strategy_config.get("params", {})
                result = await self.jade_coder.execute(action, params)
            
            else:
                result = {
                    "error": f"Engine desconhecido: {engine}"
                }
            
            # Adicionar ML analysis se disponível
            if self.ml_core.is_trained and "velocity" in result:
                ml_prediction = self.ml_core.predict({
                    "velocity": result.get("velocity", 0),
                    "engagement_rate": result.get("engagement_rate", 0),
                    "source_quality_score": 0.7,
                    "trend_score": result.get("trend_score", 0),
                    "competition_level": 0.5
                })
                result["ml_analysis"] = ml_prediction
            
            # Registrar execução
            execution_time = (datetime.now() - start_time).total_seconds()
            
            execution_record = {
                "strategy": strategy_name,
                "engine": engine,
                "result": result,
                "execution_time": execution_time,
                "timestamp": start_time.isoformat(),
                "success": "error" not in result
            }
            
            self.execution_history.append(execution_record)
            
            print(f"\n[ORCHESTRATOR] Estratégia '{strategy_name}' concluída em {execution_time:.2f}s")
            
            return {
                "strategy": strategy_name,
                "result": result,
                "execution_time": execution_time,
                "success": True
            }
        
        except Exception as e:
            error_msg = str(e)
            error_trace = traceback.format_exc()
            
            print(f"\n[ORCHESTRATOR] ERRO na estratégia '{strategy_name}': {error_msg}")
            
            # Tentar auto-fix se disponível
            auto_fix_result = await self.jade_coder.auto_fix({
                "error": error_msg,
                "context": f"Estratégia: {strategy_name}",
                "code": str(strategy_config)
            })
            
            return {
                "strategy": strategy_name,
                "error": error_msg,
                "traceback": error_trace,
                "auto_fix_suggestion": auto_fix_result,
                "success": False
            }
    
    async def execute_parallel(self, strategies: List[tuple]) -> List[Dict[str, Any]]:
        """
        Executa múltiplas estratégias em paralelo usando asyncio.gather
        
        Args:
            strategies: Lista de tuplas (strategy_name, strategy_config)
        """
        print(f"\n[ORCHESTRATOR] Executando {len(strategies)} estratégias em paralelo")
        
        # Criar tasks para execução paralela
        tasks = [
            self.execute_strategy(name, config)
            for name, config in strategies
        ]
        
        # Executar em paralelo com asyncio.gather
        results = await asyncio.gather(*tasks, return_exceptions=True)
        
        # Processar resultados
        processed_results = []
        for i, result in enumerate(results):
            if isinstance(result, Exception):
                processed_results.append({
                    "strategy": strategies[i][0],
                    "error": str(result),
                    "success": False
                })
            else:
                processed_results.append(result)
        
        print(f"[ORCHESTRATOR] Execução paralela concluída: {len(processed_results)} resultados")
        
        return processed_results
    
    async def execute_sequential(self, strategies: List[tuple]) -> List[Dict[str, Any]]:
        """
        Executa múltiplas estratégias sequencialmente
        """
        print(f"\n[ORCHESTRATOR] Executando {len(strategies)} estratégias sequencialmente")
        
        results = []
        for name, config in strategies:
            result = await self.execute_strategy(name, config)
            results.append(result)
        
        return results
    
    def get_execution_stats(self) -> Dict[str, Any]:
        """Retorna estatísticas de execução"""
        if not self.execution_history:
            return {
                "total_executions": 0,
                "success_rate": 0,
                "avg_execution_time": 0
            }
        
        total = len(self.execution_history)
        successes = sum(1 for e in self.execution_history if e["success"])
        avg_time = sum(e["execution_time"] for e in self.execution_history) / total
        
        return {
            "total_executions": total,
            "success_rate": round(successes / total, 2),
            "avg_execution_time": round(avg_time, 2),
            "recent_executions": self.execution_history[-10:]
        }
