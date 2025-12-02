import subprocess
import os
import json

# 1. Cria vídeo dummy (tela preta de 1 seg)
if not os.path.exists("teste.mp4"):
    print("🎥 Criando vídeo base...")
    subprocess.run(['ffmpeg', '-f', 'lavfi', '-i', 'color=c=black:s=1280x720:d=1', '-c:v', 'libx264', 'teste.mp4'], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# 2. Aplica Camuflagem iPhone
print("🍎 Injetando Metadados Apple...")
cmd = [
    'ffmpeg', '-i', 'teste.mp4', '-map_metadata', '-1',
    '-metadata', 'make=Apple', '-metadata', 'model=iPhone 15 Pro Max',
    '-metadata', 'software=17.5.1', '-c:v', 'copy', '-c:a', 'copy',
    'video_iphone.mov', '-y'
]
subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

# 3. Auditoria
print("\n🔍 --- RESULTADO ---")
try:
    res = subprocess.run(['ffprobe', '-v', 'quiet', '-print_format', 'json', '-show_format', 'video_iphone.mov'], stdout=subprocess.PIPE, text=True)
    data = json.loads(res.stdout)['format']['tags']
    print(f"🏷️ Marca: {data.get('make')}")
    print(f"📱 Modelo: {data.get('model')}")
except: print("Erro na leitura.")
