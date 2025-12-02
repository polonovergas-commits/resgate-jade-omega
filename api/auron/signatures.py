"""
AURON-LEONN — Assinaturas Cognitivas
Sistema de meta-cognição para tracking e otimização
"""

import os
import json
import time
from datetime import datetime
from typing import Dict, Any, List, Optional
from dataclasses import dataclass, asdict
from enum import Enum


class TaskType(Enum):
    CHAT = "chat"
    COMMAND = "command"
    STRATEGY = "strategy"
    ANALYSIS = "analysis"


@dataclass
class CognitiveSignature:
    """
    Assinatura Cognitiva de uma tarefa
    Tracking completo: O que entrou → O que saiu → Quão bem fez
    """
    
    # Identificação
    task_id: str
    task_type: TaskType
    timestamp: str
    
    # INPUTS - O que entrou
    inputs: Dict[str, Any]
    # - prompt: texto do usuário
    # - context: contexto da conversa
    # - params: parâmetros adicionais
    # - user_context: dados extraídos do usuário
    
    # OUTPUTS - O que saiu
    outputs: Dict[str, Any]
    # - response: resposta gerada
    # - format: formato da resposta (texto, json, estruturado)
    # - tokens: tokens usados
    # - model: modelo usado
    
    # CONSTRAINTS - Regras aplicadas
    constraints: Dict[str, Any]
    # - max_tokens: limite de tokens
    # - temperature: temperatura usada
    # - time_limit: tempo máximo
    # - filters: filtros aplicados (blackbox, etc)
    
    # OBJECTIVES - Métricas de qualidade
    objectives: Dict[str, Any]
    # - clarity_score: 0-100 (quão clara é a resposta)
    # - depth_score: 0-100 (profundidade da análise)
    # - actionable_score: 0-100 (quão acionável é)
    # - ctr_estimate: 0-100 (potencial de engajamento)
    # - roi_estimate: valor estimado de ROI
    
    # TRACKING - Métricas de execução
    tracking: Dict[str, Any]
    # - execution_time_ms: tempo de execução
    # - pipeline_stages: etapas do pipeline
    # - errors: erros encontrados
    # - retries: tentativas de retry
    
    def to_dict(self) -> Dict[str, Any]:
        data = asdict(self)
        data["task_type"] = self.task_type.value
        return data


class SignatureManager:
    """
    Gerenciador de Assinaturas Cognitivas
    Tracking invisível para otimização futura
    """
    
    def __init__(self):
        self.signatures: List[CognitiveSignature] = []
        self.log_file = "data/cognitive_signatures.jsonl"
        os.makedirs("data", exist_ok=True)
    
    def create_signature(
        self,
        task_type: TaskType,
        inputs: Dict[str, Any]
    ) -> CognitiveSignature:
        """Cria uma nova assinatura (início da tarefa)"""
        
        sig = CognitiveSignature(
            task_id=f"{task_type.value}_{int(time.time() * 1000)}",
            task_type=task_type,
            timestamp=datetime.now().isoformat(),
            inputs=inputs,
            outputs={},
            constraints={},
            objectives={},
            tracking={
                "start_time": time.time(),
                "pipeline_stages": [],
                "errors": []
            }
        )
        return sig
    
    def add_constraint(self, sig: CognitiveSignature, key: str, value: Any):
        """Adiciona constraint à assinatura"""
        sig.constraints[key] = value
    
    def add_pipeline_stage(self, sig: CognitiveSignature, stage: str, data: Any = None):
        """Registra etapa do pipeline"""
        sig.tracking["pipeline_stages"].append({
            "stage": stage,
            "timestamp": time.time(),
            "data": data
        })
    
    def set_output(self, sig: CognitiveSignature, outputs: Dict[str, Any]):
        """Define outputs da tarefa"""
        sig.outputs = outputs
    
    def calculate_objectives(self, sig: CognitiveSignature) -> Dict[str, Any]:
        """
        Calcula métricas de qualidade da resposta
        (Estimativas baseadas em heurísticas)
        """
        response = sig.outputs.get("response", "")
        
        # Clareza: baseado em estrutura (bullets, seções)
        clarity = 50
        if "**" in response: clarity += 15  # Tem negrito
        if "•" in response or "-" in response: clarity += 10  # Tem bullets
        if "\n" in response: clarity += 10  # Tem quebras
        if len(response) > 100 and len(response) < 2000: clarity += 15
        clarity = min(clarity, 100)
        
        # Profundidade: baseado em tamanho e palavras-chave
        depth = 40
        depth_keywords = ["análise", "diagnóstico", "estratégia", "risco", "roi", "investimento", "retorno"]
        for kw in depth_keywords:
            if kw.lower() in response.lower():
                depth += 8
        if len(response) > 500: depth += 10
        if len(response) > 1000: depth += 10
        depth = min(depth, 100)
        
        # Acionável: tem próximos passos?
        actionable = 30
        action_keywords = ["próximo passo", "primeiro passo", "faça", "execute", "implemente", "comece"]
        for kw in action_keywords:
            if kw.lower() in response.lower():
                actionable += 15
        if "R$" in response: actionable += 10  # Tem valores
        if "%" in response: actionable += 10  # Tem porcentagens
        actionable = min(actionable, 100)
        
        # CTR Estimate: quão engajante
        ctr = 40
        if "?" in response: ctr += 10  # Faz perguntas
        if "!" in response: ctr += 5  # Tem ênfase
        ctr_keywords = ["segredo", "você", "seu", "sua", "agora", "hoje"]
        for kw in ctr_keywords:
            if kw.lower() in response.lower():
                ctr += 5
        ctr = min(ctr, 100)
        
        # ROI Estimate: presença de números concretos
        roi_score = 30
        import re
        numbers = re.findall(r'R\$\s*[\d.,]+', response)
        roi_score += len(numbers) * 10
        roi_score = min(roi_score, 100)
        
        objectives = {
            "clarity_score": clarity,
            "depth_score": depth,
            "actionable_score": actionable,
            "ctr_estimate": ctr,
            "roi_awareness": roi_score,
            "overall_quality": (clarity + depth + actionable + ctr + roi_score) // 5
        }
        
        sig.objectives = objectives
        return objectives
    
    def finalize(self, sig: CognitiveSignature) -> Dict[str, Any]:
        """Finaliza assinatura e calcula métricas"""
        
        # Tempo de execução
        start = sig.tracking.get("start_time", time.time())
        sig.tracking["execution_time_ms"] = int((time.time() - start) * 1000)
        
        # Calcula objetivos
        self.calculate_objectives(sig)
        
        # Salva
        self._save(sig)
        
        # Adiciona à lista
        self.signatures.append(sig)
        
        # Limpa lista antiga (mantém últimas 100)
        if len(self.signatures) > 100:
            self.signatures = self.signatures[-100:]
        
        return sig.to_dict()
    
    def _save(self, sig: CognitiveSignature):
        """Salva assinatura no log (append-only)"""
        try:
            with open(self.log_file, "a", encoding="utf-8") as f:
                f.write(json.dumps(sig.to_dict(), ensure_ascii=False) + "\n")
        except Exception as e:
            sig.tracking["errors"].append(f"save_error: {str(e)}")
    
    def get_stats(self) -> Dict[str, Any]:
        """Retorna estatísticas agregadas"""
        if not self.signatures:
            return {"total": 0}
        
        total = len(self.signatures)
        avg_quality = sum(s.objectives.get("overall_quality", 0) for s in self.signatures) / total
        avg_time = sum(s.tracking.get("execution_time_ms", 0) for s in self.signatures) / total
        
        by_type = {}
        for s in self.signatures:
            t = s.task_type.value
            if t not in by_type:
                by_type[t] = 0
            by_type[t] += 1
        
        return {
            "total": total,
            "avg_quality": round(avg_quality, 1),
            "avg_execution_time_ms": round(avg_time, 0),
            "by_type": by_type,
            "last_10_quality": [s.objectives.get("overall_quality", 0) for s in self.signatures[-10:]]
        }
    
    def get_recent(self, limit: int = 10) -> List[Dict[str, Any]]:
        """Retorna assinaturas recentes"""
        return [s.to_dict() for s in self.signatures[-limit:]]


# Instância global
signature_manager = SignatureManager()
