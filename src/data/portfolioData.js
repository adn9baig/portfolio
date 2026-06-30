// ============================================================
// portfolioData.js — Centralized configuration for Mirza Adnan Baig's Portfolio
// All external links, personal info, and content in one place.
// Update this file to change any content across the entire site.
// ============================================================

export const personalInfo = {
  name: "Mirza Adnan Baig",
  firstName: "Adnan",
  brandName: "Adnan Baig",
  title: "Full-Stack Developer & AI/ML Engineer",
  location: "Hyderabad, India",
  phone: "+91 9381702216",
  emails: {
    primary: "mirzaadnan93817@gmail.com",
  },
  summary:
    "Software Engineer with 1 year of experience developing and deploying production-grade AI/ML systems, building scalable microservices, and integrating LLM-powered automation. Skilled in Java, Python, Spring Boot, FastAPI, and LangChain.",
  resumeUrl: "/Mirza_Adnan_Baig_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/adn9baig",
  linkedin: "https://linkedin.com/in/adnanbaig09/",
  instagram: null, // Removed Instagram as it is not present in your professional profile
};

export const heroContent = {
  greeting: "Hi, I'm Mirza Adnan Baig",
  titleHighlight: "Full-Stack Developer & AI/ML Engineer",
  subtitle:
    "I build scalable microservices, deploy production-grade AI/ML systems, and automate enterprise workflows.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "https://mail.google.com/mail/?view=cm&fs=1&to=mirzaadnan93817@gmail.com&su=Hiring Inquiry – Portfolio&body=Hello Adnan,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Mirza_Adnan_Baig_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Mirza Adnan Baig</span>, a software engineer with 1 year of experience designing enterprise microservices and production AI/ML systems. I specialize in building scalable workflows, LangChain LLM agents, and Visual RAG pipelines.`,
  techStack: ["Java", "Python", "Spring Boot", "FastAPI", "LangChain"],
};

export const skillsContent = {
  badge: "My Process",
  heading: "Here's how I turn ideas into real-world applications",
  description:
    "I follow a structured, creative, and highly technical approach to turn ideas into robust full-stack applications.",
  cards: [
    {
      number: "01",
      title: "Research",
      text: "I start by understanding goals, data requirements, and technical constraints to lay a rock-solid foundation for the project.",
    },
    {
      number: "02",
      title: "Design",
      text: "Crafting clean system architecture, database schemas, and robust API contracts for modularity and performance.",
    },
    {
      number: "03",
      title: "Develop",
      text: "Building scalable backend microservices and containerized AI pipelines using Java, Python, Spring Boot, and LangChain.",
    },
    {
      number: "04",
      title: "Deploy",
      text: "Rigorous testing, Docker containerization, and AWS cloud deployment for stable, secure, and automated operations.",
    },
  ],
  endText: "Ready to ship!",
};

// Technical Skills Data
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: [
        { name: "Java", level: 90 },
        { name: "Python", level: 90 },
        { name: "SQL", level: 85 },
        { name: "TypeScript", level: 80 }
      ]
    },
    {
      title: "Backend & Microservices",
      skills: [
        { name: "Spring Boot", level: 90 },
        { name: "FastAPI", level: 88 },
        { name: "REST APIs", level: 92 },
        { name: "Microservices", level: 88 }
      ]
    },
    {
      title: "Data & Machine Learning",
      skills: [
        { name: "LangChain & LangGraph", level: 90 },
        { name: "RAG Systems & Embeddings", level: 92 },
        { name: "NumPy & Pandas", level: 85 },
        { name: "Scikit-learn & PyTorch", level: 80 }
      ]
    },
    {
      title: "Databases & Vector Search",
      skills: [
        { name: "PostgreSQL", level: 88 },
        { name: "MySQL", level: 85 },
        { name: "FAISS & Pinecone", level: 88 }
      ]
    },
    {
      title: "Cloud & Devops",
      skills: [
        { name: "AWS (S3, EC2, API Gateway)", level: 82 },
        { name: "Docker", level: 85 },
        { name: "Git & CI/CD", level: 90 }
      ]
    },
    {
      title: "Tools & Automation",
      skills: [
        { name: "IntelliJ IDEA & VS Code", level: 95 },
        { name: "Postman", level: 90 },
        { name: "n8n & DocuWare", level: 85 },
        { name: "Temporal", level: 80 }
      ]
    }
  ]
};

// AI & Automation Focus Data (Repurposed from Content Creation)
export const contentCreation = {
  badge: "AI & Automation Focus",
  heading: "AI Engineering & Workflow Automation",
  description: "I build smart, data-driven applications that automate manual operations and link imagery with structured metadata.",
  categories: [
    {
      title: "RAG Systems & LLMs",
      description: "Developing contextual document Q&A and multimodal semantic search engines using CLIP, FAISS, and LangChain.",
      stats: "40% Faster Decisions",
      icon: "🧠"
    },
    {
      title: "Enterprise Workflows",
      description: "Architecting high-throughput Spring Boot microservices, automating manual operations, and integrating third-party storage (S3, DocuWare).",
      stats: "10x Authorization Speed",
      icon: "🏗️"
    },
    {
      title: "Agentic AI",
      description: "Designing intelligent, multi-agent workflows using LangGraph and n8n to streamline decision-making and automate operations.",
      stats: "70% Automated",
      icon: "⚡"
    },
    {
      title: "Scalable Infrastructure",
      description: "Containerizing systems with Docker and orchestrating asynchronous tasks to scale APIs and notification queues.",
      stats: "99.9% Uptime",
      icon: "🐳"
    }
  ]
};

// Timeline Data for Leadership & Achievements
export const leadershipList = [
  {
    title: "IBM Hackathon",
    description: "Won 3rd Prize at IBM Hackathon for designing and presenting an innovative AI-powered automation solution.",
    role: "AI Automation Innovator",
    badge: "Hackathon"
  },
  {
    title: "CodeKaze'23 Competitive Programming",
    description: "Secured All India Rank 1934 among nationwide participants, demonstrating strong problem-solving and algorithmic skills.",
    role: "Rank AIR 1934",
    badge: "Algorithms"
  },
  {
    title: "Research Publication",
    description: "Authored and presented a research paper titled 'Titanic Survival Prediction using Logistic Regression' at the college symposium.",
    role: "Published Author",
    badge: "Research"
  },
  {
    title: "AWS Certified Cloud Practitioner",
    description: "Preparing for the AWS Cloud Practitioner certification, focusing on cloud services, security, architecture, and pricing (Expected March 2026).",
    role: "Certification In Progress",
    badge: "Certification"
  }
];

// Experience Data (Repurposed from Internships)
export const internshipsList = [
  {
    organization: "Wudi DataTech Private Limited",
    role: "Software Developer",
    duration: "March 2025 - Present",
    skills: ["Enterprise Workflows", "Microservices Architecture", "Asynchronous Job Scheduling", "Visual RAG Systems"],
    tech: ["Spring Boot", "FastAPI", "LangChain", "PostgreSQL", "AWS S3", "Docker", "Angular", "CLIP Model"]
  },
  {
    organization: "Kalasalingam Academy",
    role: "Research Assistant (Academic)",
    duration: "June 2023 - May 2024",
    skills: ["Machine Learning Models", "Logistic Regression", "Data Preprocessing", "Academic Publishing"],
    tech: ["Python", "Scikit-learn", "Pandas", "Matplotlib", "Jupyter Notebook"]
  },
  {
    organization: "Personal & Academic Projects",
    role: "Full-Stack Developer",
    duration: "2020 - 2024",
    skills: ["Full-Stack Development", "NLP Classifiers", "REST API Development", "Fuzzy Matching"],
    tech: ["React.js", "FastAPI", "MongoDB", "NLTK", "Docker", "Git"]
  }
];

// Soft Skills Data
export const softSkillsList = [
  { name: "Problem Solving", icon: "🧩", desc: "Breaking down complex enterprise workflows into modular, scalable microservices." },
  { name: "System Architecture", icon: "🏗️", desc: "Designing resilient systems with Docker containerization and cloud integration." },
  { name: "Team Collaboration", icon: "🤝", desc: "Working in remote environments and integrating features seamlessly across client workflows." },
  { name: "Communication", icon: "💬", desc: "Translating business requirements into technical API specifications and workflow rules." },
  { name: "Adaptability", icon: "🌟", desc: "Quick to pick up new frameworks like LangChain, LangGraph, or automation tools like n8n." },
  { name: "Analytical Thinking", icon: "📊", desc: "Analyzing complex datasets and model metrics to optimize product search and retrieval accuracy." },
  { name: "Time Management", icon: "⏰", desc: "Managing daily document pipelines and notification bottlenecks while keeping 99.9% system uptime." },
  { name: "Innovation", icon: "💡", desc: "Pioneering AI solutions, winning hackathons, and presenting research papers." }
];

export const projects = [
  {
    id: "visual-rag",
    number: "01",
    badge: "🔥 Computer Vision",
    title: "Visual Product Recommendation Engine",
    description:
      "A Visual RAG solution using CLIP model, vector embeddings, and FastAPI for multi-modal product search enabling image-to-product matching with 85% accuracy. Integrated ETL workflows for metadata processing and implemented fuzzy matching to resolve naming inconsistencies across 1200+ product records.",
    techTags: [
      "Python",
      "FastAPI",
      "CLIP Model",
      "Vector Search",
      "React.js",
      "ETL Pipelines",
      "Fuzzy Matching"
    ],
    links: {
      github: "https://github.com/adn9baig",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "document-intelligence",
    number: "02",
    badge: "🚀 LangChain & RAG",
    title: "Enterprise Document Intelligence",
    description:
      "A full-stack LLM-powered document processing system with authentication, approval workflows, and intelligent Q&A. Automates PDF analysis (reducing manual review time by 40%) and uses vector similarity with LangChain and OpenAI to query 1000+ documents in real-time.",
    techTags: [
      "Java",
      "Spring Boot",
      "LangChain",
      "PostgreSQL",
      "OpenAI",
      "RAG",
      "Docker"
    ],
    links: {
      github: "https://github.com/adn9baig",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "spam-detection",
    number: "03",
    badge: "🛡️ Machine Learning",
    title: "Email Spam Detection",
    description:
      "A spam classifier developed using Naive Bayes, SVM, and Random Forest, achieving a 94% F1-score. Applies advanced NLP techniques (TF-IDF, Word2Vec, stemming, lemmatization) with cross-validation optimization.",
    techTags: [
      "Python",
      "NLTK",
      "Scikit-learn",
      "NLP",
      "Machine Learning",
      "Feature Engineering"
    ],
    links: {
      github: "https://github.com/adn9baig",
      demo: null,
    },
    isFlagship: false,
  },
];

export const certificates = {
  featured: [
    {
      name: "LangChain & LLM Application Development",
      issuer: "Coursera",
      icon: "🦜",
    },
    {
      name: "AWS Cloud Practitioner (In Progress)",
      issuer: "Amazon Web Services",
      icon: "☁️",
    },
    {
      name: "AIR 1934 in CodeKaze'23",
      issuer: "Coding Ninjas",
      icon: "💻",
    },
    {
      name: "3rd Prize - IBM Hackathon",
      issuer: "IBM",
      icon: "🏆",
    },
    {
      name: "Titanic Survival Prediction Publication",
      issuer: "College Symposium",
      icon: "📝",
    },
  ],
  viewAllUrl: "/Mirza_Adnan_Baig_Resume.pdf",
};

export const education = {
  degree: "B.Tech – Computer Science & Engineering",
  institution: "Kalasalingam Academy of Research and Education",
  cgpa: "8.24",
  graduation: "2024",
  twelfth: "Intermediate XII – 89% (NSR Impulse Junior College)",
  tenth: "SSC X – CGPA 8.8 (SPR School of Excellence)",
};

export const footerContent = {
  taglines: [
    "Full-Stack Development & AI/ML",
    "Java · Spring Boot · Python · FastAPI",
    "RAG Systems & Workflow Automation",
  ],
  credential: "B.Tech CSE · CGPA 8.24",
  copyright: `© ${new Date().getFullYear()} Mirza Adnan Baig | Built with React`,
};

// EmailJS Configuration (Vite Env variables)
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
