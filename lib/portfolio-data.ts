export const contentGuardrails = [
  "Do not mention visa subclass.",
  "Do not mention PR goals.",
  "Do not mention salary targets.",
  "Do not mention failed units.",
  "Do not mention lack of OpenReels users.",
  "Do not mention inability to market OpenReels.",
  "Do not mention sponsorship.",
  "Do not mention OpenReels userbase.",
  "Do not mention market traction.",
  "Do not mention revenue.",
  "Do not mention scale claims.",
  "Do not invent or exaggerate metrics.",
] as const;

export const projectCategories = [
  "Full-stack",
  "Backend",
  "AI/ML",
  "Infrastructure",
] as const;

export type ProjectCategory = (typeof projectCategories)[number];

export type NavigationItem = {
  label: string;
  href: `#${string}`;
};

export type HeroContent = {
  name: string;
  role: string;
  summary: string;
  availability: string;
  chips: string[];
  actions: {
    label: string;
    href: `#${string}`;
    variant: "primary" | "secondary";
  }[];
};

export type ProjectMetric = {
  label: string;
  value: string;
};

export type ProjectImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Project = {
  title: string;
  subtitle: string;
  description: string;
  category: ProjectCategory;
  featured: boolean;
  highlights: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  metrics?: ProjectMetric[];
  image?: ProjectImage;
};

export type SkillGroup = {
  title: string;
  description: string;
  evidence: string;
  skills: string[];
};

export type ExperienceEntry = {
  title: string;
  organization: string;
  timeframe: string;
  summary: string;
  highlights: string[];
  stack?: string[];
};

export type EducationEntry = {
  institution: string;
  degree: string;
  expectedGraduation: string;
  aiCoreUnits: {
    label: string;
    result: "Distinction / High Distinction";
  }[];
  highlights: string[];
};

export type AboutEvidence = {
  label: string;
  detail: string;
};

export type AboutContent = {
  title: string;
  intro: string;
  paragraphs: string[];
  evidence: AboutEvidence[];
};

export type ContactLink = {
  label: string;
  href: string;
  value: string;
};

export type ContactContent = {
  intro: string;
  links: ContactLink[];
  location: string;
};

export type PortfolioData = {
  navigation: NavigationItem[];
  hero: HeroContent;
  projects: Project[];
  skills: SkillGroup[];
  experience: ExperienceEntry[];
  education: EducationEntry[];
  about: AboutContent;
  contact: ContactContent;
};

export const portfolioData = {
  navigation: [
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "Education", href: "#education" },
    { label: "Contact", href: "#contact" },
  ],
  hero: {
    name: "Mudabbirul Saad",
    role: "Software Developer with hands-on AI/ML experience",
    summary:
      "Software Development student at Swinburne University of Technology, graduating in 2027. I build full-stack applications, backend services, infrastructure, and applied AI/ML projects using Python, Node.js, TypeScript, and modern AI-assisted engineering workflows.",
    availability:
      "Available now for internship and part-time software roles, graduating in 2027, and open to graduate and junior developer opportunities across Australia.",
    chips: [
      "Open to internships & junior roles",
      "Graduating 2027",
      "Melbourne, Australia",
      "Full-stack + AI/ML",
    ],
    actions: [
      { label: "Inspect projects", href: "#projects", variant: "primary" },
      { label: "Contact Mudabbirul", href: "#contact", variant: "secondary" },
    ],
  },
  projects: [
    {
      title: "OpenReels",
      subtitle: "Full-stack microservice video platform",
      description:
        "Production-deployed short-video platform built with Next.js, TypeScript, Express microservices, PostgreSQL, Redis, RabbitMQ, Socket.IO, AWS S3/Rekognition, and Nginx reverse proxy infrastructure.",
      category: "Full-stack",
      featured: true,
      highlights: [
        "Defined service boundaries for user, media, social, notification, moderation, analytics, and admin domains.",
        "Built backend services with asynchronous workflows, realtime events, media storage, and moderation integration.",
        "Deployed the application with Nginx reverse proxy infrastructure.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Express microservices",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Socket.IO",
        "AWS S3/Rekognition",
        "Nginx reverse proxy infrastructure",
      ],
      liveUrl: "https://openreels.app",
      githubUrl: "https://github.com/MudabbirulSaad/xmms",
    },
  ],
  skills: [
    {
      title: "Languages and Web",
      description: "Programming fundamentals and frontend application work.",
      evidence:
        "Used across App Router interfaces, typed React components, and project UI flows.",
      skills: ["TypeScript", "JavaScript", "Python", "React", "Next.js"],
    },
    {
      title: "Backend and Databases",
      description: "Server-side services, persistence, and data access.",
      evidence:
        "Applied through service boundaries, relational data, cache, queues, and API implementation.",
      skills: ["Node.js", "Express", "PostgreSQL", "Redis", "RabbitMQ"],
    },
    {
      title: "AI/ML",
      description: "Applied machine learning coursework and project workflows.",
      evidence:
        "Practiced through coursework involving preprocessing, evaluation, and written reporting.",
      skills: [
        "Python ML workflows",
        "Preprocessing",
        "Model evaluation",
        "Sentiment analysis",
        "Stock prediction",
      ],
    },
    {
      title: "DevOps and Infrastructure",
      description: "Deployment, reverse proxy, and cloud service exposure.",
      evidence:
        "Used for deployed project infrastructure, media services, and reverse proxy setup.",
      skills: ["Nginx", "AWS S3", "AWS Rekognition", "Linux servers"],
    },
    {
      title: "Linux and Automation",
      description: "Practical command-line workflows and repeatable tooling.",
      evidence:
        "Used for local development, deployment support, repository work, and repeatable shell tasks.",
      skills: ["Bash", "Linux", "Git", "Automation scripts"],
    },
    {
      title: "AI-Assisted Engineering",
      description:
        "Spec-driven and test-aware workflow support with manual review.",
      evidence:
        "Used to clarify implementation slices, review changes, and iterate against explicit checks.",
      skills: [
        "Implementation planning",
        "Code review",
        "Refactoring support",
        "Test-aware iteration",
      ],
    },
  ],
  experience: [
    {
      title: "Creator / Full-Stack Developer",
      organization: "OpenReels",
      timeframe: "Project experience",
      summary:
        "Built and deployed a full-stack short-video platform with microservice boundaries, realtime features, cloud media handling, and reverse proxy infrastructure.",
      highlights: [
        "Implemented application, backend service, database, cache, queue, realtime, storage, and moderation integration layers.",
        "Separated user, media, social, notification, moderation, analytics, and admin responsibilities across service domains.",
        "Used production deployment practices while keeping claims focused on software delivery and architecture.",
      ],
      stack: [
        "Next.js",
        "TypeScript",
        "Express",
        "PostgreSQL",
        "Redis",
        "RabbitMQ",
        "Socket.IO",
        "AWS",
        "Nginx",
      ],
    },
    {
      title: "Applied AI Coursework",
      organization: "Swinburne University of Technology",
      timeframe: "Bachelor of Computer Science",
      summary:
        "Completed AI core coursework with Distinction / High Distinction results, covering sentiment analysis, stock prediction, Python ML workflows, preprocessing, evaluation metrics, and reporting.",
      highlights: [
        "Built applied ML workflows using Python, preprocessing, model evaluation, and written reporting.",
        "Completed sentiment analysis and stock prediction coursework.",
        "Earned Distinction / High Distinction results in completed AI core units.",
      ],
      stack: ["Python", "Machine learning", "Data preprocessing", "Evaluation"],
    },
  ],
  education: [
    {
      institution: "Swinburne University of Technology",
      degree: "Bachelor of Computer Science in Software Development",
      expectedGraduation: "2027",
      aiCoreUnits: [
        {
          label: "Applied sentiment analysis coursework",
          result: "Distinction / High Distinction",
        },
        {
          label: "Stock prediction machine learning coursework",
          result: "Distinction / High Distinction",
        },
      ],
      highlights: [
        "Completed AI core units with Distinction / High Distinction results.",
        "Focused on software development with applied AI/ML coursework.",
      ],
    },
  ],
  about: {
    title: "Evidence-Based Engineering Profile",
    intro:
      "Focused on practical software delivery, applied AI/ML, infrastructure exposure, and job-ready engineering habits.",
    paragraphs: [
      "Mudabbirul is a software development student who builds full-stack applications, backend services, and applied AI/ML workflows with a practical focus on software delivery.",
      "OpenReels is his strongest project evidence: a production-deployed microservice video platform covering service boundaries, realtime features, data storage, cloud media handling, moderation integration, and Nginx reverse proxy infrastructure.",
      "His AI/ML experience is grounded in completed coursework and project workflows involving Python, preprocessing, model evaluation, sentiment analysis, stock prediction, and written reporting.",
      "He uses AI-assisted coding as spec-driven, test-aware workflow support. Implementation decisions and code changes remain manually reviewed against the intended behavior before being treated as complete.",
    ],
    evidence: [
      {
        label: "Software development",
        detail:
          "TypeScript, React, Next.js, Node.js, Express, PostgreSQL, Redis, and RabbitMQ across application and backend work.",
      },
      {
        label: "AI/ML practice",
        detail:
          "Python ML workflows with preprocessing, evaluation, sentiment analysis, stock prediction, and reporting evidence.",
      },
      {
        label: "Infrastructure exposure",
        detail:
          "Deployment work involving Linux servers, Nginx reverse proxy setup, AWS S3, and AWS Rekognition integration.",
      },
      {
        label: "Job readiness",
        detail:
          "Available for internship, part-time, graduate, and junior developer roles with project evidence and reviewed engineering habits.",
      },
    ],
  },
  contact: {
    intro:
      "Direct contact links for software development internship, part-time, graduate, and junior opportunities.",
    links: [
      {
        label: "Email Mudabbirul Saad",
        href: "mailto:mudabbirulsaad@gmail.com",
        value: "mudabbirulsaad@gmail.com",
      },
      {
        label: "GitHub profile",
        href: "https://github.com/mudabbirulsaad",
        value: "github.com/mudabbirulsaad",
      },
      {
        label: "LinkedIn profile",
        href: "https://www.linkedin.com/in/mudabbirul-saad-b71a0a211/",
        value: "linkedin.com/in/mudabbirul-saad-b71a0a211",
      },
    ],
    location: "Melbourne, Australia",
  },
} satisfies PortfolioData;
