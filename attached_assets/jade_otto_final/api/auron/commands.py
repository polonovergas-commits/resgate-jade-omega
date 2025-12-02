"""
OTTO Commands
"""

import os
from openai import OpenAI
from typing import Dict, Any
from .prompts import CMD_PRODUTOS, CMD_VALIDAR, CMD_ESTRATEGIAS

openai_client = None

def init():
    global openai_client
    if os.getenv("OPENAI_API_KEY"):
        openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

init()

SYSTEM = """Você é OTTO. Seja direto, traga dados, nunca genérico. Sempre números e próximo passo."""


class CommandExecutor:
    def __init__(self):
        self.cmds = {
            "/help": self._help, "/h": self._help,
            "/p": self._produtos, "/produtos": self._produtos,
            "/v": self._validar, "/validar": self._validar,
            "/3": self._estrategias, "/estrategias": self._estrategias,
            "/clear": self._clear,
        }

    async def execute(self, cmd: str, args: str, cid: str) -> Dict[str, Any]:
        cmd = cmd.lower()
        if cmd in self.cmds:
            return await self.cmds[cmd](args, cid)
        return {"response": f"Comando '{cmd}' não existe. Use /help", "command": cmd}

    async def _gpt(self, prompt: str) -> str:
        if not openai_client:
            return "Configure OPENAI_API_KEY"
        r = openai_client.chat.completions.create(
            model="gpt-4o-mini",
            messages=[{"role": "system", "content": SYSTEM}, {"role": "user", "content": prompt}],
            temperature=0.7, max_tokens=1500
        )
        return r.choices[0].message.content

    async def _help(self, args: str, cid: str) -> Dict:
        return {"response": """**COMANDOS OTTO**
`/v [ideia]` → Valida
`/3 [tema]` → 3 estratégias
`/p [nicho]` → 5 produtos
`/clear` → Limpa histórico""", "command": "/help"}

    async def _produtos(self, args: str, cid: str) -> Dict:
        r = await self._gpt(CMD_PRODUTOS.format(tema=args or "geral"))
        return {"response": r, "command": "/produtos"}

    async def _validar(self, args: str, cid: str) -> Dict:
        r = await self._gpt(CMD_VALIDAR.format(tema=args or "ideia"))
        return {"response": r, "command": "/validar"}

    async def _estrategias(self, args: str, cid: str) -> Dict:
        r = await self._gpt(CMD_ESTRATEGIAS.format(tema=args or "estratégia"))
        return {"response": r, "command": "/estrategias"}

    async def _clear(self, args: str, cid: str) -> Dict:
        from .context import context_manager
        context_manager.clear(cid)
        return {"response": "✅ Histórico limpo!", "command": "/clear"}


command_executor = CommandExecutor()
