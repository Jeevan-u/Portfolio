import emoji from "react-easy-emoji";
import {
  EducationType,
  ExperienceType,
  FeedbackType,
  ProjectType,
  SkillsSectionType,
  SkillBarsType,
  SEODataType,
  SocialLinksType,
  GreetingsType,
} from "./types/sections";

export const greetings: GreetingsType = {
  name: "Jeevan K L",
  title: "Hi, I'm Jeevan K L",
  description:
    "I'm a B.Tech Computer Science (AI/ML) student who builds practical software with AI at the core. I work on retrieval-augmented generation pipelines, deep learning models, backend microservices, and full-stack web applications using Python, Java, React, and modern ML tools. I'm looking for AI/ML and software engineering internships where I can build reliable, production-ready products.",
  resumeLink: "https://jeevan-u.github.io/portfolio/resume.html",
};

export const openSource = {
  githubUserName: "Jeevan-u",
};

export const contact = {};

export const socialLinks: SocialLinksType = {
  email: "mailto:kljeevan5@gmail.com",
  linkedin: "https://www.linkedin.com/in/jeevan-k-l-888537317/",
  github: "https://github.com/Jeevan-u",
  // instagram: "",
  // facebook: '',
  // twitter: '',
};

export const skillsSection: SkillsSectionType = {
  title: "What I do",
  subTitle: "AI/ML STUDENT BUILDING USEFUL SOFTWARE WITH CODE, CURIOSITY & DATA",
  data: [
    {
      title: "AI / ML & Full Stack Development",
      lottieAnimationFile: "/lottie/skills/fullstack.json",
      skills: [
        emoji("⚡ Building RAG systems with semantic search, vector embeddings, and citation-aware answers"),
        emoji("⚡ Training and evaluating deep learning models with PyTorch, TensorFlow, and Keras"),
        emoji("⚡ Developing backend microservices and REST APIs with Java Spring Boot and Python"),
        emoji("⚡ Building responsive web applications with React, JavaScript, HTML, and CSS"),
      ],
      softwareSkills: [
        { skillName: "Python", iconifyTag: "logos:python" },
        { skillName: "Java", iconifyTag: "logos:java" },
        { skillName: "JavaScript", iconifyTag: "logos:javascript" },
        { skillName: "React", iconifyTag: "vscode-icons:file-type-reactjs" },
        { skillName: "PyTorch", iconifyTag: "logos:pytorch-icon" },
        { skillName: "TensorFlow", iconifyTag: "logos:tensorflow" },
        { skillName: "SQL", iconifyTag: "vscode-icons:file-type-sql" },
        { skillName: "GitHub", iconifyTag: "akar-icons:github-fill" },
        { skillName: "Docker", iconifyTag: "logos:docker-icon" },
      ],
    },
  ],
};

export const SkillBars: SkillBarsType[] = [
  { Stack: "AI / Machine Learning", progressPercentage: "85" },
  { Stack: "Backend Development", progressPercentage: "80" },
  { Stack: "Frontend Development", progressPercentage: "75" },
  { Stack: "Programming Fundamentals", progressPercentage: "90" },
];

export const educationInfo: EducationType[] = [
  {
    schoolName: "Rai Technology University",
    subHeader: "B.Tech in Computer Science & Engineering (AI & ML)",
    duration: "Expected Graduation: May 2028",
    desc: "Bengaluru, Karnataka, India.",
    grade: "",
    descBullets: [
      "Specialization in Artificial Intelligence and Machine Learning",
      "Sports & Event Coordinator; Media Team Coordinator for technical symposiums",
    ],
  },
];

export const experience: ExperienceType[] = [
  {
    role: "Sports & Event Coordinator",
    company: "Rai Technology University",
    companyLogo: "/img/icons/common/github.svg",
    date: "University Activities",
    desc: "Coordinated planning and execution for university-wide athletic activities, working with teams to manage schedules and event logistics.",
  },
  {
    role: "Media Team Coordinator",
    company: "Rai Technology University",
    companyLogo: "/img/icons/common/github.svg",
    date: "University Activities",
    desc: "Managed event photography and videography logistics for university technical symposiums and campus events.",
  },
];

export const projects: ProjectType[] = [
  {
    name: "DocPilot",
    desc: "An end-to-end RAG document intelligence system for semantic question-answering across PDF, Markdown, and text documents. Built with token-aware chunking, normalized vector embeddings, cosine-similarity retrieval, and citation-aware answer generation.",
    github: "https://github.com/Jeevan-u/docpilot",
  },
  {
    name: "Automatic License Plate Recognition",
    desc: "A computer vision pipeline that localizes and extracts vehicle license plates under variable lighting conditions using adaptive thresholding, edge detection, and contour detection.",
    github: "https://github.com/Jeevan-u/license-plate-recognition",
  },
  {
    name: "Handwritten Digit Classifier",
    desc: "A neural network trained on the MNIST dataset with TensorFlow/Keras, evaluated through loss/accuracy trends and systematic hyperparameter experiments.",
    github: "https://github.com/Jeevan-u/DEEP-LEARNING-ASSIGNMENT-",
  },
  {
    name: "Java Microservices Backend",
    desc: "Scalable RESTful microservices built with Java Spring Boot, implementing structured data transport, endpoint handling, and SQL-backed persistence.",
  },
];

export const feedbacks: FeedbackType[] = [];

export const seoData: SEODataType = {
  title: "Jeevan K L | AI/ML & Software Developer",
  description:
    "B.Tech CSE (AI/ML) student building RAG systems, deep learning models, backend microservices, and full-stack web applications. Open to AI/ML and software engineering internships.",
  author: "Jeevan K L",
  image: "https://jeevan-u.github.io/portfolio/img/jeevan.jpg",
  url: "https://jeevan-u.github.io/portfolio/",
  keywords: [
    "Jeevan K L",
    "Jeevan KL",
    "Jeevan-u",
    "AI ML Developer",
    "Software Developer Portfolio",
    "RAG",
    "PyTorch",
    "TensorFlow",
    "Spring Boot",
    "React",
    "Bengaluru",
  ],
};
