"""
JADE Ω - Ghost Engine
Implementa hash_bust e integração com MiniMax
"""
import hashlib
import asyncio
import httpx
from typing import Dict, Any, Optional
import random
import string
import os

class GhostEngine:
    """Motor Ghost para manipulação de metadata e hash busting"""
    
    def __init__(self):
        self.minimax_wrapper = MiniMaxWrapper()
    
    async def hash_bust(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Implementa hash busting para evitar detecção de duplicatas
        """
        speed = params.get("speed", 1.01)
        metadata = params.get("metadata", "clean")
        content = params.get("content", "")
        
        print(f"[GHOST] Executando hash_bust (speed={speed}, metadata={metadata})")
        
        # Gerar variações para hash busting
        busted_content = self._apply_hash_bust(content, speed)
        
        # Limpar metadata se solicitado
        cleaned_metadata = self._clean_metadata(metadata)
        
        # Gerar novo hash
        new_hash = self._generate_hash(busted_content)
        
        return {
            "original_hash": self._generate_hash(content),
            "new_hash": new_hash,
            "speed_factor": speed,
            "metadata_status": cleaned_metadata,
            "busted_content": busted_content[:200] + "..." if len(busted_content) > 200 else busted_content,
            "success": True
        }
    
    def _apply_hash_bust(self, content: str, speed: float) -> str:
        """Aplica alterações mínimas para mudar hash sem afetar conteúdo perceptível"""
        if not content:
            content = "Sample content for processing"
        
        # Adicionar caracteres invisíveis
        busted = content
        
        # Ajustar velocidade (para vídeos/áudio)
        if speed != 1.0:
            busted += f"\n<!-- speed_adjusted: {speed} -->"
        
        # Adicionar salt aleatório
        salt = ''.join(random.choices(string.ascii_letters + string.digits, k=8))
        busted += f"\n<!-- salt: {salt} -->"
        
        return busted
    
    def _clean_metadata(self, metadata_type: str) -> str:
        """Limpa metadata conforme especificado"""
        if metadata_type == "clean":
            return "metadata_stripped"
        elif metadata_type == "preserve":
            return "metadata_preserved"
        else:
            return "metadata_minimal"
    
    def _generate_hash(self, content: str) -> str:
        """Gera hash SHA256 do conteúdo"""
        return hashlib.sha256(content.encode()).hexdigest()[:16]
    
    async def stealth_process(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """Processamento stealth com MiniMax"""
        return await self.minimax_wrapper.process(params)
    
    async def execute(self, action: str, params: Dict[str, Any]) -> Dict[str, Any]:
        """Executa ação ghost"""
        if action == "hash_bust":
            return await self.hash_bust(params)
        elif action == "stealth_process":
            return await self.stealth_process(params)
        else:
            return {"error": f"Ação desconhecida: {action}"}


class MiniMaxWrapper:
    """Wrapper para integração com MiniMax API"""
    
    def __init__(self):
        self.api_key = os.getenv("MINIMAX_API_KEY", "")
        self.base_url = "https://api.minimax.chat/v1"
    
    async def process(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """Processa requisição via MiniMax"""
        if not self.api_key:
            return {
                "status": "mock",
                "message": "MiniMax API key não configurada",
                "result": "Processamento simulado"
            }
        
        # Implementação real da API MiniMax
        async with httpx.AsyncClient() as client:
            try:
                response = await client.post(
                    f"{self.base_url}/text/chatcompletion",
                    headers={"Authorization": f"Bearer {self.api_key}"},
                    json=params,
                    timeout=30.0
                )
                
                if response.status_code == 200:
                    return response.json()
                else:
                    return {
                        "status": "error",
                        "code": response.status_code,
                        "message": response.text
                    }
            except Exception as e:
                return {
                    "status": "error",
                    "message": str(e)
                }
