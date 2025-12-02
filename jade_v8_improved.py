import asyncio
import logging
import sqlite3
import time
from datetime import datetime
from playwright.async_api import async_playwright
from pathlib import Path

# --- CONFIGURAÇÃO ---
PROXY_CONFIG = {
    "server": "http://69f0ea8eb3428fe9.ika.na.pyproxy.io:16666",
    "username": "JadeOtto23-zone-resi",
    "password": "JadeOtto23"
}

CONFIG = {
    "tiktok_interval": 15 * 60,
    "shopee_interval": 60,  # 1 minuto (mais conservador)
    "paises_tiktok": {
        "china": {"url": "https://www.tiktok.com/foryou?lang=zh-Hans", "locale": "zh-CN"},
        "usa": {"url": "https://www.tiktok.com/foryou?lang=en", "locale": "en-US"},
        "brasil": {"url": "https://www.tiktok.com/foryou?lang=pt-BR", "locale": "pt-BR"}
    }
}

# Setup logging
logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | JADE-V8 | %(levelname)s | %(message)s",
    handlers=[
        logging.FileHandler("jade_v8.log"),
        logging.StreamHandler()
    ]
)

# Criar pasta para screenshots de debug
DEBUG_DIR = Path("debug_screenshots")
DEBUG_DIR.mkdir(exist_ok=True)

def init_db():
    conn = sqlite3.connect("jade_master.db")
    c = conn.cursor()
    
    c.execute("""CREATE TABLE IF NOT EXISTS shopee_live (
        item_id TEXT UNIQUE,
        nome TEXT,
        preco REAL,
        vendidos_total INTEGER,
        velocidade_venda INTEGER,
        tem_cupom BOOLEAN,
        link TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )""")
    
    c.execute("""CREATE TABLE IF NOT EXISTS cupons (
        codigo TEXT UNIQUE,
        desconto TEXT,
        validade TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )""")

    c.execute("""CREATE TABLE IF NOT EXISTS videos (
        video_id TEXT UNIQUE,
        pais TEXT,
        desc TEXT,
        views INTEGER,
        likes INTEGER,
        comments INTEGER,
        shares INTEGER,
        saves INTEGER,
        match_shopee TEXT,
        timestamp DATETIME DEFAULT CURRENT_TIMESTAMP
    )""")
    
    conn.commit()
    conn.close()
    logging.info("✅ Banco de dados inicializado")

async def motor_shopee():
    """Motor Shopee MELHORADO com debug completo"""
    logging.info("🟠 [SHOPEE] Iniciando Monitoramento...")
    
    async with async_playwright() as p:
        try:
            browser = await p.chromium.launch(
                headless=True,
                args=['--disable-blink-features=AutomationControlled']
            )
            context = await browser.new_context(
                viewport={"width": 1920, "height": 1080},
                user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36"
            )
            page = await context.new_page()
            
            cycle = 0
            while True:
                cycle += 1
                timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
                
                try:
                    logging.info(f"\n{'='*60}")
                    logging.info(f"🔄 Ciclo #{cycle} - {datetime.now().strftime('%H:%M:%S')}")
                    logging.info(f"{'='*60}")
                    
                    # === 1. CUPONS ===
                    logging.info("🎟️  [1/3] Buscando cupons...")
                    try:
                        await page.goto("https://shopee.com.br/m/cupons-diarios", timeout=30000, wait_until="networkidle")
                        await asyncio.sleep(2)
                        
                        # Screenshot de debug
                        await page.screenshot(path=DEBUG_DIR / f"cupons_{timestamp}.png")
                        
                        cupons = await page.evaluate("""() => {
                            const lista = [];
                            const cards = document.querySelectorAll('[class*="voucher"]');
                            cards.forEach(el => {
                                const text = el.innerText;
                                if(text) lista.push({code: text.split('\\n')[0], desc: 'Cupom Ativo'});
                            });
                            return lista;
                        }""")
                        
                        if cupons:
                            conn = sqlite3.connect("jade_master.db")
                            c = conn.cursor()
                            for cupom in cupons:
                                try:
                                    c.execute("INSERT OR IGNORE INTO cupons (codigo, desconto) VALUES (?,?)", 
                                            (cupom['code'][:50], cupom['desc']))
                                except Exception as e:
                                    logging.warning(f"   ⚠️  Erro ao salvar cupom: {e}")
                            conn.commit()
                            conn.close()
                            logging.info(f"   ✅ {len(cupons)} cupons capturados")
                        else:
                            logging.warning("   ⚠️  Nenhum cupom encontrado (seletores podem ter mudado)")
                            
                    except Exception as e:
                        logging.error(f"   ❌ Erro nos cupons: {e}")
                    
                    # === 2. FLASH SALES ===
                    logging.info("🔥 [2/3] Buscando Flash Sales...")
                    try:
                        await page.goto("https://shopee.com.br/flash_sale", timeout=30000)
                        logging.info("   ⏳ Aguardando carregamento (8s)...")
                        await asyncio.sleep(8)
                        
                        # Scroll para carregar lazy images
                        logging.info("   📜 Rolando página...")
                        for i in range(3):
                            await page.evaluate("window.scrollBy(0, window.innerHeight)")
                            await asyncio.sleep(1)
                        
                        # Screenshot ANTES de extrair
                        await page.screenshot(path=DEBUG_DIR / f"flash_sale_{timestamp}.png")
                        logging.info(f"   📸 Screenshot salvo: debug_screenshots/flash_sale_{timestamp}.png")
                        
                        # Tentar múltiplos seletores (Shopee muda muito)
                        produtos = await page.evaluate("""() => {
                            const itens = [];
                            
                            // Seletor 1: Original
                            let cards = document.querySelectorAll('.flash-sale-item-card__item-name');
                            
                            // Seletor 2: Alternativo
                            if (cards.length === 0) {
                                cards = document.querySelectorAll('[class*="flash-sale"][class*="item"]');
                            }
                            
                            // Seletor 3: Genérico
                            if (cards.length === 0) {
                                cards = document.querySelectorAll('a[href*="/product/"]');
                            }
                            
                            console.log(`Encontrados ${cards.length} elementos`);
                            
                            cards.forEach((el, index) => {
                                if (index >= 20) return; // Limitar a 20
                                
                                const link = el.href || el.closest('a')?.href;
                                if (!link) return;
                                
                                const nome = el.innerText || el.textContent || `Produto ${index+1}`;
                                
                                // Tentar pegar preço
                                let preco = 0;
                                const precoEl = el.closest('a')?.querySelector('[class*="price"]');
                                if (precoEl) {
                                    const precoText = precoEl.innerText.replace(/[^0-9.,]/g, '').replace(',', '.');
                                    preco = parseFloat(precoText) || 0;
                                }
                                
                                // Tentar pegar vendidos
                                let vendidos = "0";
                                const vendidosEl = el.closest('a')?.querySelector('[class*="sold"], [class*="stock"]');
                                if (vendidosEl) {
                                    vendidos = vendidosEl.innerText;
                                }
                                
                                itens.push({
                                    nome: nome.substring(0, 100),
                                    preco: preco,
                                    vendidos: vendidos,
                                    link: link
                                });
                            });
                            
                            return itens;
                        }""")
                        
                        logging.info(f"   🔍 Produtos extraídos: {len(produtos)}")
                        
                        if len(produtos) == 0:
                            logging.error("   ❌ NENHUM PRODUTO ENCONTRADO!")
                            logging.error("   💡 Possíveis causas:")
                            logging.error("      1. Seletores CSS mudaram")
                            logging.error("      2. Shopee detectou bot")
                            logging.error("      3. Página não carregou completamente")
                            logging.error(f"   📸 Veja o screenshot: debug_screenshots/flash_sale_{timestamp}.png")
                        else:
                            # Salvar no banco
                            count_saved = 0
                            conn = sqlite3.connect("jade_master.db")
                            c = conn.cursor()
                            
                            for prod in produtos:
                                # Calcular velocidade (simplificado)
                                velocidade = 0
                                if "esgotado" in prod['vendidos'].lower():
                                    velocidade = 100
                                elif "%" in prod['vendidos']:
                                    try:
                                        velocidade = int(prod['vendidos'].replace('%', '').replace('vendido', ''))
                                    except:
                                        velocidade = 50
                                
                                if velocidade > 30:  # Threshold mais baixo
                                    try:
                                        item_id = prod['nome'][:30].replace(' ', '_')
                                        c.execute("""INSERT OR REPLACE INTO shopee_live 
                                            (item_id, nome, preco, velocidade_venda, link) 
                                            VALUES (?,?,?,?,?)""",
                                            (item_id, prod['nome'], prod['preco'], velocidade, prod['link']))
                                        count_saved += 1
                                    except Exception as e:
                                        logging.warning(f"   ⚠️  Erro ao salvar produto: {e}")
                            
                            conn.commit()
                            conn.close()
                            
                            logging.info(f"   ✅ {count_saved}/{len(produtos)} produtos salvos (velocidade >30%)")
                            
                            # Mostrar alguns exemplos
                            if produtos[:3]:
                                logging.info("   📦 Exemplos:")
                                for p in produtos[:3]:
                                    logging.info(f"      • {p['nome'][:50]} - R$ {p['preco']}")
                    
                    except Exception as e:
                        logging.error(f"   ❌ Erro no Flash Sale: {e}")
                        import traceback
                        logging.error(traceback.format_exc())
                    
                    # === 3. ESTATÍSTICAS ===
                    logging.info("📊 [3/3] Estatísticas do banco...")
                    conn = sqlite3.connect("jade_master.db")
                    c = conn.cursor()
                    
                    stats = {
                        "cupons": c.execute("SELECT COUNT(*) FROM cupons").fetchone()[0],
                        "produtos": c.execute("SELECT COUNT(*) FROM shopee_live").fetchone()[0],
                        "videos": c.execute("SELECT COUNT(*) FROM videos").fetchone()[0]
                    }
                    conn.close()
                    
                    logging.info(f"   📊 Total no banco:")
                    logging.info(f"      • Cupons: {stats['cupons']}")
                    logging.info(f"      • Produtos: {stats['produtos']}")
                    logging.info(f"      • Vídeos: {stats['videos']}")
                    
                except Exception as e:
                    logging.error(f"❌ Erro no ciclo #{cycle}: {e}")
                    import traceback
                    logging.error(traceback.format_exc())
                
                logging.info(f"\n💤 Aguardando {CONFIG['shopee_interval']}s até próximo ciclo...\n")
                await asyncio.sleep(CONFIG['shopee_interval'])
                
        except Exception as e:
            logging.error(f"❌ Erro fatal no motor Shopee: {e}")
            import traceback
            logging.error(traceback.format_exc())

async def motor_tiktok():
    """Motor TikTok MELHORADO"""
    logging.info("🎬 [TIKTOK] Aguardando 30s antes de iniciar...")
    await asyncio.sleep(30)  # Delay inicial
    
    while True:
        for pais, cfg in CONFIG['paises_tiktok'].items():
            logging.info(f"\n🎬 [TIKTOK] Sondando {pais.upper()}...")
            try:
                async with async_playwright() as p:
                    browser = await p.chromium.launch(headless=True, proxy=PROXY_CONFIG)
                    page = await browser.new_page()
                    
                    videos_salvos = 0
                    
                    async def save_viral(response):
                        nonlocal videos_salvos
                        if "item_list" in response.url:
                            try:
                                data = await response.json()
                                conn = sqlite3.connect("jade_master.db")
                                cursor = conn.cursor()
                                
                                for item in data.get("itemList", []):
                                    stats = item.get('stats', {})
                                    views = stats.get('playCount', 0)
                                    
                                    if views > 5000:
                                        likes = stats.get('diggCount', 0)
                                        comments = stats.get('commentCount', 0)
                                        shares = stats.get('shareCount', 0)
                                        saves = stats.get('collectCount', 0)
                                        desc = item.get("desc", "")
                                        
                                        try:
                                            conn.execute("""INSERT OR IGNORE INTO videos 
                                                (video_id, pais, desc, views, likes, comments, shares, saves) 
                                                VALUES (?,?,?,?,?,?,?,?)""",
                                                (item['id'], pais, desc, views, likes, comments, shares, saves))
                                            videos_salvos += 1
                                        except:
                                            pass
                                
                                conn.commit()
                                conn.close()
                            except:
                                pass

                    page.on("response", save_viral)
                    await page.goto(cfg["url"], timeout=60000)
                    await asyncio.sleep(5)
                    await page.evaluate("window.scrollBy(0, window.innerHeight*5)")
                    await asyncio.sleep(5)
                    await browser.close()
                    
                    if videos_salvos > 0:
                        logging.info(f"   ✅ {videos_salvos} vídeos salvos de {pais}")
                    else:
                        logging.warning(f"   ⚠️  Nenhum vídeo capturado de {pais}")
                        
            except Exception as e:
                logging.error(f"   ❌ Erro TikTok {pais}: {e}")
        
        logging.info(f"\n💤 TikTok dormindo {CONFIG['tiktok_interval']}s...\n")
        await asyncio.sleep(CONFIG['tiktok_interval'])

async def main():
    init_db()
    logging.info("\n" + "="*60)
    logging.info("🚀 JADE V8 - FULL DATA REACTOR MELHORADO")
    logging.info("="*60)
    logging.info("📝 Logs salvos em: jade_v8.log")
    logging.info("📸 Screenshots em: debug_screenshots/")
    logging.info("="*60 + "\n")
    
    # Rodar só Shopee primeiro para debug
    await motor_shopee()
    
    # Descomentar para rodar ambos:
    # await asyncio.gather(
    #     motor_shopee(),
    #     motor_tiktok()
    # )

if __name__ == "__main__":
    asyncio.run(main())
