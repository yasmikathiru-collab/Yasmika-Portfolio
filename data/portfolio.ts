export const contact = {
  name: "Yasmika T",
  email: "yasmikathiru@gmail.com",
  location: "Theni, Tamil Nadu, India",
  phone: "+91 9342245594",
  github: "https://github.com/yasmikathiru-collab",
  linkedin: "https://www.linkedin.com/in/yasmika-t",
  resume: "/resume.pdf",
  profileImage: "/profile.jpeg",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Education", href: "#education" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Achievements", href: "#achievements" },
  { label: "Contact", href: "#contact" },
];

export const designations = [
  "AI & Data Science Undergraduate",
  "Aspiring AI/ML Engineer",
  "Data Analytics Enthusiast",
  "Generative AI Enthusiast",
  "Building Intelligent Data-Driven Solutions",
];

export const heroStats = [
  {
    value: 15,
    suffix: "+",
    label: "AI & Data Science Projects",
  },
  {
    value: 2,
    suffix: "",
    label: "Industry Internships",
  },
  {
    value: 8.4,
    suffix: "/10",
    label: "Current CGPA",
  },
];

export const aboutHighlights = [
  "Machine learning, deep learning, predictive analytics, and intelligent decision-support systems.",
  "Generative AI, natural language processing, computer vision, and AI-powered application development.",
  "Data analysis, preprocessing, exploratory data analysis, visualization, and business intelligence.",
  "Business analysis, requirements engineering, SRS documentation, Agile methodologies, and SDLC practices.",
];

export const skillCategories = [
  {
    title: "Programming Languages",
    accent: "blue",
    skills: ["Python", "Java", "SQL"],
  },
  {
    title: "AI & Machine Learning",
    accent: "lavender",
    skills: [
      "Machine Learning",
      "Deep Learning",
      "Generative AI",
      "Natural Language Processing",
      "Computer Vision",
      "Predictive Modeling",
    ],
  },
  {
    title: "Frameworks & Libraries",
    accent: "cyan",
    skills: [
      "TensorFlow",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Matplotlib",
    ],
  },
  {
    title: "Data Science & Analytics",
    accent: "green",
    skills: [
      "Data Analysis",
      "Data Preprocessing",
      "Exploratory Data Analysis",
      "Feature Engineering",
      "Power BI",
      "Tableau",
      "Microsoft Excel",
    ],
  },
  {
    title: "Web Technologies",
    accent: "blue",
    skills: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Databases",
    accent: "lavender",
    skills: ["MySQL", "MongoDB", "Firebase"],
  },
  {
    title: "Tools & Platforms",
    accent: "cyan",
    skills: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Google Colab",
      "Streamlit",
    ],
  },
  {
    title: "Business Analysis",
    accent: "green",
    skills: [
      "Requirements Gathering",
      "SRS Documentation",
      "Agile Methodologies",
      "Software Development Life Cycle",
    ],
  },
];

export const education = [
  {
    degree: "B.Tech in Artificial Intelligence & Data Science",
    institution: "Dr. N.G.P. Institute of Technology, Coimbatore",
    period: "June 2023 – May 2027",
    score: "8.4/10 CGPA",
    status: "Currently Pursuing",
  },
  {
    degree: "Higher Secondary Certificate",
    institution:
      "Santiniketan Matriculation Higher Secondary School, Theni",
    period: "Completed in 2023",
    score: "76%",
    status: "Completed",
  },
];

export const experiences = [
  {
    company: "Akodefy InfoTech",
    role: "Business Analyst Intern",
    location: "Coimbatore, India",
    period: "June 2026 – Present",
    summary:
      "Contributing to business analysis and software solution initiatives by translating client requirements into clear, actionable specifications while supporting communication between stakeholders and technical teams.",
    highlights: [
      "Gather and analyze client requirements for websites, software applications, mobile applications, and digital solutions.",
      "Participate in client discussions to understand business objectives, workflows, challenges, and functional requirements.",
      "Translate stakeholder requirements into structured and actionable specifications for technical teams.",
      "Prepare and maintain Software Requirement Specifications and functional documentation.",
      "Collaborate with developers, designers, and stakeholders throughout the solution development lifecycle.",
      "Support client presentations, requirement discussions, and business meetings.",
      "Assist in bridging business requirements with technical implementation.",
      "Apply Agile methodologies and Software Development Life Cycle practices to project activities.",
      "Contribute to discussions around digital transformation, software solutions, and technology-driven business improvements.",
    ],
  },

  {
    company: "ZGROW Solutions Private Limited",
    role: "Generative AI & Data Science Intern",
    location: "Chennai, India",
    period: "June 2025 – June 2026",
    summary:
      "Gained hands-on experience in Data Science, Generative AI, business intelligence, and visual analytics while working on data-driven solutions for practical business use cases.",
    highlights: [
      "Performed data preprocessing, feature engineering, and exploratory data analysis using Python and SQL.",
      "Developed machine learning workflows for predictive analytics and data-driven problem solving.",
      "Applied Generative AI techniques to support data interpretation, insight generation, and intelligent solution development.",
      "Designed business intelligence dashboards and visual analytics solutions using Power BI and Tableau.",
      "Worked with real-world datasets to identify patterns, generate insights, and communicate analytical findings.",
      "Collaborated with cross-functional teams on AI and data-driven solution development.",
    ],
  },
];

export const projects = [
  {
    title: "TRACEVERA – AI Agent Accountability System",
    category: "AI Governance",
    status: "Currently in Development",
    description:
      "An AI Agent Accountability System designed as an accountability middleware layer for supervising autonomous AI agents operating within regulated business workflows. The system focuses on improving traceability, risk-aware execution, human oversight, and auditability of AI-driven actions.",
    tech: [
      "LLM Agents",
      "AI Agent Middleware",
      "Machine Learning",
      "Risk Classification",
      "Human-in-the-Loop",
      "Hash Chaining",
      "AI Governance",
    ],
    highlights: [
      "Designed as a middleware layer that intercepts AI agent actions before execution.",
      "Designed to classify agent actions according to their associated risk levels.",
      "Designed to route high-risk actions to Human-in-the-Loop review before execution.",
      "Incorporates tamper-evident, hash-chained audit records for improved accountability and traceability.",
      "Evaluated using simulated BPO customer-service AI agent actions and regulated workflow scenarios.",
    ],
    github: "",
    live: "",
    visual: "agent",
  },

  {
    title: "EduSense+",
    category: "AI & Inclusive Learning",
    status: "Academic Project",
    description:
      "An AI-powered inclusive learning platform designed to support autistic, dyslexic, and hearing-impaired learners through personalized, accessible, and adaptive learning experiences.",
    tech: [
      "Python",
      "TensorFlow",
      "OpenCV",
      "MediaPipe",
      "Next.js",
      "JavaScript",
      "Firebase",
      "MongoDB",
    ],
    highlights: [
      "Integrates computer vision-based functionality for accessible learning interactions.",
      "Incorporates gesture recognition to support interactive learning experiences.",
      "Provides accessible and interactive learning modules.",
      "Explores AI-powered accessibility features for diverse learner requirements.",
      "Supports adaptive content delivery based on learner needs.",
      "Focuses on personalized learning experiences through intelligent technology.",
    ],
    github: "",
    live: "",
    visual: "education",
  },

  {
    title: "MindTrace",
    category: "AI Behavioral Analytics",
    description:
      "An AI-powered behavioral analytics platform designed to analyze emotional patterns and mood trends using machine learning and natural language processing techniques.",
    tech: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "NLP",
      "Streamlit",
      "Matplotlib",
    ],
    highlights: [
      "Performs behavioral data analysis to identify meaningful patterns.",
      "Analyzes emotional patterns and mood-related trends.",
      "Applies natural language processing techniques to textual information.",
      "Uses machine learning approaches to derive predictive insights.",
      "Provides interactive visualizations for analytical exploration.",
    ],
    github: "https://github.com/yasmikathiru-collab/MindTrace",
    live: "",
    visual: "analytics",
  },

  {
    title: "Resume Analyzer",
    category: "AI / Data Science",
    description:
      "An AI and Data Science project focused on analyzing resume information as part of a broader portfolio of intelligent data-driven applications.",
    tech: [],
    highlights: [],
    github: "https://github.com/yasmikathiru-collab/resume-analyzer",
    live: "",
    visual: "resume",
  },

  {
    title: "Network Traffic Analyzer",
    category: "Data Analysis",
    description:
      "A data analysis project focused on examining network traffic information to support structured analysis and interpretation of network-related data.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/network-traffic-analyzer",
    live: "",
    visual: "network",
  },

  {
    title: "Hospital EDA",
    category: "Healthcare Analytics",
    description:
      "A healthcare analytics project focused on exploratory data analysis and visualization of hospital-related datasets to identify patterns and meaningful insights.",
    tech: [],
    highlights: [],
    github: "https://github.com/yasmikathiru-collab/hospital-eda",
    live: "",
    visual: "health",
  },

  {
    title: "Hospital Resource Utilization and Patient Flow Analysis",
    category: "Healthcare Analytics",
    description:
      "A healthcare analytics project focused on analyzing hospital resource utilization and patient flow to support data-driven understanding of healthcare operations.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/Hospital-Resource-Utilization-and-Patient-Flow-Analysis",
    live: "",
    visual: "hospital",
  },

  {
    title: "Ecommerce Data Analysis",
    category: "Data Analytics",
    description:
      "A data analytics project focused on examining e-commerce data to support structured analysis, visualization, and data-driven business insights.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/ecommerce-data-analysis",
    live: "",
    visual: "commerce",
  },

  {
    title: "StudentPerformanceAnalyzer",
    category: "Data Analytics",
    description:
      "A data analytics project focused on examining student performance data to identify patterns and support meaningful educational insights.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/StudentPerformanceAnalyzer",
    live: "",
    visual: "education",
  },

  {
    title: "EduSense",
    category: "AI Education",
    description:
      "An AI-powered educational project focused on supporting interactive and intelligent learning experiences through technology-driven educational solutions.",
    tech: [],
    highlights: [],
    github: "https://github.com/yasmikathiru-collab/EDUSENSE-",
    live: "",
    visual: "education",
  },

  {
    title: "Smart Hospital Queue Time Prediction",
    category: "Healthcare AI",
    description:
      "A healthcare predictive analytics project focused on estimating hospital queue times to support data-driven understanding of patient waiting patterns.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/SmartHospitalQueueTimePrediction",
    live: "",
    visual: "health",
  },

  {
    title: "AI Disease Outbreak Predictor",
    category: "Healthcare AI",
    description:
      "A machine learning-based healthcare prediction system designed to analyze historical data and identify potential disease outbreak risks.",
    tech: [
      "Python",
      "Scikit-learn",
      "Pandas",
      "Streamlit",
      "Matplotlib",
    ],
    highlights: [
      "Analyzes historical healthcare data.",
      "Applies machine learning techniques for disease outbreak prediction.",
      "Performs data preprocessing and preparation.",
      "Uses feature selection to support predictive modeling.",
      "Includes model evaluation for assessing predictive performance.",
      "Provides data visualization for analytical interpretation.",
    ],
    github:
      "https://github.com/yasmikathiru-collab/AI-Disease-Outbreak-Predictor",
    live: "",
    visual: "health",
  },

  {
    title: "AI Hospital Bed Tracker",
    category: "Healthcare AI",
    description:
      "A healthcare-focused AI project centered on hospital bed tracking and improving visibility into hospital resource availability.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/AI-Hospital-Bed-Tracker",
    live: "",
    visual: "hospital",
  },

  {
    title: "AI Emotion Music Analyzer",
    category: "AI / Emotion Analysis",
    description:
      "An AI-focused project exploring the relationship between emotion analysis and music-related information through intelligent data-driven approaches.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/AI-Emotion-Music-Analyzer",
    live: "",
    visual: "music",
  },

  {
    title: "AI Health Risk Estimator",
    category: "Healthcare AI",
    description:
      "An AI-powered healthcare project focused on estimating health risks using data science techniques and an interactive Streamlit application.",
    tech: ["Data Science", "Streamlit"],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/AI-Health-Risk-Estimator",
    live: "",
    visual: "health",
  },

  {
    title: "AI Study Mood Detector",
    category: "AI / Mood Detection",
    description:
      "An AI-focused project designed to explore study-related mood detection using intelligent data-driven approaches.",
    tech: [],
    highlights: [],
    github:
      "https://github.com/yasmikathiru-collab/AI-Study-Mood-Detector",
    live: "",
    visual: "mood",
  },
];

export const certifications = [
  {
    title: "HP Data Science & Analytics Certification",
    issuer: "HP",
    year: "",
    image: "",
    link: "",
  },
  {
    title: "AI Agents for Beginners",
    issuer: "Simplilearn",
    year: "",
    image: "",
    link: "",
  },
  {
    title: "Power BI for Beginners",
    issuer: "Microsoft via Simplilearn",
    year: "",
    image: "",
    link: "",
  },
  {
    title: "GenAI-Powered Data Analytics Job Simulation",
    issuer: "Tata Forage",
    year: "",
    image: "",
    link: "",
  },
  {
    title: "Data Analytics Job Simulation",
    issuer: "Deloitte Forage",
    year: "",
    image: "",
    link: "",
  },
  {
    title: "NPTEL Elite + Silver – Human Computer Interaction",
    issuer: "NPTEL",
    year: "",
    image: "",
    link: "",
  },
];

export const achievements = [
  "Presented research papers at national-level symposiums conducted by Coimbatore Institute of Technology and Madras Institute of Technology.",
  "Participated in Smart India Hackathon.",
  "Developed and explored multiple AI and Data Science projects across healthcare, education, behavioral analytics, and data-driven applications.",
];