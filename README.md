# 🎯 ResuMatch AI — Advanced Neural Resume Ranker

**ResuMatch AI** is a state-of-the-art, high-fidelity candidate intelligence dashboard designed to streamline talent evaluation. By blending traditional statistics with advanced deep learning, the platform parses resumes and ranks candidates with contextual and semantic precision.

Built with a **Flask API backend** and an interactive, glassmorphic **React-Vite frontend**, ResuMatch AI allows recruiters to make faster, more analytical decisions.

---

## 🚀 Key Features

### 1. Multi-Model Scoring Engine
Evaluate candidates across three distinct natural language processing approaches:
*   **TF-IDF Vector Space (Lexical)**: Statistical keyword frequency matching. Strict terminology alignment, penalizing missing exact words.
*   **Word2Vec Custom (Syntax)**: Trains a neural projection layer over the vocabulary corpus of the resumes and job requirements, capturing syntactical word correlation.
*   **BERT Neural Embeddings (Semantic)**: Uses deep bi-directional transformers mapping text blocks to multi-dimensional conceptual spaces. Excels at detecting context, concepts, and synonyms (e.g. matching *Manager* with *Team Leader*).

### 2. Hybrid Consensus Mode (Weight Adjuster)
*   Recruiters are no longer locked into a single NLP paradigm.
*   Enable **Hybrid Consensus Model** to reveal real-time sliders allowing you to customize the influence of Lexical (TF-IDF), Syntax (Word2Vec), and Semantic (BERT) parameters.
*   Drag the sliders to instantly calculate composite scores and watch candidates automatically re-sort with smooth layout transitions.

### 3. Interactive SVG Skill Radar Chart
*   Clicking on any candidate reveals an interactive **AI Intelligence Details Drawer** sliding in from the right.
*   Presents a dynamically rendered, coordinate-plotted **SVG Radar Chart (Spider Web)** mapping candidate strengths across five key domains against the target job profile requirement:
    1.  **Core Programming Languages**
    2.  **AI/ML Frameworks**
    3.  **NLP & Semantics**
    4.  **Data & Cloud Infrastructure**
    5.  **Soft Skills & Agile Leadership**
*   The SVG polygon morphs smoothly when clicking between candidate profiles.

### 4. Interactive Recruiter Sandbox & Glowing Highlighter
*   Enter ad-hoc keywords or query phrases in the **Semantic Sandbox Query Card** (e.g. *"AWS pipelines"*, *"Deep learning research"*).
*   The dashboard dynamically matches the query terms against the candidates, flashing a golden `+X% Sandbox Match` badge on overlapping scores.
*   Inside the details drawer, matches are highlighted in a glowing amber hue within the raw extracted text console preview.

---

## 📂 Project Architecture

```filepath
"Resume Ranking/"
├── backend/
│   ├── uploads/            # Temporary parsed document storage
│   ├── app.py              # Core Flask API Server & controller routes
│   ├── parser.py           # PyPDF / Docx text parsing & Regex entity extractors
│   ├── nlp_pipeline.py     # TF-IDF, Word2Vec, and BERT scoring pipelines
│   └── mock_data.py        # High-fidelity mock candidate resumes and profiles
├── frontend/
│   ├── src/
│   │   ├── App.jsx         # Core React Dashboard components & radar chart module
│   │   ├── index.css       # Custom glassmorphism, animations, & range sliders
│   │   └── main.jsx        # App entry point
│   ├── index.html          # Shell layout (Google Fonts Outfit/Jakarta load)
│   └── package.json        # Vite dev server constraints
├── requirements.txt        # Python backend dependencies
├── run.bat                 # Root dual-boot automation script
└── .gitignore              # Project exclude rules
```

---

## 🛠️ Step-by-Step Installation & Run Guide

### Method 1: Automatic Startup Script (Recommended)
Open a standard Windows **Command Prompt (CMD)** inside the project directory:

```cmd
run.bat
```
*This command verifies your Python virtual environment, installs backend dependencies from `requirements.txt`, installs React packages, and boots both servers simultaneously in independent terminal windows.*

---

### Method 2: Manual Run

#### 1. Boot Backend Flask API
Open a terminal in the project root:
```cmd
cd backend
..\venv\Scripts\python.exe app.py
```
*   The API server will launch at **`http://127.0.0.1:5000`**.

#### 2. Boot React Client Dev Server
Open a second terminal window:
```cmd
cd frontend
npm.cmd install
npm.cmd run dev
```
*   The Vite development server will start and host the dashboard at **`http://localhost:5173`**.

---

## 📦 Core Dependencies

### Backend Python Engine:
*   `Flask` & `Flask-CORS` (API structure)
*   `scikit-learn` (TF-IDF vector mapping)
*   `gensim` (Word2Vec model tokenizer)
*   `pypdf` & `python-docx` (Document extraction)
*   `sentence-transformers` & `torch` (BERT embedding pipelines)

### Frontend React Client:
*   `React 19`
*   `Vite 8` (Ultra-fast client hot-reloading)
*   *Designed using high-fidelity Vanilla CSS glassmorphic tokens (blur overlays, custom transitions, glow animations, HSL variables).*
