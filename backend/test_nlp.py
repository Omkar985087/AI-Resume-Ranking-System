import sys
import os

# Add current path to python path
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from nlp_pipeline import (
    compute_tfidf_similarity,
    compute_word2vec_similarity,
    compute_bert_similarity
)

print("Starting NLP Pipeline Dry-Run Verification...")
print("===========================================")

jd = "Machine Learning Engineer. Python, NLP, BERT, Word2Vec, Scikit-learn."
resumes = [
    "Liam Vance Resume. Machine Learning Scientist with Python, NLP, BERT, Word2Vec, Scikit-learn.",
    "Sarah Connor Resume. Full Stack Software Engineer. React, JavaScript, HTML, CSS, Flask, Python.",
    "John Doe Resume. Agile Technical Product Manager. Jira, Scrum, Roadmap, business metrics."
]

print("1. Testing TF-IDF similarities:")
try:
    tfidf_scores = compute_tfidf_similarity(jd, resumes)
    for i, s in enumerate(tfidf_scores):
        print(f"  Candidate {i+1}: {s:.4f}")
except Exception as e:
    print(f"  [ERROR] TF-IDF failed: {e}")

print("\n2. Testing Word2Vec similarities:")
try:
    w2v_scores = compute_word2vec_similarity(jd, resumes)
    for i, s in enumerate(w2v_scores):
        print(f"  Candidate {i+1}: {s:.4f}")
except Exception as e:
    print(f"  [ERROR] Word2Vec failed: {e}")

print("\n3. Testing BERT / Semantic similarities (with fallback checking):")
try:
    bert_scores, is_fallback = compute_bert_similarity(jd, resumes)
    print(f"  BERT Running in Fallback Mode: {is_fallback}")
    for i, s in enumerate(bert_scores):
        print(f"  Candidate {i+1}: {s:.4f}")
except Exception as e:
    print(f"  [ERROR] BERT failed: {e}")

print("===========================================")
print("Dry-Run Completed Successfully!")
