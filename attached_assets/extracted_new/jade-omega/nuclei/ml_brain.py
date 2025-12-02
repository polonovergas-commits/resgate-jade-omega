"""
JADE Ω - Machine Learning Core
Implementa o cérebro de ML com tratamento de Cold Start
"""
import numpy as np
import pandas as pd
from sklearn.ensemble import RandomForestClassifier
from sklearn.preprocessing import StandardScaler
import joblib
import os
from pathlib import Path
from typing import Dict, Any, List, Optional

class MachineLearningCore:
    """Núcleo de Machine Learning com Cold Start heurístico"""
    
    def __init__(self, model_path: str = "/home/ubuntu/jade-omega/models"):
        self.model_path = Path(model_path)
        self.model_path.mkdir(exist_ok=True, parents=True)
        
        self.model: Optional[RandomForestClassifier] = None
        self.scaler: Optional[StandardScaler] = None
        self.is_trained = False
        self.training_data = []
        
        # Tentar carregar modelo existente
        self._load_model()
    
    def _load_model(self):
        """Carrega modelo e scaler se existirem"""
        model_file = self.model_path / "rf_model.joblib"
        scaler_file = self.model_path / "scaler.joblib"
        
        if model_file.exists() and scaler_file.exists():
            try:
                self.model = joblib.load(model_file)
                self.scaler = joblib.load(scaler_file)
                self.is_trained = True
                print("[ML_BRAIN] Modelo carregado com sucesso")
            except Exception as e:
                print(f"[ML_BRAIN] Erro ao carregar modelo: {e}")
                self.is_trained = False
    
    def _save_model(self):
        """Salva modelo e scaler"""
        if self.model and self.scaler:
            joblib.dump(self.model, self.model_path / "rf_model.joblib")
            joblib.dump(self.scaler, self.model_path / "scaler.joblib")
            print("[ML_BRAIN] Modelo salvo com sucesso")
    
    def _cold_start_heuristic(self, features: Dict[str, Any]) -> float:
        """
        Regra heurística para Cold Start (quando não há modelo treinado)
        Retorna score de 0 a 1
        """
        score = 0.5  # baseline
        
        # Heurísticas baseadas em features comuns
        if "velocity" in features:
            velocity = features["velocity"]
            if velocity > 10000:
                score += 0.3
            elif velocity > 5000:
                score += 0.2
            elif velocity > 1000:
                score += 0.1
        
        if "engagement_rate" in features:
            engagement = features["engagement_rate"]
            if engagement > 0.1:
                score += 0.2
            elif engagement > 0.05:
                score += 0.1
        
        if "source_quality" in features:
            quality = features["source_quality"]
            if quality == "premium":
                score += 0.15
            elif quality == "verified":
                score += 0.1
        
        # Normalizar entre 0 e 1
        return min(max(score, 0.0), 1.0)
    
    def predict(self, features: Dict[str, Any]) -> Dict[str, Any]:
        """
        Faz predição com modelo ou usa heurística em Cold Start
        """
        if not self.is_trained:
            # Cold Start: usar heurística
            score = self._cold_start_heuristic(features)
            return {
                "score": score,
                "confidence": 0.5,
                "method": "cold_start_heuristic",
                "recommendation": "high" if score > 0.7 else "medium" if score > 0.4 else "low"
            }
        
        # Converter features para array
        feature_vector = self._features_to_vector(features)
        
        # Normalizar
        feature_scaled = self.scaler.transform([feature_vector])
        
        # Predição
        prediction = self.model.predict(feature_scaled)[0]
        proba = self.model.predict_proba(feature_scaled)[0]
        
        confidence = max(proba)
        
        return {
            "score": float(proba[1]) if len(proba) > 1 else float(prediction),
            "confidence": float(confidence),
            "method": "trained_model",
            "recommendation": "high" if proba[1] > 0.7 else "medium" if proba[1] > 0.4 else "low"
        }
    
    def _features_to_vector(self, features: Dict[str, Any]) -> List[float]:
        """Converte dicionário de features para vetor numérico"""
        # Features padrão esperadas
        vector = [
            float(features.get("velocity", 0)),
            float(features.get("engagement_rate", 0)),
            float(features.get("source_quality_score", 0.5)),
            float(features.get("trend_score", 0)),
            float(features.get("competition_level", 0.5))
        ]
        return vector
    
    def train(self, X: np.ndarray, y: np.ndarray):
        """Treina o modelo com dados fornecidos"""
        if len(X) < 10:
            print("[ML_BRAIN] Dados insuficientes para treinar (mínimo 10 amostras)")
            return False
        
        # Inicializar scaler e modelo
        self.scaler = StandardScaler()
        self.model = RandomForestClassifier(
            n_estimators=100,
            max_depth=10,
            random_state=42
        )
        
        # Treinar
        X_scaled = self.scaler.fit_transform(X)
        self.model.fit(X_scaled, y)
        
        self.is_trained = True
        self._save_model()
        
        print(f"[ML_BRAIN] Modelo treinado com {len(X)} amostras")
        return True
    
    def add_training_sample(self, features: Dict[str, Any], outcome: float):
        """Adiciona amostra de treinamento para retreinamento futuro"""
        self.training_data.append({
            "features": features,
            "outcome": outcome
        })
        
        # Auto-retreinar a cada 50 amostras
        if len(self.training_data) >= 50:
            self._retrain_from_samples()
    
    def _retrain_from_samples(self):
        """Retreina modelo com amostras acumuladas"""
        if len(self.training_data) < 10:
            return
        
        X = np.array([self._features_to_vector(s["features"]) for s in self.training_data])
        y = np.array([s["outcome"] for s in self.training_data])
        
        self.train(X, y)
        self.training_data = []  # Limpar após treinar
