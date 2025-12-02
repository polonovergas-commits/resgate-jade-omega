"""
JADE V8 FINAL - Scraper Moderno com Seletores 2025
"""
import asyncio
import logging
import sqlite3
from datetime import datetime
from playwright.async_api import async_playwright
from pathlib import Path

# === CONFIGURAÇÃO ===
PROXY_CONFIG = {
    "server": "http://69f0ea8eb3428fe9.ika.na.pyproxy.io:16666",
    "username": "JadeOtto23-zone-resi",
    "password": "JadeOtto23"
}

CONFIG = {
    "tiktok_interval": 15 * 60,
    "shopee_interval": 120,  # 2 minutos
}

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(message)s",
    handlers=[
        logging.FileHandler("jade_v8.log"),
        logging.StreamHandler()
    ]
)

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
    
    c.execute("""CREATE TABLE IF NOT EXISTS scraper_health (
        check_time DATETIME DEFAULT CURRENT_TIMESTAMP,
        service TEXT,
        status TEXT,
        items_found INTEGER,
        error_msg TEXT
    )""")
    
    conn.commit()
    conn.close()

async def motor_shopee():
    """Motor Shopee com seletores modernos 2025"""
    logging.info("🟠 SHOPEE: Iniciando...")
    
    async with async_playwright() as p:
        browser = await p.chromium.launch(
            headless=True,
            args=[
                '--disable-blink-features=AutomationControlled',
                '--no-sandbox',
                '--disable-setuid-sandbox'
            ]
        )
        
        context = await browser.new_context(
            viewport={"width": 1920, "height": 1080},
            user_agent="Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
            locale="pt-BR",
            timezone_id="America/Sao_Paulo",
            geolocation={"latitude": -23.5505, "longitude": -46.6333},
            permissions=["geolocation"]
        )
        
        page = await context.new_page()
        
        cycle = 0
        while True:
            cycle += 1
            timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")
            
            try:
                logging.info(f"\n{'='*70}")
                logging.info(f"🔥 Ciclo #{cycle} - {datetime.now().strftime('%H:%M:%S')}")
                logging.info(f"{'='*70}")
                
                # Flash Sale com seletores MODERNOS
                logging.info("📦 Acessando Flash Sale...")
                await page.goto("https://shopee.com.br/flash_sale", 
                              timeout=60000, 
                              wait_until="networkidle")
                
                logging.info("⏳ Aguardando itens renderizarem...")
                await asyncio.sleep(8)
                
                # Scroll para acionar lazy loading
                for i in range(4):
                    await page.evaluate("window.scrollBy(0, window.innerHeight * 0.8)")
                    await asyncio.sleep(1.5)
                
                # Screenshot ANTES de extrair
                screenshot_path = DEBUG_DIR / f"shopee_{timestamp}.png"
                await page.screenshot(path=screenshot_path, full_page=True)
                logging.info(f"📸 Screenshot: {screenshot_path}")
                
                # === EXTRAÇÃO COM SELETORES MODERNOS ===
                produtos = await page.evaluate("""() => {
                    const itens = [];
                    
                    // Seletor 1: data-sqe atributos (Shopee 2025)
                    let cards = document.querySelectorAll('[data-sqe="item"]');
                    console.log(`[Seletor 1] data-sqe="item": ${cards.length} elementos`);
                    
                    // Seletor 2: Cards de produto genéricos
                    if (cards.length === 0) {
                        cards = document.querySelectorAll('a[href*="/product/"], a[href*="/i."]');
                        console.log(`[Seletor 2] Links de produto: ${cards.length} elementos`);
                    }
                    
                    // Seletor 3: Container de grid
                    if (cards.length === 0) {
                        const container = document.querySelector('[class*="flash-sale"], [class*="product-list"]');
                        if (container) {
                            cards = container.querySelectorAll('a');
                            console.log(`[Seletor 3] Links em container: ${cards.length} elementos`);
                        }
                    }
                    
                    cards.forEach((card, index) => {
                        if (index >= 50) return; // Limitar
                        
                        const link = card.href;
                        if (!link || !link.includes('shopee.com.br')) return;
                        
                        // Nome do produto
                        const nomeEl = card.querySelector('[class*="title"], [class*="name"], h3, h2, span');
                        const nome = nomeEl ? nomeEl.textContent.trim() : `Produto-${index+1}`;
                        
                        // Preço
                        let preco = 0;
                        const precoEls = card.querySelectorAll('[class*="price"]');
                        for (const el of precoEls) {
                            const texto = el.textContent.replace(/[^0-9.,]/g, '').replace(',', '.');
                            const valor = parseFloat(texto);
                            if (valor > 0 && valor < 100000) {
                                preco = valor;
                                break;
                            }
                        }
                        
                        // Vendidos / Progresso
                        let progresso = 0;
                        const progressEls = card.querySelectorAll('[class*="sold"], [class*="progress"], [class*="stock"]');
                        for (const el of progressEls) {
                            const texto = el.textContent.toLowerCase();
                            if (texto.includes('%')) {
                                const match = texto.match(/(\d+)%/);
                                if (match) progresso = parseInt(match[1]);
                            } else if (texto.includes('esgotado') || texto.includes('sold out')) {
                                progresso = 100;
                            }
                        }
                        
                        if (nome.length > 3 && link) {
                            itens.push({
                                nome: nome.substring(0, 150),
                                preco: preco,
                                velocidade: progresso,
                                link: link
                            });
                        }
                    });
                    
                    return itens;
                }""")
                
                logging.info(f"🔍 Produtos extraídos: {len(produtos)}")
                
                if len(produtos) == 0:
                    erro_msg = "Nenhum produto encontrado - seletores podem ter mudado novamente"
                    logging.error(f"❌ {erro_msg}")
                    logging.error(f"📸 Analise: {screenshot_path}")
                    
                    # Salvar falha no health check
                    conn = sqlite3.connect("jade_master.db")
                    conn.execute("INSERT INTO scraper_health (service, status, items_found, error_msg) VALUES (?,?,?,?)",
                                ("shopee", "fail", 0, erro_msg))
                    conn.commit()
                    conn.close()
                else:
                    # Salvar produtos
                    count_saved = 0
                    conn = sqlite3.connect("jade_master.db")
                    c = conn.cursor()
                    
                    for prod in produtos:
                        if prod['preco'] > 0:  # Só produtos com preço válido
                            try:
                                item_id = prod['nome'][:40].replace(' ', '_').replace('/', '_')
                                c.execute("""INSERT OR REPLACE INTO shopee_live 
                                    (item_id, nome, preco, velocidade_venda, link) 
                                    VALUES (?,?,?,?,?)""",
                                    (item_id, prod['nome'], prod['preco'], prod['velocidade'], prod['link']))
                                count_saved += 1
                            except Exception as e:
                                logging.warning(f"⚠️  Erro ao salvar: {e}")
                    
                    # Health check OK
                    conn.execute("INSERT INTO scraper_health (service, status, items_found) VALUES (?,?,?)",
                                ("shopee", "success", count_saved))
                    conn.commit()
                    conn.close()
                    
                    logging.info(f"✅ {count_saved}/{len(produtos)} produtos salvos")
                    
                    # Mostrar exemplos
                    for p in produtos[:5]:
                        logging.info(f"   • {p['nome'][:60]} - R$ {p['preco']:.2f} ({p['velocidade']}%)")
                
                # Estatísticas
                conn = sqlite3.connect("jade_master.db")
                c = conn.cursor()
                stats = {
                    "produtos": c.execute("SELECT COUNT(*) FROM shopee_live").fetchone()[0],
                    "videos": c.execute("SELECT COUNT(*) FROM videos").fetchone()[0]
                }
                conn.close()
                
                logging.info(f"\n📊 TOTAL NO BANCO:")
                logging.info(f"   Produtos: {stats['produtos']}")
                logging.info(f"   Vídeos: {stats['videos']}")
                
            except Exception as e:
                logging.error(f"❌ Erro no ciclo: {e}")
                import traceback
                logging.error(traceback.format_exc())
                
                conn = sqlite3.connect("jade_master.db")
                conn.execute("INSERT INTO scraper_health (service, status, items_found, error_msg) VALUES (?,?,?,?)",
                            ("shopee", "error", 0, str(e)))
                conn.commit()
                conn.close()
            
            logging.info(f"\n💤 Aguardando {CONFIG['shopee_interval']}s...\n")
            await asyncio.sleep(CONFIG['shopee_interval'])

async def main():
    init_db()
    logging.info("\n" + "="*70)
    logging.info("🚀 JADE V8 FINAL - Scraper Moderno 2025")
    logging.info("="*70)
    logging.info("📝 Logs: jade_v8.log")
    logging.info("📸 Screenshots: debug_screenshots/")
    logging.info("💾 Banco: jade_master.db")
    logging.info("="*70 + "\n")
    
    await motor_shopee()

if __name__ == "__main__":
    asyncio.run(main())
