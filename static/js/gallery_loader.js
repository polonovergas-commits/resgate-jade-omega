async function loadGallery(){
  const galleryContainer = document.getElementById('gallery_container');
  if (!galleryContainer) return;
  
  try {
    const resp = await fetch('/api/videos');
    const j = await resp.json();
    
    if (!j.videos || j.videos.length === 0) {
      galleryContainer.innerHTML = `
        <div class="text-center py-8">
          <div class="text-4xl mb-3">🎬</div>
          <div class="text-zinc-400 font-medium mb-2">Nenhum video na galeria</div>
          <div class="text-zinc-600 text-sm mb-4">Faca uma busca viral e clique em "Gerar Video" para criar conteudo com IA</div>
          <div class="text-emerald-400 text-xs">Custo por video: $0.25 (MiniMax)</div>
        </div>
      `;
      return;
    }
    
    const readyCount = j.videos.filter(v => v.status === 'ready').length;
    const generatingCount = j.videos.filter(v => v.status === 'generating').length;
    const errorCount = j.videos.filter(v => v.status === 'error').length;
    const totalCost = j.videos.length * 0.25;
    
    galleryContainer.innerHTML = `
      <div style="display:flex;gap:12px;margin-bottom:16px;padding:12px;background:#111;border-radius:10px;border:1px solid #333;">
        <div style="flex:1;text-align:center;padding:8px;">
          <div style="color:#00ff99;font-size:20px;font-weight:bold;">${readyCount}</div>
          <div style="color:#888;font-size:11px;">Prontos</div>
        </div>
        <div style="flex:1;text-align:center;padding:8px;border-left:1px solid #333;">
          <div style="color:#fbbf24;font-size:20px;font-weight:bold;">${generatingCount}</div>
          <div style="color:#888;font-size:11px;">Gerando</div>
        </div>
        <div style="flex:1;text-align:center;padding:8px;border-left:1px solid #333;">
          <div style="color:#ef4444;font-size:20px;font-weight:bold;">${errorCount}</div>
          <div style="color:#888;font-size:11px;">Erros</div>
        </div>
        <div style="flex:1;text-align:center;padding:8px;border-left:1px solid #333;">
          <div style="color:#a78bfa;font-size:20px;font-weight:bold;">$${totalCost.toFixed(2)}</div>
          <div style="color:#888;font-size:11px;">Investido</div>
        </div>
      </div>
    `;
    
    j.videos.forEach(v => {
      const card = document.createElement('div');
      card.className = 'video-card-gallery';
      card.style.cssText = 'display:inline-block; margin:8px; padding:12px; background:#111; border:1px solid #333; border-radius:12px; text-align:center; vertical-align:top; min-width:180px;';
      
      const statusColor = v.status === 'ready' ? '#00ff99' : (v.status === 'generating' ? '#fbbf24' : (v.status === 'error' ? '#ef4444' : '#888'));
      const statusText = v.status === 'ready' ? 'Pronto' : (v.status === 'generating' ? 'Gerando' : (v.status === 'error' ? 'Erro' : v.status));
      const hasValidThumb = v.thumb && v.thumb !== 'null' && v.thumb !== null;
      const hasVideoUrl = v.video_url && v.video_url !== 'null';
      
      let thumbContent;
      if (hasVideoUrl && v.status === 'ready') {
        thumbContent = `<video src="${v.video_url}" style="width:100%;height:100%;object-fit:cover;" muted loop onmouseenter="this.play()" onmouseleave="this.pause();this.currentTime=0;" poster="${v.thumb || ''}"></video>`;
      } else if (hasValidThumb) {
        thumbContent = `<img src="${v.thumb}" style="width:100%;height:100%;object-fit:cover;" onerror="this.style.display='none';this.parentElement.innerHTML='<div style=\\'display:flex;align-items:center;justify-content:center;height:100%;color:#666;font-size:24px;\\'>🎬</div>'" />`;
      } else if (v.status === 'generating') {
        thumbContent = `<div style="display:flex;align-items:center;justify-content:center;height:100%;flex-direction:column;">
          <div style="width:24px;height:24px;border:2px solid #fbbf24;border-top-color:transparent;border-radius:50%;animation:spin 1s linear infinite;"></div>
          <div style="color:#fbbf24;font-size:10px;margin-top:4px;">${v.progress || 0}%</div>
        </div>`;
      } else if (v.status === 'error') {
        thumbContent = `<div style="display:flex;align-items:center;justify-content:center;height:100%;flex-direction:column;">
          <div style="color:#ef4444;font-size:24px;">⚠️</div>
        </div>`;
      } else {
        thumbContent = `<div style="display:flex;align-items:center;justify-content:center;height:100%;color:#666;font-size:24px;">🎬</div>`;
      }
      
      let actionButtons;
      if (v.status === 'ready' && hasVideoUrl) {
        actionButtons = `
          <a href="${v.video_url}" target="_blank" style="background:#00ff99;color:#000;border:none;padding:6px 12px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;text-decoration:none;display:inline-block;">▶ Assistir</a>
          <button onclick="replicateVideo('${v.id}')" style="background:#333;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:11px;cursor:pointer;">🤖 Gerar Similar</button>
        `;
      } else if (v.status === 'error') {
        actionButtons = `
          <button onclick="replicateVideo('${v.id}')" style="background:#ef4444;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">🤖 Tentar Novamente</button>
          <button onclick="deleteVideo('${v.id}')" style="background:#333;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:11px;cursor:pointer;">Remover</button>
        `;
      } else {
        actionButtons = `
          <button onclick="replicateVideo('${v.id}')" style="background:#00ff99;color:#000;border:none;padding:6px 12px;border-radius:6px;font-size:11px;font-weight:600;cursor:pointer;">🤖 Gerar Video</button>
          <button onclick="openTutorial()" style="background:#333;color:#fff;border:none;padding:6px 12px;border-radius:6px;font-size:11px;cursor:pointer;">Ajuda</button>
        `;
      }
      
      card.innerHTML = `
        <div style="width:160px;height:90px;background:#222;border-radius:8px;overflow:hidden;margin-bottom:8px;position:relative;">
          ${thumbContent}
          ${v.status === 'generating' && v.progress > 0 ? `<div style="position:absolute;bottom:0;left:0;right:0;height:3px;background:#333;"><div style="height:100%;background:#fbbf24;width:${v.progress}%;transition:width 0.3s;"></div></div>` : ''}
        </div>
        <div style="font-weight:600;color:#fff;font-size:12px;margin-bottom:4px;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v.title || 'Video'}">${v.title || 'Video'}</div>
        <div style="font-size:11px;color:#888;margin-bottom:8px;">
          Status: <span style="color:${statusColor}">${statusText}</span>
          ${v.status === 'generating' && v.progress > 0 ? ` (${v.progress}%)` : ''}
        </div>
        ${v.error ? `<div style="font-size:10px;color:#ef4444;margin-bottom:8px;max-width:160px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;" title="${v.error}">${v.error}</div>` : ''}
        <div style="display:flex;gap:6px;justify-content:center;flex-wrap:wrap;">
          ${actionButtons}
        </div>
      `;
      galleryContainer.appendChild(card);
    });
    
    const hasGenerating = j.videos.some(v => v.status === 'generating');
    if (hasGenerating) {
      setTimeout(loadGallery, 5000);
    }
  } catch (err) {
    galleryContainer.innerHTML = '<div class="text-center text-red-400 py-8">Erro ao carregar galeria.</div>';
    console.error('Gallery error:', err);
  }
}

async function deleteVideo(id) {
  if (!confirm('Remover este video da galeria?')) return;
  try {
    await fetch('/api/videos/delete', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ video_id: id })
    });
    loadGallery();
  } catch (err) {
    alert('Erro ao remover: ' + err.message);
  }
}

async function replicateVideo(id) {
  try {
    const previewResp = await fetch('/api/videos/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ video_id: id, action: 'generate', confirm_cost: false })
    });
    const preview = await previewResp.json();
    
    if (preview.error) {
      if (typeof showToast === 'function') {
        showToast(preview.error, 'error');
      } else {
        alert('Erro: ' + preview.error);
      }
      return;
    }
    
    const confirmMsg = `${preview.message}\n\nDeseja continuar?`;
    if (!confirm(confirmMsg)) return;
    
    const confirmResp = await fetch('/api/videos/action', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ video_id: id, action: 'generate', confirm_cost: true })
    });
    const data = await confirmResp.json();
    
    if (data.status === 'queued') {
      if (typeof showToast === 'function') {
        showToast(`Video em geracao! Tempo estimado: ${data.estimated_time || '2-5 min'}`, 'success');
      } else {
        alert(`Video em geracao!\nTempo estimado: ${data.estimated_time || '2-5 min'}`);
      }
      loadGallery();
    } else if (data.error) {
      if (typeof showToast === 'function') {
        showToast(data.error, 'error');
      } else {
        alert('Erro: ' + data.error);
      }
    }
  } catch (err) {
    if (typeof showToast === 'function') {
      showToast('Erro ao gerar: ' + err.message, 'error');
    } else {
      alert('Erro ao gerar: ' + err.message);
    }
  }
}

function openTutorial() {
  const modal = document.getElementById('tutorialModal');
  if (modal) {
    modal.style.display = 'flex';
  } else {
    showTutorialModal();
  }
}

function showTutorialModal() {
  const overlay = document.createElement('div');
  overlay.id = 'tutorialModal';
  overlay.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.9);display:flex;align-items:center;justify-content:center;z-index:1000;';
  overlay.innerHTML = `
    <div style="background:#111;border:1px solid #333;border-radius:16px;padding:24px;max-width:500px;max-height:80vh;overflow:auto;">
      <h2 style="color:#00ff99;margin-bottom:16px;font-size:20px;">Tutorial JADE X</h2>
      
      <div style="margin-bottom:16px;padding:12px;background:#1a1a1a;border-radius:8px;">
        <div style="color:#00ff99;font-weight:600;margin-bottom:4px;">1. Busca Interativa</div>
        <div style="color:#999;font-size:13px;">Digite URL, palavra-chave ou nicho e clique em Buscar. O sistema mostra um preview com custo estimado antes de executar.</div>
      </div>
      
      <div style="margin-bottom:16px;padding:12px;background:#1a1a1a;border-radius:8px;">
        <div style="color:#00ff99;font-weight:600;margin-bottom:4px;">2. Confirmacao de Custo</div>
        <div style="color:#999;font-size:13px;">Nenhuma acao paga e executada sem sua confirmacao. Voce sempre vera o custo estimado antes.</div>
      </div>
      
      <div style="margin-bottom:16px;padding:12px;background:#1a1a1a;border-radius:8px;">
        <div style="color:#00ff99;font-weight:600;margin-bottom:4px;">3. Galeria de Videos</div>
        <div style="color:#999;font-size:13px;">Videos criados aparecem na galeria. Use "Replicar" para criar variacoes ou "Analisar" para insights.</div>
      </div>
      
      <div style="margin-bottom:16px;padding:12px;background:#1a1a1a;border-radius:8px;">
        <div style="color:#00ff99;font-weight:600;margin-bottom:4px;">4. Agent Chat (AURON)</div>
        <div style="color:#999;font-size:13px;">Converse com a IA para estrategias de marketing viral. Ative AURON para prompts refinados.</div>
      </div>
      
      <button onclick="closeTutorialModal()" style="width:100%;background:#00ff99;color:#000;border:none;padding:12px;border-radius:8px;font-weight:600;cursor:pointer;margin-top:8px;">Entendi!</button>
    </div>
  `;
  overlay.onclick = (e) => { if (e.target === overlay) closeTutorialModal(); };
  document.body.appendChild(overlay);
}

function closeTutorialModal() {
  const modal = document.getElementById('tutorialModal');
  if (modal) modal.remove();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadGallery);
} else {
  loadGallery();
}
