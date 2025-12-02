"""
JADE Ω - Configuration Module
"""
import yaml
import os
from pathlib import Path

CONFIG_DIR = Path(__file__).parent
STRATEGIES_FILE = CONFIG_DIR / "strategies.yaml"

def load_strategies():
    """Carrega as estratégias do arquivo YAML"""
    if not STRATEGIES_FILE.exists():
        return {"strategies": {}}
    
    with open(STRATEGIES_FILE, 'r', encoding='utf-8') as f:
        return yaml.safe_load(f)

def save_strategies(data):
    """Salva as estratégias no arquivo YAML"""
    with open(STRATEGIES_FILE, 'w', encoding='utf-8') as f:
        yaml.dump(data, f, default_flow_style=False, allow_unicode=True)

# Variáveis de ambiente
OPENAI_API_KEY = os.getenv("OPENAI_API_KEY", "")
REPLICATE_API_TOKEN = os.getenv("REPLICATE_API_TOKEN", "")
APIFY_API_TOKEN = os.getenv("APIFY_API_TOKEN", "")
