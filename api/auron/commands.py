"""
OTTO SUPREME — Comandos
Comandos especializados com respostas profundas
"""

import os
from openai import OpenAI
from typing import Dict, Any
from .prompts import (
    CMD_PRODUTOS, CMD_VALIDAR, CMD_RAPIDO, CMD_VARIANTES,
    CMD_DEBATE, CMD_ESCALAR, CMD_CRIAR, CMD_ANALISAR, CMD_DEBUGAR,
    CMD_ARSENAL, CMD_BLUEPRINT, CMD_SIMULAR, AURON_SYSTEM_PROMPT
)

openai_client = None

def init_client():
    global openai_client
    if os.getenv("OPENAI_API_KEY"):
        openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

init_client()


class CommandExecutor:
    """Executa comandos AURON-LEONN"""

    def __init__(self):
        self.commands = {
            "/help": self._cmd_help,
            "/h": self._cmd_help,
            "/p": self._cmd_produtos,
            "/produtos": self._cmd_produtos,
            "/v": self._cmd_validar,
            "/validar": self._cmd_validar,
            "/r": self._cmd_rapido,
            "/rapido": self._cmd_rapido,
            "/3": self._cmd_variantes,
            "/variantes": self._cmd_variantes,
            "/debate": self._cmd_debate,
            "/debater": self._cmd_debate,
            "/d": self._cmd_debate,
            "/escalar": self._cmd_escalar,
            "/criar": self._cmd_criar,
            "/analisar": self._cmd_analisar,
            "/a": self._cmd_analisar,
            "/debugar": self._cmd_debugar,
            "/hard": self._cmd_debugar,
            "/arsenal": self._cmd_arsenal,
            "/blueprint": self._cmd_blueprint,
            "/simular": self._cmd_simular,
            "/auditoria": self._cmd_auditoria,
            "/clear": self._cmd_clear,
        }

    async def execute(self, command: str, args: str, conversation_id: str) -> Dict[str, Any]:
        """Executa um comando"""
        cmd_lower = command.lower()

        if cmd_lower in self.commands:
            return await self.commands[cmd_lower](args, conversation_id)

        return {
            "response": f"Comando '{command}' não existe. Use /help.",
            "command": command
        }

    async def _call_gpt(self, prompt: str, temp: float = 0.7, max_tokens: int = 1000) -> Dict[str, Any]:
        """Helper pra chamar GPT"""
        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[
                    {"role": "system", "content": "Você é AURON-LEONN. Seja direto, crítico, traga dados concretos. Nunca seja genérico."},
                    {"role": "user", "content": prompt}
                ],
                temperature=temp,
                max_tokens=max_tokens
            )
            return {
                "text": response.choices[0].message.content,
                "tokens": response.usage.total_tokens if response.usage else 0
            }
        except Exception as e:
            return {"text": f"Erro: {str(e)}", "tokens": 0}

    async def _cmd_help(self, args: str, conversation_id: str) -> Dict[str, Any]:
        help_text = """**OTTO SUPREME — COMANDOS**

**ANÁLISE:**
`/v [ideia]` → Valida se vale a pena (com números)
`/a [tema]` → Análise SWOT completa
`/debate [tema]` → Debate 18 especialistas + síntese
`/auditoria [tema]` → Análise completa + simulação

**AÇÃO:**
`/r [tema]` → 3 ações pra fazer AGORA
`/3 [tema]` → 3 estratégias (segura/média/agressiva)
`/escalar [negócio]` → Roadmap de crescimento
`/blueprint [projeto]` → Plano de execução completo

**PRODUTOS:**
`/p [nicho]` → 5 produtos com preços e margens

**CRIAÇÃO:**
`/criar [tema]` → Roteiro viral completo

**AVANÇADO:**
`/hard [problema]` → Diagnóstico brutal sem filtro
`/arsenal [tema]` → Estratégias invisíveis disponíveis
`/simular [cenário]` → Monte Carlo 10k cenários

**OUTROS:**
`/clear` → Limpa histórico

Ou só manda sua pergunta que eu processo com o pipeline Supreme."""

        return {"response": help_text, "command": "/help", "tokens_used": 0}

    async def _cmd_produtos(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "geral"
        result = await self._call_gpt(CMD_PRODUTOS.format(tema=tema), temp=0.7, max_tokens=1200)
        return {"response": result["text"], "command": "/produtos", "tokens_used": result["tokens"]}

    async def _cmd_validar(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "ideia"
        result = await self._call_gpt(CMD_VALIDAR.format(tema=tema), temp=0.6, max_tokens=1000)
        return {"response": result["text"], "command": "/validar", "tokens_used": result["tokens"]}

    async def _cmd_rapido(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "começar"
        result = await self._call_gpt(CMD_RAPIDO.format(tema=tema), temp=0.7, max_tokens=800)
        return {"response": result["text"], "command": "/rapido", "tokens_used": result["tokens"]}

    async def _cmd_variantes(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "estratégia"
        result = await self._call_gpt(CMD_VARIANTES.format(tema=tema), temp=0.7, max_tokens=1200)
        return {"response": result["text"], "command": "/variantes", "tokens_used": result["tokens"]}

    async def _cmd_debate(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "decisão"
        result = await self._call_gpt(CMD_DEBATE.format(tema=tema), temp=0.7, max_tokens=1200)
        return {"response": result["text"], "command": "/debate", "tokens_used": result["tokens"]}

    async def _cmd_escalar(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "negócio"
        result = await self._call_gpt(CMD_ESCALAR.format(tema=tema), temp=0.7, max_tokens=1200)
        return {"response": result["text"], "command": "/escalar", "tokens_used": result["tokens"]}

    async def _cmd_criar(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "conteúdo viral"
        result = await self._call_gpt(CMD_CRIAR.format(tema=tema), temp=0.9, max_tokens=1000)
        return {"response": result["text"], "command": "/criar", "tokens_used": result["tokens"]}

    async def _cmd_analisar(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "situação"
        result = await self._call_gpt(CMD_ANALISAR.format(tema=tema), temp=0.6, max_tokens=1200)
        return {"response": result["text"], "command": "/analisar", "tokens_used": result["tokens"]}

    async def _cmd_debugar(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "problema"
        result = await self._call_gpt(CMD_DEBUGAR.format(tema=tema), temp=0.6, max_tokens=1200)
        return {"response": result["text"], "command": "/debugar", "tokens_used": result["tokens"]}

    async def _cmd_arsenal(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "estratégias"
        result = await self._call_gpt(CMD_ARSENAL.format(tema=tema), temp=0.7, max_tokens=1000)
        return {"response": result["text"], "command": "/arsenal", "tokens_used": result["tokens"]}

    async def _cmd_blueprint(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "projeto"
        result = await self._call_gpt(CMD_BLUEPRINT.format(tema=tema), temp=0.7, max_tokens=1500)
        return {"response": result["text"], "command": "/blueprint", "tokens_used": result["tokens"]}

    async def _cmd_simular(self, args: str, conversation_id: str) -> Dict[str, Any]:
        tema = args.strip() if args else "cenário"
        result = await self._call_gpt(CMD_SIMULAR.format(tema=tema), temp=0.7, max_tokens=1200)
        return {"response": result["text"], "command": "/simular", "tokens_used": result["tokens"]}

    async def _cmd_auditoria(self, args: str, conversation_id: str) -> Dict[str, Any]:
        """Comando completo: debate + simulação"""
        tema = args.strip() if args else "negócio"
        
        debate_result = await self._call_gpt(CMD_DEBATE.format(tema=tema), temp=0.7, max_tokens=1200)
        simular_result = await self._call_gpt(CMD_SIMULAR.format(tema=tema), temp=0.7, max_tokens=1000)
        
        combined = f"""══════════════════════════════════════
AUDITORIA COMPLETA: {tema}
══════════════════════════════════════

{debate_result["text"]}

{simular_result["text"]}

══════════════════════════════════════
RECOMENDAÇÃO FINAL
══════════════════════════════════════
Com base no debate e simulação, veja acima as conclusões integradas."""

        total_tokens = debate_result["tokens"] + simular_result["tokens"]
        return {"response": combined, "command": "/auditoria", "tokens_used": total_tokens}

    async def _cmd_clear(self, args: str, conversation_id: str) -> Dict[str, Any]:
        from .context import context_manager
        context_manager.clear(conversation_id)
        return {"response": "Histórico limpo. Próxima pergunta.", "command": "/clear", "tokens_used": 0}


command_executor = CommandExecutor()
