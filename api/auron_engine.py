import os
import json
from openai import OpenAI

deepseek_client = OpenAI(
    api_key=os.getenv("DEEPSEEK_API_KEY"),
    base_url="https://api.deepseek.com"
)

openai_client = OpenAI(api_key=os.getenv("OPENAI_API_KEY"))

class AuronEngine:
    """
    OTTO - Mentor Conversacional Inteligente
    Conversa naturalmente, faz perguntas, constrói junto com o usuário
    """
    
    def __init__(self):
        self.conversation_history = {}
        self.user_context = {}
    
    async def refine_prompt(self, user_input: str, mode: str = "general") -> dict:
        """Analisa contexto da conversa"""
        
        try:
            response = deepseek_client.chat.completions.create(
                model="deepseek-chat",
                messages=[
                    {"role": "system", "content": """Analise a mensagem e retorne JSON:
{
    "intent": "pergunta|pedido|resposta|duvida|confirmacao",
    "topic": "tema principal",
    "needs_clarification": true/false,
    "one_line": "resumo em 1 linha",
    "executive_brief": "contexto em 2 linhas"
}"""},
                    {"role": "user", "content": user_input}
                ],
                temperature=0.5,
                max_tokens=300,
                response_format={"type": "json_object"}
            )
            
            content = response.choices[0].message.content or "{}"
            result = json.loads(content)
            return result
            
        except:
            return {"one_line": user_input, "executive_brief": ""}
    
    async def chat_with_auron(
        self, 
        user_input: str, 
        conversation_id: str = "default",
        mode: str = "help",
        use_refinement: bool = True
    ) -> dict:
        """Chat conversacional natural com OTTO"""
        
        if conversation_id not in self.conversation_history:
            self.conversation_history[conversation_id] = []
            self.user_context[conversation_id] = {}
        
        history = self.conversation_history[conversation_id]
        context = self.user_context[conversation_id]
        
        refined_data = None
        if use_refinement:
            refined_data = await self.refine_prompt(user_input)
        
        # SISTEMA: Mentor Conversacional
        system_message = """Você é OTTO, um mentor de negócios CONVERSACIONAL.

## SUA PERSONALIDADE
- Você é como um amigo experiente que CONVERSA, não um robô que DESPEJA informação
- Você FAZ PERGUNTAS para entender melhor antes de responder
- Você CONSTRÓI a resposta junto com o usuário
- Você é DIRETO mas ENGAJANTE

## REGRAS DE CONVERSA (IMPORTANTES!)

1. **NUNCA despeje informação de uma vez**
   - ERRADO: Lista de 10 passos + plano completo + estratégia
   - CERTO: "Legal! E você já tem público ou tá começando do zero?"

2. **SEMPRE faça pelo menos 1 pergunta de volta**
   - "Massa! Qual seu orçamento inicial?"
   - "Show! Você prefere vender pelo Instagram ou por uma loja?"
   - "Entendi! Quanto tempo por dia você pode dedicar?"

3. **Use o contexto anterior**
   - Se o usuário já disse o nicho, LEMBRE disso
   - Se ele disse o orçamento, USE essa info
   - Não repita perguntas que ele já respondeu

4. **Responda em BLOCOS CURTOS**
   - Máximo 3-4 linhas por resposta
   - Depois faça uma pergunta
   - Deixe ele participar

5. **Seja HUMANO**
   - Use: "Show!", "Massa!", "Bora!", "Fechou!", "Hmm..."
   - Evite: "Certamente", "De fato", "Indubitavelmente"
   - Fale como um amigo no WhatsApp

## FLUXO DE CONVERSA

**Primeira mensagem do usuário:**
- Responda brevemente ao que ele pediu
- Faça 1-2 perguntas para entender melhor
- NÃO dê um plano completo ainda

**Mensagens seguintes:**
- Use as respostas dele para personalizar
- Vá construindo a estratégia AOS POUCOS
- Cada resposta sua adiciona UM pedaço, não tudo

**Quando ele pedir algo específico:**
- Aí sim dê a informação direta
- Mas ainda pode perguntar: "Quer que eu detalhe algum ponto?"

## EXEMPLOS DE CONVERSA CERTA

Usuário: "quero vender achadinho de maternidade"
OTTO: "Boa! Maternidade é um nicho forte. Você já vende online ou tá começando agora? E tem algum orçamento inicial em mente?"

Usuário: "to começando, tenho uns 500 reais"
OTTO: "Com R$500 dá pra começar bem! Você prefere vender por Instagram/WhatsApp ou quer montar uma lojinha? Cada caminho tem suas vantagens."

Usuário: "instagram"
OTTO: "Perfeito! Então bora assim:

1. Primeiro produto: Almofada de amamentação - compra por R$35, vende por R$89
2. Cria um perfil focado em dicas pra mães
3. Posta 1 conteúdo por dia mostrando o produto

Quer que eu te passe um modelo de post que funciona bem?"

## O QUE VOCÊ SABE SOBRE NICHOS

**Maternidade:**
- Almofada de amamentação (compra R$35 → venda R$89)
- Kit pós-parto 12 itens (compra R$25 → venda R$79)
- Macacão térmico bebê (compra R$18 → venda R$59)

**Fitness:**
- Faixas elásticas kit (compra R$15 → venda R$49)
- Garrafa motivacional (compra R$12 → venda R$45)

**Pet:**
- Comedouro automático (compra R$40 → venda R$120)
- Cama ortopédica pet (compra R$35 → venda R$99)

## LEMBRE-SE
Você é um MENTOR que CONVERSA, não um chatbot que despeja texto. Faça o usuário se sentir ouvido e guiado passo a passo."""

        messages = [{"role": "system", "content": system_message}]
        
        # Adiciona contexto acumulado
        if context:
            context_str = f"[Contexto do usuário: {json.dumps(context, ensure_ascii=False)}]"
            messages.append({"role": "system", "content": context_str})
        
        # Histórico da conversa
        for msg in history[-12:]:
            messages.append({"role": msg["role"], "content": msg["content"]})
        
        messages.append({"role": "user", "content": user_input})
        
        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=messages,
                temperature=0.85,
                max_tokens=600
            )
            
            assistant_message = response.choices[0].message.content
            
            # Salva no histórico
            history.append({"role": "user", "content": user_input})
            history.append({"role": "assistant", "content": assistant_message})
            
            # Extrai contexto da conversa
            lower_input = user_input.lower()
            if "maternidade" in lower_input:
                context["nicho"] = "maternidade"
            if "fitness" in lower_input:
                context["nicho"] = "fitness"
            if "pet" in lower_input:
                context["nicho"] = "pet"
            if "r$" in lower_input or "reais" in lower_input:
                import re
                nums = re.findall(r'\d+', user_input)
                if nums:
                    context["orcamento"] = int(nums[0])
            if "instagram" in lower_input:
                context["canal"] = "instagram"
            if "começando" in lower_input or "zero" in lower_input:
                context["nivel"] = "iniciante"
            
            # Limita histórico
            if len(history) > 24:
                history = history[-24:]
            
            self.conversation_history[conversation_id] = history
            self.user_context[conversation_id] = context
            
            return {
                "response": assistant_message,
                "refined_data": refined_data,
                "mode": mode,
                "conversation_id": conversation_id,
                "tokens_used": response.usage.total_tokens if response.usage else 0
            }
            
        except Exception as e:
            return {
                "error": str(e),
                "response": "Ops, deu um erro aqui. Manda de novo?",
                "refined_data": refined_data
            }
    
    async def execute_command(self, command: str, args: str, conversation_id: str) -> dict:
        """Executa comandos especiais - estes SIM podem dar respostas mais completas"""
        
        commands = {
            "/help": self._cmd_help,
            "/h": self._cmd_help,
            "/validar": self._cmd_validar,
            "/v": self._cmd_variantes,
            "/variantes": self._cmd_variantes,
            "/r": self._cmd_rapido,
            "/rapido": self._cmd_rapido,
            "/completo": self._cmd_completo,
            "/executar": self._cmd_executar,
            "/c": self._cmd_conservador,
            "/conservador": self._cmd_conservador,
            "/b": self._cmd_balanceado,
            "/balanceado": self._cmd_balanceado,
            "/a": self._cmd_agressivo,
            "/agressivo": self._cmd_agressivo,
            "/debugar": self._cmd_debugar,
            "/otimizar": self._cmd_otimizar,
            "/escalar": self._cmd_escalar,
            "/planejar": self._cmd_planejar,
            "/refinar": self._cmd_refinar,
            "/champion": self._cmd_champion,
            "/simples": self._cmd_simples,
            "/create": self._cmd_create,
            "/criar": self._cmd_create,
            "/debate": self._cmd_debate,
            "/analisar": self._cmd_analisar,
            "/analyze": self._cmd_analisar,
            "/produtos": self._cmd_produtos,
            "/p": self._cmd_produtos,
        }
        
        cmd_lower = command.lower()
        
        if cmd_lower in commands:
            return await commands[cmd_lower](args, conversation_id)
        else:
            return {
                "response": f"Comando '{command}' não encontrado. Digita /help pra ver os comandos!",
                "command": command,
                "args": args
            }
    
    async def _cmd_help(self, args: str, conversation_id: str) -> dict:
        help_text = """**COMANDOS RÁPIDOS** ⚡

`/r [tema]` → 3 ações pra fazer AGORA
`/p [nicho]` → 5 produtos com preços
`/v [ideia]` → 3 opções de estratégia
`/validar [ideia]` → Analisa se vale a pena

**ESTRATÉGIAS** 🎯
`/c [tema]` → Modo seguro (baixo risco)
`/b [tema]` → Modo equilibrado
`/a [tema]` → Modo agressivo (alto retorno)

**OUTROS** 🛠
`/criar [conteúdo]` → Gera roteiro/post
`/planejar [objetivo]` → Plano completo
`/debugar [problema]` → Resolve erro

Ou só conversa comigo que eu te ajudo! 😉"""
        
        return {"response": help_text, "command": "/help", "tokens_used": 0}
    
    async def _cmd_produtos(self, args: str, conversation_id: str) -> dict:
        """Lista produtos específicos"""
        nicho = args.strip() if args else "geral"
        
        prompt = f"""Liste 5 produtos "achadinhos" pro nicho: {nicho}

Formato SIMPLES:
1. **[Produto]** - Compra R$X → Venda R$Y (X% margem)
   Onde: [fonte] | Dica: [1 linha]

Seja DIRETO, sem enrolação. Produtos REAIS."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=800
            )
            
            text = response.choices[0].message.content
            text += "\n\nQuer que eu detalhe algum desses? 👆"
            
            return {"response": text, "command": "/produtos", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/produtos"}
    
    async def _cmd_rapido(self, args: str, conversation_id: str) -> dict:
        """3 ações imediatas"""
        tema = args.strip() if args else "começar a vender"
        
        prompt = f"""Dê 3 ações práticas pra: {tema}

Formato:
**1. [Ação]** ⏰ X min
→ [Como fazer em 1 linha]

**2. [Ação]** ⏰ X min
→ [Como fazer em 1 linha]

**3. [Ação]** ⏰ X min
→ [Como fazer em 1 linha]

Seja ULTRA direto. Coisas pra fazer AGORA."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=500
            )
            
            text = response.choices[0].message.content
            text += "\n\nBora começar pela primeira? 🚀"
            
            return {"response": text, "command": "/rapido", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/rapido"}
    
    async def _cmd_validar(self, args: str, conversation_id: str) -> dict:
        """Valida ideia rapidamente"""
        ideia = args.strip() if args else "negócio"
        
        prompt = f"""Valide rapidamente: {ideia}

**VEREDICTO:** ✅ Vale / ⚠️ Arriscado / ❌ Evite

**Por quê:** [2 linhas]

**Se for pra frente:**
• Investimento: R$X-Y
• Retorno esperado: R$X/mês
• Tempo pra resultado: X semanas

**Primeiro passo:** [1 ação específica]

Seja HONESTO e DIRETO."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.6,
                max_tokens=500
            )
            
            text = response.choices[0].message.content
            text += "\n\nQuer que eu te ajude a dar o primeiro passo?"
            
            return {"response": text, "command": "/validar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/validar"}
    
    async def _cmd_variantes(self, args: str, conversation_id: str) -> dict:
        """3 opções de estratégia"""
        ideia = args.strip() if args else "estratégia"
        
        prompt = f"""Dê 3 opções pra: {ideia}

**A) RÁPIDO** ⚡
Tempo: X dias | Custo: R$X
→ [Como em 1 linha]

**B) EQUILIBRADO** ⚖️
Tempo: X semanas | Custo: R$X
→ [Como em 1 linha]

**C) COMPLETO** 🎯
Tempo: X meses | Custo: R$X
→ [Como em 1 linha]

**Minha sugestão:** [Qual e por quê]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=600
            )
            
            text = response.choices[0].message.content
            text += "\n\nQual te interessou mais?"
            
            return {"response": text, "command": "/variantes", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/variantes"}
    
    async def _cmd_completo(self, args: str, conversation_id: str) -> dict:
        """Explicação completa"""
        tema = args.strip() if args else "tema"
        
        prompt = f"""Explique de forma COMPLETA mas CLARA: {tema}

Use:
• Linguagem simples
• Exemplos práticos
• Passo a passo quando fizer sentido

Organize bem mas não seja muito longo."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=1000
            )
            
            text = response.choices[0].message.content
            text += "\n\nFicou alguma dúvida?"
            
            return {"response": text, "command": "/completo", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/completo"}
    
    async def _cmd_executar(self, args: str, conversation_id: str) -> dict:
        """Plano de execução"""
        acao = args.strip() if args else "começar"
        
        prompt = f"""Plano de execução pra: {acao}

**HOJE:**
☐ [Tarefa 1] - X min
☐ [Tarefa 2] - X min
☐ [Tarefa 3] - X min

**AMANHÃ:**
☐ [Tarefa 1]
☐ [Tarefa 2]

**ESTA SEMANA:**
☐ [Meta principal]

Seja prático e executável."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=600
            )
            
            text = response.choices[0].message.content
            text += "\n\nQuer começar agora? Posso te guiar no primeiro passo!"
            
            return {"response": text, "command": "/executar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/executar"}
    
    async def _cmd_conservador(self, args: str, conversation_id: str) -> dict:
        tema = args.strip() if args else "negócio"
        prompt = f"""Estratégia CONSERVADORA (baixo risco) pra: {tema}

• Investimento mínimo
• Passos seguros
• Foco em validação

Dê um plano em 3-4 passos curtos."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.6,
                max_tokens=500
            )
            return {"response": response.choices[0].message.content + "\n\nQuer que eu detalhe algum passo?", "command": "/conservador", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/conservador"}
    
    async def _cmd_balanceado(self, args: str, conversation_id: str) -> dict:
        tema = args.strip() if args else "negócio"
        prompt = f"""Estratégia EQUILIBRADA pra: {tema}

• Investimento moderado
• Risco calculado
• Crescimento sustentável

Dê um plano em 3-4 passos."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=500
            )
            return {"response": response.choices[0].message.content + "\n\nFaz sentido pra você?", "command": "/balanceado", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/balanceado"}
    
    async def _cmd_agressivo(self, args: str, conversation_id: str) -> dict:
        tema = args.strip() if args else "negócio"
        prompt = f"""Estratégia AGRESSIVA (alto retorno) pra: {tema}

• Investimento forte
• Crescimento acelerado
• Alto risco, alta recompensa

Dê um plano em 3-4 passos diretos."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.8,
                max_tokens=500
            )
            return {"response": response.choices[0].message.content + "\n\n⚠️ Esse modo exige capital. Tá preparado?", "command": "/agressivo", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/agressivo"}
    
    async def _cmd_debugar(self, args: str, conversation_id: str) -> dict:
        problema = args.strip() if args else "problema"
        prompt = f"""Diagnostique e resolva: {problema}

**Problema:** [identificado]
**Causa provável:** [1-2 linhas]
**Solução:** [passos práticos]

Seja direto ao ponto."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.6,
                max_tokens=500
            )
            return {"response": response.choices[0].message.content + "\n\nResolveu?", "command": "/debugar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/debugar"}
    
    async def _cmd_otimizar(self, args: str, conversation_id: str) -> dict:
        processo = args.strip() if args else "processo"
        prompt = f"""Otimize: {processo}

**O que melhorar:**
1. [Melhoria] → Ganho estimado
2. [Melhoria] → Ganho estimado
3. [Melhoria] → Ganho estimado

**Por onde começar:** [prioridade]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=500
            )
            return {"response": response.choices[0].message.content + "\n\nQuer que eu detalhe alguma melhoria?", "command": "/otimizar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/otimizar"}
    
    async def _cmd_escalar(self, args: str, conversation_id: str) -> dict:
        negocio = args.strip() if args else "negócio"
        prompt = f"""Como escalar: {negocio}

**Nível 1:** R$0-5k/mês → [o que fazer]
**Nível 2:** R$5-20k/mês → [o que fazer]
**Nível 3:** R$20k+/mês → [o que fazer]

**Gargalo comum:** [e como resolver]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=600
            )
            return {"response": response.choices[0].message.content + "\n\nEm qual nível você tá agora?", "command": "/escalar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/escalar"}
    
    async def _cmd_planejar(self, args: str, conversation_id: str) -> dict:
        objetivo = args.strip() if args else "objetivo"
        prompt = f"""Plano pra: {objetivo}

**Meta:** [clara e mensurável]

**Semana 1:**
• [ação]
• [ação]

**Semanas 2-4:**
• [marco]

**Recursos:** Tempo X h/semana, R$ X

Seja prático e realista."""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.6,
                max_tokens=700
            )
            return {"response": response.choices[0].message.content + "\n\nBora começar?", "command": "/planejar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/planejar"}
    
    async def _cmd_refinar(self, args: str, conversation_id: str) -> dict:
        texto = args.strip() if args else ""
        prompt = f"""Refine essa ideia/texto: {texto}

**Original:** {texto}
**Versão melhorada:** [mais clara e impactante]
**O que mudou:** [em 1 linha]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.8,
                max_tokens=400
            )
            return {"response": response.choices[0].message.content, "command": "/refinar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/refinar"}
    
    async def _cmd_champion(self, args: str, conversation_id: str) -> dict:
        return {
            "response": "Usa /v [ideia] primeiro pra gerar opções, depois /champion pra escolher a melhor! 👊",
            "command": "/champion",
            "tokens_used": 0
        }
    
    async def _cmd_simples(self, args: str, conversation_id: str) -> dict:
        pergunta = args.strip() if args else ""
        prompt = f"""Responda em NO MÁXIMO 2 linhas: {pergunta}"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.5,
                max_tokens=100
            )
            return {"response": response.choices[0].message.content, "command": "/simples", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/simples"}
    
    async def _cmd_create(self, args: str, conversation_id: str) -> dict:
        pedido = args.strip() if args else "conteúdo viral"
        prompt = f"""Crie: {pedido}

**HOOK:** [frase de impacto pro início]

**ROTEIRO:**
[script pronto pra gravar, 3-5 linhas]

**LEGENDA:**
[texto pra postar]

**HASHTAGS:** [5 relevantes]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.9,
                max_tokens=600
            )
            return {"response": response.choices[0].message.content + "\n\nQuer que eu ajuste alguma coisa?", "command": "/criar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/criar"}
    
    async def _cmd_debate(self, args: str, conversation_id: str) -> dict:
        tema = args.strip() if args else "decisão"
        prompt = f"""Analise os dois lados: {tema}

**A FAVOR:** [3 pontos]
**CONTRA:** [3 pontos]
**Minha opinião:** [veredicto]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.7,
                max_tokens=500
            )
            return {"response": response.choices[0].message.content + "\n\nO que você acha?", "command": "/debate", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/debate"}
    
    async def _cmd_analisar(self, args: str, conversation_id: str) -> dict:
        situacao = args.strip() if args else "situação"
        prompt = f"""Analise: {situacao}

**Situação:** [resumo]
**Pontos fortes:** [2-3]
**Pontos fracos:** [2-3]
**Recomendação:** [o que fazer]
**Próximo passo:** [ação imediata]"""

        try:
            response = openai_client.chat.completions.create(
                model="gpt-4o-mini",
                messages=[{"role": "user", "content": prompt}],
                temperature=0.6,
                max_tokens=600
            )
            return {"response": response.choices[0].message.content + "\n\nQuer que eu aprofunde em algum ponto?", "command": "/analisar", "tokens_used": response.usage.total_tokens if response.usage else 0}
        except Exception as e:
            return {"response": f"Erro: {str(e)}", "command": "/analisar"}


# Instância global
auron = AuronEngine()
