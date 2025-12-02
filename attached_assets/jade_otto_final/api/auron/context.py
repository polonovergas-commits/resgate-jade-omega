"""
Context Manager
"""

from typing import Dict, List
from datetime import datetime
import re


class ContextManager:
    def __init__(self):
        self.conversations: Dict[str, Dict] = {}

    def _ensure(self, cid: str):
        if cid not in self.conversations:
            self.conversations[cid] = {"history": [], "context": {}}

    def add_message(self, cid: str, role: str, content: str):
        self._ensure(cid)
        self.conversations[cid]["history"].append({
            "role": role, "content": content,
            "timestamp": datetime.now().isoformat()
        })
        if len(self.conversations[cid]["history"]) > 20:
            self.conversations[cid]["history"] = self.conversations[cid]["history"][-20:]

    def get_history(self, cid: str) -> List[Dict]:
        self._ensure(cid)
        return self.conversations[cid]["history"]

    def get_context(self, cid: str) -> Dict:
        self._ensure(cid)
        return self.conversations[cid]["context"]

    def extract_context(self, cid: str, text: str):
        self._ensure(cid)
        ctx = self.conversations[cid]["context"]
        text_lower = text.lower()

        nichos = {
            "maternidade": ["maternidade", "bebê", "gestante"],
            "fitness": ["fitness", "academia", "treino"],
            "pet": ["pet", "cachorro", "gato"],
            "tech": ["tech", "tecnologia", "eletrônico"],
            "dropshipping": ["dropshipping", "drop", "loja"],
            "conteudo": ["canal", "youtube", "tiktok", "viral"]
        }

        for nicho, kws in nichos.items():
            if any(kw in text_lower for kw in kws):
                ctx["nicho"] = nicho
                break

        money = re.search(r"R\$\s*([\d.,]+)", text)
        if money:
            ctx["orcamento"] = money.group(0)

    def clear(self, cid: str):
        if cid in self.conversations:
            del self.conversations[cid]


context_manager = ContextManager()
