import os
import sys
import shutil
from flask import Flask, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename

# Import custom modules
from parser import extract_text, extract_contact_info, extract_skills_analysis
from nlp_pipeline import (
    compute_tfidf_similarity,
    compute_word2vec_similarity,
    compute_bert_similarity
)
from mock_data import MOCK_JOBS, MOCK_RESUMES

app = Flask(__name__)
# Enable CORS for the React development server
CORS(app, resources={r"/api/*": {"origins": "*"}})

# Define and create upload directory inside the workspace backend folder
UPLOAD_FOLDER = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'uploads')
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
app.config['UPLOAD_FOLDER'] = UPLOAD_FOLDER

@app.route('/api/health', methods=['GET'])
def health_check():
    """Simple status check endpoint."""
    return jsonify({
        "status": "healthy",
        "python": sys.version,
        "upload_folder": app.config['UPLOAD_FOLDER']
    })

@app.route('/api/mock-templates', methods=['GET'])
def get_mock_templates():
    """Returns mock job roles and descriptions."""
    return jsonify(MOCK_JOBS)

@app.route('/api/rank', methods=['POST'])
def rank_resumes():
    """
    Main endpoint: receives job description and uploaded resumes,
    computes scores for TF-IDF, Word2Vec, and BERT, extracts contact/skills info,
    and returns a ranked list of candidates.
    """
    try:
        # 1. Parse parameters
        job_description = request.form.get('job_description', '').strip()
        model_type = request.form.get('model_type', 'bert').lower() # 'tfidf', 'word2vec', 'bert', or 'all'
        use_mock = request.form.get('use_mock', 'false').lower() == 'true'
        mock_job_id = request.form.get('mock_job_id', 'ml_engineer')

        if not job_description:
            return jsonify({"error": "Job description is required"}), 400

        resumes = []  # List of dicts: {"filename": str, "text": str}

        # 2. Collect Resumes (either uploaded files or pre-loaded mock resumes)
        if use_mock:
            # Use mock resumes for the selected role
            mock_res_list = MOCK_RESUMES.get(mock_job_id, MOCK_RESUMES['ml_engineer'])
            for mock_res in mock_res_list:
                resumes.append({
                    "filename": mock_res["filename"],
                    "text": mock_res["content"]
                })
        else:
            # Handle real file uploads
            uploaded_files = request.files.getlist('files')
            if not uploaded_files or (len(uploaded_files) == 1 and uploaded_files[0].filename == ''):
                return jsonify({"error": "No resume files uploaded and mock data not requested"}), 400

            for file in uploaded_files:
                if file.filename == '':
                    continue
                filename = secure_filename(file.filename)
                file_path = os.path.join(app.config['UPLOAD_FOLDER'], filename)
                
                try:
                    # Save file
                    file.save(file_path)
                    
                    # Extract text
                    extracted_text = extract_text(file_path)
                    
                    if extracted_text.strip():
                        resumes.append({
                            "filename": filename,
                            "text": extracted_text
                        })
                    else:
                        print(f"Warning: Could not extract text from {filename}")
                except Exception as file_err:
                    print(f"Error processing uploaded file {filename}: {file_err}")
                finally:
                    # Clean up file from disk
                    if os.path.exists(file_path):
                        os.remove(file_path)

        if not resumes:
            return jsonify({"error": "Failed to extract text from any uploaded resumes"}), 400

        # 3. Separate texts for NLP processing
        resume_texts = [r["text"] for r in resumes]
        filenames = [r["filename"] for r in resumes]

        # 4. Compute similarity scores using all 3 models to present rich comparison views
        tfidf_scores = compute_tfidf_similarity(job_description, resume_texts)
        word2vec_scores = compute_word2vec_similarity(job_description, resume_texts)
        bert_scores, is_bert_fallback = compute_bert_similarity(job_description, resume_texts)

        # 5. Assemble candidate details and analysis results
        candidates = []
        for i, resume in enumerate(resumes):
            text = resume["text"]
            fname = resume["filename"]
            
            # Extract contact metadata
            contact = extract_contact_info(text, fname)
            
            # Skills matching analysis
            skills_analysis = extract_skills_analysis(text, job_description)
            matched_skills = skills_analysis["matched"]
            missing_skills = skills_analysis["missing"]
            
            # Compute match percentage based on the selected primary model
            primary_score = 0.0
            if model_type == 'tfidf':
                primary_score = tfidf_scores[i]
            elif model_type == 'word2vec':
                primary_score = word2vec_scores[i]
            else: # 'bert' or 'all'
                primary_score = bert_scores[i]
                
            # Clean primary score
            match_percentage = round(max(primary_score * 100, 0.0), 1)
            
            # Formulate AI-driven recommendation and feedback comments
            num_matched = len(matched_skills)
            num_missing = len(missing_skills)
            total_skills = num_matched + num_missing
            
            fit_category = "Not Recommended"
            feedback_bullets = []
            
            if match_percentage >= 75:
                fit_category = "Strong Fit"
                feedback_bullets = [
                    f"Excellent technical alignment with {num_matched} matching core skills.",
                    "Candidate's background strongly covers required roles and responsibilities.",
                    "Highly recommended for an immediate interview loop."
                ]
            elif match_percentage >= 50:
                fit_category = "Good Fit"
                feedback_bullets = [
                    f"Good technical cover with {num_matched} matched skills.",
                    f"Missing some critical keywords (e.g. {', '.join(missing_skills[:2]) if missing_skills else 'None'}).",
                    "Recommended for screening call to assess missing criteria."
                ]
            elif match_percentage >= 25:
                fit_category = "Partial Fit"
                feedback_bullets = [
                    f"Lacks several required competencies. Only {num_matched} matching skills detected.",
                    f"Significant gaps in key tools: {', '.join(missing_skills[:3]) if missing_skills else 'None'}.",
                    "Consider only if candidate has strong transferrable skills."
                ]
            else:
                fit_category = "Weak Fit"
                feedback_bullets = [
                    "Very low keyword or semantic overlap with the job requirements.",
                    "Highly deficient in critical skills specified in the job description.",
                    "Not recommended for this particular role."
                ]
                
            # If there are missing skills, add constructive development suggestions
            if missing_skills:
                feedback_bullets.append(
                    f"To improve match, candidate should gain proficiency in: {', '.join(missing_skills[:3])}."
                )

            candidates.append({
                "id": f"candidate_{i+1}",
                "filename": fname,
                "name": contact["name"],
                "email": contact["email"],
                "phone": contact["phone"],
                "scores": {
                    "tfidf": round(max(tfidf_scores[i] * 100, 0.0), 1),
                    "word2vec": round(max(word2vec_scores[i] * 100, 0.0), 1),
                    "bert": round(max(bert_scores[i] * 100, 0.0), 1)
                },
                "primary_score": match_percentage,
                "fit_category": fit_category,
                "matched_skills": matched_skills,
                "missing_skills": missing_skills,
                "feedback": feedback_bullets,
                "resume_text_preview": text[:1500] + ("..." if len(text) > 1500 else "")
            })

        # 6. Sort candidates in descending order of primary score
        candidates.sort(key=lambda x: x["primary_score"], reverse=True)
        
        # Add rank indices
        for rank_idx, cand in enumerate(candidates):
            cand["rank"] = rank_idx + 1

        # 7. Compile statistics
        avg_score = round(sum(c["primary_score"] for c in candidates) / len(candidates), 1) if candidates else 0.0
        
        return jsonify({
            "success": True,
            "candidates": candidates,
            "is_bert_fallback": is_bert_fallback,
            "statistics": {
                "total_processed": len(candidates),
                "top_score": candidates[0]["primary_score"] if candidates else 0.0,
                "average_score": avg_score,
                "primary_model": model_type
            }
        })

    except Exception as e:
        import traceback
        traceback.print_exc()
        return jsonify({"success": False, "error": str(e)}), 500

if __name__ == '__main__':
    # Run the Flask app on localhost, port 5000
    app.run(host='127.0.0.1', port=5000, debug=True)
