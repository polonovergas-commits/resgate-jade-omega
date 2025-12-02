"""
BrightData Scanner - Módulo de scraping para JADE X
Usa Scraping Browser para coletar dados de tendências
MODO ECONÔMICO: Limite de requisições para trial de 30 dias
"""

import asyncio
import os
import json
from datetime import datetime
from typing import Optional, List, Dict, Any

BROWSER_WS = "wss://brd-customer-hl_d28fac0e-zone-scraping_browser1:9ew18xos67sa@brd.superproxy.io:9222"

DAILY_LIMIT = 10
usage_today = {"count": 0, "date": None, "cost_estimate": 0.0}

def check_daily_limit() -> bool:
    """Verifica se ainda pode fazer requisições hoje"""
    today = datetime.now().strftime("%Y-%m-%d")
    if usage_today["date"] != today:
        usage_today["count"] = 0
        usage_today["date"] = today
        usage_today["cost_estimate"] = 0.0
    return usage_today["count"] < DAILY_LIMIT

def increment_usage(cost: float = 0.02):
    """Incrementa contador de uso"""
    usage_today["count"] += 1
    usage_today["cost_estimate"] += cost

def get_usage_stats() -> Dict[str, Any]:
    """Retorna estatísticas de uso"""
    return {
        "requests_today": usage_today["count"],
        "limit": DAILY_LIMIT,
        "remaining": DAILY_LIMIT - usage_today["count"],
        "cost_estimate": f"${usage_today['cost_estimate']:.3f}",
        "date": usage_today["date"]
    }


async def scan_google_trends(country: str = "BR") -> Dict[str, Any]:
    """
    Escaneia Google Trends para tendências do país
    Custo estimado: ~$0.02 por scan
    """
    if not check_daily_limit():
        return {"error": "Limite diário atingido", "stats": get_usage_stats()}
    
    try:
        from playwright.async_api import async_playwright
        
        async with async_playwright() as p:
            browser = await p.chromium.connect_over_cdp(BROWSER_WS)
            page = await browser.new_page()
            
            url = f"https://trends.google.com/trending?geo={country}"
            await page.goto(url, timeout=45000)
            await page.wait_for_timeout(2000)
            
            trends = await page.evaluate("""
                () => {
                    const items = document.querySelectorAll('[class*="trend"]');
                    return Array.from(items).slice(0, 10).map(el => ({
                        text: el.innerText?.substring(0, 100),
                    }));
                }
            """)
            
            await browser.close()
            increment_usage(0.02)
            
            return {
                "success": True,
                "source": "google_trends",
                "country": country,
                "trends": trends[:10],
                "stats": get_usage_stats()
            }
            
    except Exception as e:
        return {"error": str(e), "stats": get_usage_stats()}


async def scan_tiktok_discover() -> Dict[str, Any]:
    """
    Escaneia TikTok Discover para tendências
    Custo estimado: ~$0.03 por scan (mais JS)
    """
    if not check_daily_limit():
        return {"error": "Limite diário atingido", "stats": get_usage_stats()}
    
    try:
        from playwright.async_api import async_playwright
        
        async with async_playwright() as p:
            browser = await p.chromium.connect_over_cdp(BROWSER_WS)
            page = await browser.new_page()
            
            await page.goto("https://www.tiktok.com/discover", timeout=60000)
            await page.wait_for_timeout(5000)
            
            data = await page.evaluate("""
                () => {
                    const items = document.querySelectorAll('[data-e2e="discover-item"], [class*="DivItemCard"]');
                    return Array.from(items).slice(0, 10).map(el => ({
                        text: el.innerText?.substring(0, 200),
                    }));
                }
            """)
            
            await browser.close()
            increment_usage(0.03)
            
            return {
                "success": True,
                "source": "tiktok_discover",
                "items": data[:10],
                "stats": get_usage_stats()
            }
            
    except Exception as e:
        return {"error": str(e), "stats": get_usage_stats()}


async def scan_url(url: str, wait_time: int = 2000) -> Dict[str, Any]:
    """
    Escaneia uma URL específica
    Custo estimado: ~$0.02 por scan
    """
    if not check_daily_limit():
        return {"error": "Limite diário atingido", "stats": get_usage_stats()}
    
    try:
        from playwright.async_api import async_playwright
        
        async with async_playwright() as p:
            browser = await p.chromium.connect_over_cdp(BROWSER_WS)
            page = await browser.new_page()
            
            await page.goto(url, timeout=45000)
            await page.wait_for_timeout(wait_time)
            
            title = await page.title()
            content = await page.content()
            
            await browser.close()
            increment_usage(0.02)
            
            return {
                "success": True,
                "url": url,
                "title": title,
                "content_length": len(content),
                "stats": get_usage_stats()
            }
            
    except Exception as e:
        return {"error": str(e), "stats": get_usage_stats()}


def sync_scan_url(url: str) -> Dict[str, Any]:
    """Versão síncrona do scan_url"""
    return asyncio.run(scan_url(url))

def sync_scan_google_trends(country: str = "BR") -> Dict[str, Any]:
    """Versão síncrona do scan_google_trends"""
    return asyncio.run(scan_google_trends(country))

def sync_scan_tiktok() -> Dict[str, Any]:
    """Versão síncrona do scan_tiktok"""
    return asyncio.run(scan_tiktok_discover())


if __name__ == "__main__":
    print("🧪 Teste do BrightData Scanner")
    print("=" * 40)
    print(f"📊 Limite diário: {DAILY_LIMIT} requisições")
    print(f"📊 Status: {get_usage_stats()}")
