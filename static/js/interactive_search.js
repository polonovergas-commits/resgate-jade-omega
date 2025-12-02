let currentSearchMode = 'keyword';
let currentChannel = 'social';
let currentSocialSource = 'tiktok';
let currentMarketSource = 'tiktokshop';
let currentMaxDays = 7;

let kpiAnimationInterval = null;
let chartAnimationInterval = null;

function selectMaxDays(days) {
  currentMaxDays = days;
  document.querySelectorAll('.days-btn').forEach(btn => {
    btn.classList.remove('active', 'border-jade/50', 'text-jade');
    btn.classList.add('border-zinc-700', 'text-zinc-400');
  });
  const activeBtn = document.querySelector(`.days-btn[data-days="${days}"]`);
  if (activeBtn) {
    activeBtn.classList.remove('border-zinc-700', 'text-zinc-400');
    activeBtn.classList.add('active', 'border-jade/50', 'text-jade');
  }
}

function getVelocityChart() {
  return window.velocityChart || null;
}

function startSearchAnimation() {
  const kpiReplicate = document.getElementById('kpiReplicate');
  const kpiAnalyze = document.getElementById('kpiAnalyze');
  const kpiSkip = document.getElementById('kpiSkip');
  
  if (kpiAnimationInterval) clearInterval(kpiAnimationInterval);
  if (chartAnimationInterval) clearInterval(chartAnimationInterval);
  
  let tick = 0;
  kpiAnimationInterval = setInterval(() => {
    tick++;
    const pulse = Math.sin(tick * 0.3) * 0.5 + 0.5;
    
    if (kpiReplicate) {
      kpiReplicate.textContent = Math.floor(pulse * 3);
      kpiReplicate.style.opacity = 0.5 + pulse * 0.5;
    }
    if (kpiAnalyze) {
      kpiAnalyze.textContent = Math.floor(pulse * 2);
      kpiAnalyze.style.opacity = 0.5 + pulse * 0.5;
    }
    if (kpiSkip) {
      kpiSkip.textContent = Math.floor((1 - pulse) * 2);
      kpiSkip.style.opacity = 0.5 + (1 - pulse) * 0.5;
    }
  }, 100);
  
  const chart = getVelocityChart();
  if (chart && chart.data && chart.data.datasets && chart.data.datasets[0]) {
    let chartTick = 0;
    chartAnimationInterval = setInterval(() => {
      chartTick++;
      const newData = chart.data.datasets[0].data.map((_, i) => {
        const wave = Math.sin((chartTick + i * 2) * 0.2) * 0.3;
        const noise = (Math.random() - 0.5) * 0.1;
        return Math.max(0, wave + noise + 0.2);
      });
      chart.data.datasets[0].data = newData;
      chart.update('none');
    }, 150);
  }
}

function stopSearchAnimation() {
  if (kpiAnimationInterval) {
    clearInterval(kpiAnimationInterval);
    kpiAnimationInterval = null;
  }
  if (chartAnimationInterval) {
    clearInterval(chartAnimationInterval);
    chartAnimationInterval = null;
  }
}

function updateVelocityAnalysis(videos) {
  stopSearchAnimation();
  
  const kpiReplicate = document.getElementById('kpiReplicate');
  const kpiAnalyze = document.getElementById('kpiAnalyze');
  const kpiSkip = document.getElementById('kpiSkip');
  
  let replicate = 0, analyze = 0, skip = 0;
  
  videos.forEach(video => {
    const score = video.score || 50;
    if (score >= 80) replicate++;
    else if (score >= 60) analyze++;
    else skip++;
  });
  
  animateCounter(kpiReplicate, replicate, '#00FF99');
  animateCounter(kpiAnalyze, analyze, '#3b82f6');
  animateCounter(kpiSkip, skip, '#71717a');
  
  const chart = getVelocityChart();
  if (chart && chart.data && chart.data.datasets && chart.data.datasets[0]) {
    const velocityData = videos.map((v, i) => {
      const score = v.score || 50;
      const velocity = v.velocity === 'Alta' ? 1.2 : v.velocity === 'Media' ? 0.7 : 0.3;
      return velocity + (Math.random() * 0.2);
    });
    
    while (velocityData.length < 7) {
      velocityData.push(velocityData[velocityData.length - 1] * 0.8 || 0.1);
    }
    
    chart.data.datasets[0].data = velocityData.slice(0, 7);
    if (chart.options && chart.options.scales && chart.options.scales.y) {
      chart.options.scales.y.max = Math.max(...velocityData) + 0.3;
    }
    chart.update();
  }
}

function formatNumber(num) {
  if (!num || isNaN(num)) return '0';
  if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
  if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
  return num.toString();
}

function calculateROI(video) {
  const views = parseInt(video.views) || 0;
  const likes = parseInt(video.likes) || 0;
  const comments = parseInt(video.comments) || 0;
  const shares = parseInt(video.shares) || 0;
  
  const engagementRate = views > 0 ? ((likes + comments + shares) / views * 100).toFixed(2) : 0;
  const estimatedCPM = views > 0 ? (views / 1000 * 0.02).toFixed(2) : 0;
  const viralPotential = Math.min(100, Math.round((likes / Math.max(views, 1)) * 1000 + (comments / Math.max(views, 1)) * 5000));
  
  return { engagementRate, estimatedCPM, viralPotential };
}

function animateCounter(element, target, color) {
  if (!element) return;
  
  element.style.opacity = '1';
  let current = parseInt(element.textContent) || 0;
  const duration = 800;
  const steps = 20;
  const increment = (target - current) / steps;
  let step = 0;
  
  const animation = setInterval(() => {
    step++;
    current += increment;
    element.textContent = Math.round(current);
    
    if (step >= steps) {
      clearInterval(animation);
      element.textContent = target;
      element.style.transform = 'scale(1.1)';
      setTimeout(() => {
        element.style.transform = 'scale(1)';
      }, 150);
    }
  }, duration / steps);
}

const MODE_CONFIG = {
  keyword: {
    placeholder: {
      social: 'Ex: fitness, skincare, receitas...',
      marketplace: 'Ex: fone bluetooth, organizador, escova...',
      crossover: 'Ex: massageador, led, gadget...'
    },
    label: 'Produto'
  },
  url: {
    placeholder: {
      social: 'Cole URL do TikTok, Instagram ou YouTube...',
      marketplace: 'Cole URL do produto (Amazon, Shopee, ML)...',
      crossover: 'Cole qualquer URL de produto ou video...'
    },
    label: 'URL'
  },
  niche: {
    placeholder: {
      social: 'Ex: beleza, tech, pets, casa...',
      marketplace: 'Ex: eletronicos, casa, moda...',
      crossover: 'Ex: saude, fitness, decoracao...'
    },
    label: 'Nicho'
  },
  competitor: {
    placeholder: {
      social: '@usuario do TikTok ou Instagram...',
      marketplace: 'Nome da loja ou seller...',
      crossover: 'Loja ou criador de conteudo...'
    },
    label: 'Concorrente',
    action: {
      social: 'Rastrear perfil',
      marketplace: 'Analisar loja',
      crossover: 'Espionar concorrente'
    }
  }
};

function setChannel(channel) {
  currentChannel = channel;
  
  document.querySelectorAll('.channel-btn').forEach(btn => {
    btn.classList.remove('bg-purple-500/20', 'border-purple-500/50', 'text-purple-400');
    btn.classList.remove('bg-orange-500/20', 'border-orange-500/50', 'text-orange-400');
    btn.classList.remove('bg-gradient-to-r', 'from-purple-500/20', 'to-orange-500/20');
    btn.classList.add('bg-black/30', 'border-zinc-700', 'text-zinc-400');
  });
  
  const activeBtn = document.getElementById('channel' + channel.charAt(0).toUpperCase() + channel.slice(1));
  if (activeBtn) {
    activeBtn.classList.remove('bg-black/30', 'border-zinc-700', 'text-zinc-400');
    if (channel === 'social') {
      activeBtn.classList.add('bg-purple-500/20', 'border-purple-500/50', 'text-purple-400');
    } else if (channel === 'marketplace') {
      activeBtn.classList.add('bg-orange-500/20', 'border-orange-500/50', 'text-orange-400');
    } else {
      activeBtn.classList.add('bg-gradient-to-r', 'from-purple-500/20', 'to-orange-500/20', 'border-purple-500/50', 'text-white');
    }
  }
  
  document.getElementById('socialPanel').style.display = channel === 'social' ? 'block' : 'none';
  document.getElementById('marketplacePanel').style.display = channel === 'marketplace' ? 'block' : 'none';
  document.getElementById('crossoverPanel').style.display = channel === 'crossover' ? 'block' : 'none';
  
  updatePlaceholder();
}

function setSocialSource(source, evt) {
  currentSocialSource = source;
  document.querySelectorAll('.social-src').forEach(btn => {
    btn.classList.remove('active', 'border-pink-500/50', 'text-pink-400');
    btn.classList.add('border-zinc-700', 'text-zinc-400');
  });
  const target = evt ? (evt.target || evt.currentTarget) : (event ? event.target : null);
  if (target) {
    target.classList.add('active', 'border-pink-500/50', 'text-pink-400');
    target.classList.remove('border-zinc-700', 'text-zinc-400');
  }
  if (typeof showToast === 'function') {
    const labels = { tiktok: 'TikTok', instagram: 'Instagram', youtube: 'YouTube' };
    showToast(`Fonte: ${labels[source] || source}`, 'info');
  }
}

function setMarketSource(source, evt) {
  currentMarketSource = source;
  document.querySelectorAll('.market-src').forEach(btn => {
    btn.classList.remove('active', 'border-orange-500/50', 'text-orange-400');
    btn.classList.add('border-zinc-700', 'text-zinc-400');
  });
  const target = evt ? (evt.target || evt.currentTarget) : (event ? event.target : null);
  if (target) {
    target.classList.add('active', 'border-orange-500/50', 'text-orange-400');
    target.classList.remove('border-zinc-700', 'text-zinc-400');
  }
}

function setSearchMode(mode) {
  currentSearchMode = mode;
  
  document.querySelectorAll('.search-mode-btn').forEach(btn => {
    btn.classList.remove('active', 'border-emerald-500', 'bg-emerald-500/10');
    btn.classList.add('border-zinc-700', 'bg-black/30');
    btn.querySelector('div:last-child').classList.remove('text-emerald-400');
    btn.querySelector('div:last-child').classList.add('text-zinc-400');
  });
  
  const activeBtn = document.getElementById('mode' + mode.charAt(0).toUpperCase() + mode.slice(1));
  if (activeBtn) {
    activeBtn.classList.add('active', 'border-emerald-500', 'bg-emerald-500/10');
    activeBtn.classList.remove('border-zinc-700', 'bg-black/30');
    activeBtn.querySelector('div:last-child').classList.add('text-emerald-400');
    activeBtn.querySelector('div:last-child').classList.remove('text-zinc-400');
  }
  
  updatePlaceholder();
}

function updatePlaceholder() {
  const input = document.getElementById('jade_q');
  const config = MODE_CONFIG[currentSearchMode];
  if (config && config.placeholder[currentChannel]) {
    input.placeholder = config.placeholder[currentChannel];
  }
}

function renderPreviewCards(data) {
  const container = document.getElementById('jade_preview_cards');
  container.style.display = 'block';
  
  const channelColors = {
    social: { from: 'purple-500', border: 'purple-500', text: 'purple-400', icon: '📱', label: 'Redes Sociais' },
    marketplace: { from: 'orange-500', border: 'orange-500', text: 'orange-400', icon: '🛒', label: 'Marketplace' },
    crossover: { from: 'emerald-500', border: 'emerald-500', text: 'emerald-400', icon: '⭐', label: 'Vende + Viraliza' }
  };
  
  const modeActions = {
    keyword: { icon: '🔍', action: 'Buscar tendencias' },
    url: { icon: '🔗', action: 'Analisar conteudo' },
    niche: { icon: '📊', action: 'Escanear nicho' },
    competitor: { icon: '👤', action: currentChannel === 'social' ? 'Rastrear perfil' : 'Analisar loja' }
  };
  
  const colors = channelColors[currentChannel] || channelColors.social;
  const modeAction = modeActions[currentSearchMode] || modeActions.keyword;
  
  const previewText = data.preview || `${modeAction.action} em '${document.getElementById('jade_q').value}'`;
  
  let html = `
    <div class="p-4 rounded-xl bg-gradient-to-br from-${colors.from}/10 to-${colors.from}/5 border border-${colors.border}/30">
      <div class="flex items-center justify-between mb-3">
        <span class="text-xs font-medium text-${colors.text} uppercase tracking-wider">
          ${colors.icon} ${colors.label}
        </span>
        <span class="px-2 py-1 rounded-full bg-${colors.from}/20 text-${colors.text} text-xs font-bold">$${data.estimated_cost_usd || '0.02'}</span>
      </div>
      <div class="flex items-center gap-2 mb-2">
        <span class="text-lg">${modeAction.icon}</span>
        <span class="text-white font-medium">${modeAction.action}</span>
      </div>
      <p class="text-zinc-400 text-sm leading-relaxed">${previewText}</p>
      <div class="flex flex-wrap gap-2 mt-3">
        ${(data.tags || ['analise', 'dados']).map(t => `<span class="px-2 py-1 rounded-full bg-black/30 text-xs text-zinc-400">#${t}</span>`).join('')}
      </div>
    </div>
    
    <div class="flex gap-2">
      <button onclick="confirmSearch()" class="flex-1 py-3 rounded-lg btn-primary font-semibold text-sm">
        ✅ CONFIRMAR ($${data.estimated_cost_usd || '0.02'})
      </button>
      <button onclick="cancelSearch()" class="px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-sm">
        Cancelar
      </button>
    </div>
  `;
  
  container.innerHTML = html;
}

function cancelSearch() {
  document.getElementById('jade_preview_cards').style.display = 'none';
  document.getElementById('jade_progress').style.display = 'none';
  document.getElementById('jade_bar_filler').style.width = '0%';
}

async function confirmSearch() {
  const statusText = document.getElementById('jade_status_text');
  const bar = document.getElementById('jade_bar_filler');
  const previewCards = document.getElementById('jade_preview_cards');
  
  const modeActions = {
    keyword: 'Buscando tendencias',
    url: 'Analisando conteudo',
    niche: 'Escaneando nicho',
    competitor: 'Rastreando perfil'
  };
  
  statusText.innerText = modeActions[currentSearchMode] + '...';
  bar.style.width = '60%';
  
  try {
    const q = document.getElementById('jade_q').value.trim();
    
    const resp = await fetch('/api/search_confirm', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        query: q, 
        mode: currentSearchMode,
        channel: currentChannel,
        source: currentChannel === 'social' ? currentSocialSource : currentMarketSource,
        confirm_cost: true,
        max_days: currentMaxDays
      })
    });
    const result = await resp.json();
    
    bar.style.width = '100%';
    
    if (result.error) {
      statusText.innerText = 'Erro: ' + result.error;
      if (typeof showToast === 'function') {
        showToast(result.error, 'error');
      }
      return;
    }
    
    const videos = result.videos || result.items || [];
    window.lastViralResults = videos;
    
    updateVelocityAnalysis(videos);
    
    const totalViews = videos.reduce((sum, v) => sum + (parseInt(v.views) || 0), 0);
    const totalLikes = videos.reduce((sum, v) => sum + (parseInt(v.likes) || 0), 0);
    const avgScore = videos.length > 0 ? Math.round(videos.reduce((sum, v) => sum + (v.score || 0), 0) / videos.length) : 0;
    
    previewCards.innerHTML = `
      <div class="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/30">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-lg">🎬</span>
          <span class="text-emerald-400 font-semibold">${videos.length} Videos Virais Encontrados</span>
        </div>
        
        <!-- PAINEL DE METRICAS REAIS -->
        <div class="grid grid-cols-4 gap-2 mb-3 p-2 rounded-lg bg-black/30 border border-zinc-800">
          <div class="text-center">
            <div class="text-emerald-400 font-bold text-sm">${formatNumber(totalViews)}</div>
            <div class="text-[9px] text-zinc-500">Views Total</div>
          </div>
          <div class="text-center">
            <div class="text-pink-400 font-bold text-sm">${formatNumber(totalLikes)}</div>
            <div class="text-[9px] text-zinc-500">Likes Total</div>
          </div>
          <div class="text-center">
            <div class="text-yellow-400 font-bold text-sm">${avgScore}</div>
            <div class="text-[9px] text-zinc-500">Score Medio</div>
          </div>
          <div class="text-center">
            <div class="text-purple-400 font-bold text-sm">$0.25</div>
            <div class="text-[9px] text-zinc-500">Custo/Video</div>
          </div>
        </div>
        
        <p class="text-xs text-zinc-500 mb-2">Clique em "Gerar Video" para criar conteudo similar com IA (MiniMax)</p>
        
        <div class="space-y-3 max-h-[400px] overflow-y-auto pr-1">
          ${videos.map((video, idx) => {
            const roi = calculateROI(video);
            return `
            <div class="rounded-lg bg-black/40 border border-zinc-800 hover:border-emerald-500/50 transition-all overflow-hidden">
              <div class="flex gap-3 p-3">
                <div class="relative flex-shrink-0">
                  ${video.thumbnail ? `
                    <img src="${video.thumbnail}" 
                         alt="${video.title}" 
                         class="w-28 h-16 object-cover rounded-lg bg-zinc-900"
                         onerror="this.parentElement.innerHTML='<div class=\\'w-28 h-16 rounded-lg bg-zinc-800 flex items-center justify-center text-2xl\\'>🎬</div>'">
                  ` : `<div class="w-28 h-16 rounded-lg bg-zinc-800 flex items-center justify-center text-2xl">🎬</div>`}
                  <div class="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/70 text-white text-[10px] font-medium">
                    ${video.duration || '0:15'}
                  </div>
                  <div class="absolute top-1 left-1 px-1.5 py-0.5 rounded-full bg-emerald-500 text-black text-[10px] font-bold">
                    ${video.score || 0}
                  </div>
                </div>
                <div class="flex-1 min-w-0">
                  <h4 class="text-white text-sm font-medium line-clamp-2 leading-tight">${video.title || 'Video viral'}</h4>
                  <div class="flex items-center gap-1.5 mt-1 text-xs text-zinc-400">
                    <span class="text-emerald-400">${video.creator || '@creator'}</span>
                    <span class="text-zinc-600">•</span>
                    <span>${video.posted || video.age_days ? video.age_days + ' dias' : 'recente'}</span>
                  </div>
                  <div class="flex items-center gap-3 mt-1.5 text-[10px] text-zinc-500">
                    <span title="Views">👁 ${formatNumber(video.views)}</span>
                    <span title="Likes">❤️ ${formatNumber(video.likes)}</span>
                    <span title="Comentarios">💬 ${formatNumber(video.comments)}</span>
                  </div>
                  <div class="flex items-center gap-2 mt-1 text-[9px]">
                    <span class="text-emerald-400" title="Taxa de Engajamento">📊 ${roi.engagementRate}%</span>
                    <span class="text-yellow-400" title="Potencial Viral">🔥 ${roi.viralPotential}%</span>
                  </div>
                </div>
                <div class="flex flex-col gap-1.5 justify-center">
                  <button onclick="recreateViralVideo(${idx})" class="px-3 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black text-xs font-bold whitespace-nowrap transition-colors">
                    🤖 Gerar Video
                  </button>
                  ${video.url ? `
                    <a href="${video.url}" target="_blank" class="px-3 py-1.5 rounded-lg bg-zinc-700 hover:bg-zinc-600 text-zinc-300 text-[10px] font-medium text-center transition-colors">
                      Ver Original
                    </a>
                  ` : ''}
                </div>
              </div>
              <div class="px-3 pb-2 flex items-center gap-2 text-[10px]">
                <span class="px-2 py-0.5 rounded-full ${video.velocity === 'Alta' ? 'bg-emerald-500/20 text-emerald-400' : video.velocity === 'Media' ? 'bg-yellow-500/20 text-yellow-400' : 'bg-zinc-500/20 text-zinc-400'}">
                  📈 ${video.velocity || 'Normal'}
                </span>
                <span class="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-400">
                  ${video.source || 'TikTok'}
                </span>
              </div>
            </div>
          `}).join('') || `
            <div class="p-4 rounded-lg bg-black/30 border border-zinc-800 text-center text-zinc-500">
              Nenhum video encontrado. Tente outra busca.
            </div>
          `}
        </div>
        <div class="mt-3 flex items-center justify-between text-xs text-zinc-500 pt-2 border-t border-zinc-800/50">
          <span>Custo da busca: $${(result.cost_spent_usd || 0.02).toFixed(3)}</span>
          <span>Fonte: ${result.source || 'Apify API'}</span>
        </div>
      </div>
      <button onclick="closeSearchResults()" class="w-full py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium mt-2">
        Fechar
      </button>
    `;
    
    statusText.innerText = 'Encontrados!';
    
    if (typeof showToast === 'function') {
      showToast(`${(result.items || []).length} videos virais encontrados!`, 'success');
    }
    
    if (typeof updateBudgetDisplay === 'function') {
      updateBudgetDisplay();
    }
    
  } catch (err) {
    console.error(err);
    bar.style.width = '0%';
    statusText.innerText = 'Erro na analise';
    if (typeof showToast === 'function') {
      showToast('Erro: ' + err.message, 'error');
    }
  }
}

async function recreateViralVideo(index) {
  const viralItem = window.lastViralResults?.[index];
  if (!viralItem) {
    if (typeof showToast === 'function') {
      showToast('Erro: video nao encontrado', 'error');
    }
    return;
  }
  
  const previewCards = document.getElementById('jade_preview_cards');
  const statusText = document.getElementById('jade_status_text');
  const bar = document.getElementById('jade_bar_filler');
  
  statusText.innerText = 'Analisando video viral...';
  bar.style.width = '30%';
  
  try {
    const resp = await fetch('/api/recreate_viral', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        viral_data: viralItem,
        channel: currentChannel,
        source: currentChannel === 'social' ? currentSocialSource : currentMarketSource
      })
    });
    const analysis = await resp.json();
    
    if (analysis.error) {
      bar.style.width = '0%';
      statusText.innerText = 'Erro';
      if (typeof showToast === 'function') {
        showToast(analysis.error, 'error');
      }
      previewCards.innerHTML = `
        <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-center">
          <div class="text-2xl mb-2">⚠️</div>
          <div class="text-red-400 font-semibold">${analysis.error}</div>
          <p class="text-zinc-500 text-sm mt-2">Tente novamente mais tarde ou ajuste seu limite diario.</p>
        </div>
        <button onclick="closeSearchResults()" class="w-full py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 text-sm font-medium">
          Fechar
        </button>
      `;
      return;
    }
    
    window.lastRecreateAnalysis = analysis;
    
    bar.style.width = '60%';
    statusText.innerText = 'Prompt gerado!';
    
    previewCards.innerHTML = `
      <div class="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-500/30">
        <div class="flex items-center gap-2 mb-3">
          <span class="text-lg">🎬</span>
          <span class="text-purple-400 font-semibold">Recriar Video Viral</span>
        </div>
        
        <div class="p-3 rounded-lg bg-black/40 border border-zinc-800 mb-3">
          <div class="text-xs text-zinc-500 mb-1">Video original:</div>
          <div class="text-white text-sm font-medium">${viralItem.title || 'Video Viral'}</div>
          <div class="text-xs text-emerald-400 mt-1">Score: ${viralItem.score || '85'} • ${viralItem.velocity || 'Alta velocidade'}</div>
        </div>
        
        <div class="mb-3">
          <div class="text-xs text-zinc-500 mb-2">Prompt para recriacao (editavel):</div>
          <textarea id="recreatePrompt" class="w-full p-3 rounded-lg bg-black/40 border border-zinc-800 focus:border-purple-500 outline-none text-sm text-white h-24 resize-none">${analysis.prompt || analysis.description || 'Video vertical de 15 segundos no estilo ' + (viralItem.title || 'viral') + ', alta energia, pessoa mostrando produto/resultado, musica trending'}</textarea>
        </div>
        
        <div class="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-between mb-3">
          <span class="text-sm text-purple-300">Custo estimado</span>
          <span class="text-lg font-bold text-purple-400">$${(analysis.estimated_cost_usd || 0.25).toFixed(2)}</span>
        </div>
        
        <div class="flex gap-2">
          <button onclick="confirmRecreateVideo()" class="flex-1 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-semibold text-sm transition-colors">
            🚀 CRIAR VIDEO ($${(analysis.estimated_cost_usd || 0.25).toFixed(2)})
          </button>
          <button onclick="closeSearchResults()" class="px-4 py-3 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-400 text-sm">
            Cancelar
          </button>
        </div>
      </div>
    `;
    
    bar.style.width = '100%';
    
  } catch (err) {
    console.error(err);
    if (typeof showToast === 'function') {
      showToast('Erro ao analisar video: ' + err.message, 'error');
    }
    bar.style.width = '0%';
  }
}

async function confirmRecreateVideo() {
  const prompt = document.getElementById('recreatePrompt')?.value?.trim();
  if (!prompt) {
    if (typeof showToast === 'function') {
      showToast('Digite uma descricao para o video', 'error');
    }
    return;
  }
  
  const analysis = window.lastRecreateAnalysis;
  if (!analysis || !analysis.prompt) {
    if (typeof showToast === 'function') {
      showToast('Erro: analise nao encontrada. Tente novamente.', 'error');
    }
    return;
  }
  
  const estimatedCost = analysis.estimated_cost_usd || 0.25;
  
  if (analysis.budget) {
    const remaining = analysis.budget.remaining ?? analysis.budget.daily_limit_remaining ?? 0;
    if (analysis.budget.exceeded || remaining < estimatedCost) {
      if (typeof showToast === 'function') {
        showToast(`Orcamento insuficiente. Restante: $${remaining.toFixed(2)}, necessario: $${estimatedCost.toFixed(2)}`, 'error');
      }
      return;
    }
  }
  
  if (typeof showCostConfirm === 'function') {
    const confirmed = await showCostConfirm({
      title: 'Criar Video Viral',
      message: 'O video sera gerado baseado no conteudo viral selecionado.',
      cost: estimatedCost,
      details: prompt.substring(0, 150) + '...'
    });
    if (!confirmed) {
      if (typeof showToast === 'function') {
        showToast('Criacao cancelada', 'info');
      }
      return;
    }
  }
  
  const statusText = document.getElementById('jade_status_text');
  const bar = document.getElementById('jade_bar_filler');
  const previewCards = document.getElementById('jade_preview_cards');
  
  statusText.innerText = 'Verificando orcamento...';
  bar.style.width = '40%';
  
  try {
    const budgetCheck = await fetch('/api/budget');
    const currentBudget = await budgetCheck.json();
    
    if (currentBudget.exceeded || currentBudget.remaining < estimatedCost) {
      bar.style.width = '0%';
      statusText.innerText = 'Erro';
      if (typeof showToast === 'function') {
        showToast(`Orcamento insuficiente. Restante: $${currentBudget.remaining.toFixed(2)}`, 'error');
      }
      return;
    }
    
    const startTime = Date.now();
    let timerInterval = null;
    let progressInterval = null;
    
    const formatTime = (ms) => {
      const seconds = Math.floor(ms / 1000);
      const mins = Math.floor(seconds / 60);
      const secs = seconds % 60;
      return `${mins}:${secs.toString().padStart(2, '0')}`;
    };
    
    previewCards.innerHTML = `
      <div class="p-4 rounded-xl bg-gradient-to-br from-purple-500/10 to-pink-500/5 border border-purple-500/30">
        <div class="flex items-center justify-between mb-4">
          <div class="flex items-center gap-2">
            <div class="w-3 h-3 rounded-full bg-purple-500 animate-pulse"></div>
            <span class="text-purple-400 font-semibold">Gerando Video...</span>
          </div>
          <div class="text-2xl font-mono text-white" id="videoTimer">0:00</div>
        </div>
        
        <div class="relative h-2 bg-black/40 rounded-full overflow-hidden mb-4">
          <div id="videoProgressBar" class="absolute h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full transition-all duration-300" style="width: 5%"></div>
          <div class="absolute h-full w-full bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
        </div>
        
        <div class="grid grid-cols-3 gap-2 mb-4">
          <div class="p-2 rounded-lg bg-black/40 text-center">
            <div class="text-xs text-zinc-500">Etapa</div>
            <div class="text-sm text-white" id="videoStage">Iniciando</div>
          </div>
          <div class="p-2 rounded-lg bg-black/40 text-center">
            <div class="text-xs text-zinc-500">Estimativa</div>
            <div class="text-sm text-emerald-400">2-5 min</div>
          </div>
          <div class="p-2 rounded-lg bg-black/40 text-center">
            <div class="text-xs text-zinc-500">Custo</div>
            <div class="text-sm text-yellow-400">$${estimatedCost.toFixed(2)}</div>
          </div>
        </div>
        
        <div class="p-3 rounded-lg bg-black/40 border border-zinc-800">
          <div class="text-xs text-zinc-500 mb-1">Prompt:</div>
          <div class="text-zinc-300 text-xs leading-relaxed">${prompt.substring(0, 120)}...</div>
        </div>
      </div>
    `;
    
    const timerEl = document.getElementById('videoTimer');
    const progressBar = document.getElementById('videoProgressBar');
    const stageEl = document.getElementById('videoStage');
    
    const stages = [
      { time: 0, name: 'Iniciando', progress: 5 },
      { time: 3000, name: 'Processando prompt', progress: 15 },
      { time: 8000, name: 'Gerando frames', progress: 30 },
      { time: 15000, name: 'Renderizando', progress: 50 },
      { time: 30000, name: 'Finalizando', progress: 70 },
      { time: 60000, name: 'Otimizando', progress: 85 }
    ];
    
    timerInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      if (timerEl) timerEl.textContent = formatTime(elapsed);
      
      const currentStage = [...stages].reverse().find(s => elapsed >= s.time);
      if (currentStage && stageEl) {
        stageEl.textContent = currentStage.name;
      }
    }, 100);
    
    let currentProgress = 5;
    progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const targetStage = [...stages].reverse().find(s => elapsed >= s.time);
      const targetProgress = targetStage ? targetStage.progress : 5;
      
      if (currentProgress < targetProgress) {
        currentProgress += 0.5;
        if (progressBar) progressBar.style.width = `${currentProgress}%`;
      }
    }, 100);
    
    statusText.innerText = 'Criando video...';
    bar.style.width = '50%';
    
    const resp = await fetch('/api/execute', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        strategy: 'sora_jack',
        input: { prompt: prompt }
      })
    });
    const result = await resp.json();
    
    clearInterval(timerInterval);
    clearInterval(progressInterval);
    
    const totalTime = Date.now() - startTime;
    
    bar.style.width = '100%';
    
    if (result.error) {
      statusText.innerText = 'Erro';
      if (typeof showToast === 'function') {
        showToast(result.error, 'error');
      }
      previewCards.innerHTML = `
        <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-center">
          <div class="text-4xl mb-3">⚠️</div>
          <div class="text-red-400 font-bold text-lg mb-2">Erro na Criacao</div>
          <p class="text-zinc-400 text-sm">${result.error}</p>
          <div class="mt-3 text-xs text-zinc-500">Tempo: ${formatTime(totalTime)}</div>
        </div>
        <button onclick="closeSearchResults()" class="w-full py-3 rounded-lg bg-zinc-700 hover:bg-zinc-600 text-white font-semibold text-sm">
          Fechar
        </button>
      `;
      return;
    }
    
    previewCards.innerHTML = `
      <div class="p-4 rounded-xl bg-gradient-to-br from-emerald-500/10 to-emerald-500/5 border border-emerald-500/30 text-center">
        <div class="text-4xl mb-3">🎉</div>
        <div class="text-emerald-400 font-bold text-lg mb-2">Video Enviado para Criacao!</div>
        <p class="text-zinc-400 text-sm mb-3">Seu video esta na fila de processamento. O tempo final de geracao depende da complexidade.</p>
        
        <div class="grid grid-cols-2 gap-2 mb-3">
          <div class="p-3 rounded-lg bg-black/40 border border-zinc-800">
            <div class="text-xs text-zinc-500">ID da Tarefa</div>
            <div class="text-white text-sm font-mono">${result.task_id || result.job_id || 'queued'}</div>
          </div>
          <div class="p-3 rounded-lg bg-black/40 border border-zinc-800">
            <div class="text-xs text-zinc-500">Tempo de Envio</div>
            <div class="text-emerald-400 text-sm font-mono">${formatTime(totalTime)}</div>
          </div>
        </div>
        
        <div class="text-xs text-zinc-500">Custo: $${(result.cost_spent_usd || 0.25).toFixed(2)}</div>
      </div>
      <button onclick="closeSearchResults()" class="w-full py-3 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-black font-semibold text-sm">
        Fechar
      </button>
    `;
    
    statusText.innerText = 'Enviado!';
    
    if (typeof showToast === 'function') {
      showToast('Video em criacao! Verifique a galeria em alguns minutos.', 'success');
    }
    
  } catch (err) {
    console.error(err);
    bar.style.width = '0%';
    statusText.innerText = 'Erro';
    if (typeof showToast === 'function') {
      showToast('Erro ao criar video: ' + err.message, 'error');
    }
  }
}

function closeSearchResults() {
  document.getElementById('jade_preview_cards').style.display = 'none';
  document.getElementById('jade_progress').style.display = 'none';
  document.getElementById('jade_bar_filler').style.width = '0%';
}

document.getElementById('jade_search_btn').onclick = async () => {
  const q = document.getElementById('jade_q').value.trim();
  const country = document.getElementById('jade_country').value;
  
  if (!q) {
    if (typeof showToast === 'function') {
      showToast('Digite algo para buscar', 'error');
    } else {
      alert('Digite algo para buscar');
    }
    return;
  }

  document.getElementById('jade_progress').style.display = 'block';
  document.getElementById('jade_preview_cards').style.display = 'none';
  const statusText = document.getElementById('jade_status_text');
  const bar = document.getElementById('jade_bar_filler');
  
  startSearchAnimation();
  
  const channelMessages = {
    social: 'Escaneando redes sociais...',
    marketplace: 'Analisando marketplaces...',
    crossover: 'Cruzando vendas + viralidade...'
  };
  
  statusText.innerText = channelMessages[currentChannel] || 'Processando...';
  bar.style.width = '20%';

  try {
    const resp = await fetch('/api/search_interactive', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ 
        q, 
        country, 
        mode: currentSearchMode,
        channel: currentChannel,
        source: currentChannel === 'social' ? currentSocialSource : currentMarketSource
      })
    });
    const data = await resp.json();
    
    bar.style.width = '80%';
    statusText.innerText = 'Preview pronto!';
    
    renderPreviewCards(data);
    
    bar.style.width = '100%';
    
  } catch (err) {
    console.error(err);
    if (typeof showToast === 'function') {
      showToast('Erro na busca: ' + err.message, 'error');
    }
    document.getElementById('jade_progress').style.display = 'none';
    bar.style.width = '0%';
  }
};

function setSidebarMode(mode) {
  currentSearchMode = mode;
  
  document.querySelectorAll('.mode-btn').forEach(btn => {
    btn.classList.remove('active');
    const svg = btn.querySelector('svg');
    if (svg) {
      svg.classList.remove('text-emerald-400');
      svg.classList.add('text-zinc-400');
    }
  });
  
  const activeBtn = document.getElementById('sidebarMode' + mode.charAt(0).toUpperCase() + mode.slice(1));
  if (activeBtn) {
    activeBtn.classList.add('active');
    const svg = activeBtn.querySelector('svg');
    if (svg) {
      svg.classList.remove('text-zinc-400');
      svg.classList.add('text-emerald-400');
    }
  }
  
  const placeholders = {
    keyword: 'Digite palavra-chave, nicho...',
    url: 'Cole URL do TikTok ou Instagram...',
    niche: 'Ex: beleza, fitness, tech...',
    competitor: '@usuario ou nome do perfil...'
  };
  
  const searchInput = document.getElementById('searchInput');
  if (searchInput) {
    searchInput.placeholder = placeholders[mode] || 'Digite sua busca...';
  }
  
  if (typeof showToast === 'function') {
    showToast(`Modo: ${mode}`, 'info');
  }
}

function openVideoCreator() {
  const modal = document.getElementById('videoCreatorModal');
  if (modal) {
    modal.classList.add('active');
  } else {
    if (typeof showToast === 'function') {
      showToast('Abrindo criador de video...', 'info');
    }
    switchChatMode('create');
    const agentTab = document.getElementById('tabAgent');
    if (agentTab) agentTab.click();
  }
}

function openCopyGenerator() {
  if (typeof showToast === 'function') {
    showToast('Abrindo gerador de copy...', 'info');
  }
  switchChatMode('create');
  const input = document.getElementById('agent_in');
  if (input) {
    input.value = 'Crie uma copy viral para ';
    input.focus();
  }
  const agentTab = document.getElementById('tabAgent');
  if (agentTab) agentTab.click();
}

function runSearch() {
  const query = document.getElementById('searchInput')?.value?.trim();
  const maxItems = document.getElementById('maxItems')?.value || 20;
  const budget = document.getElementById('budget')?.value || 0.5;
  
  if (!query) {
    if (typeof showToast === 'function') {
      showToast('Digite algo para buscar', 'error');
    }
    return;
  }
  
  const jadeInput = document.getElementById('jade_q');
  if (jadeInput) {
    jadeInput.value = query;
  }
  
  const searchBtn = document.getElementById('jade_search_btn');
  if (searchBtn) {
    searchBtn.click();
  }
  
  if (typeof showToast === 'function') {
    showToast(`Buscando "${query}"...`, 'info');
  }
}

if (typeof window !== 'undefined') {
  window.setSearchMode = setSearchMode;
  window.setChannel = setChannel;
  window.setSocialSource = setSocialSource;
  window.setMarketSource = setMarketSource;
  window.confirmSearch = confirmSearch;
  window.cancelSearch = cancelSearch;
  window.closeSearchResults = closeSearchResults;
  window.recreateViralVideo = recreateViralVideo;
  window.confirmRecreateVideo = confirmRecreateVideo;
  window.setSidebarMode = setSidebarMode;
  window.openVideoCreator = openVideoCreator;
  window.openCopyGenerator = openCopyGenerator;
  window.runSearch = runSearch;
  window.formatNumber = formatNumber;
  window.calculateROI = calculateROI;
}
