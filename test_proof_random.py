import subprocess
import os
import json
import random

# Lista de dispositivos para o teste
DEVICES = [
    {"model": "iPhone 15 Pro Max", "sw": "17.5.1"},
    {"model": "iPhone 14 Pro", "sw": "16.6"},
    {"model": "iPhone 13", "sw": "15.0"}
]

device = random.choice(DEVICES)
print(f"🎲 Sorteado para teste: {device['model']}")

# Cria vídeo
subprocess.run(['ffmpeg', '-f', 'lavfi', '-i', 'color=c=black:s=1280x720:d=1', '-c:v', 'libx264', 'teste.mp4', '-y'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Aplica Metadata
cmd = [
    'ffmpeg', '-i', 'teste.mp4', '-map_metadata', '-1',
    '-metadata', 'make=Apple', 
    '-metadata', f"model={device['model']}",
    '-c:v', 'copy', '-c:a', 'copy', 'video_random.mov', '-y'
]
subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# Auditoria
res = subprocess.run(['ffprobe', '-v', 'quiet', '-print_format', 'json', '-show_format', 'video_random.mov'], stdout=subprocess.PIPE, text=True)
data = json.loads(res.stdout)['format']['tags']
print(f"✅ Resultado no arquivo: {data.get('model')}")
