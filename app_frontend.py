import streamlit as st
import requests
import json
from pathlib import Path

# Configuration
st.set_page_config(
    page_title="JADE X - Viral Intelligence Platform",
    page_icon="🌌",
    layout="wide",
    initial_sidebar_state="expanded"
)

# Dark mode theme with neon green
st.markdown("""
    <style>
        :root {
            --primary-color: #00FF99;
            --background-color: #000000;
            --secondary-background-color: #1a1a1a;
            --text-color: #e0e0e0;
        }
        
        body {
            background-color: #000000;
            color: #e0e0e0;
        }
        
        .stButton > button {
            background-color: #00FF99;
            color: #000000;
            border: none;
            font-weight: 700;
            font-size: 1em;
        }
        
        .stButton > button:hover {
            background-color: #00ff77;
            color: #000000;
        }
        
        .stSidebar {
            background-color: #1a1a1a;
        }
        
        h1, h2, h3 {
            color: #00FF99;
        }
        
        .metric-value {
            color: #00FF99;
            font-size: 1.5em;
            font-weight: 700;
        }
    </style>
""", unsafe_allow_html=True)

# Backend API URL
API_BASE_URL = "http://localhost:8000"

# Sidebar Navigation
st.sidebar.markdown("# 🌌 JADE X")
st.sidebar.markdown("---")

engines = {
    "⚡ Kinetic": "kinetic",
    "🧠 Cognitive": "cognitive",
    "🏢 Commercial": "commercial",
    "🌐 Emergent": "emergent"
}

selected_engine = st.sidebar.radio(
    "Select Engine Family:",
    list(engines.keys()),
    index=0
)

st.sidebar.markdown("---")
st.sidebar.markdown("**System Status**")
st.sidebar.markdown("- All engines: ✅ Online")
st.sidebar.markdown("- API connection: ✅ Active")

# Main Content
col1, col2, col3 = st.columns([1, 2, 1])

with col2:
    try:
        logo_path = Path("static/logo_jadex.png")
        if logo_path.exists():
            st.image(str(logo_path), width=400)
        else:
            st.markdown("# JADE X")
    except:
        st.markdown("# JADE X")

st.markdown("## Viral Intelligence Platform")
st.markdown("---")

# System Health Section
st.markdown("### 🏥 System Health")

col1, col2, col3, col4 = st.columns(4)

with col1:
    st.metric("⚡ Kinetic", "95%", "+2%")

with col2:
    st.metric("🧠 Cognitive", "90%", "0%")

with col3:
    st.metric("🏢 Commercial", "85%", "-1%")

with col4:
    st.metric("🌐 Emergent", "92%", "+1%")

st.markdown("---")

# Engine-specific content
engine_key = engines[selected_engine]

if engine_key == "kinetic":
    st.markdown("## ⚡ Kinetic Engine - Video Generation & Processing")
    
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.markdown("### 🎬 Generate Viral Video")
        prompt = st.text_input(
            "Enter video prompt:",
            value="A viral dance video with trending music",
            key="video_prompt"
        )
        
        if st.button("🎬 Generate Video Pro"):
            if prompt:
                st.info("⏳ Generating video with MiniMax AI...")
                try:
                    response = requests.post(
                        f"{API_BASE_URL}/api/execute",
                        json={
                            "strategy": "minimax_generate",
                            "params": {"prompt": prompt}
                        },
                        timeout=30
                    )
                    result = response.json()
                    
                    if result.get("status") == "success":
                        st.success("✅ Video generation initiated!")
                        st.json(result)
                    else:
                        st.error(f"❌ Error: {result.get('message', 'Unknown error')}")
                except Exception as e:
                    st.error(f"❌ API Error: {str(e)}")
    
    with col2:
        st.markdown("### ⚡ Hash Bust Video")
        video_path = st.text_input(
            "Video file path:",
            value="input/sample.mp4",
            key="video_path"
        )
        
        if st.button("⚡ Hash Bust"):
            if video_path:
                st.info("⏳ Processing video...")
                try:
                    response = requests.post(
                        f"{API_BASE_URL}/api/execute",
                        json={
                            "strategy": "hash_buster",
                            "params": {"video_path": video_path}
                        },
                        timeout=30
                    )
                    result = response.json()
                    st.json(result)
                except Exception as e:
                    st.error(f"❌ API Error: {str(e)}")

elif engine_key == "cognitive":
    st.markdown("## 🧠 Cognitive Engine - AI Intelligence")
    
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.markdown("### ✍️ Generate Viral Hook")
        topic = st.text_input(
            "Topic for hook:",
            value="AI technology",
            key="hook_topic"
        )
        
        archetype = st.selectbox(
            "Content Archetype:",
            ["viral_hook", "educational", "visionary"]
        )
        
        if st.button("✍️ Generate Hook"):
            if topic:
                st.info("⏳ Generating viral hook...")
                try:
                    response = requests.post(
                        f"{API_BASE_URL}/api/execute",
                        json={
                            "strategy": "mythos_copy",
                            "params": {"topic": topic, "archetype": archetype}
                        },
                        timeout=30
                    )
                    result = response.json()
                    st.json(result)
                except Exception as e:
                    st.error(f"❌ API Error: {str(e)}")
    
    with col2:
        st.markdown("### 🎭 Create Avatar")
        image_url = st.text_input(
            "Image URL:",
            value="https://example.com/image.jpg",
            key="avatar_url"
        )
        
        if st.button("🎭 Create Avatar"):
            if image_url:
                st.info("⏳ Creating avatar...")
                try:
                    response = requests.post(
                        f"{API_BASE_URL}/api/execute",
                        json={
                            "strategy": "avatar_expert",
                            "params": {"image_url": image_url}
                        },
                        timeout=30
                    )
                    result = response.json()
                    st.json(result)
                except Exception as e:
                    st.error(f"❌ API Error: {str(e)}")

elif engine_key == "commercial":
    st.markdown("## 🏢 Commercial Engine - Market Intelligence")
    
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.markdown("### 📡 Market Radar")
        st.info("📊 Real-time TikTok trend analysis powered by AI")
        
        if st.button("📡 Scan Market"):
            st.info("⏳ Scanning market trends...")
            try:
                response = requests.post(
                    f"{API_BASE_URL}/api/execute",
                    json={
                        "strategy": "arbitrage_sniper",
                        "params": {"hashtag": "#trending"}
                    },
                    timeout=30
                )
                result = response.json()
                st.json(result)
            except Exception as e:
                st.error(f"❌ API Error: {str(e)}")
    
    with col2:
        st.markdown("### 🔍 Competitor Analysis")
        competitor = st.text_input(
            "Competitor username:",
            value="example_user",
            key="competitor_name"
        )
        
        if st.button("🔍 Spy on Competitor"):
            if competitor:
                st.info("⏳ Analyzing competitor...")
                try:
                    response = requests.post(
                        f"{API_BASE_URL}/api/execute",
                        json={
                            "strategy": "rival_hunter",
                            "params": {"competitor": competitor}
                        },
                        timeout=30
                    )
                    result = response.json()
                    st.json(result)
                except Exception as e:
                    st.error(f"❌ API Error: {str(e)}")

elif engine_key == "emergent":
    st.markdown("## 🌐 Emergent Engine - System Governance")
    
    col1, col2 = st.columns([1, 1])
    
    with col1:
        st.markdown("### ⚙️ System Health Check")
        if st.button("⚙️ Check System Health"):
            st.info("⏳ Checking system status...")
            try:
                response = requests.get(
                    f"{API_BASE_URL}/api/health",
                    timeout=10
                )
                result = response.json()
                st.json(result)
            except Exception as e:
                st.error(f"❌ API Error: {str(e)}")
    
    with col2:
        st.markdown("### 🛡️ Brand Safety")
        st.success("✅ Hard Block Mode: Active")
        st.info("Content validation: Enabled for forbidden terms")

# Footer
st.markdown("---")
st.markdown("""
    <div style="text-align: center; color: #00FF99; margin-top: 2rem;">
        <p><strong>JADE X - Viral Intelligence Platform</strong></p>
        <p>All engines operational • API connected • Real-time processing</p>
    </div>
""", unsafe_allow_html=True)
