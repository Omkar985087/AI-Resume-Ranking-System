import re
import numpy as np
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import warnings

# Suppress warnings
warnings.filterwarnings('ignore')

# Stop words list for preprocessing
STOP_WORDS = {
    'i', 'me', 'my', 'myself', 'we', 'our', 'ours', 'ourselves', 'you', "you're", "you've", "you'll", "you'd",
    'your', 'yours', 'yourself', 'yourselves', 'he', 'him', 'his', 'himself', 'she', "she's", 'her', 'hers',
    'herself', 'it', "it's", 'its', 'itself', 'they', 'them', 'their', 'theirs', 'themselves', 'what', 'which',
    'who', 'whom', 'this', 'that', "that'll", 'these', 'those', 'am', 'is', 'are', 'was', 'were', 'be', 'been',
    'being', 'have', 'has', 'had', 'having', 'do', 'does', 'did', 'doing', 'a', 'an', 'the', 'and', 'but', 'if',
    'or', 'because', 'as', 'until', 'while', 'of', 'at', 'by', 'for', 'with', 'about', 'against', 'between',
    'into', 'through', 'during', 'before', 'after', 'above', 'below', 'to', 'from', 'up', 'down', 'in', 'out',
    'on', 'off', 'over', 'under', 'again', 'further', 'then', 'once', 'here', 'there', 'when', 'where', 'why',
    'how', 'all', 'any', 'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'no', 'nor', 'not',
    'only', 'own', 'same', 'so', 'than', 'too', 'very', 's', 't', 'can', 'will', 'just', 'don', "don't", 'should',
    "should've", 'now', 'd', 'll', 'm', 'o', 're', 've', 'y', 'ain', 'aren', "aren't", 'couldn', "couldn't",
    'didn', "didn't", 'doesn', "doesn't", 'hadn', "hadn't", 'hasn', "hasn't", 'haven', "haven't", 'isn', "isn't",
    'ma', 'mightn', "mightn't", 'mustn', "mustn't", 'needn', "needn't", 'shan', "shan't", 'shouldn', "shouldn't",
    'wasn', "wasn't", 'weren', "weren't", 'won', "won't", 'wouldn', "wouldn't"
}

def preprocess_text(text):
    """
    Cleans text: lowercase, removes special characters/digits, splits into tokens,
    removes stopwords, and returns a space-separated string of tokens.
    """
    if not text:
        return ""
    # Lowercase
    text = text.lower()
    # Replace newlines/tabs with space
    text = re.sub(r'[\r\n\t]', ' ', text)
    # Remove punctuation and special characters
    text = re.sub(r'[^a-z\s+-]', '', text)
    # Split into words
    tokens = text.split()
    # Filter stopwords and short tokens
    cleaned_tokens = [w for w in tokens if w not in STOP_WORDS and len(w) > 1]
    return " ".join(cleaned_tokens)

def get_document_tokens(text):
    """Returns a list of token strings from a text."""
    return preprocess_text(text).split()

# ----------------------------------------------------
# 1. TF-IDF Similarity
# ----------------------------------------------------
def compute_tfidf_similarity(jd_text, resume_texts):
    """
    Computes cosine similarity between Job Description and Resumes using TF-IDF.
    """
    # Clean texts
    jd_clean = preprocess_text(jd_text)
    resumes_clean = [preprocess_text(r) for r in resume_texts]
    
    corpus = [jd_clean] + resumes_clean
    
    # Check if corpus is empty or only has empty strings
    if not any(corpus):
        return [0.0] * len(resume_texts)
        
    vectorizer = TfidfVectorizer()
    try:
        tfidf_matrix = vectorizer.fit_transform(corpus)
        # First row is Job Description, subsequent rows are Resumes
        jd_vector = tfidf_matrix[0:1]
        resume_vectors = tfidf_matrix[1:]
        
        # Calculate cosine similarity
        similarities = cosine_similarity(resume_vectors, jd_vector).flatten()
        return [float(score) for score in similarities]
    except Exception as e:
        print(f"Error in TF-IDF calculation: {e}")
        return [0.0] * len(resume_texts)

# ----------------------------------------------------
# 2. Word2Vec Similarity
# ----------------------------------------------------
def compute_word2vec_similarity(jd_text, resume_texts):
    """
    Computes cosine similarity using a custom Word2Vec model trained
    on the job description and resumes.
    """
    # Import gensim dynamically to handle installation issues
    try:
        from gensim.models import Word2Vec
    except ImportError:
        print("Gensim is not installed. Falling back to TF-IDF for Word2Vec calculation.")
        return compute_tfidf_similarity(jd_text, resume_texts)
        
    # Get tokens for all documents
    jd_tokens = get_document_tokens(jd_text)
    resumes_tokens = [get_document_tokens(r) for r in resume_texts]
    
    all_docs_tokens = [jd_tokens] + resumes_tokens
    
    # Filter empty documents
    valid_docs = [d for d in all_docs_tokens if d]
    if not valid_docs:
        return [0.0] * len(resume_texts)
        
    try:
        # Train custom Word2Vec on the current documents
        # min_count=1 ensures all words are vector-mapped since dataset is small
        model = Word2Vec(
            sentences=all_docs_tokens,
            vector_size=100,
            window=5,
            min_count=1,
            workers=2,
            epochs=15
        )
        
        # Helper to compute document vector (average of token embeddings)
        def get_doc_vector(tokens):
            vectors = [model.wv[w] for w in tokens if w in model.wv]
            if not vectors:
                return np.zeros(100)
            return np.mean(vectors, axis=0)
            
        jd_vector = get_doc_vector(jd_tokens).reshape(1, -1)
        
        similarities = []
        for r_tokens in resumes_tokens:
            r_vector = get_doc_vector(r_tokens).reshape(1, -1)
            # If either vector is all zeros, similarity is 0
            if np.all(jd_vector == 0) or np.all(r_vector == 0):
                similarities.append(0.0)
            else:
                score = cosine_similarity(r_vector, jd_vector)[0][0]
                similarities.append(float(score))
                
        return similarities
    except Exception as e:
        print(f"Error in Word2Vec calculation: {e}")
        # Fallback to TF-IDF
        return compute_tfidf_similarity(jd_text, resume_texts)

# ----------------------------------------------------
# 3. BERT (Sentence-Transformers) Similarity
# ----------------------------------------------------
# Global variable to cache the SentenceTransformer model
_bert_model = None
_bert_error = False

def load_bert_model():
    """Load the sentence-transformers model with global caching."""
    global _bert_model, _bert_error
    if _bert_model is not None:
        return _bert_model
    if _bert_error:
        return None
        
    try:
        from sentence_transformers import SentenceTransformer
        # Load a small, high-performance semantic similarity model (90MB)
        # CPU-friendly and fast
        print("Loading SentenceTransformer Model ('all-MiniLM-L6-v2')...")
        _bert_model = SentenceTransformer('all-MiniLM-L6-v2')
        print("SentenceTransformer Model loaded successfully!")
        return _bert_model
    except Exception as e:
        print(f"Failed to load sentence-transformers: {e}")
        _bert_error = True
        return None

def compute_bert_similarity(jd_text, resume_texts):
    """
    Computes cosine similarity using BERT (SentenceTransformers).
    If BERT is not available (installation/import error), it falls back
    to a high-quality semantic TF-IDF heuristic and flags it.
    """
    model = load_bert_model()
    
    if model is None:
        # Fallback mode: Combine TF-IDF with custom boost factors for semantic-rich matches
        print("[FALLBACK] Running BERT in semantic-heuristic fallback mode using TF-IDF.")
        tfidf_scores = compute_tfidf_similarity(jd_text, resume_texts)
        
        # Add a slight semantic boost based on core keyword overlap
        fallback_scores = []
        jd_lower = jd_text.lower()
        for idx, score in enumerate(tfidf_scores):
            resume = resume_texts[idx].lower()
            # Simple semantic keyword overlap boosts
            boost = 0.0
            synonyms = [
                ("deep learning", "neural network"),
                ("nlp", "natural language processing"),
                ("react", "frontend"),
                ("flask", "backend"),
                ("data science", "machine learning"),
                ("aws", "cloud")
            ]
            for w1, w2 in synonyms:
                if (w1 in jd_lower and w2 in resume) or (w2 in jd_lower and w1 in resume):
                    boost += 0.05
            
            # Bound the score between 0.0 and 0.95 (since BERT similarity of high matches is usually around 0.5-0.85)
            final_score = min(score * 1.1 + boost, 0.95)
            fallback_scores.append(float(final_score))
        return fallback_scores, True # Return scores and fallback=True flag
        
    try:
        # Compute real BERT embeddings
        jd_embedding = model.encode([jd_text], convert_to_numpy=True)
        resume_embeddings = model.encode(resume_texts, convert_to_numpy=True)
        
        # Calculate cosine similarity
        similarities = cosine_similarity(resume_embeddings, jd_embedding).flatten()
        return [float(score) for score in similarities], False # Return scores and fallback=False flag
    except Exception as e:
        print(f"Error during BERT embedding generation: {e}")
        # Secondary fallback
        tfidf = compute_tfidf_similarity(jd_text, resume_texts)
        return tfidf, True
