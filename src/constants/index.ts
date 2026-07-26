import type { Project, ExperienceItem, SkillCategory } from "../types";

export const DEVELOPER_INFO = {
  name: "Obimma Victor Odinakachukwu",
  role: "Full-Stack JavaScript Developer",
  shortBio:
    "I am a junior software engineer passionate about building scalable, high-performance web applications. I specialize in the JavaScript ecosystem across the entire stack, from frontend design to backend APIs and databases. Ready for internships and junior software engineering roles.",
  longBio:
    "I build responsive user interfaces, robust RESTful APIs, and efficient database architectures. Through my internship and academic projects, I've developed a strong foundation in modern software engineering principles, clean code, and collaborative team workflows. I thrive on solving complex technical challenges and translating them into user-friendly digital products.",
  email: "chrisdanvic13@gmail.com",
  phone: "+ (234) 913-732-8807",
  location: "Lagos, NG (Open to Remote)",
  resumeUrl:
    "https://drive.google.com/file/d/1UixOHZRSjxbZD8LQGxA90gVXdxX3JAAd/view?usp=sharing", // Placeholder for resume PDF download link
  socials: {
    github: "https://github.com/Chrisdanvic1",
    linkedin: "https://www.linkedin.com/in/obimma-victor/",
  },
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    title: "Frontend Development",
    skills: [
      { name: "HTML5" },
      { name: "CSS3" },
      { name: "JavaScript (ES6+)" },
      { name: "TypeScript" },
      { name: "React" },
      { name: "Tailwind CSS" },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    skills: [
      { name: "Node.js" },
      { name: "Express.js" },
      { name: "MongoDB" },
      { name: "REST APIs" },
    ],
  },
  {
    id: "tools",
    title: "Tools & Platforms",
    skills: [
      { name: "Git" },
      { name: "GitHub" },
      { name: "Postman" },
      { name: "Vercel" },
      { name: "Render" },
      { name: "Figma" },
      { name: "VS Code" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "todo-api",
    title: "Express Todo API",
    description:
      "A full-stack task management application built with React, Node.js, Express.js, and MongoDB. The application allows users to create, view, update, and delete tasks while communicating with a RESTful backend API using Axios.",
    features: [
      "Full CRUD operations",
      "RESTful API built with Express.js",
      "MongoDB database integration",
      "Axios for frontend-backend communication",
      "Loading spinner during API requests",
      "SweetAlert2 confirmation and success modals",
    ],
    tech: [
      "React",
      "JavaScript",
      "Tailwind CSS",
      "Axios",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    liveLink: "https://todo-api-full.vercel.app/", // Placeholder for live demo
    githubLink: "https://github.com/Chrisdanvic1/Todo-API-Full", // Placeholder for GitHub repo
    imageAlt: "TaskFlow Manager App Interface Screenshot Placeholder",
  },
  {
    id: "blog-app",
    title: "Firebase Blog Application",
    description:
      "A responsive blogging application that allows authenticated users to create, edit, and manage blog posts using Firebase services",
    features: [
      " User authentication",
      "Create, edit, and delete blog posts",
      "Firestore database integration",
      "Cloudinary image uploads",
      "Protected routes",
      "Responsive UI",
    ],
    tech: [
      "JavaScript",
      " Firebase",
      "Authentication",
      " Firestore",
      "Cloudinary",
    ],
    liveLink: "https://blogapp4.netlify.app/",
    githubLink:
      "https://github.com/Chrisdanvic1/Bincom-Assignments/tree/main/blogApp/www",
    imageAlt: "Synthetix AI Assistant Chat UI Screenshot Placeholder",
  },
  {
    id: "auth-system",
    title: "Authentication System",
    description:
      "A secure authentication application demonstrating user registration, login, JWT authentication, protected routes, and session management using Firebase Authentication and Firestore database",
    features: [
      "User registration",
      "Login system",
      "Protected routes",
      "Firebase integration",
      "Firestore database",
    ],
    tech: ["JavaScript", " Firebase", "Authentication", " Firestore"],
    liveLink: "https://auth-app9.netlify.app/",
    githubLink: "https://github.com/Chrisdanvic1/firebase-login",
    imageAlt: "LedgerPulse SaaS Dashboard Screenshot Placeholder",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    id: "decodelabs-internship",
    role: "Full-Stack Developer Intern",
    company: "DecodeLabs",
    location: "Remote / Lagos, NG",
    period: "June 2025 - August 2025",
    descriptionPoints: [
      "Collaborated with senior engineers to implement new core dashboard features in a React and TypeScript codebase, improving data loading speed by 25%.",
      "Designed and implemented RESTful API endpoints using Node.js, Express, and MongoDB, handling secure payment workflows with Stripe webhook integrations.",
      "Wrote comprehensive unit and integration tests using Jest and Supertest, raising test coverage from 68% to 85%.",
      "Participated in daily stand-ups, code reviews, and sprint planning sessions, gaining hands-on experience in agile development methodologies.",
    ],
    techUsed: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
  },
];
