# 🚀 JADE X - Configuração VPS

## Passo 1: Pegar sua URL do Replit

Veja a URL do seu Replit (exemplo):
```
https://e761be7d-25dc-4c7b-bb78-e1c01cd7c5e8-00-ei7b3zh859gf.riker.replit.dev
```

## Passo 2: Configurar API Key

1. No Replit, vá em **Secrets** (cadeado no menu lateral)
2. Clique em **New Secret**
3. Nome: `VPS_API_KEY`
4. Valor: `sua_chave_secreta_123` (escolha uma senha forte)
5. Clique em **Add Secret**

## Passo 3: Na VPS

### 3.1 Baixar o script

```bash
cd ~
wget https://sua-url-replit.dev/sync_to_jade.py
```

### 3.2 Editar configuração

```bash
nano sync_to_jade.py
```

Mude estas linhas no topo do arquivo:

```python
JADE_URL = "https://sua-url-replit.dev"  # SUA URL AQUI
VPS_API_KEY = "sua_chave_secreta_123"    # MESMA KEY DO PASSO 2
SQLITE_DB = "scraping.db"                 # PATH DO SEU BANCO
```

### 3.3 Configurar nomes das tabelas

Se suas tabelas SQLite tiverem nomes diferentes, ajuste em `TABLE_CONFIG`:

```python
TABLE_CONFIG = {
    "videos": {
        "table": "tiktok_videos",  # NOME DA SUA TABELA
        "id_field": "id",
        "fields": {
            "video_id": "video_id",    # campo no seu banco
            "url": "video_url",        # ajuste conforme seu banco
            "views": "view_count",
            # ...
        }
    }
}
```

### 3.4 Testar

```bash
python3 sync_to_jade.py
```

Você deve ver:
```
🚀 JADE X - VPS Sync
Backend: https://...
Banco: scraping.db

🔄 Sync 15:30:45
==================================================
✓ videos: 42 novos
✓ produtos: 18 novos
✓ oportunidades: 7 novos

✅ Sincronizado: {...}
==================================================
```

### 3.5 Rodar automaticamente (opcional)

**Opção A: systemd service**

```bash
sudo nano /etc/systemd/system/jade-sync.service
```

Cole:
```ini
[Unit]
Description=JADE X VPS Sync
After=network.target

[Service]
Type=simple
User=seu_usuario
WorkingDirectory=/home/seu_usuario
ExecStart=/usr/bin/python3 /home/seu_usuario/sync_to_jade.py
Restart=always

[Install]
WantedBy=multi-user.target
```

Ative:
```bash
sudo systemctl enable jade-sync
sudo systemctl start jade-sync
sudo systemctl status jade-sync  # verificar status
```

**Opção B: cron (mais simples)**

```bash
crontab -e
```

Adicione (roda a cada 5 min):
```
*/5 * * * * cd /home/seu_usuario && python3 sync_to_jade.py >> sync.log 2>&1
```

## ✅ Pronto!

Agora os dados da VPS vão aparecer no **Radar** do JADE X automaticamente!

Veja as stats em: `https://sua-url/api/v2/vps/stats`
