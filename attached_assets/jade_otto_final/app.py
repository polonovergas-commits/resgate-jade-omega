"""
JADE X + OTTO SUPREME — Frontend Streamlit
"""

import streamlit as st
import requests
import json

# Config
st.set_page_config(
    page_title="JADE X - Viral Intelligence",
    page_icon="🌌",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Dark theme
st.markdown("""
    <style>
        :root { --primary: #00FF99; --bg: #000; --bg2: #1a1a1a; --text: #e0e0e0; }
        body { background: #000; color: #e0e0e0; }
        .stButton > button { background: #00FF99; color: #000; font-weight: 700; border: none; }
        .stButton > button:hover { background: #00ff77; }
        .stSidebar { background: #1a1a1a; }
        h1, h2, h3 { color: #00FF99; }
        .chat-msg { padding: 1rem; border-radius: 10px; margin: 0.5rem 0; }
        .user-msg { background: #1a1a1a; border-left: 3px solid #00FF99; }
        .otto-msg { background: #0d0d0d; border-left: 3px solid #00ff77; }
    </style>
""", unsafe_allow_html=True)

API_URL = "http://localhost:8000"

# Sidebar
st.sidebar.markdown("# 🌌 JADE X")
st.sidebar.markdown("---")

engines = {
    "💬 OTTO Chat": "otto",
    "⚡ Kinetic": "kinetic",
    "🧠 Cognitive": "cognitive",
    "🏢 Commercial": "commercial",
    "🌐 System": "emergent"
}

selected = st.sidebar.radio("Engine:", list(engines.keys()), index=0)
engine_key = engines[selected]

st.sidebar.markdown("---")

# Health check
try:
    health = requests.get(f"{API_URL}/api/health", timeout=3).json()
    st.sidebar.markdown("**Status:** ✅ Online")
except:
    st.sidebar.markdown("**Status:** ❌ Offline")
    health = None

# Main
st.markdown("# 🌌 JADE X")
st.markdown("### Viral Intelligence Platform")
st.markdown("---")

# =============================================
# OTTO CHAT
# =============================================
if engine_key == "otto":
    st.markdown("## 💬 OTTO — Assistente Estratégico")

    # Session state
    if "messages" not in st.session_state:
        st.session_state.messages = []

    # Chat history
    for msg in st.session_state.messages:
        css = "user-msg" if msg["role"] == "user" else "otto-msg"
        icon = "👤" if msg["role"] == "user" else "🤖"
        st.markdown(f'<div class="chat-msg {css}">{icon} {msg["content"]}</div>', unsafe_allow_html=True)

    # Input
    col1, col2 = st.columns([5, 1])
    with col1:
        user_input = st.text_input("Mensagem:", key="chat_input", label_visibility="collapsed", placeholder="Digite sua mensagem ou comando (/v, /3, /p)...")
    with col2:
        send = st.button("Enviar")

    if send and user_input:
        st.session_state.messages.append({"role": "user", "content": user_input})

        # Detecta comando
        if user_input.startswith("/"):
            parts = user_input.split(" ", 1)
            cmd = parts[0]
            args = parts[1] if len(parts) > 1 else ""

            try:
                r = requests.post(f"{API_URL}/command", json={"command": cmd, "args": args}, timeout=30)
                response = r.json().get("response", "Erro")
            except Exception as e:
                response = f"Erro: {e}"
        else:
            try:
                r = requests.post(f"{API_URL}/chat", json={"message": user_input}, timeout=30)
                response = r.json().get("response", "Erro")
            except Exception as e:
                response = f"Erro: {e}"

        st.session_state.messages.append({"role": "assistant", "content": response})
        st.rerun()

    # Quick commands
    st.markdown("---")
    st.markdown("**Comandos rápidos:**")
    c1, c2, c3, c4 = st.columns(4)
    with c1:
        if st.button("📦 /p pet"):
            st.session_state.messages.append({"role": "user", "content": "/p pet"})
            r = requests.post(f"{API_URL}/command", json={"command": "/p", "args": "pet"}, timeout=30)
            st.session_state.messages.append({"role": "assistant", "content": r.json().get("response", "")})
            st.rerun()
    with c2:
        if st.button("✅ /v dropshipping"):
            st.session_state.messages.append({"role": "user", "content": "/v dropshipping"})
            r = requests.post(f"{API_URL}/command", json={"command": "/v", "args": "dropshipping"}, timeout=30)
            st.session_state.messages.append({"role": "assistant", "content": r.json().get("response", "")})
            st.rerun()
    with c3:
        if st.button("🎯 /3 tiktok"):
            st.session_state.messages.append({"role": "user", "content": "/3 tiktok"})
            r = requests.post(f"{API_URL}/command", json={"command": "/3", "args": "tiktok"}, timeout=30)
            st.session_state.messages.append({"role": "assistant", "content": r.json().get("response", "")})
            st.rerun()
    with c4:
        if st.button("🗑️ Limpar"):
            st.session_state.messages = []
            st.rerun()

# =============================================
# KINETIC ENGINE
# =============================================
elif engine_key == "kinetic":
    st.markdown("## ⚡ Kinetic Engine — Vídeo")

    col1, col2 = st.columns(2)

    with col1:
        st.markdown("### 🎬 Gerar Vídeo Viral")
        prompt = st.text_input("Prompt:", value="Vídeo viral sobre produtos de skincare")

        if st.button("🎬 Gerar"):
            with st.spinner("Gerando..."):
                try:
                    r = requests.post(f"{API_URL}/api/execute", json={
                        "strategy": "minimax_generate",
                        "params": {"prompt": prompt}
                    }, timeout=30)
                    st.json(r.json())
                except Exception as e:
                    st.error(f"Erro: {e}")

    with col2:
        st.markdown("### ⚡ Hash Bust")
        video_path = st.text_input("Caminho do vídeo:", value="input/video.mp4")

        if st.button("⚡ Processar"):
            with st.spinner("Processando..."):
                try:
                    r = requests.post(f"{API_URL}/api/execute", json={
                        "strategy": "hash_buster",
                        "params": {"video_path": video_path}
                    }, timeout=30)
                    st.json(r.json())
                except Exception as e:
                    st.error(f"Erro: {e}")

# =============================================
# COGNITIVE ENGINE
# =============================================
elif engine_key == "cognitive":
    st.markdown("## 🧠 Cognitive Engine — IA")

    col1, col2 = st.columns(2)

    with col1:
        st.markdown("### ✍️ Gerar Copy Viral")
        topic = st.text_input("Tema:", value="Produto de emagrecimento")
        archetype = st.selectbox("Estilo:", ["viral_hook", "educational", "storytelling"])

        if st.button("✍️ Gerar Copy"):
            with st.spinner("Gerando..."):
                try:
                    r = requests.post(f"{API_URL}/api/execute", json={
                        "strategy": "mythos_copy",
                        "params": {"topic": topic, "archetype": archetype}
                    }, timeout=30)
                    data = r.json()
                    if data.get("status") == "success":
                        st.markdown(data["data"]["copy"])
                    else:
                        st.error(data.get("message"))
                except Exception as e:
                    st.error(f"Erro: {e}")

    with col2:
        st.markdown("### 🎯 Gerar Hooks")
        hook_topic = st.text_input("Tema dos hooks:", value="Dropshipping")
        qty = st.slider("Quantidade:", 3, 10, 5)

        if st.button("🎯 Gerar Hooks"):
            with st.spinner("Gerando..."):
                try:
                    r = requests.post(f"{API_URL}/api/execute", json={
                        "strategy": "hook_generator",
                        "params": {"topic": hook_topic, "quantity": qty}
                    }, timeout=30)
                    data = r.json()
                    if data.get("status") == "success":
                        st.markdown(data["data"]["hooks"])
                except Exception as e:
                    st.error(f"Erro: {e}")

# =============================================
# COMMERCIAL ENGINE
# =============================================
elif engine_key == "commercial":
    st.markdown("## 🏢 Commercial Engine — Mercado")

    col1, col2 = st.columns(2)

    with col1:
        st.markdown("### 📡 Radar de Trends")
        niche = st.text_input("Nicho:", value="fitness")

        if st.button("📡 Escanear"):
            with st.spinner("Escaneando..."):
                try:
                    r = requests.post(f"{API_URL}/api/execute", json={
                        "strategy": "trend_radar",
                        "params": {"niche": niche}
                    }, timeout=30)
                    data = r.json()
                    if data.get("status") == "success":
                        st.markdown(data["data"]["trends"])
                except Exception as e:
                    st.error(f"Erro: {e}")

    with col2:
        st.markdown("### 🔍 Análise de Concorrente")
        competitor = st.text_input("Username:", value="exemplo_user")

        if st.button("🔍 Analisar"):
            with st.spinner("Analisando..."):
                try:
                    r = requests.post(f"{API_URL}/api/execute", json={
                        "strategy": "rival_hunter",
                        "params": {"competitor": competitor}
                    }, timeout=30)
                    data = r.json()
                    if data.get("status") == "success":
                        st.markdown(data["data"]["analysis"])
                except Exception as e:
                    st.error(f"Erro: {e}")

# =============================================
# EMERGENT ENGINE
# =============================================
elif engine_key == "emergent":
    st.markdown("## 🌐 System — Status")

    if st.button("🔄 Atualizar Status"):
        st.rerun()

    if health:
        col1, col2, col3, col4 = st.columns(4)
        engines_health = health.get("engines", {})

        with col1:
            st.metric("⚡ Kinetic", f"{engines_health.get('kinetic', {}).get('health', 0)}%")
        with col2:
            st.metric("🧠 Cognitive", f"{engines_health.get('cognitive', {}).get('health', 0)}%")
        with col3:
            st.metric("🏢 Commercial", f"{engines_health.get('commercial', {}).get('health', 0)}%")
        with col4:
            st.metric("🌐 Emergent", f"{engines_health.get('emergent', {}).get('health', 0)}%")

        st.markdown("### API Keys")
        keys = health.get("api_keys", {})
        st.markdown(f"- OpenAI: {'✅' if keys.get('openai') else '❌'}")
        st.markdown(f"- DeepSeek: {'✅' if keys.get('deepseek') else '❌'}")
    else:
        st.error("Backend offline")

# Footer
st.markdown("---")
st.markdown('<p style="text-align:center;color:#00FF99;">JADE X + OTTO SUPREME • Viral Intelligence Platform</p>', unsafe_allow_html=True)
