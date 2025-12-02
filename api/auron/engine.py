"""
AURON-LEONN — Engine Principal
Pipeline: Reescrita → Debate → Variantes → Campeã → HERA → Síntese
Com Assinaturas Cognitivas para meta-cognição
"""

import os
import json
from openai import OpenAI
from typing import Dict, Any, Optional

from .prompts import (
    AURON_SYSTEM_PROMPT, 
    REWRITE_PROMPT, 
    DEBATE_PROMPT, 
    VARIANTS_PROMPT,
    HERA_ANALYSIS_PROMPT
)
from .context import context_manager
from .commands import command_executor
from .signatures import signature_manager, TaskType

deepseek_client = None
openai_client = None

def init_clients():
    global deepseek_client, openai_client
    if os.getenv("DEEPSEEK_API_KEY"):
        deepseek_client = OpenAI(
            api_key=os.getenv("DEEPSEEK_API_KEY"),
            base_url="https://api.deepseek.com"
        )
    if os.getenv("OPENAI_API_KEY"):
        openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

init_clients()


class AuronEngine:
    """
    AURON-LEONN — Agente de Inteligência Avançada
    Pipeline Supreme com Debate 12 Papéis
    """

    def __init__(self):
        self.supreme_mode = True
        self.debate_enabled = True

    async def _call_deepseek(self, prompt: str, system: str = "", temp: float = 0.7) -> dict:
        """Chama DeepSeek para análises"""
        try:
            messages = []
            if system:
                messages.append({"role": "system", "content": system})
            messages.append({"role": "user", "content": prompt})

            response = deepseek_client.chat.completions.create(
                model="deepseek-chat",
                messages=messages,
                temperature=temp,
                max_tokens=1000,
                response_format={"type": "json_object"}
            )
            content = response.choices[0].message.content or "{}"
            return json.loads(content)
        except Exception as e:
            return {"error": str(e)}

    async def _call_gpt(self, messages: list, temp: float = 0.8, max_tokens: int = 1000) -> str:
        """Chama GPT para respostas"""
        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=temp,
                max_tokens=max_tokens
            )
            return response.choices[0].message.content
        except Exception as e:
            return f"Erro: {str(e)}"

    async def rewrite_input(self, user_input: str) -> dict:
        """
        ETAPA 1: Reescreve a pergunta de forma mais inteligente
        Gera 3 interpretações alternativas
        """
        prompt = REWRITE_PROMPT.format(input=user_input)
        result = await self._call_deepseek(prompt, temp=0.6)
        return result if result else {
            "rewritten": user_input,
            "interpretations": [],
            "real_intent": user_input
        }

    async def run_debate(self, topic: str) -> dict:
        """
        ETAPA 2: Debate interno com 12 papéis
        Retorna perspectivas e campeã
        """
        if not self.debate_enabled:
            return {"champion": "direto", "synthesis": topic}

        prompt = DEBATE_PROMPT.format(topic=topic)
        result = await self._call_deepseek(prompt, temp=0.7)
        return result if result else {
            "champion": "estrategista",
            "synthesis": topic
        }

    async def generate_variants(self, topic: str) -> dict:
        """
        ETAPA 3: Gera variantes A/B/H
        """
        prompt = VARIANTS_PROMPT.format(topic=topic)
        result = await self._call_deepseek(prompt, temp=0.7)
        return result if result else {}

    async def hera_check(self, response: str) -> dict:
        """
        ETAPA 4: Análise HERA da resposta
        """
        prompt = f"{HERA_ANALYSIS_PROMPT}\n\nResposta para analisar:\n{response}"
        result = await self._call_deepseek(prompt, temp=0.5)
        return result if result else {"score": 75}

    async def chat(
        self, 
        user_input: str, 
        conversation_id: str = "default",
        mode: str = "supreme",
        use_pipeline: bool = True
    ) -> Dict[str, Any]:
        """
        Chat principal com pipeline AURON-LEONN
        Com Assinaturas Cognitivas para tracking
        """
        
        sig = signature_manager.create_signature(
            TaskType.CHAT,
            {
                "prompt": user_input,
                "conversation_id": conversation_id,
                "mode": mode,
                "use_pipeline": use_pipeline
            }
        )
        signature_manager.add_constraint(sig, "max_tokens", 1200)
        signature_manager.add_constraint(sig, "temperature", 0.85)

        history = context_manager.get_history(conversation_id)
        context = context_manager.get_context(conversation_id)
        
        sig.inputs["context"] = context
        sig.inputs["history_length"] = len(history)

        pipeline_data = {}

        if use_pipeline and self.supreme_mode:
            signature_manager.add_pipeline_stage(sig, "pipeline_start")

            rewrite_data = await self.rewrite_input(user_input)
            pipeline_data["rewrite"] = rewrite_data

            if len(user_input) > 30:
                debate_data = await self.run_debate(
                    rewrite_data.get("rewritten", user_input)
                )
                pipeline_data["debate"] = debate_data

        messages = [{"role": "system", "content": AURON_SYSTEM_PROMPT}]

        if context:
            context_str = f"[CONTEXTO DO USUÁRIO: {json.dumps(context, ensure_ascii=False)}]"
            messages.append({"role": "system", "content": context_str})

        if pipeline_data:
            pipeline_str = f"[ANÁLISE PRÉVIA: {json.dumps(pipeline_data, ensure_ascii=False)}]"
            messages.append({"role": "system", "content": pipeline_str})

        for msg in history:
            messages.append({"role": msg["role"], "content": msg["content"]})

        messages.append({"role": "user", "content": user_input})

        assistant_message = await self._call_gpt(messages, temp=0.85, max_tokens=1200)

        hera_score = None
        if use_pipeline and len(assistant_message) > 100:
            signature_manager.add_pipeline_stage(sig, "hera_check")
            hera_data = await self.hera_check(assistant_message)
            hera_score = hera_data.get("score", 75)
            pipeline_data["hera"] = hera_data

        context_manager.add_message(conversation_id, "user", user_input)
        context_manager.add_message(conversation_id, "assistant", assistant_message)
        context_manager.extract_context(conversation_id, user_input)

        sig.outputs = {
            "response": assistant_message,
            "format": "text",
            "model": "gpt-4o-mini"
        }
        signature_manager.add_pipeline_stage(sig, "complete")
        signature_data = signature_manager.finalize(sig)

        return {
            "response": assistant_message,
            "pipeline": pipeline_data,
            "hera_score": hera_score,
            "mode": mode,
            "conversation_id": conversation_id,
            "signature": signature_data.get("objectives", {})
        }

    async def execute_command(self, command: str, args: str, conversation_id: str) -> Dict[str, Any]:
        """Executa comandos especiais"""
        return await command_executor.execute(command, args, conversation_id)

    async def chat_with_auron(self, *args, **kwargs):
        return await self.chat(*args, **kwargs)

    async def refine_prompt(self, user_input: str, mode: str = "general") -> dict:
        """Compatibilidade com API antiga"""
        return {"one_line": user_input, "executive_brief": ""}


OttoSupremeEngine = AuronEngine
