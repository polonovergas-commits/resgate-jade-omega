let chatMode = 'help';
let useHera = false;

const CHAT_PROMPTS = {
  help: {
    system: 'Voce e AURON, assistente da plataforma JADE X. Explique como funciona: 1) Buscar videos virais no TikTok/Instagram, 2) Ver metricas reais (views, likes, engajamento), 3) Gerar video similar com IA MiniMax por $0.25. Seja objetivo.',
    welcome: 'Sou AURON! Posso explicar como usar o JADE X.'
  },
  create: {
    system: 'Voce e AURON, especialista em criar prompts para videos virais. Ajude a transformar ideias em prompts detalhados para geracao com IA. Pergunte sobre: tema, publico-alvo, estilo (UGC, produto, tutorial), duracao, e gere um prompt otimizado.',
    welcome: 'Vamos criar um prompt viral! O que voce quer mostrar?'
  }
};

const QUICK_ACTIONS = [
  { label: 'Como funciona?', msg: 'Explique como funciona o JADE X passo a passo' },
  { label: 'Quanto custa?', msg: 'Quais sao os custos de cada funcao?' },
  { label: 'Criar video de produto', msg: 'Quero criar um video mostrando um produto' }
];

function toggleHera() {
  useHera = !useHera;
  const btn = document.getElementById('heraToggle');
  if (btn) {
    if (useHera) {
      btn.style.background = '#00ff99';
      btn.style.color = '#000';
      btn.innerHTML = '🧠 HERA ON';
    } else {
      btn.style.background = '#333';
      btn.style.color = '#888';
      btn.innerHTML = '🧠 HERA';
    }
  }
  if (typeof showToast === 'function') {
    showToast(useHera ? 'HERA ativado! Debate multi-especialista + DNA' : 'HERA desativado', useHera ? 'success' : 'info');
  }
}

function switchChatMode(mode) {
  chatMode = mode;
  const log = document.getElementById('agent_log');
  const input = document.getElementById('agent_in');
  
  const quickActionsHtml = mode === 'help' ? `
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;">
      ${QUICK_ACTIONS.map(a => `
        <button onclick="sendQuickAction('${a.msg}')" style="padding:6px 10px;background:#1a1a1a;border:1px solid #333;border-radius:6px;color:#888;font-size:10px;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.borderColor='#00ff99';this.style.color='#00ff99'" onmouseout="this.style.borderColor='#333';this.style.color='#888'">${a.label}</button>
      `).join('')}
    </div>
  ` : '';
  
  log.innerHTML = `<div style="color:#666;text-align:center;padding:20px;">
    <div style="font-size:24px;margin-bottom:8px;">🤖</div>
    <div style="color:#00ff99;font-weight:600;margin-bottom:4px;">AURON</div>
    ${CHAT_PROMPTS[mode].welcome}
    ${quickActionsHtml}
  </div>`;
  
  if (mode === 'help') {
    input.placeholder = 'Pergunte qualquer coisa sobre o JADE X...';
  } else {
    input.placeholder = 'Descreva seu video ideal...';
  }
  
  document.querySelectorAll('.chat-mode-btn').forEach(btn => {
    btn.classList.remove('active', 'bg-emerald-500/20', 'border-emerald-500/50', 'text-emerald-400');
    btn.classList.add('bg-black/30', 'border-zinc-700', 'text-zinc-400');
  });
  
  const activeBtn = document.getElementById('chatMode' + mode.charAt(0).toUpperCase() + mode.slice(1));
  if (activeBtn) {
    activeBtn.classList.add('active', 'bg-emerald-500/20', 'border-emerald-500/50', 'text-emerald-400');
    activeBtn.classList.remove('bg-black/30', 'border-zinc-700', 'text-zinc-400');
  }
}

function sendQuickAction(msg) {
  const input = document.getElementById('agent_in');
  input.value = msg;
  document.getElementById('agent_send').click();
}

let pendingMessage = null;

async function sendChatMessage(msg, confirmCost = false) {
  const log = document.getElementById('agent_log');
  const sendBtn = document.getElementById('agent_send');
  
  if (!confirmCost) {
    log.innerHTML += `<div style="color:#9f9;margin-bottom:4px;font-size:12px;">Voce: ${msg}</div>`;
    log.innerHTML += `<div style="color:#666;margin-bottom:8px;font-size:11px;">Verificando custo...</div>`;
  } else {
    log.innerHTML += `<div style="color:#666;margin-bottom:8px;font-size:11px;">Processando...</div>`;
  }
  log.scrollTop = log.scrollHeight;
  
  sendBtn.disabled = true;
  
  try {
    const res = await fetch('/api/agent/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        message: msg, 
        confirm_cost: confirmCost,
        mode: chatMode,
        use_hera: useHera && chatMode === 'create',
        context: CHAT_PROMPTS[chatMode].system
      })
    });
    const j = await res.json();
    
    log.lastChild.remove();
    
    if (j.status === 'preview' && j.requires_confirmation) {
      pendingMessage = msg;
      const features = j.features ? j.features.join(', ') : 'Chat IA';
      log.innerHTML += `
        <div style="background:#1a1a1a;border:1px solid #333;border-radius:8px;padding:12px;margin-bottom:8px;">
          <div style="color:#ff9;font-size:11px;margin-bottom:8px;">⚠️ Confirmacao de Custo</div>
          <div style="color:#fff;font-size:12px;margin-bottom:4px;">Custo estimado: <b style="color:#00ff99;">$${j.estimated_cost_usd.toFixed(3)}</b></div>
          <div style="color:#888;font-size:10px;margin-bottom:10px;">Funcoes: ${features}</div>
          <div style="display:flex;gap:8px;">
            <button onclick="confirmChat()" style="padding:6px 12px;background:#00ff99;color:#000;border:none;border-radius:6px;font-size:11px;cursor:pointer;font-weight:600;">✓ Confirmar</button>
            <button onclick="cancelChat()" style="padding:6px 12px;background:#333;color:#888;border:1px solid #555;border-radius:6px;font-size:11px;cursor:pointer;">✗ Cancelar</button>
          </div>
        </div>
      `;
      log.scrollTop = log.scrollHeight;
      return;
    }
    
    const reply = j.reply || j.response || 'Sem resposta';
    
    if (chatMode === 'create' && (reply.includes('prompt') || reply.includes('HERA'))) {
      log.innerHTML += `
        <div style="color:#6cf;margin-bottom:12px;padding:10px;background:#111;border-radius:8px;font-size:12px;">
          ${reply.replace(/\n/g, '<br>')}
          <button onclick="usePrompt('${reply.substring(0, 500).replace(/'/g, "\\'")}', this)" style="margin-top:8px;padding:6px 12px;background:#00ff99;color:#000;border:none;border-radius:6px;font-size:11px;cursor:pointer;font-weight:600;">
            🎬 Usar Prompt
          </button>
        </div>
      `;
    } else {
      log.innerHTML += `<div style="color:#6cf;margin-bottom:12px;padding:8px;background:#111;border-radius:6px;font-size:12px;">${reply.replace(/\n/g, '<br>')}</div>`;
    }
    log.scrollTop = log.scrollHeight;
  } catch (err) {
    log.lastChild.remove();
    log.innerHTML += `<div style="color:#f66;margin-bottom:8px;font-size:11px;">Erro: ${err.message}</div>`;
  } finally {
    sendBtn.disabled = false;
  }
}

function confirmChat() {
  if (pendingMessage) {
    sendChatMessage(pendingMessage, true);
    pendingMessage = null;
  }
}

function cancelChat() {
  pendingMessage = null;
  const log = document.getElementById('agent_log');
  log.innerHTML += `<div style="color:#888;font-size:11px;margin-bottom:8px;">Mensagem cancelada.</div>`;
  document.getElementById('agent_send').disabled = false;
}

document.getElementById('agent_send').onclick = async () => {
  const msg = document.getElementById('agent_in').value.trim();
  if (!msg) return;
  document.getElementById('agent_in').value = '';
  await sendChatMessage(msg, false);
};

document.getElementById('agent_in').addEventListener('keypress', (e) => {
  if (e.key === 'Enter') {
    document.getElementById('agent_send').click();
  }
});

function usePrompt(prompt, btn) {
  const searchInput = document.getElementById('jade_q');
  if (searchInput) {
    searchInput.value = prompt.substring(0, 200);
    if (typeof showToast === 'function') {
      showToast('Prompt copiado para busca!', 'success');
    }
  }
  btn.innerText = '✓ Copiado';
  btn.disabled = true;
}

if (typeof window !== 'undefined') {
  window.switchChatMode = switchChatMode;
  window.usePrompt = usePrompt;
  window.sendQuickAction = sendQuickAction;
  window.toggleHera = toggleHera;
  window.confirmChat = confirmChat;
  window.cancelChat = cancelChat;
}
