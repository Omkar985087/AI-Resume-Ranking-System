import React, { useState, useEffect } from 'react';

// Custom inline SVG Icons for zero-dependency high-fidelity aesthetics
const Icons = {
  Cpu: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="4" y="4" width="16" height="16" rx="2" />
      <path d="M9 9h6v6H9z" />
      <path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 15h3M1 9h3M1 15h3" />
    </svg>
  ),
  FileText: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
      <polyline points="14 2 14 8 20 8" />
      <line x1="16" y1="13" x2="8" y2="13" />
      <line x1="16" y1="17" x2="8" y2="17" />
      <line x1="10" y1="9" x2="8" y2="9" />
    </svg>
  ),
  Search: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  Upload: () => (
    <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  TrendingUp: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
      <polyline points="17 6 23 6 23 12" />
    </svg>
  ),
  Check: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  AlertTriangle: () => (
    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  ),
  Close: () => (
    <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  Mail: () => (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  ),
  Phone: () => (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  ),
  Info: () => (
    <svg className="w-4 h-4 text-secondary-text" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="16" x2="12" y2="12" />
      <line x1="12" y1="8" x2="12.01" y2="8" />
    </svg>
  )
};

// --- RADAR MAP CATEGORY MATRIX COMPUTATION ---
const getRadarScores = (cand) => {
  const axes = [
    { name: 'Core Languages', matchTerms: ['python', 'sql', 'js', 'javascript', 'cpp', 'c++', 'java', 'typescript', 'ts', 'html', 'css', 'bash', 'shell'] },
    { name: 'AI/ML Frameworks', matchTerms: ['pytorch', 'tensorflow', 'keras', 'scikit-learn', 'sklearn', 'pandas', 'numpy', 'scikit'] },
    { name: 'NLP & Semantics', matchTerms: ['bert', 'nlp', 'word2vec', 'tf-idf', 'tfidf', 'gensim', 'spacy', 'nltk', 'transformers', 'embeddings', 'semantic'] },
    { name: 'Data & Cloud', matchTerms: ['aws', 'azure', 'gcp', 'docker', 'kubernetes', 'k8s', 'git', 'github', 'postgresql', 'mysql', 'mongodb', 'nosql', 'databases', 'pipelines'] },
    { name: 'Soft Skills & Leadership', matchTerms: ['agile', 'scrum', 'team', 'leadership', 'lead', 'product', 'communication', 'project', 'coordination'] }
  ];

  const matched = (cand.matched_skills || []).map(s => s.toLowerCase());
  const missing = (cand.missing_skills || []).map(s => s.toLowerCase());

  return axes.map(axis => {
    const axisMatched = matched.filter(s => axis.matchTerms.some(term => s.includes(term) || term.includes(s)));
    const axisMissing = missing.filter(s => axis.matchTerms.some(term => s.includes(term) || term.includes(s)));
    const total = axisMatched.length + axisMissing.length;

    let candScore = 0;
    let jobScore = 70;

    if (total > 0) {
      candScore = (axisMatched.length / total) * 100;
      jobScore = 60 + (total * 5);
    } else {
      candScore = cand.primary_score * 0.6;
    }

    candScore = Math.max(15, Math.min(100, candScore));
    jobScore = Math.max(30, Math.min(95, jobScore));

    return {
      name: axis.name,
      candScore,
      jobScore
    };
  });
};

// --- DYNAMIC RADAR CHART RENDERER ---
function SkillRadarChart({ candidate }) {
  const cx = 150;
  const cy = 135;
  const r = 90;
  
  const scores = getRadarScores(candidate);
  const angles = [0, 72, 144, 216, 288].map(deg => (deg * Math.PI) / 180 - Math.PI / 2);
  
  const getPoints = (scoreField) => {
    return angles.map((angle, idx) => {
      const score = scores[idx][scoreField];
      const x = cx + r * (score / 100) * Math.cos(angle);
      const y = cy + r * (score / 100) * Math.sin(angle);
      return `${x},${y}`;
    }).join(' ');
  };
  
  const candPoints = getPoints('candScore');
  const jobPoints = getPoints('jobScore');
  const gridLevels = [0.25, 0.5, 0.75, 1];
  
  return (
    <div className="glass-card animate-scale" style={{ padding: '20px', display: 'flex', flexDirection: 'column', alignItems: 'center', background: 'rgba(0,0,0,0.15)', position: 'relative' }}>
      <h4 style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '16px', alignSelf: 'flex-start', fontWeight: 700 }}>
        AI Skill Radar Mapping
      </h4>
      
      <svg width="300" height="260" style={{ overflow: 'visible' }}>
        {gridLevels.map((level, lIdx) => {
          const points = angles.map(angle => {
            const x = cx + r * level * Math.cos(angle);
            const y = cy + r * level * Math.sin(angle);
            return `${x},${y}`;
          }).join(' ');
          
          return (
            <polygon 
              key={lIdx}
              points={points}
              fill="none"
              className="radar-grid-line"
            />
          );
        })}
        
        {angles.map((angle, idx) => {
          const endX = cx + r * Math.cos(angle);
          const endY = cy + r * Math.sin(angle);
          
          const labelDist = r + 24;
          const labelX = cx + labelDist * Math.cos(angle);
          const labelY = cy + labelDist * Math.sin(angle) + 4;
          
          return (
            <g key={idx}>
              <line 
                x1={cx} y1={cy}
                x2={endX} y2={endY}
                className="radar-axis-line"
              />
              <text 
                x={labelX} 
                y={labelY}
                className="radar-label"
              >
                {scores[idx].name}
              </text>
            </g>
          );
        })}
        
        <polygon 
          points={jobPoints}
          className="radar-polygon-job"
        />
        
        <polygon 
          points={candPoints}
          className="radar-polygon"
          style={{
            stroke: candidate.primary_score >= 75 ? '#14b8a6' : candidate.primary_score >= 50 ? '#6366f1' : '#f43f5e',
            fill: candidate.primary_score >= 75 ? 'rgba(20, 184, 166, 0.12)' : candidate.primary_score >= 50 ? 'rgba(99, 102, 241, 0.12)' : 'rgba(244, 63, 94, 0.12)'
          }}
        />
        
        {angles.map((angle, idx) => {
          const score = scores[idx].candScore;
          const dotX = cx + r * (score / 100) * Math.cos(angle);
          const dotY = cy + r * (score / 100) * Math.sin(angle);
          
          return (
            <circle 
              key={idx}
              cx={dotX} cy={dotY} r="4.5"
              className="radar-dot"
              style={{
                fill: candidate.primary_score >= 75 ? '#14b8a6' : candidate.primary_score >= 50 ? '#6366f1' : '#f43f5e'
              }}
              title={`${scores[idx].name}: ${Math.round(score)}%`}
            />
          );
        })}
      </svg>
      
      <div style={{ display: 'flex', gap: '16px', marginTop: '16px', fontSize: '0.7rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '8px', height: '8px', background: candidate.primary_score >= 75 ? '#14b8a6' : candidate.primary_score >= 50 ? '#6366f1' : '#f43f5e', borderRadius: '50%' }}></div>
          <span style={{ color: '#e4e4e7', fontWeight: 600 }}>Candidate Power</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
          <div style={{ width: '8px', height: '8px', border: '1px dashed rgba(20, 184, 166, 0.8)', background: 'rgba(20, 184, 166, 0.05)', borderRadius: '2px' }}></div>
          <span style={{ color: '#a1a1aa', fontWeight: 600 }}>Role Baseline</span>
        </div>
      </div>
    </div>
  );
}

// --- DYNAMIC TEXT HIGHLIGHTER ---
const highlightText = (text, query) => {
  if (!query || !query.trim()) return text;
  
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return text;
  
  const escapedTerms = terms.map(term => term.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&'));
  const regex = new RegExp(`(${escapedTerms.join('|')})`, 'gi');
  
  const parts = text.split(regex);
  return parts.map((part, idx) => 
    regex.test(part) ? (
      <mark key={idx} className="highlight-mark">{part}</mark>
    ) : (
      part
    )
  );
};

export default function App() {
  // --- States ---
  const [jobTemplates, setJobTemplates] = useState([]);
  const [selectedTemplateId, setSelectedTemplateId] = useState('ml_engineer');
  const [jobDescription, setJobDescription] = useState('');
  const [modelType, setModelType] = useState('bert');
  const [useMock, setUseMock] = useState(true);
  
  const [uploadedFiles, setUploadedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [loading, setLoading] = useState(false);
  const [loaderPhase, setLoaderPhase] = useState('');
  
  const [candidates, setCandidates] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [isBertFallback, setIsBertFallback] = useState(false);
  
  // Custom Slider Weights State for Hybrid Consensus
  const [tfidfWeight, setTfidfWeight] = useState(30);
  const [w2vWeight, setW2vWeight] = useState(30);
  const [bertWeight, setBertWeight] = useState(40);
  
  // Recruiter Sandbox State
  const [sandboxQuery, setSandboxQuery] = useState('');
  
  const [selectedCandidateId, setSelectedCandidateId] = useState(null);
  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'comparison'
  const [errorMsg, setErrorMsg] = useState('');

  // --- Derived Consensus & Sandbox Calculations ---
  const processedCandidates = React.useMemo(() => {
    if (!candidates || candidates.length === 0) return [];

    let list = candidates.map(cand => {
      let score = cand.primary_score;

      if (modelType === 'hybrid') {
        const totalWeight = tfidfWeight + w2vWeight + bertWeight;
        if (totalWeight > 0) {
          const rawScore = (
            (cand.scores.tfidf * tfidfWeight) + 
            (cand.scores.word2vec * w2vWeight) + 
            (cand.scores.bert * bertWeight)
          ) / totalWeight;
          score = Math.round(rawScore * 10) / 10;
        } else {
          score = 0;
        }
      }

      let sandboxScore = 0;
      if (sandboxQuery.trim()) {
        const queryTerms = sandboxQuery.toLowerCase().split(/\s+/).filter(Boolean);
        if (queryTerms.length > 0) {
          const textPreview = (cand.resume_text_preview || '').toLowerCase();
          const matchedSkills = (cand.matched_skills || []).map(s => s.toLowerCase());
          
          let matches = 0;
          queryTerms.forEach(term => {
            if (matchedSkills.some(s => s.includes(term)) || textPreview.includes(term)) {
              matches += 1;
            }
          });
          sandboxScore = Math.round((matches / queryTerms.length) * 100);
        }
      }

      let fit = cand.fit_category;
      if (modelType === 'hybrid') {
        if (score >= 75) fit = "Strong Fit";
        else if (score >= 50) fit = "Good Fit";
        else if (score >= 25) fit = "Partial Fit";
        else fit = "Weak Fit";
      }

      return {
        ...cand,
        primary_score: score,
        fit_category: fit,
        sandbox_score: sandboxScore
      };
    });

    list.sort((a, b) => b.primary_score - a.primary_score);

    return list.map((cand, idx) => ({
      ...cand,
      rank: idx + 1
    }));
  }, [candidates, modelType, tfidfWeight, w2vWeight, bertWeight, sandboxQuery]);

  const selectedCandidate = React.useMemo(() => {
    return processedCandidates.find(c => c.id === selectedCandidateId) || null;
  }, [processedCandidates, selectedCandidateId]);

  // --- API Base URL ---
  const API_BASE = 'http://127.0.0.1:5000/api';

  // --- Initial Load of Templates ---
  useEffect(() => {
    fetch(`${API_BASE}/mock-templates`)
      .then(res => res.json())
      .then(data => {
        setJobTemplates(data);
        const defaultJob = data.find(j => j.id === 'ml_engineer');
        if (defaultJob) {
          setJobDescription(defaultJob.description);
        }
      })
      .catch(err => {
        console.error("Failed to load templates from Flask:", err);
        // Local fallback templates if backend is starting
        const localTemplates = [
          {
            id: 'ml_engineer',
            title: 'Machine Learning Engineer (NLP Focus)',
            description: "Seeking a Machine Learning Engineer with Python, NLP (TF-IDF, Word2Vec, BERT), and Scikit-learn."
          }
        ];
        setJobTemplates(localTemplates);
        setJobDescription(localTemplates[0].description);
      });
  }, []);

  // --- Handle Template Shift ---
  const handleTemplateChange = (e) => {
    const id = e.target.value;
    setSelectedTemplateId(id);
    const selected = jobTemplates.find(t => t.id === id);
    if (selected) {
      setJobDescription(selected.description);
    }
  };

  // --- File Drag-and-Drop Handlers ---
  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const files = Array.from(e.dataTransfer.files);
    addFilesToQueue(files);
  };

  const handleFileSelect = (e) => {
    const files = Array.from(e.target.files);
    addFilesToQueue(files);
  };

  const addFilesToQueue = (files) => {
    setErrorMsg('');
    const validFiles = files.filter(file => {
      const ext = file.name.split('.').pop().toLowerCase();
      return ['pdf', 'docx', 'txt'].includes(ext);
    });

    if (validFiles.length !== files.length) {
      setErrorMsg('Some files were ignored. Only PDF, DOCX, and TXT are supported.');
    }

    setUploadedFiles(prev => {
      // Avoid duplicate filenames
      const existingNames = prev.map(f => f.name);
      const newUnique = validFiles.filter(f => !existingNames.includes(f.name));
      return [...prev, ...newUnique];
    });
    setUseMock(false); // Switch off mock toggle when user uploads real files
  };

  const removeFile = (idx) => {
    setUploadedFiles(prev => prev.filter((_, i) => i !== idx));
    if (uploadedFiles.length === 1) {
      setUseMock(true); // Re-enable mock if queue becomes empty
    }
  };

  // --- Form Submit & Rank trigger ---
  const handleRankEvaluation = async () => {
    if (!jobDescription.trim()) {
      setErrorMsg('Please enter a Job Description first.');
      return;
    }
    if (!useMock && uploadedFiles.length === 0) {
      setErrorMsg('Please upload at least one resume or toggle "Demo Resumes".');
      return;
    }

    setErrorMsg('');
    setLoading(true);
    setSelectedCandidateId(null);

    // Simulated multi-phase pipeline logging for extreme UX satisfaction
    const phases = [
      'Initializing text preprocessing & parsing engines...',
      'Cleaning text corpus (removing stopwords, tokenizing tokens)...',
      'Fitting TF-IDF Vectorizer and computing custom Word2Vec embeddings...',
      'Generating high-dimensional BERT semantic representations...',
      'Computing contextual similarity metrics & ranking matches...'
    ];

    let phaseIdx = 0;
    setLoaderPhase(phases[0]);
    const phaseInterval = setInterval(() => {
      phaseIdx += 1;
      if (phaseIdx < phases.length) {
        setLoaderPhase(phases[phaseIdx]);
      }
    }, 600);

    // Prepare API request form data
    const formData = new FormData();
    formData.append('job_description', jobDescription);
    formData.append('model_type', modelType);
    formData.append('use_mock', useMock ? 'true' : 'false');
    formData.append('mock_job_id', selectedTemplateId);

    if (!useMock) {
      uploadedFiles.forEach(file => {
        formData.append('files', file);
      });
    }

    try {
      const response = await fetch(`${API_BASE}/rank`, {
        method: 'POST',
        body: formData
      });

      const result = await response.json();
      clearInterval(phaseInterval);

      if (result.success) {
        setCandidates(result.candidates);
        setStatistics(result.statistics);
        setIsBertFallback(result.is_bert_fallback);
        // Select top ranked by default
        if (result.candidates.length > 0) {
          setSelectedCandidateId(result.candidates[0].id);
        }
      } else {
        setErrorMsg(result.error || 'Server error occurred during execution.');
      }
    } catch (err) {
      clearInterval(phaseInterval);
      setErrorMsg('Could not connect to Flask API. Please run startup bat file.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Helper formatting size bytes
  const formatBytes = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(1)) + ' ' + sizes[i];
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      
      {/* --- Premium Navigation Header --- */}
      <header style={{
        padding: '24px 32px',
        borderBottom: '1px solid rgba(255, 255, 255, 0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '16px',
        background: 'rgba(9, 9, 11, 0.5)',
        backdropFilter: 'blur(12px)',
        zIndex: 50
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <div style={{
            background: 'linear-gradient(135deg, #6366f1 0%, #14b8a6 100%)',
            padding: '10px',
            borderRadius: '12px',
            boxShadow: '0 0 20px rgba(99, 102, 241, 0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white'
          }}>
            <Icons.Cpu />
          </div>
          <div>
            <h1 style={{ fontSize: '1.45rem', fontWeight: 800, background: 'linear-gradient(135deg, #ffffff 0%, #a1a1aa 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
              ResuMatch AI
            </h1>
            <p style={{ fontSize: '0.75rem', color: '#a1a1aa', fontWeight: 500, letterSpacing: '0.05em', textTransform: 'uppercase' }}>
              Advanced Neural Resume Ranker
            </p>
          </div>
        </div>

        {/* Dynamic Statistics Panel */}
        {statistics && (
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <div className="glass-container" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#14b8a6', boxShadow: '0 0 8px #14b8a6' }}></div>
              <div>
                <div style={{ fontSize: '0.65rem', color: '#a1a1aa', textTransform: 'uppercase', fontWeight: 600 }}>Total Ranked</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-display)' }}>{statistics.total_processed}</div>
              </div>
            </div>
            <div className="glass-container" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1', boxShadow: '0 0 8px #6366f1' }}></div>
              <div>
                <div style={{ fontSize: '0.65rem', color: '#a1a1aa', textTransform: 'uppercase', fontWeight: 600 }}>Top Relevancy</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#818cf8' }}>{statistics.top_score}%</div>
              </div>
            </div>
            <div className="glass-container" style={{ padding: '8px 16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b', boxShadow: '0 0 8px #f59e0b' }}></div>
              <div>
                <div style={{ fontSize: '0.65rem', color: '#a1a1aa', textTransform: 'uppercase', fontWeight: 600 }}>Average Match</div>
                <div style={{ fontSize: '1.05rem', fontWeight: 700, fontFamily: 'var(--font-display)', color: '#fbbf24' }}>{statistics.average_score}%</div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* --- Main Dashboard Container --- */}
      <main className="dashboard-grid" style={{ flex: 1, marginTop: '28px' }}>
        
        {/* ================= LEFT SIDEBAR CONTROLS ================= */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* 1. Job Description Inputs Card */}
          <div className="glass-container animate-scale" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '18px' }}>
              <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Icons.FileText /> Job Profile
              </h3>
              {/* Template quick loader */}
              <select 
                value={selectedTemplateId} 
                onChange={handleTemplateChange}
                style={{
                  background: 'rgba(255, 255, 255, 0.04)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  color: 'white',
                  borderRadius: '8px',
                  padding: '6px 12px',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  outline: 'none',
                  cursor: 'pointer'
                }}
              >
                {jobTemplates.map(t => (
                  <option key={t.id} value={t.id} style={{ background: '#101014', color: 'white' }}>
                    {t.title.split(' ')[0]} {t.title.split(' ')[1] || ''}
                  </option>
                ))}
              </select>
            </div>

            <div style={{ position: 'relative', marginBottom: '12px' }}>
              <textarea
                value={jobDescription}
                onChange={(e) => setJobDescription(e.target.value)}
                placeholder="Paste Job Description requirements here..."
                style={{
                  width: '100%',
                  height: '240px',
                  background: 'rgba(0, 0, 0, 0.2)',
                  border: '1px solid rgba(255, 255, 255, 0.05)',
                  borderRadius: '10px',
                  padding: '14px',
                  fontSize: '0.85rem',
                  lineHeight: '1.5',
                  color: '#e4e4e7',
                  resize: 'none',
                  outline: 'none',
                  fontFamily: 'var(--font-body)',
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e) => e.target.style.borderColor = 'rgba(99, 102, 241, 0.4)'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(255, 255, 255, 0.05)'}
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.75rem', color: '#71717a' }}>
              <span>Character count: {jobDescription.length}</span>
              <button 
                onClick={() => setJobDescription('')}
                style={{ background: 'none', border: 'none', color: '#f43f5e', cursor: 'pointer', fontWeight: 600 }}
              >
                Clear
              </button>
            </div>
          </div>

          {/* 2. Vectorization Engine Config Card */}
          <div className="glass-container animate-scale" style={{ padding: '24px', animationDelay: '0.1s' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Icons.Cpu /> Embedding Model
            </h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {/* BERT Embedding (Default) */}
              <label style={{
                display: 'flex',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: modelType === 'bert' ? 'rgba(99, 102, 241, 0.35)' : 'rgba(255, 255, 255, 0.04)',
                background: modelType === 'bert' ? 'rgba(99, 102, 241, 0.03)' : 'rgba(255, 255, 255, 0.01)',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}>
                <input 
                  type="radio" 
                  name="modelType" 
                  value="bert" 
                  checked={modelType === 'bert'}
                  onChange={() => setModelType('bert')}
                  style={{ display: 'none' }}
                />
                <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                  <div style={{ marginTop: '2px', width: '16px', height: '16px', borderRadius: '50%', border: '2px solid', borderColor: modelType === 'bert' ? '#6366f1' : '#52525b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {modelType === 'bert' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6366f1' }}></div>}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: modelType === 'bert' ? 'white' : '#e4e4e7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      BERT Neural Embeddings <span className="badge badge-indigo" style={{ fontSize: '0.55rem', padding: '1px 5px' }}>Semantic</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '4px', lineHeight: '1.4' }}>
                      Deep contextual parsing mapping phrases to abstract concept spaces. Handles synonyms accurately.
                    </p>
                  </div>
                </div>
              </label>

              {/* Word2Vec Custom trained */}
              <label style={{
                display: 'flex',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: modelType === 'word2vec' ? 'rgba(20, 184, 166, 0.35)' : 'rgba(255, 255, 255, 0.04)',
                background: modelType === 'word2vec' ? 'rgba(20, 184, 166, 0.03)' : 'rgba(255, 255, 255, 0.01)',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}>
                <input 
                  type="radio" 
                  name="modelType" 
                  value="word2vec" 
                  checked={modelType === 'word2vec'}
                  onChange={() => setModelType('word2vec')}
                  style={{ display: 'none' }}
                />
                <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                  <div style={{ marginTop: '2px', width: '16px', height: '16px', borderRadius: '50%', border: '2px solid', borderColor: modelType === 'word2vec' ? '#14b8a6' : '#52525b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {modelType === 'word2vec' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#14b8a6' }}></div>}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: modelType === 'word2vec' ? 'white' : '#e4e4e7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Word2Vec Custom <span className="badge badge-teal" style={{ fontSize: '0.55rem', padding: '1px 5px' }}>Vocab</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '4px', lineHeight: '1.4' }}>
                      Trains an embedding network on the vocabulary of the job and candidate list, capturing syntax correlation.
                    </p>
                  </div>
                </div>
              </label>

              {/* TF-IDF Lexical */}
              <label style={{
                display: 'flex',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: modelType === 'tfidf' ? 'rgba(245, 158, 11, 0.35)' : 'rgba(255, 255, 255, 0.04)',
                background: modelType === 'tfidf' ? 'rgba(245, 158, 11, 0.03)' : 'rgba(255, 255, 255, 0.01)',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}>
                <input 
                  type="radio" 
                  name="modelType" 
                  value="tfidf" 
                  checked={modelType === 'tfidf'}
                  onChange={() => setModelType('tfidf')}
                  style={{ display: 'none' }}
                />
                <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                  <div style={{ marginTop: '2px', width: '16px', height: '16px', borderRadius: '50%', border: '2px solid', borderColor: modelType === 'tfidf' ? '#f59e0b' : '#52525b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {modelType === 'tfidf' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#f59e0b' }}></div>}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: modelType === 'tfidf' ? 'white' : '#e4e4e7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      TF-IDF Vector Space <span className="badge badge-gold" style={{ fontSize: '0.55rem', padding: '1px 5px' }}>Lexical</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '4px', lineHeight: '1.4' }}>
                      Statistical keyword frequency. Fast and strict keyword mapping, penalizing missing exact words.
                    </p>
                  </div>
                </div>
              </label>

              {/* Hybrid Consensus Embeddings */}
              <label style={{
                display: 'flex',
                padding: '14px',
                borderRadius: '10px',
                border: '1px solid',
                borderColor: modelType === 'hybrid' ? 'rgba(99, 102, 241, 0.35)' : 'rgba(255, 255, 255, 0.04)',
                background: modelType === 'hybrid' ? 'rgba(99, 102, 241, 0.03)' : 'rgba(255, 255, 255, 0.01)',
                cursor: 'pointer',
                transition: 'var(--transition-smooth)'
              }}>
                <input 
                  type="radio" 
                  name="modelType" 
                  value="hybrid" 
                  checked={modelType === 'hybrid'}
                  onChange={() => setModelType('hybrid')}
                  style={{ display: 'none' }}
                />
                <div style={{ display: 'flex', gap: '12px', width: '100%' }}>
                  <div style={{ marginTop: '2px', width: '16px', height: '16px', borderRadius: '50%', border: '2px solid', borderColor: modelType === 'hybrid' ? '#818cf8' : '#52525b', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    {modelType === 'hybrid' && <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#818cf8' }}></div>}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.85rem', fontWeight: 700, color: modelType === 'hybrid' ? 'white' : '#e4e4e7', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Hybrid Consensus Engine <span className="badge badge-indigo" style={{ fontSize: '0.55rem', padding: '1px 5px', background: 'rgba(99, 102, 241, 0.15)', color: '#818cf8' }}>Consensus</span>
                    </div>
                    <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '4px', lineHeight: '1.4' }}>
                      Computes a custom weight-adjusted match score combining Lexical, Vocabulary Syntax, and Neural Semantics.
                    </p>
                  </div>
                </div>
              </label>
            </div>

            {/* Conditional Weight Sliders Panel */}
            {modelType === 'hybrid' && (
              <div className="glass-card animate-scale" style={{ background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(99, 102, 241, 0.15)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '16px' }}>
                <h4 style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 700 }}>
                  Adjust Score Weights
                </h4>
                
                {/* TF-IDF Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span style={{ color: '#fbbf24' }}>TF-IDF (Lexical)</span>
                    <span style={{ color: '#fbbf24' }}>{tfidfWeight}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" 
                    value={tfidfWeight} 
                    onChange={(e) => {
                      const newTf = parseInt(e.target.value);
                      setTfidfWeight(newTf);
                    }} 
                    className="consensus-slider consensus-slider-gold"
                  />
                </div>

                {/* Word2Vec Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span style={{ color: '#14b8a6' }}>Word2Vec (Syntax)</span>
                    <span style={{ color: '#14b8a6' }}>{w2vWeight}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" 
                    value={w2vWeight} 
                    onChange={(e) => {
                      const newW2v = parseInt(e.target.value);
                      setW2vWeight(newW2v);
                    }} 
                    className="consensus-slider consensus-slider-teal"
                  />
                </div>

                {/* BERT Slider */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: 600 }}>
                    <span style={{ color: '#818cf8' }}>BERT (Semantic)</span>
                    <span style={{ color: '#818cf8' }}>{bertWeight}%</span>
                  </div>
                  <input 
                    type="range" min="0" max="100" 
                    value={bertWeight} 
                    onChange={(e) => {
                      const newBert = parseInt(e.target.value);
                      setBertWeight(newBert);
                    }} 
                    className="consensus-slider consensus-slider-indigo"
                  />
                </div>

                <div style={{ fontSize: '0.7rem', color: '#71717a', fontStyle: 'italic', textAlign: 'center', borderTop: '1px solid rgba(255,255,255,0.03)', paddingTop: '8px' }}>
                  Sum: {tfidfWeight + w2vWeight + bertWeight}% (Normalized dynamically)
                </div>
              </div>
            )}
          </div>

        </section>

        {/* ================= MAIN DASHBOARD BOARD ================= */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          
          {/* 1. Drag & Drop File Upload card */}
          <div className="glass-container animate-scale" style={{ padding: '28px', position: 'relative' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
              <div>
                <h3 style={{ fontSize: '1.2rem', fontWeight: 700 }}>Candidate Resume Vault</h3>
                <p style={{ fontSize: '0.8rem', color: '#a1a1aa', marginTop: '2px' }}>Upload resumes to evaluate, or activate built-in mock resumes.</p>
              </div>

              {/* Demo switch toggle */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'rgba(255, 255, 255, 0.03)', padding: '6px 14px', borderRadius: '30px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                <span style={{ fontSize: '0.8rem', fontWeight: 600, color: useMock ? 'white' : '#a1a1aa' }}>Use Demo Resumes</span>
                <label className="toggle-switch">
                  <input 
                    type="checkbox" 
                    checked={useMock} 
                    onChange={(e) => {
                      setUseMock(e.target.checked);
                      if (e.target.checked) setUploadedFiles([]);
                    }}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>

            {/* Drop Uploader box */}
            {!useMock && (
              <div 
                onDragOver={handleDragOver}
                onDragLeave={handleDragLeave}
                onDrop={handleDrop}
                style={{
                  border: '2px dashed',
                  borderColor: isDragging ? '#6366f1' : 'rgba(255, 255, 255, 0.08)',
                  background: isDragging ? 'rgba(99, 102, 241, 0.03)' : 'rgba(0, 0, 0, 0.15)',
                  borderRadius: '12px',
                  padding: '40px 20px',
                  textAlign: 'center',
                  cursor: 'pointer',
                  transition: 'var(--transition-smooth)',
                  position: 'relative'
                }}
              >
                <input 
                  type="file" 
                  multiple 
                  accept=".pdf,.docx,.txt"
                  onChange={handleFileSelect}
                  style={{
                    position: 'absolute',
                    top: 0, left: 0, width: '100%', height: '100%',
                    opacity: 0, cursor: 'pointer'
                  }}
                />
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <div style={{ color: isDragging ? '#818cf8' : '#a1a1aa' }}>
                    <Icons.Upload />
                  </div>
                  <div>
                    <p style={{ fontSize: '0.9rem', fontWeight: 600 }}>Drag and Drop Resume Files Here</p>
                    <p style={{ fontSize: '0.75rem', color: '#71717a', marginTop: '4px' }}>Supports PDF, DOCX, and TXT (up to 10MB each)</p>
                  </div>
                  <button className="btn-secondary" style={{ padding: '8px 18px', fontSize: '0.8rem', pointerEvents: 'none', marginTop: '6px' }}>
                    Browse Files
                  </button>
                </div>
              </div>
            )}

            {/* Queued uploads list */}
            {!useMock && uploadedFiles.length > 0 && (
              <div style={{ marginTop: '20px' }}>
                <h4 style={{ fontSize: '0.85rem', color: '#a1a1aa', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
                  Upload Queue ({uploadedFiles.length})
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '160px', overflowY: 'auto', paddingRight: '4px' }}>
                  {uploadedFiles.map((file, idx) => (
                    <div key={idx} className="glass-card" style={{ padding: '10px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', background: 'rgba(255, 255, 255, 0.02)' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', minWidth: 0 }}>
                        <span style={{ color: '#818cf8', flexShrink: 0 }}><Icons.FileText /></span>
                        <span style={{ fontSize: '0.8rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{file.name}</span>
                        <span style={{ fontSize: '0.7rem', color: '#71717a', flexShrink: 0 }}>({formatBytes(file.size)})</span>
                      </div>
                      <button 
                        onClick={() => removeFile(idx)}
                        style={{ background: 'none', border: 'none', color: '#71717a', cursor: 'pointer', padding: '4px' }}
                        hover-color="red"
                      >
                        <Icons.Close />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Mock data indicator */}
            {useMock && (
              <div className="glass-card" style={{ background: 'rgba(99, 102, 241, 0.04)', borderColor: 'rgba(99, 102, 241, 0.15)', display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{ color: '#818cf8', flexShrink: 0 }}><Icons.Info /></div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>Demo Mode Enabled</div>
                  <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '2px', lineHeight: '1.4' }}>
                    Loading high-fidelity candidate resumes structured for the selected role templates (e.g., Liam Vance, Sarah Connor, Emma Watson).
                  </p>
                </div>
              </div>
            )}

            {errorMsg && (
              <div style={{ marginTop: '16px', padding: '12px 16px', borderRadius: '8px', background: 'rgba(244, 63, 94, 0.08)', border: '1px solid rgba(244, 63, 94, 0.2)', color: '#fda4af', fontSize: '0.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Icons.AlertTriangle />
                <span>{errorMsg}</span>
              </div>
            )}

            {/* Eval trigger button */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
              <button 
                onClick={handleRankEvaluation}
                disabled={loading}
                className="btn-primary" 
                style={{ width: '220px', position: 'relative' }}
              >
                {loading ? 'Processing...' : 'Evaluate & Rank Resumes'}
              </button>
            </div>
          </div>

          {/* 2. Pipeline Loader View */}
          {loading && (
            <div className="glass-container" style={{ padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px', minHeight: '260px', justifyContent: 'center' }}>
              {/* Spinning / Scanning holographic ring */}
              <div style={{ position: 'relative', width: '80px', height: '80px' }}>
                <div className="pulse-border" style={{ width: '80px', height: '80px', borderRadius: '50%', border: '3px solid rgba(99, 102, 241, 0.2)', borderTopColor: '#6366f1', borderRightColor: '#14b8a6', animation: 'spin 1.2s linear infinite' }}></div>
                <div style={{ position: 'absolute', top: '15px', left: '15px', width: '50px', height: '50px', borderRadius: '50%', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', alignItems: 'center', justify: 'center' }}>
                  <Icons.Cpu />
                </div>
              </div>
              <div style={{ textAlign: 'center' }}>
                <h4 style={{ fontSize: '1rem', fontWeight: 700 }}>Analyzing Similarities...</h4>
                <p style={{ fontSize: '0.8rem', color: '#a1a1aa', marginTop: '6px', fontFamily: 'monospace' }}>{loaderPhase}</p>
              </div>
              {/* CSS keyframe inject */}
              <style dangerouslySetInnerHTML={{__html: `
                @keyframes spin {
                  0% { transform: rotate(0deg); }
                  100% { transform: rotate(360deg); }
                }
              `}} />
            </div>
          )}

          {/* ================= RANKING EVALUATION RESULTS ================= */}
          {!loading && candidates.length > 0 && (
            <div className="glass-container animate-scale" style={{ padding: '28px' }}>
              
              {/* Results Tab control header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', paddingBottom: '18px', marginBottom: '24px', flexWrap: 'wrap', gap: '16px' }}>
                <div>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Evaluation Results</h3>
                  {isBertFallback && modelType === 'bert' && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', marginTop: '4px' }}>
                      <Icons.AlertTriangle /> Neural fallback enabled (TF-IDF boosted)
                    </div>
                  )}
                </div>

                {/* Tab layout button group */}
                <div style={{ display: 'flex', background: 'rgba(255, 255, 255, 0.03)', padding: '4px', borderRadius: '10px', border: '1px solid rgba(255, 255, 255, 0.05)' }}>
                  <button 
                    onClick={() => setActiveTab('list')}
                    style={{
                      background: activeTab === 'list' ? 'rgba(99, 102, 241, 0.15)' : 'none',
                      border: activeTab === 'list' ? '1px solid rgba(99, 102, 241, 0.2)' : '1px solid transparent',
                      color: activeTab === 'list' ? 'white' : '#a1a1aa',
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    Rankings List
                  </button>
                  <button 
                    onClick={() => setActiveTab('comparison')}
                    style={{
                      background: activeTab === 'comparison' ? 'rgba(20, 184, 166, 0.15)' : 'none',
                      border: activeTab === 'comparison' ? '1px solid rgba(20, 184, 166, 0.2)' : '1px solid transparent',
                      color: activeTab === 'comparison' ? 'white' : '#a1a1aa',
                      padding: '6px 14px',
                      borderRadius: '8px',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      transition: 'var(--transition-smooth)'
                    }}
                  >
                    Model Comparison
                  </button>
                </div>
              </div>

              {/* Recruiter Sandbox Query Card */}
              <div className="glass-card animate-scale" style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid rgba(245, 158, 11, 0.15)', marginBottom: '24px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <h4 style={{ fontSize: '0.85rem', color: '#fbbf24', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <Icons.Search /> Interactive Semantic Sandbox Query
                  </h4>
                  {sandboxQuery && (
                    <button 
                      onClick={() => setSandboxQuery('')}
                      style={{ background: 'none', border: 'none', color: '#fbbf24', cursor: 'pointer', fontSize: '0.75rem', fontWeight: 600 }}
                    >
                      Reset Sandbox
                    </button>
                  )}
                </div>
                <div style={{ position: 'relative' }}>
                  <input 
                    type="text"
                    value={sandboxQuery}
                    onChange={(e) => setSandboxQuery(e.target.value)}
                    placeholder="E.g., Deep learning, AWS Cloud pipelines, Docker, Agile leadership..."
                    style={{
                      width: '100%',
                      background: 'rgba(0, 0, 0, 0.25)',
                      border: '1px solid rgba(245, 158, 11, 0.15)',
                      borderRadius: '8px',
                      padding: '10px 14px',
                      fontSize: '0.8rem',
                      color: 'white',
                      outline: 'none',
                      fontFamily: 'var(--font-body)',
                      transition: 'all 0.3s'
                    }}
                    onFocus={(e) => {
                      e.target.style.borderColor = 'rgba(245, 158, 11, 0.4)';
                      e.target.style.boxShadow = '0 0 10px rgba(245, 158, 11, 0.05)';
                    }}
                    onBlur={(e) => {
                      e.target.style.borderColor = 'rgba(245, 158, 11, 0.15)';
                      e.target.style.boxShadow = 'none';
                    }}
                  />
                </div>
                <div style={{ fontSize: '0.7rem', color: '#71717a', lineHeight: '1.4' }}>
                  Type keywords to evaluate candidate alignment for custom auxiliary skills. Overlapping matches will show in gold on candidate cards, and matching terms will be highlighted in the preview drawer.
                </div>
              </div>

              {/* 2.A: Tab Rankings List view */}
              {activeTab === 'list' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  {processedCandidates.map((cand) => {
                    const isSelected = selectedCandidate && selectedCandidate.id === cand.id;
                    const badgeStyles = 
                      cand.fit_category === 'Strong Fit' ? 'badge-teal' :
                      cand.fit_category === 'Good Fit' ? 'badge-indigo' :
                      cand.fit_category === 'Partial Fit' ? 'badge-gold' : 'badge-rose';

                    const medalColor = 
                      cand.rank === 1 ? 'linear-gradient(135deg, #fbbf24 0%, #d97706 100%)' :
                      cand.rank === 2 ? 'linear-gradient(135deg, #cbd5e1 0%, #64748b 100%)' :
                      cand.rank === 3 ? 'linear-gradient(135deg, #b45309 0%, #78350f 100%)' :
                      'rgba(255, 255, 255, 0.05)';

                    return (
                      <div 
                        key={cand.id} 
                        onClick={() => setSelectedCandidateId(cand.id)}
                        className={`glass-card ${isSelected ? 'pulse-border' : ''}`}
                        style={{
                          cursor: 'pointer',
                          borderColor: isSelected ? 'rgba(99, 102, 241, 0.4)' : 'rgba(255, 255, 255, 0.05)',
                          background: isSelected ? 'rgba(99, 102, 241, 0.02)' : 'rgba(16, 16, 20, 0.25)',
                          padding: '20px',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: '14px',
                          transition: 'var(--transition-smooth)'
                        }}
                      >
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            {/* Medal/Rank emblem */}
                            <div style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '8px',
                              background: medalColor,
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontWeight: 800,
                              fontSize: '0.9rem',
                              fontFamily: 'var(--font-display)',
                              color: cand.rank <= 3 ? 'black' : 'white',
                              flexShrink: 0
                            }}>
                              #{cand.rank}
                            </div>
                            <div>
                              <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'white' }}>{cand.name}</h4>
                              <p style={{ fontSize: '0.75rem', color: '#a1a1aa', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Icons.Mail /> {cand.email}</span>
                                {cand.phone !== 'Not Found' && <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Icons.Phone /> {cand.phone}</span>}
                              </p>
                            </div>
                          </div>

                          {/* Matching radial ring score */}
                          <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                            {sandboxQuery.trim() && cand.sandbox_score > 0 && (
                              <span className="badge badge-sandbox">
                                +{cand.sandbox_score}% Sandbox Match
                              </span>
                            )}
                            <span className={`badge ${badgeStyles}`}>{cand.fit_category}</span>
                            <div style={{ position: 'relative', width: '50px', height: '50px' }}>
                              <svg style={{ transform: 'rotate(-90deg)', width: '50px', height: '50px' }}>
                                <circle cx="25" cy="25" r="20" fill="transparent" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="3.5" />
                                <circle 
                                  cx="25" cy="25" r="20" fill="transparent" 
                                  stroke={cand.primary_score >= 75 ? '#14b8a6' : cand.primary_score >= 50 ? '#6366f1' : '#f43f5e'} 
                                  strokeWidth="3.5" 
                                  strokeDasharray="125.6" 
                                  strokeDashoffset={125.6 - (125.6 * cand.primary_score) / 100} 
                                  style={{ transition: 'stroke-dashoffset 0.8s ease-in-out' }}
                                />
                              </svg>
                              <div style={{ position: 'absolute', top: 0, left: 0, width: '50px', height: '50px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.75rem', fontWeight: 800, fontFamily: 'var(--font-display)' }}>
                                {Math.round(cand.primary_score)}%
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Keyword overview pills */}
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', borderTop: '1px solid rgba(255, 255, 255, 0.03)', paddingTop: '10px' }}>
                          <span style={{ fontSize: '0.7rem', color: '#71717a', alignSelf: 'center', marginRight: '6px', fontWeight: 600, textTransform: 'uppercase' }}>Key Skills:</span>
                          {cand.matched_skills.slice(0, 4).map((sk, sidx) => (
                            <span key={sidx} className="skill-pill skill-pill-matched" style={{ fontSize: '0.7rem', padding: '3px 8px' }}>{sk}</span>
                          ))}
                          {cand.missing_skills.slice(0, 2).map((sk, sidx) => (
                            <span key={sidx} className="skill-pill skill-pill-missing" style={{ fontSize: '0.7rem', padding: '3px 8px' }}>{sk}</span>
                          ))}
                          {(cand.matched_skills.length > 4 || cand.missing_skills.length > 2) && (
                            <span style={{ fontSize: '0.7rem', color: '#a1a1aa', alignSelf: 'center', marginLeft: '4px', fontWeight: 500 }}>
                              +{cand.matched_skills.length - 4 + Math.max(0, cand.missing_skills.length - 2)} more
                            </span>
                          )}
                        </div>

                      </div>
                    );
                  })}
                </div>
              )}

              {/* 2.B: Tab Model Comparison Chart */}
              {activeTab === 'comparison' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
                  
                  {/* Premium responsive custom SVG bar chart */}
                  <div className="glass-card" style={{ padding: '24px', background: 'rgba(0,0,0,0.2)' }}>
                    <h4 style={{ fontSize: '0.9rem', color: '#a1a1aa', marginBottom: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Icons.TrendingUp /> Score Deviation (TF-IDF vs Word2Vec vs BERT)
                    </h4>
                    
                    <div style={{ position: 'relative', width: '100%', height: '240px', display: 'flex', alignItems: 'flex-end', gap: '30px', paddingBottom: '30px', paddingLeft: '40px', borderBottom: '1px solid rgba(255, 255, 255, 0.08)' }}>
                      
                      {/* Y Axis markings */}
                      <div style={{ position: 'absolute', left: 0, top: 0, height: '210px', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', fontSize: '0.65rem', color: '#71717a', fontWeight: 600 }}>
                        <span>100%</span>
                        <span>75%</span>
                        <span>50%</span>
                        <span>25%</span>
                        <span>0%</span>
                      </div>

                      {/* Guide Lines */}
                      <div style={{ position: 'absolute', left: '35px', right: 0, top: 0, height: '210px', pointerEvents: 'none', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div style={{ borderTop: '1px dashed rgba(255, 255, 255, 0.03)', width: '100%', height: 0 }}></div>
                        <div style={{ borderTop: '1px dashed rgba(255, 255, 255, 0.03)', width: '100%', height: 0 }}></div>
                        <div style={{ borderTop: '1px dashed rgba(255, 255, 255, 0.03)', width: '100%', height: 0 }}></div>
                        <div style={{ borderTop: '1px dashed rgba(255, 255, 255, 0.03)', width: '100%', height: 0 }}></div>
                      </div>

                      {/* Dynamic grouped bars */}
                      {processedCandidates.map((cand, idx) => (
                        <div key={cand.id} style={{ flex: 1, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', position: 'relative' }}>
                          <div style={{ display: 'flex', gap: '4px', justifyContent: 'center', height: '100%', alignItems: 'flex-end' }}>
                            {/* TF-IDF bar */}
                            <div 
                              title={`TF-IDF: ${cand.scores.tfidf}%`}
                              style={{
                                width: '12px',
                                height: `${cand.scores.tfidf}%`,
                                background: 'linear-gradient(to top, #d97706, #fbbf24)',
                                borderRadius: '4px 4px 0 0',
                                boxShadow: '0 0 10px rgba(245,158,11,0.2)',
                                transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)'
                              }}
                            />
                            {/* Word2Vec bar */}
                            <div 
                              title={`Word2Vec: ${cand.scores.word2vec}%`}
                              style={{
                                width: '12px',
                                height: `${cand.scores.word2vec}%`,
                                background: 'linear-gradient(to top, #0d9488, #2dd4bf)',
                                borderRadius: '4px 4px 0 0',
                                boxShadow: '0 0 10px rgba(20,184,166,0.2)',
                                transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)'
                              }}
                            />
                            {/* BERT bar */}
                            <div 
                              title={`BERT: ${cand.scores.bert}%`}
                              style={{
                                width: '12px',
                                height: `${cand.scores.bert}%`,
                                background: 'linear-gradient(to top, #4f46e5, #818cf8)',
                                borderRadius: '4px 4px 0 0',
                                boxShadow: '0 0 10px rgba(99,102,241,0.2)',
                                transition: 'height 1s cubic-bezier(0.4, 0, 0.2, 1)'
                              }}
                            />
                          </div>
                          {/* X label */}
                          <div style={{ position: 'absolute', bottom: '-26px', left: 0, right: 0, textAlign: 'center', fontSize: '0.7rem', fontWeight: 700, color: 'white', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {cand.name.split(' ')[0]}
                          </div>
                        </div>
                      ))}

                    </div>

                    {/* Chart Legend */}
                    <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', marginTop: '38px', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#fbbf24' }}></div>
                        <span style={{ fontSize: '0.75rem', color: '#a1a1aa', fontWeight: 600 }}>TF-IDF (Lexical)</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#14b8a6' }}></div>
                        <span style={{ fontSize: '0.75rem', color: '#a1a1aa', fontWeight: 600 }}>Word2Vec (Syntax)</span>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#6366f1' }}></div>
                        <span style={{ fontSize: '0.75rem', color: '#a1a1aa', fontWeight: 600 }}>BERT (Semantic)</span>
                      </div>
                    </div>

                  </div>

                  {/* Grid layout details */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1fr 1fr 1fr', padding: '10px 16px', borderBottom: '1px solid rgba(255,255,255,0.05)', fontSize: '0.7rem', color: '#71717a', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                      <span>Candidate Name</span>
                      <span>TF-IDF Score</span>
                      <span>Word2Vec Score</span>
                      <span>BERT Score</span>
                    </div>

                    {processedCandidates.map(cand => (
                      <div 
                        key={cand.id} 
                        onClick={() => setSelectedCandidateId(cand.id)}
                        className="glass-card" 
                        style={{
                          cursor: 'pointer',
                          display: 'grid',
                          gridTemplateColumns: '1.2fr 1fr 1fr 1fr',
                          padding: '14px 16px',
                          background: 'rgba(255,255,255,0.01)',
                          alignItems: 'center'
                        }}
                      >
                        <span style={{ fontSize: '0.85rem', fontWeight: 700, color: 'white' }}>{cand.name}</span>
                        <span style={{ color: '#fbbf24', fontSize: '0.85rem', fontWeight: 700 }}>{cand.scores.tfidf}%</span>
                        <span style={{ color: '#14b8a6', fontSize: '0.85rem', fontWeight: 700 }}>{cand.scores.word2vec}%</span>
                        <span style={{ color: '#6366f1', fontSize: '0.85rem', fontWeight: 700 }}>{cand.scores.bert}%</span>
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>
          )}

        </section>

      </main>

      {/* --- IN-DEPTH DETAILED DRAWER MODAL --- */}
      {selectedCandidate && (
        <div style={{
          position: 'fixed',
          top: 0, right: 0, bottom: 0,
          width: '560px',
          background: 'rgba(9, 9, 11, 0.95)',
          backdropFilter: 'blur(30px)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.08)',
          boxShadow: '-20px 0 40px rgba(0, 0, 0, 0.5)',
          zIndex: 100,
          display: 'flex',
          flexDirection: 'column',
          animation: 'drawerSlide 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
        }}>
          
          {/* Drawer Header */}
          <div style={{ padding: '24px 28px', borderBottom: '1px solid rgba(255, 255, 255, 0.05)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span className="badge badge-indigo">Rank #{selectedCandidate.rank}</span>
                <span className="badge badge-teal">{selectedCandidate.fit_category}</span>
              </div>
              <h2 style={{ fontSize: '1.3rem', fontWeight: 800, marginTop: '8px' }}>{selectedCandidate.name}</h2>
            </div>
            
            <button 
              onClick={() => setSelectedCandidate(null)}
              className="btn-secondary" 
              style={{ padding: '8px', borderRadius: '50%' }}
            >
              <Icons.Close />
            </button>
          </div>

          {/* Drawer Body (Scrollable) */}
          <div style={{ padding: '28px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            {/* 1. Score Matrix */}
            <div>
              <h4 style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontWeight: 700 }}>
                Score Relevancy Matrix
              </h4>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '12px' }}>
                
                <div className="glass-card" style={{ padding: '14px', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
                  <div style={{ fontSize: '0.65rem', color: '#fbbf24', fontWeight: 700, textTransform: 'uppercase' }}>TF-IDF</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white', marginTop: '6px' }}>{selectedCandidate.scores.tfidf}%</div>
                </div>

                <div className="glass-card" style={{ padding: '14px', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
                  <div style={{ fontSize: '0.65rem', color: '#14b8a6', fontWeight: 700, textTransform: 'uppercase' }}>Word2Vec</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white', marginTop: '6px' }}>{selectedCandidate.scores.word2vec}%</div>
                </div>

                <div className="glass-card" style={{ padding: '14px', textAlign: 'center', background: 'rgba(255,255,255,0.01)' }}>
                  <div style={{ fontSize: '0.65rem', color: '#6366f1', fontWeight: 700, textTransform: 'uppercase' }}>BERT</div>
                  <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'white', marginTop: '6px' }}>{selectedCandidate.scores.bert}%</div>
                </div>

              </div>
            </div>

            {/* Dynamic Morphing SVG Radar Chart */}
            <SkillRadarChart candidate={selectedCandidate} />

            {/* 2. Contact details card */}
            <div className="glass-card" style={{ padding: '16px', background: 'rgba(255, 255, 255, 0.02)' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.8rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <span style={{ color: '#a1a1aa' }}><Icons.Mail /></span>
                  <span style={{ color: '#e4e4e7', fontWeight: 500 }}>{selectedCandidate.email}</span>
                </div>
                {selectedCandidate.phone !== 'Not Found' && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <span style={{ color: '#a1a1aa' }}><Icons.Phone /></span>
                    <span style={{ color: '#e4e4e7', fontWeight: 500 }}>{selectedCandidate.phone}</span>
                  </div>
                )}
              </div>
            </div>

            {/* 3. AI Feedback Recommendations */}
            <div>
              <h4 style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontWeight: 700 }}>
                AI Match Feedback
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {selectedCandidate.feedback.map((bullet, bidx) => (
                  <div key={bidx} style={{ display: 'flex', gap: '10px', fontSize: '0.8rem', lineHeight: '1.45', color: '#e4e4e7' }}>
                    <span style={{ color: '#14b8a6', flexShrink: 0, marginTop: '2px' }}><Icons.Check /></span>
                    <span>{bullet}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 4. Skill Gap Map */}
            <div>
              <h4 style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontWeight: 700 }}>
                Skill Gap Analysis ({selectedCandidate.matched_skills.length} Matched / {selectedCandidate.missing_skills.length} Missing)
              </h4>
              
              {/* Matched skills */}
              {selectedCandidate.matched_skills.length > 0 && (
                <div style={{ marginBottom: '16px' }}>
                  <div style={{ fontSize: '0.7rem', color: '#2dd4bf', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Matching Core Skills</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedCandidate.matched_skills.map((sk, sidx) => (
                      <span key={sidx} className="skill-pill skill-pill-matched">{sk}</span>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing skills */}
              {selectedCandidate.missing_skills.length > 0 && (
                <div>
                  <div style={{ fontSize: '0.7rem', color: '#fb7185', fontWeight: 700, textTransform: 'uppercase', marginBottom: '8px' }}>Missing Requirements</div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                    {selectedCandidate.missing_skills.map((sk, sidx) => (
                      <span key={sidx} className="skill-pill skill-pill-missing">{sk}</span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* 5. Document Raw Text Preview */}
            <div>
              <h4 style={{ fontSize: '0.8rem', color: '#a1a1aa', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '12px', fontWeight: 700 }}>
                Extracted Text Preview
              </h4>
              <div 
                className="glass-card" 
                style={{
                  height: '180px',
                  overflowY: 'auto',
                  fontFamily: 'monospace',
                  fontSize: '0.75rem',
                  lineHeight: '1.5',
                  color: '#a1a1aa',
                  background: 'rgba(0,0,0,0.3)',
                  padding: '14px'
                }}
              >
                {selectedCandidate.resume_text_preview.split('\n').map((line, lidx) => (
                  <p key={lidx} style={{ marginBottom: '4px' }}>
                    {highlightText(line, sandboxQuery)}
                  </p>
                ))}
              </div>
            </div>

          </div>

          {/* Keyframe sliding injection */}
          <style dangerouslySetInnerHTML={{__html: `
            @keyframes drawerSlide {
              from { transform: translateX(100%); }
              to { transform: translateX(0); }
            }
          `}} />
        </div>
      )}

      {/* --- Footer --- */}
      <footer style={{
        marginTop: 'auto',
        padding: '24px 32px',
        borderTop: '1px solid rgba(255, 255, 255, 0.05)',
        textAlign: 'center',
        fontSize: '0.75rem',
        color: '#71717a',
        background: 'rgba(9, 9, 11, 0.2)'
      }}>
        <p>© 2026 ResuMatch AI Dashboard • Designed with premium glassmorphic vanilla CSS. Running BERT, Word2Vec, and TF-IDF similarity vectors.</p>
      </footer>

    </div>
  );
}
