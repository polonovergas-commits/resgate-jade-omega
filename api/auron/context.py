"""
OTTO - Gerenciamento de Contexto e Histórico
Persiste conversas em JSON para não perder dados
"""

import os
import json
import re
from datetime import datetime
from typing import Dict, List, Any, Optional

DATA_DIR = "data/conversations"
os.makedirs(DATA_DIR, exist_ok=True)


class ConversationContext:
    """Gerencia histórico e contexto das conversas"""

    def __init__(self):
        self.conversations: Dict[str, List[dict]] = {}
        self.user_contexts: Dict[str, dict] = {}
        self._load_all()

    def _get_filepath(self, conversation_id: str) -> str:
        """Retorna path do arquivo JSON da conversa"""
        safe_id = re.sub(r'[^\w\-]', '_', conversation_id)
        return os.path.join(DATA_DIR, f"{safe_id}.json")

    def _load_all(self):
        """Carrega todas as conversas salvas"""
        if not os.path.exists(DATA_DIR):
            return

        for filename in os.listdir(DATA_DIR):
            if filename.endswith('.json'):
                filepath = os.path.join(DATA_DIR, filename)
                try:
                    with open(filepath, 'r', encoding='utf-8') as f:
                        data = json.load(f)
                        conv_id = filename.replace('.json', '')
                        self.conversations[conv_id] = data.get('history', [])
                        self.user_contexts[conv_id] = data.get('context', {})
                except:
                    pass

    def _save(self, conversation_id: str):
        """Salva conversa em JSON"""
        filepath = self._get_filepath(conversation_id)
        data = {
            'history': self.conversations.get(conversation_id, []),
            'context': self.user_contexts.get(conversation_id, {}),
            'updated_at': datetime.now().isoformat()
        }
        with open(filepath, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=2)

    def get_history(self, conversation_id: str, limit: int = 12) -> List[dict]:
        """Retorna histórico da conversa"""
        if conversation_id not in self.conversations:
            self.conversations[conversation_id] = []
        return self.conversations[conversation_id][-limit:]

    def get_context(self, conversation_id: str) -> dict:
        """Retorna contexto do usuário"""
        if conversation_id not in self.user_contexts:
            self.user_contexts[conversation_id] = {}
        return self.user_contexts[conversation_id]

    def add_message(self, conversation_id: str, role: str, content: str):
        """Adiciona mensagem ao histórico"""
        if conversation_id not in self.conversations:
            self.conversations[conversation_id] = []

        self.conversations[conversation_id].append({
            "role": role,
            "content": content,
            "timestamp": datetime.now().isoformat()
        })

        # Limita histórico em 50 mensagens
        if len(self.conversations[conversation_id]) > 50:
            self.conversations[conversation_id] = self.conversations[conversation_id][-50:]

        self._save(conversation_id)

    def extract_context(self, conversation_id: str, user_input: str):
        """Extrai contexto da mensagem do usuário"""
        context = self.get_context(conversation_id)
        lower_input = user_input.lower()

        # Detecta nicho
        nichos = {
            "maternidade": ["maternidade", "bebê", "bebe", "mãe", "mae", "gestante"],
            "fitness": ["fitness", "academia", "treino", "musculação", "emagrecer"],
            "pet": ["pet", "cachorro", "gato", "animal", "ração"],
            "tech": ["tech", "tecnologia", "eletrônico", "gadget"],
            "moda": ["moda", "roupa", "vestido", "calça", "blusa"],
            "beleza": ["beleza", "maquiagem", "skincare", "cosmético"]
        }

        for nicho, keywords in nichos.items():
            if any(kw in lower_input for kw in keywords):
                context["nicho"] = nicho
                break

        # Detecta orçamento
        if "r$" in lower_input or "reais" in lower_input:
            nums = re.findall(r'\d+', user_input)
            if nums:
                context["orcamento"] = int(nums[0])

        # Detecta canal
        canais = ["instagram", "tiktok", "whatsapp", "shopee", "mercado livre"]
        for canal in canais:
            if canal in lower_input:
                context["canal"] = canal
                break

        # Detecta nível
        if any(x in lower_input for x in ["começando", "zero", "iniciante", "nunca"]):
            context["nivel"] = "iniciante"
        elif any(x in lower_input for x in ["experiência", "já vendo", "já faço"]):
            context["nivel"] = "intermediario"

        self.user_contexts[conversation_id] = context
        self._save(conversation_id)

    def clear(self, conversation_id: str):
        """Limpa histórico de uma conversa"""
        self.conversations[conversation_id] = []
        self.user_contexts[conversation_id] = {}
        self._save(conversation_id)


# Instância global
context_manager = ConversationContext()
