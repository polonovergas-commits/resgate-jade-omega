import sqlite3
import os
from typing import List, Dict, Any
from contextlib import contextmanager

class VPSDataManager:
    def __init__(self, db_path: str = "data/vps_data.db"):
        self.db_path = db_path
        os.makedirs(os.path.dirname(db_path), exist_ok=True)
        self._init_db()
    
    @contextmanager
    def get_connection(self):
        conn = sqlite3.connect(self.db_path)
        conn.row_factory = sqlite3.Row
        try:
            yield conn
        finally:
            conn.close()
    
    def _init_db(self):
        with self.get_connection() as conn:
            conn.execute("""
                CREATE TABLE IF NOT EXISTS videos (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    video_id TEXT UNIQUE,
                    url TEXT,
                    views INTEGER DEFAULT 0,
                    likes INTEGER DEFAULT 0,
                    comments INTEGER DEFAULT 0,
                    shares INTEGER DEFAULT 0,
                    description TEXT,
                    author TEXT,
                    thumbnail TEXT,
                    created_at TEXT,
                    synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            conn.execute("""
                CREATE TABLE IF NOT EXISTS produtos (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    produto_id TEXT UNIQUE,
                    name TEXT,
                    price REAL,
                    original_price REAL,
                    sold INTEGER DEFAULT 0,
                    url TEXT,
                    image TEXT,
                    category TEXT,
                    created_at TEXT,
                    synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            
            conn.execute("""
                CREATE TABLE IF NOT EXISTS oportunidades (
                    id INTEGER PRIMARY KEY AUTOINCREMENT,
                    video_id TEXT,
                    produto_id TEXT,
                    score REAL,
                    recommendation TEXT,
                    created_at TEXT,
                    synced_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                )
            """)
            conn.commit()
    
    def insert_videos(self, videos: List[Dict[str, Any]]) -> int:
        count = 0
        with self.get_connection() as conn:
            for video in videos:
                try:
                    conn.execute("""
                        INSERT OR REPLACE INTO videos 
                        (video_id, url, views, likes, comments, shares, description, author, thumbnail, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, (
                        video.get('video_id'),
                        video.get('url'),
                        video.get('views', 0),
                        video.get('likes', 0),
                        video.get('comments', 0),
                        video.get('shares', 0),
                        video.get('description'),
                        video.get('author'),
                        video.get('thumbnail'),
                        video.get('created_at')
                    ))
                    count += 1
                except Exception as e:
                    print(f"Erro ao inserir video: {e}")
            conn.commit()
        return count
    
    def insert_produtos(self, produtos: List[Dict[str, Any]]) -> int:
        count = 0
        with self.get_connection() as conn:
            for produto in produtos:
                try:
                    conn.execute("""
                        INSERT OR REPLACE INTO produtos 
                        (produto_id, name, price, original_price, sold, url, image, category, created_at)
                        VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
                    """, (
                        produto.get('produto_id'),
                        produto.get('name'),
                        produto.get('price', 0),
                        produto.get('original_price', 0),
                        produto.get('sold', 0),
                        produto.get('url'),
                        produto.get('image'),
                        produto.get('category'),
                        produto.get('created_at')
                    ))
                    count += 1
                except Exception as e:
                    print(f"Erro ao inserir produto: {e}")
            conn.commit()
        return count
    
    def insert_oportunidades(self, oportunidades: List[Dict[str, Any]]) -> int:
        count = 0
        with self.get_connection() as conn:
            for oportun in oportunidades:
                try:
                    conn.execute("""
                        INSERT INTO oportunidades 
                        (video_id, produto_id, score, recommendation, created_at)
                        VALUES (?, ?, ?, ?, ?)
                    """, (
                        oportun.get('video_id'),
                        oportun.get('produto_id'),
                        oportun.get('score', 0),
                        oportun.get('recommendation', 'review'),
                        oportun.get('created_at')
                    ))
                    count += 1
                except Exception as e:
                    print(f"Erro ao inserir oportunidade: {e}")
            conn.commit()
        return count
    
    def get_videos(self, limit: int = 50) -> List[Dict[str, Any]]:
        with self.get_connection() as conn:
            rows = conn.execute(
                "SELECT * FROM videos ORDER BY synced_at DESC LIMIT ?", 
                (limit,)
            ).fetchall()
            return [dict(row) for row in rows]
    
    def get_produtos(self, limit: int = 50) -> List[Dict[str, Any]]:
        with self.get_connection() as conn:
            rows = conn.execute(
                "SELECT * FROM produtos ORDER BY synced_at DESC LIMIT ?", 
                (limit,)
            ).fetchall()
            return [dict(row) for row in rows]
    
    def get_oportunidades(self, limit: int = 50) -> List[Dict[str, Any]]:
        with self.get_connection() as conn:
            rows = conn.execute(
                "SELECT * FROM oportunidades ORDER BY synced_at DESC LIMIT ?", 
                (limit,)
            ).fetchall()
            return [dict(row) for row in rows]
    
    def get_stats(self) -> Dict[str, Any]:
        with self.get_connection() as conn:
            video_count = conn.execute("SELECT COUNT(*) FROM videos").fetchone()[0]
            produto_count = conn.execute("SELECT COUNT(*) FROM produtos").fetchone()[0]
            oportun_count = conn.execute("SELECT COUNT(*) FROM oportunidades").fetchone()[0]
            
            total_views = conn.execute("SELECT SUM(views) FROM videos").fetchone()[0] or 0
            total_sold = conn.execute("SELECT SUM(sold) FROM produtos").fetchone()[0] or 0
            
            return {
                "videos": video_count,
                "produtos": produto_count,
                "oportunidades": oportun_count,
                "total_views": total_views,
                "total_sold": total_sold
            }
    
    def seed_demo_data(self):
        """Adiciona dados de demonstração se o banco estiver vazio"""
        stats = self.get_stats()
        if stats['videos'] == 0:
            demo_videos = [
                {
                    'video_id': 'demo_1',
                    'url': 'https://tiktok.com/@demo/video/123',
                    'views': 1250000,
                    'likes': 89000,
                    'comments': 3400,
                    'shares': 12000,
                    'description': '🔥 Como fazer R$10k/mês vendendo produtos virais',
                    'author': '@viral_seller',
                    'thumbnail': 'https://via.placeholder.com/300',
                    'created_at': '2025-11-29'
                },
                {
                    'video_id': 'demo_2',
                    'url': 'https://tiktok.com/@demo/video/124',
                    'views': 890000,
                    'likes': 45000,
                    'comments': 2100,
                    'shares': 8900,
                    'description': '💰 Produto que vende SOZINHO na Shopee',
                    'author': '@dropship_pro',
                    'thumbnail': 'https://via.placeholder.com/300',
                    'created_at': '2025-11-29'
                },
                {
                    'video_id': 'demo_3',
                    'url': 'https://tiktok.com/@demo/video/125',
                    'views': 567000,
                    'likes': 34000,
                    'comments': 1800,
                    'shares': 5600,
                    'description': '✨ Segredo dos produtos que vendem milhões',
                    'author': '@ecom_secrets',
                    'thumbnail': 'https://via.placeholder.com/300',
                    'created_at': '2025-11-28'
                }
            ]
            self.insert_videos(demo_videos)
        
        if stats['produtos'] == 0:
            demo_produtos = [
                {
                    'produto_id': 'demo_p1',
                    'name': 'Kit Maquiagem Profissional 12 Peças',
                    'price': 49.90,
                    'original_price': 199.90,
                    'sold': 23456,
                    'url': 'https://shopee.com.br/product/123',
                    'image': 'https://via.placeholder.com/200',
                    'category': 'Beleza',
                    'created_at': '2025-11-29'
                },
                {
                    'produto_id': 'demo_p2',
                    'name': 'Fone Bluetooth Premium ANC',
                    'price': 89.90,
                    'original_price': 299.90,
                    'sold': 18932,
                    'url': 'https://shopee.com.br/product/124',
                    'image': 'https://via.placeholder.com/200',
                    'category': 'Eletrônicos',
                    'created_at': '2025-11-29'
                }
            ]
            self.insert_produtos(demo_produtos)

vps_manager = VPSDataManager()
