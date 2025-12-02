"""
JADE Ω - API Principal
FastAPI com rotas de execução e administração
"""
from fastapi import FastAPI, HTTPException, UploadFile, File
from fastapi.responses import HTMLResponse, JSONResponse
from fastapi.staticfiles import StaticFiles
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Dict, Any, List, Optional
import yaml
import os
import sys
from pathlib import Path

# Adicionar diretório raiz ao path
sys.path.insert(0, str(Path(__file__).parent.parent))

from nuclei.orchestrator import SupraOrchestrator
from config import load_strategies, save_strategies, STRATEGIES_FILE

app = FastAPI(
    title="JADE Ω - FINAL MONSOLE EDITION",
    description="Sistema avançado de orquestração e automação",
    version="1.0.0"
)

# CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Montar diretório estático
static_path = Path(__file__).parent.parent / "static"
static_path.mkdir(exist_ok=True)
app.mount("/static", StaticFiles(directory=str(static_path)), name="static")

# Inicializar orquestrador
orchestrator = SupraOrchestrator()

# Models
class ExecuteRequest(BaseModel):
    strategy_name: str
    params: Optional[Dict[str, Any]] = None

class ExecuteMultipleRequest(BaseModel):
    strategy_names: List[str]
    parallel: bool = True

class UpdateFileRequest(BaseModel):
    file_path: str
    content: str

# Rotas

@app.get("/", response_class=HTMLResponse)
async def root():
    """Serve a página principal"""
    template_path = Path(__file__).parent.parent / "templates" / "index.html"
    
    if template_path.exists():
        with open(template_path, 'r', encoding='utf-8') as f:
            return HTMLResponse(content=f.read())
    else:
        return HTMLResponse(content="""
        <html>
            <head><title>JADE Ω</title></head>
            <body>
                <h1>JADE Ω - FINAL MONSOLE EDITION</h1>
                <p>Sistema inicializado. Acesse /docs para API.</p>
            </body>
        </html>
        """)

@app.get("/api/health")
async def health_check():
    """Verifica status do sistema"""
    return {
        "status": "operational",
        "version": "1.0.0",
        "ml_trained": orchestrator.ml_core.is_trained,
        "nuclei_active": {
            "ml_brain": True,
            "commercial": True,
            "ghost": True,
            "emergent": True,
            "replicate": True,
            "deepseek": True
        }
    }

@app.get("/api/strategies")
async def list_strategies():
    """Lista todas as estratégias disponíveis"""
    strategies_data = load_strategies()
    return {
        "strategies": strategies_data.get("strategies", {}),
        "total": len(strategies_data.get("strategies", {}))
    }

@app.post("/api/execute")
async def execute_strategy(request: ExecuteRequest):
    """
    Executa uma estratégia específica
    """
    strategies_data = load_strategies()
    strategies = strategies_data.get("strategies", {})
    
    if request.strategy_name not in strategies:
        raise HTTPException(status_code=404, detail=f"Estratégia '{request.strategy_name}' não encontrada")
    
    strategy_config = strategies[request.strategy_name]
    
    # Mesclar params customizados se fornecidos
    if request.params:
        if "params" in strategy_config:
            strategy_config["params"].update(request.params)
        else:
            strategy_config["params"] = request.params
    
    # Executar estratégia
    result = await orchestrator.execute_strategy(request.strategy_name, strategy_config)
    
    return result

@app.post("/api/execute/multiple")
async def execute_multiple_strategies(request: ExecuteMultipleRequest):
    """
    Executa múltiplas estratégias em paralelo ou sequencial
    """
    strategies_data = load_strategies()
    strategies = strategies_data.get("strategies", {})
    
    # Validar estratégias
    strategy_list = []
    for name in request.strategy_names:
        if name not in strategies:
            raise HTTPException(status_code=404, detail=f"Estratégia '{name}' não encontrada")
        strategy_list.append((name, strategies[name]))
    
    # Executar
    if request.parallel:
        results = await orchestrator.execute_parallel(strategy_list)
    else:
        results = await orchestrator.execute_sequential(strategy_list)
    
    return {
        "execution_mode": "parallel" if request.parallel else "sequential",
        "total_strategies": len(results),
        "results": results
    }

@app.get("/api/stats")
async def get_stats():
    """Retorna estatísticas de execução"""
    return orchestrator.get_execution_stats()

@app.post("/api/admin/update_file")
async def update_file(request: UpdateFileRequest):
    """
    Atualiza arquivo de configuração (rota administrativa)
    """
    allowed_files = [
        "config/strategies.yaml",
        "config/settings.yaml"
    ]
    
    # Validar caminho
    if request.file_path not in allowed_files:
        raise HTTPException(status_code=403, detail="Arquivo não permitido para edição")
    
    try:
        file_path = Path(__file__).parent.parent / request.file_path
        
        # Validar YAML
        yaml.safe_load(request.content)
        
        # Escrever arquivo
        with open(file_path, 'w', encoding='utf-8') as f:
            f.write(request.content)
        
        return {
            "success": True,
            "file": request.file_path,
            "message": "Arquivo atualizado com sucesso"
        }
    
    except yaml.YAMLError as e:
        raise HTTPException(status_code=400, detail=f"YAML inválido: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao atualizar arquivo: {str(e)}")

@app.post("/api/admin/add_strategy")
async def add_strategy(strategy_name: str, strategy_config: Dict[str, Any]):
    """Adiciona nova estratégia"""
    strategies_data = load_strategies()
    
    if "strategies" not in strategies_data:
        strategies_data["strategies"] = {}
    
    strategies_data["strategies"][strategy_name] = strategy_config
    
    save_strategies(strategies_data)
    
    return {
        "success": True,
        "strategy": strategy_name,
        "message": "Estratégia adicionada com sucesso"
    }

@app.delete("/api/admin/delete_strategy/{strategy_name}")
async def delete_strategy(strategy_name: str):
    """Remove uma estratégia"""
    strategies_data = load_strategies()
    strategies = strategies_data.get("strategies", {})
    
    if strategy_name not in strategies:
        raise HTTPException(status_code=404, detail=f"Estratégia '{strategy_name}' não encontrada")
    
    del strategies[strategy_name]
    save_strategies(strategies_data)
    
    return {
        "success": True,
        "strategy": strategy_name,
        "message": "Estratégia removida com sucesso"
    }

@app.post("/api/ml/train")
async def train_ml_model(training_data: Dict[str, Any]):
    """
    Treina o modelo de ML com dados fornecidos
    """
    try:
        import numpy as np
        
        X = np.array(training_data.get("features", []))
        y = np.array(training_data.get("labels", []))
        
        success = orchestrator.ml_core.train(X, y)
        
        return {
            "success": success,
            "samples": len(X),
            "message": "Modelo treinado com sucesso" if success else "Dados insuficientes"
        }
    
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Erro ao treinar modelo: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
