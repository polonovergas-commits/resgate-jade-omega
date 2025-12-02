"""
JADE Ω - Emergent Intelligence
Implementa auto-correção e capacidades emergentes
"""
import asyncio
from typing import Dict, Any, Optional
from openai import OpenAI
import os
import traceback

class JadeCoder:
    """Sistema de auto-correção e código emergente"""
    
    def __init__(self):
        self.client = None
        api_key = os.getenv("OPENAI_API_KEY", "")
        
        if api_key:
            self.client = OpenAI()  # Usa configuração pré-definida
    
    async def auto_fix(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Auto-correção de erros usando LLM
        """
        error_msg = params.get("error", "")
        context = params.get("context", "")
        code = params.get("code", "")
        
        print(f"[EMERGENT] Executando auto_fix para erro: {error_msg[:100]}")
        
        if not self.client:
            return {
                "status": "no_llm",
                "message": "OpenAI API não configurada",
                "suggestion": "Verificar variáveis de ambiente"
            }
        
        try:
            # Construir prompt de correção
            prompt = f"""Você é um assistente de debugging Python especializado.

ERRO:
{error_msg}

CONTEXTO:
{context}

CÓDIGO:
{code}

Analise o erro e forneça:
1. Diagnóstico do problema
2. Código corrigido
3. Explicação da correção

Responda em formato JSON com as chaves: diagnosis, fixed_code, explanation"""
            
            response = self.client.chat.completions.create(
                model="gpt-4.1-mini",
                messages=[
                    {"role": "system", "content": "Você é um expert em debugging Python."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.3,
                max_tokens=2000
            )
            
            result = response.choices[0].message.content
            
            return {
                "status": "success",
                "fix_result": result,
                "model_used": "gpt-4.1-mini"
            }
            
        except Exception as e:
            return {
                "status": "error",
                "message": str(e),
                "traceback": traceback.format_exc()
            }
    
    async def generate_code(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Gera código baseado em especificação
        """
        spec = params.get("specification", "")
        language = params.get("language", "python")
        
        print(f"[EMERGENT] Gerando código {language}")
        
        if not self.client:
            return {
                "status": "no_llm",
                "code": "# OpenAI API não configurada"
            }
        
        try:
            prompt = f"""Gere código {language} funcional para:

{spec}

Retorne apenas o código, sem explicações adicionais."""
            
            response = self.client.chat.completions.create(
                model="gpt-4.1-mini",
                messages=[
                    {"role": "system", "content": f"Você é um expert em {language}."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.5,
                max_tokens=3000
            )
            
            code = response.choices[0].message.content
            
            return {
                "status": "success",
                "code": code,
                "language": language
            }
            
        except Exception as e:
            return {
                "status": "error",
                "message": str(e)
            }
    
    async def optimize_strategy(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Otimiza estratégia usando inteligência emergente
        """
        strategy_name = params.get("strategy_name", "")
        performance_data = params.get("performance_data", {})
        
        print(f"[EMERGENT] Otimizando estratégia: {strategy_name}")
        
        if not self.client:
            return {
                "status": "no_llm",
                "optimized_params": performance_data
            }
        
        try:
            prompt = f"""Analise os dados de performance da estratégia '{strategy_name}' e sugira otimizações:

DADOS DE PERFORMANCE:
{performance_data}

Retorne sugestões de otimização em formato JSON com: optimized_params, reasoning, expected_improvement"""
            
            response = self.client.chat.completions.create(
                model="gpt-4.1-mini",
                messages=[
                    {"role": "system", "content": "Você é um expert em otimização de estratégias."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.4,
                max_tokens=1500
            )
            
            result = response.choices[0].message.content
            
            return {
                "status": "success",
                "optimization": result,
                "strategy": strategy_name
            }
            
        except Exception as e:
            return {
                "status": "error",
                "message": str(e)
            }
    
    async def execute(self, action: str, params: Dict[str, Any]) -> Dict[str, Any]:
        """Executa ação emergente"""
        if action == "auto_fix":
            return await self.auto_fix(params)
        elif action == "generate_code":
            return await self.generate_code(params)
        elif action == "optimize_strategy":
            return await self.optimize_strategy(params)
        else:
            return {"error": f"Ação desconhecida: {action}"}
