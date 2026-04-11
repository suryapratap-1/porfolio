import { PersonalInfo, SkillGroup, Project, PortfolioData } from '../types';

export const personalInfo: PersonalInfo = {
  name: "Surya Pratap Das",
  title: "Full Stack Engineer & DevOps Architect",
  tagline: "I build systems that scale — from microservices to cloud infrastructure.",
  location: "Bhubaneswar, India",
  email: "suryapratap0765@gmail.com",
  github: "https://github.com/suryapratap-1",
  linkedin: "https://linkedin.com/in/suryapratapdas",
  twitter: "https://x.com/SuryaPratapDas4",
  resumeUrl: "/cv/surya_pratap_das.pdf",
  availableForFreelance: true,
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Backend & APIs",
    icon: "⚙️",
    color: "#FFB8D1",
    skills: [
      "Node.js",
      "Express.js",
      "TypeScript",
      "Python",
      "REST APIs",
      "Microservices",
      "Kafka",
      "Prisma",
    ],
  },
  {
    category: "Databases & Search",
    icon: "🗄️",
    color: "#BFA6FF",
    skills: ["PostgreSQL", "MongoDB", "Redis", "Elasticsearch"],
  },
  {
    category: "AI & Data",
    icon: "🤖",
    color: "#A6D4FF",
    skills: ["OpenAI API", "LangChain", "Vector Databases", "NLP"],
  },
  {
    category: "Frontend",
    icon: "🎨",
    color: "#FFCBA6",
    skills: [
      "React.js",
      "Next.js",
      "Redux Toolkit",
      "TailwindCSS",
      "JavaScript ES6+",
      "HTML5",
      "CSS3",
    ],
  },
  {
    category: "DevOps & Cloud",
    icon: "☁️",
    color: "#A6FFD4",
    skills: [
      "Docker",
      "Kubernetes",
      "AWS (EC2, ECS, S3, RDS, CloudFront, ElasticCache)",
      "Terraform",
      "Ansible",
      "CI/CD",
      "GitHub Actions",
      "Jenkins",
      "Nginx",
    ],
  },
  {
    category: "Testing & Monitoring",
    icon: "📊",
    color: "#FFF0A6",
    skills: ["k6", "Grafana", "Prometheus", "Loki"],
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "AI-Powered Search Platform",
    description:
      "Production-grade semantic search system using LangChain, OpenAI embeddings, and Elasticsearch. Handles 10M+ documents with sub-100ms query latency.",
    tech: [
      "Node.js",
      "LangChain",
      "Elasticsearch",
      "OpenAI API",
      "Redis",
      "Docker",
    ],
    metrics: ["10M+ docs indexed", "<100ms latency", "99.9% uptime"],
    type: "Backend / AI",
    featured: true,
    github: "https://github.com/suryapratap-1",
    live: "#",
  },
  {
    id: 2,
    title: "Microservices E-Commerce Backend",
    description:
      "Event-driven microservices architecture with Kafka message broker, API Gateway, and Kubernetes orchestration. Served 50K+ daily active users.",
    tech: ["Node.js", "Kafka", "Kubernetes", "PostgreSQL", "Redis", "AWS ECS"],
    metrics: ["50K+ DAU", "12 microservices", "Zero-downtime deploys"],
    type: "Architecture / DevOps",
    featured: true,
    github: "https://github.com/suryapratap-1",
    live: "#",
  },
  {
    id: 3,
    title: "Cloud Infrastructure Automation",
    description:
      "Full IaC setup with Terraform and Ansible for multi-region AWS deployment. Includes VPC, load balancing, auto-scaling, and full monitoring stack.",
    tech: ["Terraform", "Ansible", "AWS", "Grafana", "Prometheus", "Loki"],
    metrics: [
      "3 AWS regions",
      "90% infra cost reduction",
      "Full observability",
    ],
    type: "DevOps / Cloud",
    featured: false,
    github: "https://github.com/suryapratap-1",
    live: "#",
  },
  {
    id: 4,
    title: "Real-Time Dashboard SaaS",
    description:
      "Next.js SaaS application with real-time WebSocket data, Redux Toolkit state management, and a Tailwind UI. Includes auth, billing, and multi-tenancy.",
    tech: [
      "Next.js",
      "Redux Toolkit",
      "WebSocket",
      "PostgreSQL",
      "Prisma",
      "TailwindCSS",
    ],
    metrics: ["Real-time updates", "Multi-tenant", "RBAC auth"],
    type: "Frontend / Fullstack",
    featured: false,
    github: "https://github.com/suryapratap-1",
    live: "#",
  },
];

export const portfolioData: PortfolioData = {
  personalInfo,
  skillGroups,
  projects,
  navLinks: [
    { name: 'Home', to: 'hero' },
    { name: 'About', to: 'about' },
    { name: 'Skills', to: 'skills' },
    { name: 'Projects', to: 'projects' },
    { name: 'Contact', to: 'contact' },
  ],
  hero: {
    label: "> FULL STACK ENGINEER",
    ctaPrimary: "View My Work",
    ctaSecondary: "Download CV",
    scrollText: "Scroll",
  },
  about: {
    label: "01. WHO AM I",
    title: "Beyond the Code.",
    paragraphs: [
      "I am a passionate <span class='text-text-primary font-medium'>Full-Stack & DevOps Engineer</span> who loves building scalable, resilient systems that sit at the intersection of AI and cloud infrastructure.",
      "With a deep understanding of modern architecture from <span class='text-accent-primary font-mono bg-accent-primary/10 px-1 py-0.5 rounded'>microservices</span> to <span class='text-accent-secondary font-mono bg-accent-secondary/10 px-1 py-0.5 rounded'>event-driven design</span>, I architect solutions that scale horizontally out-of-the-box and recover gracefully from failures.",
      "My engineering philosophy revolves around <i>automation</i>, <i>observability</i>, and writing code that is straightforward for humans and fast for machines."
    ],
    stats: [
      { value: 3, suffix: "+", label: "Years of Solid Experience" },
      { value: 15, suffix: "+", label: "Production Ships" },
      { value: 10, suffix: "M+", label: "Records Processed Daily" },
      { value: 99, prefix: "", suffix: ".9%", label: "Target Uptime Architected" }
    ]
  },
  skills: {
    label: "02. ARSENAL",
    title: "Tech Stack.",
  },
  projectsInfo: {
    label: "03. PORTFOLIO",
    title: "Selected Work.",
    moreTitle: "More Noteworthy Archives",
  },
  contact: {
    label: "04. REACH OUT",
    title: "Let's build something.",
    availabilityTrue: "I'm currently looking for new opportunities and my inbox is always open. Whether you have a question, a project proposal, or just want to say hi, I'll try my best to get back to you!",
    availabilityFalse: "Although I'm not currently looking for any new opportunities, my inbox is always open. Whether you have a question or just want to say hi, I'll try my best to get back to you!",
  },
  footer: {
    copyright: "Built with React & ❤️",
  }
};
