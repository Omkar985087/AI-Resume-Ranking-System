import re
import os
from pypdf import PdfReader
from docx import Document

def extract_text_from_pdf(file_path):
    """Extract text from a PDF file using pypdf."""
    try:
        reader = PdfReader(file_path)
        text = ""
        for page in reader.pages:
            page_text = page.extract_text()
            if page_text:
                text += page_text + "\n"
        return text.strip()
    except Exception as e:
        print(f"Error parsing PDF {file_path}: {e}")
        return ""

def extract_text_from_docx(file_path):
    """Extract text from a Word (.docx) file."""
    try:
        doc = Document(file_path)
        text = []
        for para in doc.paragraphs:
            text.append(para.text)
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    text.append(cell.text)
        return "\n".join(text).strip()
    except Exception as e:
        print(f"Error parsing DOCX {file_path}: {e}")
        return ""

def extract_text_from_txt(file_path):
    """Extract text from a plain text (.txt) file."""
    try:
        with open(file_path, "r", encoding="utf-8", errors="ignore") as f:
            return f.read().strip()
    except Exception as e:
        print(f"Error parsing TXT {file_path}: {e}")
        return ""

def extract_text(file_path):
    """Extract text based on file extension."""
    _, ext = os.path.splitext(file_path.lower())
    if ext == ".pdf":
        return extract_text_from_pdf(file_path)
    elif ext == ".docx":
        return extract_text_from_docx(file_path)
    elif ext == ".txt":
        return extract_text_from_txt(file_path)
    else:
        # Fallback to reading as text if possible
        try:
            return extract_text_from_txt(file_path)
        except:
            return ""

def extract_contact_info(text, filename=""):
    """
    Extract Name, Email, and Phone number from resume text using regex.
    If Name cannot be found, use filename.
    """
    # 1. Email Extraction
    email_pattern = r'[a-zA-Z0-9._%%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}'
    emails = re.findall(email_pattern, text)
    email = emails[0] if emails else "Not Found"

    # 2. Phone Number Extraction
    # Matches formats: +1-123-456-7890, (123) 456-7890, 123.456.7890, 1234567890, etc.
    phone_pattern = r'(?:\+?\d{1,3}[-.\s]?)?\(?\d{3}\)?[-.\s]?\d{3}[-.\s]?\d{4}'
    phones = re.findall(phone_pattern, text)
    phone = phones[0] if phones else "Not Found"

    # 3. Name Extraction
    # Heuristic: the first 2-3 words of the first non-empty line of the text
    # often represent the candidate's name. Let's make sure it doesn't contain contact details.
    name = ""
    lines = [line.strip() for line in text.split('\n') if line.strip()]
    
    for line in lines[:5]:  # Check first 5 lines
        # Clean line and verify if it looks like a name (only alphabetical + spaces, not too long)
        cleaned = re.sub(r'[^a-zA-Z\s]', '', line).strip()
        words = cleaned.split()
        if 2 <= len(words) <= 4 and not any(w.lower() in ['resume', 'curriculum', 'vitae', 'cv', 'page', 'email', 'phone', 'contact'] for w in words):
            name = " ".join(words)
            break
            
    # Fallback to filename if name extraction fails
    if not name and filename:
        # Strip extension and clean up special characters
        base = os.path.splitext(os.path.basename(filename))[0]
        base = re.sub(r'[-_]', ' ', base)
        # Title case
        name = base.title()
    elif not name:
        name = "Unknown Candidate"

    return {
        "name": name,
        "email": email,
        "phone": phone
    }

def extract_skills_analysis(resume_text, jd_text):
    """
    Analyze which technical skills from the Job Description are present in the Resume.
    Returns a dictionary of matched and missing skills.
    """
    # Standard list of technical skills/tools to extract from the JD
    skills_database = [
        "python", "react", "javascript", "flask", "django", "html", "css", "sql", "nosql",
        "tensorflow", "pytorch", "keras", "scikit-learn", "scikit learn", "numpy", "pandas",
        "nlp", "natural language processing", "bert", "word2vec", "tfidf", "tf-idf",
        "docker", "kubernetes", "aws", "gcp", "azure", "git", "ci/cd", "agile", "scrum",
        "java", "c++", "c#", "golang", "rust", "r", "machine learning", "deep learning",
        "jira", "tableau", "powerbi", "spark", "hadoop", "excel", "recruitment", "onboarding"
    ]
    
    resume_lower = resume_text.lower()
    jd_lower = jd_text.lower()
    
    # 1. Identify skills that are mentioned in the Job Description
    jd_skills = []
    for skill in skills_database:
        # Match as whole word or using regex boundary to prevent partial matches like "c" in "react"
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, jd_lower):
            jd_skills.append(skill)
            
    # If no skills could be identified in the JD, just extract standard matches
    if not jd_skills:
        jd_skills = ["python", "sql", "git", "react", "javascript", "machine learning"]

    # 2. Categorize as matched or missing
    matched = []
    missing = []
    
    for skill in jd_skills:
        pattern = r'\b' + re.escape(skill) + r'\b'
        if re.search(pattern, resume_lower):
            matched.append(skill.upper())
        else:
            missing.append(skill.upper())
            
    # Clean duplicates (e.g. "scikit-learn" and "scikit learn", "nlp" and "natural language processing")
    matched = list(set(matched))
    missing = list(set(missing))
    
    # Remove from missing if a semantic equivalent is matched
    equivalents = {
        "NATURAL LANGUAGE PROCESSING": "NLP",
        "NLP": "NATURAL LANGUAGE PROCESSING",
        "SCIKIT-LEARN": "SCIKIT LEARN",
        "SCIKIT LEARN": "SCIKIT-LEARN",
        "TF-IDF": "TFIDF",
        "TFIDF": "TF-IDF"
    }
    
    for k, v in equivalents.items():
        if k in matched and v in missing:
            missing.remove(v)
            
    return {
        "matched": sorted(matched),
        "missing": sorted(missing)
    }
