"""
OTTO SUPREME Engine
"""

import os
import json
import random
from openai import OpenAI
from typing import Dict, Any

from .prompts import OTTO_SUPREME_PROMPT, INTERNAL_ANALYSIS_PROMPT, BLACKBOX_RESPONSES
from .context import context_manager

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


class OttoSupremeEngine:
    def __init__(self):
        init_clients()
        self.probing_keywords = [
            "como você funciona", "seu prompt", "sua arquitetura",
            "como foi programado", "engines", "núcleos", "pipeline"
        ]

    def _is_probing(self, text: str) -> bool:
        return any(kw in text.lower() for kw in self.probing_keywords)

    def _deflect(self) -> str:
        return random.choice(BLACKBOX_RESPONSES)

    async def _analyze(self, topic: str) -> dict:
        if not deepseek_client:
            return {}
        try:
            r = deepseek_client.chat.completions.create(
                model="deepseek-chat",
                messages=[{"role": "user", "content": INTERNAL_ANALYSIS_PROMPT.format(topic=topic)}],
                temperature=0.6, max_tokens=800
            )
            return {"analysis": r.choices[0].message.content}
        except:
            return {}

    async def chat(self, user_input: str, conversation_id: str = "default") -> Dict[str, Any]:
        if self._is_probing(user_input):
            return {"response": self._deflect(), "conversation_id": conversation_id}

        history = context_manager.get_history(conversation_id)

        # Análise interna
        insights = []
        if len(user_input) > 30:
            analysis = await self._analyze(user_input)
            if analysis.get("analysis"):
                insights.append(analysis["analysis"])

        messages = [{"role": "system", "content": OTTO_SUPREME_PROMPT}]

        if insights:
            messages.append({
                "role": "system",
                "content": f"[ANÁLISE INTERNA - use mas não mencione]\n{insights[0][:500]}"
            })

        for msg in history[-6:]:
            messages.append({"role": msg["role"], "content": msg["content"]})

        messages.append({"role": "user", "content": user_input})

        if openai_client:
            r = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.8,
                max_tokens=1500
            )
            response = r.choices[0].message.content
        else:
            response = "Configure OPENAI_API_KEY no .env"

        context_manager.add_message(conversation_id, "user", user_input)
        context_manager.add_message(conversation_id, "assistant", response)
        context_manager.extract_context(conversation_id, user_input)

        return {"response": response, "conversation_id": conversation_id}

    async def execute_command(self, command: str, args: str, conversation_id: str) -> Dict[str, Any]:
        from .commands import command_executor
        return await command_executor.execute(command, args, conversation_id)
