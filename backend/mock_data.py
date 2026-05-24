MOCK_JOBS = [
    {
        "id": "ml_engineer",
        "title": "Machine Learning Engineer (NLP Focus)",
        "description": (
            "We are seeking a Machine Learning Engineer with a focus on Natural Language Processing (NLP) "
            "to join our team. The ideal candidate will design, build, and optimize end-to-end NLP pipelines "
            "to extract insights from large-scale text data. \n\n"
            "Required Technical Skills:\n"
            "- Strong programming skills in Python.\n"
            "- Hands-on experience with NLP models and frameworks (TF-IDF, Word2Vec, BERT, sentence-transformers).\n"
            "- Proficiency in Machine Learning frameworks like Scikit-learn, TensorFlow, or PyTorch.\n"
            "- Experience with text preprocessing, tokenization, and vectorization pipelines.\n"
            "- Familiarity with Git, Agile methodologies, and collaborative software development.\n\n"
            "Key Responsibilities:\n"
            "- Develop semantic similarity search engines and contextual candidates alignment modules.\n"
            "- Optimize transformer model embeddings for efficient CPU and GPU inference.\n"
            "- Conduct cosine similarity-based matching evaluations to score Candidate-Job relevance."
        )
    },
    {
        "id": "frontend_dev",
        "title": "Senior Frontend Developer (React)",
        "description": (
            "We are looking for a Senior Frontend Developer to lead the development of our dashboard applications. "
            "You will be responsible for translating designer wireframes into highly responsive and beautiful web interfaces.\n\n"
            "Required Technical Skills:\n"
            "- Mastery of JavaScript (ES6+), HTML5, and modern CSS3.\n"
            "- Extensive production experience building complex single-page apps in React.js.\n"
            "- Experience in state management libraries like Redux or React Context.\n"
            "- Styling systems: Vanilla CSS, TailwindCSS, CSS Modules, and responsive design.\n"
            "- UI prototyping tools such as Figma.\n"
            "- Bundling and optimization experience with Webpack or Vite.\n\n"
            "Key Responsibilities:\n"
            "- Design micro-animations, glassmorphism card templates, and responsive layouts.\n"
            "- Optimize client-side rendering performance to ensure sub-second page loads.\n"
            "- Work closely with designers and backend API developers to integrate endpoints."
        )
    },
    {
        "id": "product_manager",
        "title": "Technical Product Manager",
        "description": (
            "We are hiring a Technical Product Manager to oversee the product lifecycle of our core AI-driven platform. "
            "You will act as the bridge between software engineering, data science, and business executives.\n\n"
            "Required Skills:\n"
            "- Experience leading product roadmaps, requirements gathering, and user stories.\n"
            "- Background in Agile and Scrum methodologies.\n"
            "- Strong communication and slide presentation skills.\n"
            "- Familiarity with project tracking tools like Jira, Trello, and Confluence.\n"
            "- Ability to write basic SQL queries for dashboard analytics.\n"
            "- High-level understanding of Machine Learning and AI algorithms is a major plus.\n\n"
            "Key Responsibilities:\n"
            "- Define long-term product vision and coordinate release milestones.\n"
            "- Translate customer feedback into highly detailed developer tickets.\n"
            "- Analyze product success metrics and present findings to executive leadership."
        )
    }
]

MOCK_RESUMES = {
    "ml_engineer": [
        {
            "filename": "Liam_Vance_Resume.txt",
            "content": (
                "DR. LIAM VANCE\n"
                "Email: liam.vance@ai-nexus.com | Phone: (415) 888-0192\n"
                "Address: San Francisco, CA | Github: github.com/liamvance-ai\n\n"
                "SUMMARY:\n"
                "Dedicated Machine Learning Scientist with over 5 years of experience specializing in NLP, "
                "text preprocessing, and semantic search. Expert in implementing large language models (LLMs) "
                "and transformers (BERT, RoBERTa) to calculate contextual candidate-job alignment and relevance scoring.\n\n"
                "TECHNICAL SKILLS:\n"
                "- Languages: Python, SQL, C++\n"
                "- NLP Techniques: TF-IDF, Word2Vec, BERT embeddings, SentenceTransformers, Tokenization, Lemmatization\n"
                "- Frameworks: TensorFlow, PyTorch, Scikit-learn, Numpy, Pandas, Gensim\n"
                "- Tools: Git, Docker, AWS (SageMaker), Agile (Scrum)\n\n"
                "EXPERIENCE:\n"
                "Senior ML Engineer | AI Nexus (2022 - Present)\n"
                "- Built an end-to-end NLP pipeline to rank resumes based on semantic similarity using BERT embeddings.\n"
                "- Implemented TF-IDF and Word2Vec models as baselines, improving ranking accuracy by 15%.\n"
                "- Designed cosine similarity-based matching matrices for candidate screening, reducing manual review by 40%.\n"
                "- Developed and optimized tokenization pipelines for low-latency CPU inference.\n\n"
                "ML Research Assistant | Stanford NLP Group (2020 - 2022)\n"
                "- Conducted benchmarks on SentenceTransformer architectures.\n"
                "- Authored 3 papers on vector embedding optimization."
            )
        },
        {
            "filename": "Sarah_Connor_Resume.docx",
            "content": (
                "SARAH CONNOR - FULL STACK DEVELOPER\n"
                "Email: sarah.connor@sky-dev.io | Phone: (213) 555-9081\n"
                "Portfolio: sarahconnor.dev | Los Angeles, CA\n\n"
                "PROFESSIONAL SUMMARY:\n"
                "Versatile Software Engineer with 4 years of experience building scalable backend APIs "
                "and responsive frontend user interfaces. Proven track record of developing full-stack web applications "
                "using React.js, Python, Flask, and PostgreSQL. Familiar with basic machine learning concepts.\n\n"
                "CORE SKILLS:\n"
                "- Frontend: React.js, Javascript (ES6), HTML5, CSS3, TailwindCSS, Bootstrap, Figma\n"
                "- Backend: Python, Flask, Django, REST APIs, SQL, PostgreSQL, SQLite\n"
                "- DevOps & Methodology: Git, GitHub Actions, Docker, Agile (Scrum), Jira\n"
                "- Concepts: Text parsing, basic data science, tokenization\n\n"
                "PROFESSIONAL EXPERIENCE:\n"
                "Full Stack Developer | Skynet Solutions (2021 - Present)\n"
                "- Developed the frontend dashboard of a candidate matching system using React, "
                "incorporating premium dark mode and glassmorphic card overlays.\n"
                "- Implemented the Flask backend REST API, securing endpoints and optimizing database query latency.\n"
                "- Assisted the AI team in integrating Python-based text preprocessing and TF-IDF matching scripts.\n"
                "- Leveraged Git for version control and successfully managed team sprints using Jira."
            )
        },
        {
            "filename": "John_Doe_Resume.pdf",
            "content": (
                "JOHN DOE\n"
                "Email: john.doe@agileflow.net | Phone: (650) 444-2200\n"
                "LinkedIn: linkedin.com/in/johndoepm | Seattle, WA\n\n"
                "SUMMARY:\n"
                "Technical Product Manager with 6+ years of experience leading cross-functional teams in Agile software development. "
                "Skilled in translation of user feedback into technical roadmaps and actionable developer tickets using Jira.\n\n"
                "TECHNICAL & BUSINESS SKILLS:\n"
                "- Project Management: Agile, Scrum, Kanban, Jira, Trello, Confluence\n"
                "- Business Analytics: SQL, Excel, Tableau, PowerPoint presentations\n"
                "- Design Frameworks: Figma wireframing, User stories, Roadmapping\n"
                "- Languages: Basic Javascript, HTML, CSS\n\n"
                "WORK EXPERIENCE:\n"
                "Technical Product Manager | AgileFlow (2020 - Present)\n"
                "- Managed the product life cycle of an enterprise recruiting dashboard, reducing screening times by 30%.\n"
                "- Facilitated daily stand-ups, sprint planning, and retrospective sessions for an engineering group of 12.\n"
                "- Designed mockup wireframes in Figma to align designers and stakeholders on frontend features.\n"
                "- Formulated SQL dashboard queries to track user retention and application conversion metrics."
            )
        }
    ],
    "frontend_dev": [
        {
            "filename": "Emma_Watson_Resume.docx",
            "content": (
                "EMMA WATSON - SENIOR FRONTEND ENGINEER\n"
                "Email: emma.w@pixelperfect.io | Phone: (206) 777-1029\n"
                "GitHub: github.com/emmawatson-codes | Seattle, WA\n\n"
                "PROFESSIONAL PROFILE:\n"
                "Design-focused Frontend Architect with 7+ years of experience crafting interactive, pixel-perfect web experiences. "
                "Specialist in React, state management, and modern CSS rendering techniques. Passionate about micro-animations, "
                "responsive styling systems, and interactive dashboards.\n\n"
                "TECHNICAL COMPETENCIES:\n"
                "- Languages: JavaScript (ES6+), HTML5, CSS3, TypeScript\n"
                "- Frameworks: React.js, Redux Toolkit, Context API, Next.js\n"
                "- Styling: Vanilla CSS, TailwindCSS, CSS Modules, Sass, Framer Motion\n"
                "- Tooling & Design: Figma, Webpack, Vite, Git, Agile, Jira\n\n"
                "PROFESSIONAL LANDMARKS:\n"
                "Senior UI Engineer | PixelPerfect agency (2019 - Present)\n"
                "- Designed and implemented a glassmorphic data visualizer dashboard using React.js and Tailwind, "
                "achieving a 40% improvement in user interaction metrics.\n"
                "- Created custom CSS micro-animations and animations which reduced perceived loading latency.\n"
                "- Optimized Webpack and Vite configurations, slashing build sizes by 35% and dev boot time by 50%.\n"
                "- Developed interactive Figma wireframes and translated them directly into responsive React layouts."
            )
        },
        {
            "filename": "Sarah_Connor_Resume.docx",
            "content": (
                "SARAH CONNOR - FULL STACK DEVELOPER\n"
                "Email: sarah.connor@sky-dev.io | Phone: (213) 555-9081\n"
                "Portfolio: sarahconnor.dev | Los Angeles, CA\n\n"
                "PROFESSIONAL SUMMARY:\n"
                "Versatile Software Engineer with 4 years of experience building scalable backend APIs "
                "and responsive frontend user interfaces. Proven track record of developing full-stack web applications "
                "using React.js, Python, Flask, and PostgreSQL. Familiar with basic machine learning concepts.\n\n"
                "CORE SKILLS:\n"
                "- Frontend: React.js, Javascript (ES6), HTML5, CSS3, TailwindCSS, Bootstrap, Figma\n"
                "- Backend: Python, Flask, Django, REST APIs, SQL, PostgreSQL, SQLite\n"
                "- DevOps & Methodology: Git, GitHub Actions, Docker, Agile (Scrum), Jira\n"
                "- Concepts: Text parsing, basic data science, tokenization\n\n"
                "PROFESSIONAL EXPERIENCE:\n"
                "Full Stack Developer | Skynet Solutions (2021 - Present)\n"
                "- Developed the frontend dashboard of a candidate matching system using React, "
                "incorporating premium dark mode and glassmorphic card overlays.\n"
                "- Implemented the Flask backend REST API, securing endpoints and optimizing database query latency.\n"
                "- Assisted the AI team in integrating Python-based text preprocessing and TF-IDF matching scripts.\n"
                "- Leveraged Git for version control and successfully managed team sprints using Jira."
            )
        },
        {
            "filename": "Liam_Vance_Resume.txt",
            "content": (
                "DR. LIAM VANCE\n"
                "Email: liam.vance@ai-nexus.com | Phone: (415) 888-0192\n"
                "Address: San Francisco, CA | Github: github.com/liamvance-ai\n\n"
                "SUMMARY:\n"
                "Dedicated Machine Learning Scientist with over 5 years of experience specializing in NLP, "
                "text preprocessing, and semantic search. Expert in implementing large language models (LLMs) "
                "and transformers (BERT, RoBERTa) to calculate contextual candidate-job alignment and relevance scoring.\n\n"
                "TECHNICAL SKILLS:\n"
                "- Languages: Python, SQL, C++\n"
                "- NLP Techniques: TF-IDF, Word2Vec, BERT embeddings, SentenceTransformers, Tokenization, Lemmatization\n"
                "- Frameworks: TensorFlow, PyTorch, Scikit-learn, Numpy, Pandas, Gensim\n"
                "- Tools: Git, Docker, AWS (SageMaker), Agile (Scrum)\n\n"
                "EXPERIENCE:\n"
                "Senior ML Engineer | AI Nexus (2022 - Present)\n"
                "- Built an end-to-end NLP pipeline to rank resumes based on semantic similarity using BERT embeddings.\n"
                "- Implemented TF-IDF and Word2Vec models as baselines, improving ranking accuracy by 15%.\n"
                "- Designed cosine similarity-based matching matrices for candidate screening, reducing manual review by 40%.\n"
                "- Developed and optimized tokenization pipelines for low-latency CPU inference.\n\n"
                "ML Research Assistant | Stanford NLP Group (2020 - 2022)\n"
                "- Conducted benchmarks on SentenceTransformer architectures.\n"
                "- Authored 3 papers on vector embedding optimization."
            )
        }
    ],
    "product_manager": [
        {
            "filename": "John_Doe_Resume.pdf",
            "content": (
                "JOHN DOE\n"
                "Email: john.doe@agileflow.net | Phone: (650) 444-2200\n"
                "LinkedIn: linkedin.com/in/johndoepm | Seattle, WA\n\n"
                "SUMMARY:\n"
                "Technical Product Manager with 6+ years of experience leading cross-functional teams in Agile software development. "
                "Skilled in translation of user feedback into technical roadmaps and actionable developer tickets using Jira.\n\n"
                "TECHNICAL & BUSINESS SKILLS:\n"
                "- Project Management: Agile, Scrum, Kanban, Jira, Trello, Confluence\n"
                "- Business Analytics: SQL, Excel, Tableau, PowerPoint presentations\n"
                "- Design Frameworks: Figma wireframing, User stories, Roadmapping\n"
                "- Languages: Basic Javascript, HTML, CSS\n\n"
                "WORK EXPERIENCE:\n"
                "Technical Product Manager | AgileFlow (2020 - Present)\n"
                "- Managed the product life cycle of an enterprise recruiting dashboard, reducing screening times by 30%.\n"
                "- Facilitated daily stand-ups, sprint planning, and retrospective sessions for an engineering group of 12.\n"
                "- Designed mockup wireframes in Figma to align designers and stakeholders on frontend features.\n"
                "- Formulated SQL dashboard queries to track user retention and application conversion metrics."
            )
        },
        {
            "filename": "Sarah_Connor_Resume.docx",
            "content": (
                "SARAH CONNOR - FULL STACK DEVELOPER\n"
                "Email: sarah.connor@sky-dev.io | Phone: (213) 555-9081\n"
                "Portfolio: sarahconnor.dev | Los Angeles, CA\n\n"
                "PROFESSIONAL SUMMARY:\n"
                "Versatile Software Engineer with 4 years of experience building scalable backend APIs "
                "and responsive frontend user interfaces. Proven track record of developing full-stack web applications "
                "using React.js, Python, Flask, and PostgreSQL. Familiar with basic machine learning concepts.\n\n"
                "CORE SKILLS:\n"
                "- Frontend: React.js, Javascript (ES6), HTML5, CSS3, TailwindCSS, Bootstrap, Figma\n"
                "- Backend: Python, Flask, Django, REST APIs, SQL, PostgreSQL, SQLite\n"
                "- DevOps & Methodology: Git, GitHub Actions, Docker, Agile (Scrum), Jira\n"
                "- Concepts: Text parsing, basic data science, tokenization\n\n"
                "PROFESSIONAL EXPERIENCE:\n"
                "Full Stack Developer | Skynet Solutions (2021 - Present)\n"
                "- Developed the frontend dashboard of a candidate matching system using React, "
                "incorporating premium dark mode and glassmorphic card overlays.\n"
                "- Implemented the Flask backend REST API, securing endpoints and optimizing database query latency.\n"
                "- Assisted the AI team in integrating Python-based text preprocessing and TF-IDF matching scripts.\n"
                "- Leveraged Git for version control and successfully managed team sprints using Jira."
            )
        },
        {
            "filename": "Emma_Watson_Resume.docx",
            "content": (
                "EMMA WATSON - SENIOR FRONTEND ENGINEER\n"
                "Email: emma.w@pixelperfect.io | Phone: (206) 777-1029\n"
                "GitHub: github.com/emmawatson-codes | Seattle, WA\n\n"
                "PROFESSIONAL PROFILE:\n"
                "Design-focused Frontend Architect with 7+ years of experience crafting interactive, pixel-perfect web experiences. "
                "Specialist in React, state management, and modern CSS rendering techniques. Passionate about micro-animations, "
                "responsive styling systems, and interactive dashboards.\n\n"
                "TECHNICAL COMPETENCIES:\n"
                "- Languages: JavaScript (ES6+), HTML5, CSS3, TypeScript\n"
                "- Frameworks: React.js, Redux Toolkit, Context API, Next.js\n"
                "- Styling: Vanilla CSS, TailwindCSS, CSS Modules, Sass, Framer Motion\n"
                "- Tooling & Design: Figma, Webpack, Vite, Git, Agile, Jira\n\n"
                "PROFESSIONAL LANDMARKS:\n"
                "Senior UI Engineer | PixelPerfect agency (2019 - Present)\n"
                "- Designed and implemented a glassmorphic data visualizer dashboard using React.js and Tailwind, "
                "achieving a 40% improvement in user interaction metrics.\n"
                "- Created custom CSS micro-animations and animations which reduced perceived loading latency.\n"
                "- Optimized Webpack and Vite configurations, slashing build sizes by 35% and dev boot time by 50%.\n"
                "- Developed interactive Figma wireframes and translated them directly into responsive React layouts."
            )
        }
    ]
}
