export const personalInfo = {
  name: "Bhanu Agrawal",
  tagline: "Full Stack Software Engineer • React.js / Node.js / Java • Cloud & APIs",
  location: "Jaipur, Rajasthan, India",
  phone: "+91-9462354141",
  email: "bhanuagrawal25641@gmail.com",
  socials: {
    linkedin: "https://linkedin.com/in/bhanuagrawal41",
    github: "https://github.com/Bhanuagrawal41",
    leetcode: "https://leetcode.com/u/Bhanuagrawal"
  },
  status: "🟢 Open for Full Stack & Software Engineering Roles | Class of 2027",
  objective: "Pre-final year B.Tech CSE student (Class of 2027) with strong foundations in Data Structures & Algorithms, OOP, Operating Systems, Computer Networks, and DBMS. Proven track record of owning full-stack web applications end-to-end – frontend, backend, APIs, databases, and cloud deployment – using React.js, Node.js, Express.js, MongoDB, and Java, with hands-on use of AI-assisted development tools to improve productivity. Solved 150+ DSA problems on LeetCode. Seeking a Full Stack Software Engineer role to own real product features and solve business problems through technology."
};

export const education = {
  institution: "JECRC University",
  degree: "Bachelor of Technology in Computer Science & Engineering",
  period: "Aug 2023 – May 2027",
  gpa: "7.5 / 10",
  location: "Jaipur, Rajasthan"
};

export const skills = {
  fullStack: ["React.js", "Node.js", "Express.js", "REST APIs", "Application Architecture", "Flask", ".NET (Familiar)"],
  databases: ["MongoDB", "MySQL (Relational Databases)", "Data Modeling"],
  cloudTools: ["Google Cloud Platform (GCP)", "Cloud Functions", "Git", "GitHub", "Postman", "Debugging"],
  languages: ["Java", "JavaScript", "SQL", "Python", "C++", "C"],
  coreCS: ["Data Structures & Algorithms", "Object-Oriented Programming", "Complexity Analysis", "DBMS", "Operating Systems", "Computer Networks", "Distributed Systems", "Software Engineering"],
  appliedAI: ["Groq LLaMA APIs", "PyTorch", "CNNs", "TinyLlama", "OpenAI Whisper", "Hugging Face", "AI-Assisted Dev"]
};

export const experience = [
  {
    id: "sih-hackathon",
    title: "Software Developer",
    company: "Smart India Hackathon (SIH)",
    period: "Aug 2024 – Dec 2024",
    location: "National Hackathon",
    type: "Hackathon Project",
    highlights: [
      "Built and owned a scalable, multi-tiered MERN application end-to-end – frontend, backend, REST APIs, and deployment on Google Cloud Platform (GCP) – integrating a CNN-based crop disease detection service.",
      "Collaborated with frontend, backend, and AI teams to design, develop, debug, and integrate application modules under ambiguous, fast-changing hackathon requirements.",
      "Applied core software engineering principles, REST APIs, Git-based version control, and structured debugging to deliver a production-ready solution."
    ]
  },
  {
    id: "deloitte-virtual",
    title: "Software Engineering Virtual Experience Program",
    company: "Deloitte Australia Technology Virtual Internship – Forage",
    period: "Jan 2025 – Mar 2025",
    location: "Remote",
    type: "Virtual Internship",
    highlights: [
      "Developed Python scripts to transform and unify IIoT telemetry data from multiple JSON formats into a standardized schema.",
      "Implemented data conversion functions to normalize device metadata, hierarchical location data, operational status, and temperature readings.",
      "Converted ISO 8601 timestamps into Unix epoch milliseconds for consistent cross-format telemetry processing.",
      "Validated all transformations using Python's unittest framework, achieving a 100% pass rate across automated test cases.",
      "Applied JSON parsing, dictionary/data manipulation, and automated testing to solve a real-world-style data integration problem."
    ]
  }
];

export const projects = [
  {
    id: "studysync",
    title: "StudySync – Intelligent Study Planner",
    subtitle: "AI-Powered Personalized Study Plan Generator",
    category: "AI & Full-Stack",
    tags: ["Java", "React.js", "Node.js", "Express.js", "MongoDB", "Groq API", "LLaMA"],
    featured: true,
    hasInteractiveDemo: true,
    github: "https://github.com/Bhanuagrawal41",
    liveDemo: "#",
    date: "2024",
    imageAccent: "linear-gradient(135deg, rgba(108,92,231,0.4), rgba(0,206,201,0.2))",
    summary: "Full-stack intelligent planner powered by Groq LLaMA APIs to generate personalized study schedules and task management workflows.",
    highlights: [
      "Owned the full stack end-to-end – built React.js frontend, Node.js/Express.js backend, and MongoDB data layer, shipped live.",
      "Integrated Groq LLaMA APIs to generate personalized study plans, applying AI-assisted development practices to accelerate delivery.",
      "Developed REST APIs for study generation and task management.",
      "Optimized backend communication and database interactions for responsive user experience."
    ]
  },
  {
    id: "farmers-assistant",
    title: "AI-Powered Farmer's Assistant",
    subtitle: "Smart Agriculture Platform for Crop Disease Diagnosis",
    category: "MERN & AI/ML",
    tags: ["Java", "Python", "React.js", "Node.js", "Express.js", "MongoDB", "Flask", "PyTorch", "GCP"],
    featured: true,
    hasInteractiveDemo: false,
    github: "https://github.com/Bhanuagrawal41",
    liveDemo: "#",
    date: "2024",
    imageAccent: "linear-gradient(135deg, rgba(0,206,201,0.4), rgba(108,92,231,0.2))",
    summary: "Smart agriculture platform integrated with pre-trained CNN crop disease prediction, voice assistance, and GCP cloud deployment.",
    highlights: [
      "Built and deployed a MERN-based smart agriculture platform end-to-end, from frontend UI to backend services to GCP deployment.",
      "Built REST APIs integrating a pre-trained CNN-based disease prediction service, voice assistance, and market price services.",
      "Reduced crop diagnosis time from days to under 30 seconds."
    ]
  },
  {
    id: "sih-crop-platform",
    title: "SIH Smart Agriculture Pipeline",
    subtitle: "Scalable GCP Cloud Infrastructure & MERN Services",
    category: "Cloud & Systems",
    tags: ["MERN Stack", "GCP", "REST APIs", "CNN Microservice", "Git Workflow"],
    featured: false,
    hasInteractiveDemo: false,
    github: "https://github.com/Bhanuagrawal41",
    liveDemo: "#",
    date: "2024",
    imageAccent: "linear-gradient(135deg, rgba(255,118,117,0.3), rgba(108,92,231,0.2))",
    summary: "Production-grade MERN architecture created for Smart India Hackathon featuring GCP microservice integration.",
    highlights: [
      "Architected multi-tier backend REST endpoints handling disease telemetry and user inputs.",
      "Deployed to Google Cloud Platform with CI/CD delivery pipelines.",
      "Delivered production-ready code under tight hackathon timelines."
    ]
  },
  {
    id: "deloitte-iiot",
    title: "IIoT Telemetry Normalization Engine",
    subtitle: "Automated Data Ingestion & Schema Unification",
    category: "Backend & Systems",
    tags: ["Python", "unittest", "JSON Schemas", "IIoT Telemetry", "ISO 8601"],
    featured: false,
    hasInteractiveDemo: false,
    github: "https://github.com/Bhanuagrawal41",
    liveDemo: "#",
    date: "2025",
    imageAccent: "linear-gradient(135deg, rgba(9,132,227,0.4), rgba(0,206,201,0.2))",
    summary: "Deloitte virtual engineering task for normalizing heterogeneous industrial IoT data with 100% automated test suite pass rate.",
    highlights: [
      "Transformed complex nested telemetry JSON objects into standardized data contracts.",
      "Converted ISO 8601 timestamps into Unix epoch milliseconds.",
      "Verified with Python unittest suite achieving 100% test coverage."
    ]
  }
];

export const achievements = [
  {
    title: "LeetCode 150+ DSA Solved",
    subtitle: "Arrays, Trees, Graphs, DP, Greedy Algorithms",
    badge: "50 Days Badge & July Daily Challenge Badge",
    icon: "Code2",
    stats: "150+ Problems"
  },
  {
    title: "Google Cloud Engineering Certificate",
    subtitle: "Google Cloud Skills Boost",
    period: "Oct 2025",
    icon: "Cloud",
    stats: "Verified Cert"
  },
  {
    title: "Google Cloud Computing Foundations",
    subtitle: "Google Cloud Skills Boost",
    period: "Mar 2024",
    icon: "Award",
    stats: "Foundations"
  },
  {
    title: "Deloitte Software Engineering Experience",
    subtitle: "Forage Virtual Internship",
    period: "Mar 2025",
    icon: "CheckCircle2",
    stats: "100% Tests Passed"
  }
];

export const leetCodeStats = {
  solvedTotal: 154,
  easy: 68,
  medium: 74,
  hard: 12,
  badges: ["50 Days Badge", "July Daily Coding Challenge", "100+ Solved"],
  topTopics: ["Arrays & Strings", "Trees & Graphs", "Dynamic Programming", "Greedy & Two Pointers"]
};
