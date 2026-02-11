export interface Experience {
  company: string;
  role: string;
  duration: string;
  highlights: string[];
}

export interface Education {
  institution: string;
  degree: string;
  year: string;
  coursework?: string[];
}

export interface Project {
  title: string;
  description: string;
  tech: string[];
  github?: string;
  demo?: string;
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface Publication {
  title: string;
  url: string;
  summary?: string;
  year?: string;
}

export interface PortfolioData {
  personal: {
    name: string;
    title: string;
    tagline: string;
    status: string;
    avatar: string;
    resume: string;
  };
  social: {
    linkedin: string;
    github: string;
    leetcode: string;
  };
  about: {
    bio: string;
    highlights: string[];
  };
  experience: Experience[];
  education: Education[];
  publications: Publication[];
  projects: Project[];
  skills: SkillCategory[];
  contact: {
    email: string;
    phone: string;
    location: string;
  };
}

export const portfolioData: PortfolioData = {
  personal: {
    name: "Tej",
    title: "Master's student at San Jose State University",
    tagline: "AI Portfolio",
    status: "Open to Internships",
    avatar: "/avatar.png",
    resume: "/resume.pdf",
  },
  social: {
    linkedin: "https://www.linkedin.com/in/tejkiran-yenugunti/",
    github: "https://github.com/tejkiranyenugunti-spec",
    leetcode: "https://leetcode.com/YOUR_LEETCODE",
  },
  about: {
    bio: "I am currently pursuing my Master's in Software Engineering at San José State University with 2+ years of professional experience building scalable backend systems, APIs, and databases, collaborating with cross-functional teams to deliver reliable and efficient software solutions.\n\nDuring my undergraduate studies, I developed a foundation in applied AI and deep learning, including publishing a research paper titled \"Stratification of Garbage Using Deep Learning,\" where I worked on data preprocessing, model development, and performance evaluation.\n\nIn my graduate coursework, I'm building distributed microservices, working with LLMs, and developing full-stack applications with Python, Java, FastAPI, React, and AWS/Azure. I am seeking Software Engineer Intern opportunities for Summer 2026 across backend systems, and full-stack teams.",
    highlights: [
      "Master's in Software Engineering at San José State University with 2+ years of professional experience",
      "Research: published paper on \"Stratification of Garbage Using Deep Learning\" (data preprocessing, model development, performance evaluation)",
      "Graduate focus: distributed microservices, LLMs, full-stack with Python, Java, FastAPI, React, AWS/Azure",
      "Seeking Software Engineer Intern opportunities for Summer 2026 (backend systems, full-stack teams)",
    ],
  },
  experience: [
    {
      company: "Deloitte",
      role: "Software Engineer",
      duration: "Apr 2025 - Jun 2025",
      highlights: [
        "Built and maintained cloud-native backend microservices using Python and FastAPI, supporting production workloads processing 50K+ requests per day",
        "Built and enhanced event-driven backend workflows using Kafka and Redis, reducing request latency by 40% and increasing throughput by 3x",
        "Developed integrations between modern REST services and legacy IBM mainframe systems, ensuring data consistency across distributed environments",
        "Performed production debugging and root-cause analysis for 100+ incidents using structured logging, dashboards, and AI-assisted diagnostic tools, reducing system downtime by 30%",
        "Instrumented backend services with metrics and logs and built monitoring dashboards using Prometheus and Grafana, reducing MTTR by 25%",
        "Containerized backend services using Docker and automated CI/CD pipelines with Jenkins, reducing operational effort by 60%",
        "Worked closely with cross-functional teams including QA, product, and operations to deploy and support reliable backend systems",
      ],
    },
    {
      company: "Carelon Global Solutions",
      role: "Software Engineer",
      duration: "Jul 2023 - Mar 2025",
      highlights: [
        "Built and developed scalable backend services using Python, FastAPI, Django, and MongoDB supporting enrollment workflows for 1M+ users",
        "Developed high-throughput backend data pipelines processing millions of records daily, leveraging AI-assisted validation tools to improve reliability",
        "Implemented backend validation and reconciliation logic enforcing 100+ business rules with 99.9% accuracy",
        "Built backend aggregation jobs and reporting endpoints feeding internal dashboards monitored via Prometheus and Grafana, improving pipeline issue detection time by 20%",
        "Worked with cross-functional engineering and operations teams to operate and support distributed backend systems, contributing to a 30% reduction in production downtime",
      ],
    },
    {
      company: "Secure Machines",
      role: "Software Engineer Intern",
      duration: "Feb 2023 - May 2023",
      highlights: [
        "Built and developed secure backend-integrated Android applications using Java and Kotlin with AES and SHA-3 encryption",
        "Integrated on-device ML inference using TensorFlow Lite, reducing security threats by 60%",
        "Developed secure REST API integrations, improving application responsiveness by 40%",
      ],
    },
  ],
  education: [
    {
      institution: "San Jose State University",
      degree: "Master of Science in Software Engineering",
      year: "Aug 2025 - May 2027",
      coursework: ["Distributed Systems", "Systems Software Engineering", "Data Mining"],
    },
    {
      institution: "New Horizon College of Engineering",
      degree: "Bachelor of Engineering in Computer Science",
      year: "Jul 2019 - May 2023",
    },
  ],
  projects: [
    {
      title: "Campus Marketplace",
      description: "Full-stack app with Next.js, FastAPI, PostgreSQL, Azure deployment. Features NLP-powered search, real-time chat, admin dashboards. Team Visionary Coders.",
      tech: ["Next.js", "FastAPI", "PostgreSQL", "Azure", "NLP"],
      github: "https://github.com/tejkiranyenugunti-spec/campus-marketplace",
      demo: "https://campus-marketplace-demo.vercel.app",
    },
    {
      title: "Distributed Multi-Service Communication System",
      description: "Built for CMPE 273 with proper failure handling and logging.",
      tech: ["Python", "Distributed Systems", "Microservices"],
      github: "https://github.com/tejkiranyenugunti-spec/distributed-system",
    },
    {
      title: "Network Topology Analysis",
      description: "TCP vs UDP performance analysis using GNS3.",
      tech: ["GNS3", "Network Analysis", "TCP", "UDP"],
      github: "https://github.com/tejkiranyenugunti-spec/network-topology",
    },
    {
      title: "Credit Card Validation System",
      description: "Implements Factory Method, Chain of Responsibility, and Strategy design patterns.",
      tech: ["Java", "Design Patterns"],
      github: "https://github.com/tejkiranyenugunti-spec/credit-card-validation",
    },
    {
      title: "Garbage Stratification Using Deep Learning",
      description: "Published research project using computer vision for waste classification.",
      tech: ["Python", "Deep Learning", "Computer Vision", "TensorFlow"],
      github: "https://github.com/tejkiranyenugunti-spec/garbage-stratification",
    },
  ],
  skills: [
    {
      category: "Languages",
      skills: ["Python", "Java", "JavaScript", "TypeScript", "SQL", "Go", "C++"],
    },
    {
      category: "Web Frameworks",
      skills: ["FastAPI", "Django", "Spring Boot", "REST APIs", "GraphQL"],
    },
    {
      category: "Cloud & DevOps",
      skills: ["AWS (EC2, S3, Lambda)", "Azure", "Docker", "Kubernetes", "CI/CD", "Jenkins", "Git", "Prometheus"],
    },
    {
      category: "Data Systems",
      skills: ["PostgreSQL", "MongoDB", "Redis", "Kafka"],
    },
    {
      category: "Applied ML",
      skills: ["TensorFlow", "NLP", "LLMs", "NumPy", "Pandas", "MLflow", "Transformers", "RAG"],
    },
  ],
  publications: [
    {
      title: "Stratification of Garbage Using Deep Learning",
      url: "https://www.google.com/search?q=stratification+of+garbage+using+deep+learning",
      summary: "Research on data preprocessing, model development, and performance evaluation for garbage classification using deep learning.",
      year: "2024",
    },
  ],
  contact: {
    email: "tejkiran.yenugunti@gmail.com",
    phone: "+14085815806",
    location: "San Jose, California",
  },
};
