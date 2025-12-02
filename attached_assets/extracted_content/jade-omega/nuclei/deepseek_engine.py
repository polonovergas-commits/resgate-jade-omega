"""
JADE Ω - DeepSeek Engine
Geração de copy viral e hooks usando DeepSeek
"""
import os
from typing import Dict, Any
from openai import OpenAI

class DeepSeekEngine:
    """Motor DeepSeek para copywriting viral"""
    
    def __init__(self):
        self.client = None
        api_key = os.getenv("OPENAI_API_KEY", "")
        
        if api_key:
            # Usar OpenAI client (compatível com DeepSeek via base_url)
            self.client = OpenAI()
    
    async def generate_viral_hook(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Gera hooks virais para conteúdo
        """
        topic = params.get("topic", "")
        style = params.get("style", "engaging")
        platform = params.get("platform", "tiktok")
        
        print(f"[DEEPSEEK] Gerando viral hook para: {topic}")
        
        if not self.client:
            return {
                "status": "no_llm",
                "hooks": [
                    f"🔥 Você não vai acreditar nisso sobre {topic}!",
                    f"⚡ O segredo de {topic} que ninguém te conta",
                    f"💎 {topic}: A verdade que mudou tudo"
                ]
            }
        
        try:
            prompt = f"""Crie 5 hooks virais para {platform} sobre o tema: {topic}

Estilo: {style}
Requisitos:
- Máximo 150 caracteres
- Alta taxa de clique
- Gatilhos emocionais
- Adequado para {platform}

Retorne apenas os hooks, um por linha."""
            
            response = self.client.chat.completions.create(
                model="gpt-4.1-mini",
                messages=[
                    {"role": "system", "content": "Você é um expert em copywriting viral."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.8,
                max_tokens=500
            )
            
            hooks_text = response.choices[0].message.content
            hooks = [h.strip() for h in hooks_text.split('\n') if h.strip()]
            
            return {
                "status": "success",
                "hooks": hooks,
                "topic": topic,
                "platform": platform
            }
            
        except Exception as e:
            return {
                "status": "error",
                "message": str(e)
            }
    
    async def generate_script(self, params: Dict[str, Any]) -> Dict[str, Any]:
        """
        Gera script completo para vídeo/conteúdo
        """
        topic = params.get("topic", "")
        duration = params.get("duration", 60)
        tone = params.get("tone", "casual")
        
        print(f"[DEEPSEEK] Gerando script de {duration}s")
        
        if not self.client:
            return {
                "status": "no_llm",
                "script": f"Script mock para {topic} ({duration}s)"
            }
        
        try:
            prompt = f"""Crie um script de vídeo sobre: {topic}

Duração: {duration} segundos
Tom: {tone}

Inclua:
- Hook inicial (3-5s)
- Desenvolvimento (corpo principal)
- CTA final

Formate com marcações de tempo."""
            
            response = self.client.chat.completions.create(
                model="gpt-4.1-mini",
                messages=[
                    {"role": "system", "content": "Você é um roteirista de conteúdo viral."},
                    {"role": "user", "content": prompt}
                ],
                temperature=0.7,
                max_tokens=1500
            )
            
            script = response.choices[0].message.content
            
            return {
                "status": "success",
                "script": script,
                "duration": duration,
                "topic": topic
            }
            
        except Exception as e:
            return {
                "status": "error",
                "message": str(e)
            }
    
    async def execute(self, prompt_type: str, params: Dict[str, Any]) -> Dict[str, Any]:
        """Executa geração baseada no tipo de prompt"""
        if prompt_type == "viral_hook":
            return await self.generate_viral_hook(params)
        elif prompt_type == "script":
            return await self.generate_script(params)
        else:
            return {"error": f"Tipo de prompt desconhecido: {prompt_type}"}
