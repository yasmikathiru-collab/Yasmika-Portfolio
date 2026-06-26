export const contact = {
  name: "Vignesh N",
  email: "vigneshnavaneethan342@gmail.com",
  location: "Tirupur, Tamil Nadu, India",
  github: "https://github.com/Vignesh6566",
  linkedin: "https://www.linkedin.com/in/vignesh-natarajan-554434289",
  resume: "/Vignesh.RESUME.pdf",
};

export const navItems = [
  { label: "Home", href: "#home" },
  { label: "About Me", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
];

export const designations = [
  "AI Engineer",
  "Agentic AI Developer",
  "Computer Vision Engineer",
  "Python Developer",
  "Building Intelligent AI Solutions",
];

export const heroStats = [
  { value: 5, suffix: "+", label: "AI and web projects" },
  { value: 2, suffix: "", label: "Industry internships" },
  { value: 97, suffix: "%", label: "Model sensitivity achieved" },
];

export const aboutHighlights = [
  "Production-minded AI systems over one-off experimental notebooks.",
  "Computer vision workflows for real-time monitoring and automation.",
  "Agentic AI, RAG, voice agents, and workflow automation for business use cases.",
  "Backend engineering with REST APIs, databases, clean integration, and deployment focus.",
];

export const education = [
  {
    degree: "B.Tech - Artificial Intelligence and Data Science",
    school: "Dr. N.G.P. Institute of Technology, Coimbatore",
    period: "2023 - 2027",
    score: "CGPA: 8.26 (Till Date)",
  },
  {
    degree: "Higher Secondary Certificate (HSC) - CBSE",
    school: "A.K.R. Academy, Tirupur",
    period: "2023",
    score: "Score: 85.0%",
  },
  {
    degree: "Secondary School Certificate (SSLC) - CBSE",
    school: "A.K.R. Academy, Tirupur",
    period: "2021",
    score: "Score: 93.4%",
  },
];

export const skillCategories = [
  {
    title: "Programming",
    accent: "blue",
    skills: ["Python", "JavaScript", "SQL"],
  },
  {
    title: "Frontend",
    accent: "lavender",
    skills: ["React", "Tailwind CSS", "Responsive UI"],
  },
  {
    title: "Backend",
    accent: "cyan",
    skills: ["FastAPI", "REST APIs", "Node.js", "Webhooks & Triggers"],
  },
  {
    title: "AI & ML",
    accent: "green",
    skills: [
      "Machine Learning",
      "Computer Vision",
      "OpenCV",
      "YOLO",
      "XGBoost",
      "Scikit-learn",
    ],
  },
  {
    title: "AI Engineering",
    accent: "blue",
    skills: [
      "Agentic AI",
      "RAG",
      "AI Automation",
      "n8n",
      "Voiceflow",
      "ElevenLabs",
      "LLMs",
      "AI Agent Development",
    ],
  },
  {
    title: "Databases",
    accent: "lavender",
    skills: ["PostgreSQL", "MySQL", "SQLite"],
  },
  {
    title: "Tools",
    accent: "cyan",
    skills: ["Git", "GitHub", "Docker", "VS Code", "Render", "Claude Code"],
  },
];

export const experiences = [
  {
    company: "Texa Innovates",
    role: "Python Developer Intern",
    location: "Coimbatore, India",
    period: "May 2026",
    summary:
      "Worked on Python development, machine learning concepts, AI automation workflows, and intelligent automation-based solutions.",
    highlights: [
      "Developed AI automation workflows and AI agents to improve business process efficiency.",
      "Worked on real-world AI solutions involving automation pipelines, AI integrations, and intelligent system development.",
      "Built computer vision capabilities including a human tracking system for camera-based monitoring.",
      "Contributed to industrial AI solutions with practical deployment and operations constraints in mind.",
    ],
  },
  {
    company: "App Innovation",
    role: "MERN Stack Developer Intern",
    location: "Coimbatore, India",
    period: "June 2025",
    summary:
      "Built full-stack web application features with MERN, responsive interfaces, REST APIs, and Git-based collaboration.",
    highlights: [
      "Developed scalable full-stack web application features using modern MERN patterns.",
      "Designed responsive, user-friendly interfaces with smooth navigation and improved usability.",
      "Implemented backend integrations and RESTful APIs for dynamic data handling.",
      "Maintained clean code and version control workflows using Git and GitHub.",
    ],
  },
];

export const projects = [
  {
    title: "Human Tracking System",
    category: "AI Vision",
    description:
      "An AI-powered camera monitoring system for real-time human detection, movement tracking, surveillance automation, and intelligent monitoring.",
    tech: ["Python", "OpenCV", "YOLO", "AI Vision", "Machine Learning"],
    highlights: [
      "Real-time human detection and monitoring through camera input.",
      "Computer vision pipeline optimized for efficient video analysis.",
      "Designed with multi-camera expansion and industrial monitoring use cases in mind.",
    ],
    github: contact.github,
    live: "#contact",
    visual: "vision",
  },
  {
    title: "AI Emergency Agent",
    category: "Agentic AI",
    description:
      "An autonomous emergency response workflow that detects critical incidents, reasons about severity, generates alerts, and triggers voice-based communication.",
    tech: ["AI Agents", "Voice AI", "Automation", "LLMs", "OpenCV"],
    highlights: [
      "Agent workflow: perception, understanding, reasoning, decision making, action, and memory.",
      "Emergency alerts with voice-agent messaging and real-time communication.",
      "Decision logic prevents repeated alerts and prioritizes high-confidence incidents.",
    ],
    github: contact.github,
    live: "#contact",
    visual: "agent",
  },
  {
    title: "Email Automation & AI Assistants",
    category: "Workflow AI",
    description:
      "A suite of intelligent automation workflows for email classification, AI website assistance, and customer support voice interactions.",
    tech: ["n8n", "Voiceflow", "ElevenLabs", "AI Agents", "Automation"],
    highlights: [
      "Created n8n workflows for classification and process optimization.",
      "Built a Voiceflow website assistant for automated customer interaction.",
      "Implemented ElevenLabs voice-agent support experiences for conversational assistance.",
    ],
    github: contact.github,
    live: "#contact",
    visual: "automation",
  },
  {
    title: "StartupKart",
    category: "Full Stack",
    description:
      "A goods taxation and price analysis system for GST calculation, historical product-cost evaluation, and recommendation-driven buying decisions.",
    tech: ["ReactJS", "HTML", "CSS", "JavaScript", "Recommendation Engine"],
    highlights: [
      "Calculated GST and evaluated product costs efficiently.",
      "Analyzed 10 years of price data to identify buying trends.",
      "Recommended optimal buying options using historical and live datasets.",
    ],
    github: contact.github,
    live: "#contact",
    visual: "commerce",
  },
  {
    title: "Heart Disease Prediction",
    category: "Machine Learning",
    description:
      "A clinical risk prediction model using machine learning to assess heart disease likelihood from patient health data.",
    tech: ["Machine Learning", "XGBoost", "SMOTE", "Streamlit", "Gradio"],
    highlights: [
      "Achieved 97% sensitivity and 98% specificity using SMOTE and cross-validation.",
      "Built with XGBoost for reliable classification performance.",
      "Deployed through Streamlit/Gradio for real-time risk assessment.",
    ],
    github: contact.github,
    live: "#contact",
    visual: "health",
  },
];
