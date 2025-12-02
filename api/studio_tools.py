import subprocess
import os
import uuid
import random

# Diretório temporário para processamento
TEMP_DIR = "data/temp_processing"
os.makedirs(TEMP_DIR, exist_ok=True)


async def camuflar_video(input_path: str, fake_device: bool = True) -> str:
    """
    Aplica engenharia reversa no algoritmo:
    1. Muda sutilmente a velocidade (hash busting)
    2. Aplica zoom imperceptível (pixel shift)
    3. INJETA METADADOS DE IPHONE (Ghost-Apple Protocol)
    """

    filename = os.path.basename(input_path)
    output_filename = f"clean_{uuid.uuid4().hex[:8]}_{filename}"
    output_path = os.path.join(TEMP_DIR, output_filename)

    # Fatores de aleatoriedade para garantir hash único a cada processamento
    speed_factor = random.uniform(0.98,
                                  1.02)  # Muda a duração em milissegundos
    zoom_factor = random.uniform(1.01,
                                 1.03)  # Corta bordas imperceptíveis (1-3%)

    # Comando FFmpeg Base
    command = [
        'ffmpeg',
        '-i',
        input_path,

        # --- 1. HASH BUSTING (Visual & Audio) ---
        '-vf',
        f"setpts={1/speed_factor}*PTS, crop=iw/{zoom_factor}:ih/{zoom_factor}, eq=brightness=0.01:saturation=1.02",
        '-af',
        f"atempo={speed_factor}",  # Mantém pitch correto mesmo mudando velocidade

        # --- 2. OTIMIZAÇÃO DE ENCODING (Para parecer nativo) ---
        '-c:v',
        'libx264',
        '-preset',
        'medium',
        '-crf',
        '23',  # Qualidade padrão de mobile
        '-c:a',
        'aac',
        '-b:a',
        '128k',

        # --- 3. METADATA SPOOFING (O Pulo do Gato) ---
        # Remove tudo que existia antes
        '-map_metadata',
        '-1',
    ]

    if fake_device:
        # Injeta assinatura digital da Apple
        command.extend([
            '-metadata',
            'make=Apple',
            '-metadata',
            'model=iPhone 15 Pro Max',
            '-metadata',
            'software=iOS 17.5.1',
            '-metadata',
            'creation_time=now',
            '-metadata',
            'handler_name=Core Media Data Handler'  # Padrão iOS
        ])

    # Finaliza comando
    command.append(output_path)
    command.append('-y')  # Sobrescrever se existir

    try:
        # Executa o processamento silenciosamente
        subprocess.run(command,
                       check=True,
                       stdout=subprocess.DEVNULL,
                       stderr=subprocess.DEVNULL)
        return output_path
    except subprocess.CalledProcessError as e:
        print(f"Erro no FFmpeg: {e}")
        return None


async def baixar_sem_marca(url: str) -> str:
    """
    Stub para integração futura com yt-dlp ou API externa.
    Por enquanto, simula o retorno de um path local.
    """
    # TODO: Implementar yt-dlp real aqui
    return "data/downloads/video_raw.mp4"
