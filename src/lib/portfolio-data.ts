export interface Project {
  name: string;
  description: string;
  tech_stack: string[];
  github: string;
  live: string;
}

export interface Achievement {
  title: string;
  details: string;
}

export interface Contact {
  email: string;
  linkedin: string;
  github: string;
  instagram: string;
  twitter: string;
}

export interface Skills {
  frontend: string[];
  backend: string[];
  database: string[];
}

export interface PortfolioData {
  name: string;
  headline: string;
  location: string;
  summary: string;
  skills: Skills;
  projects: Project[];
  achievements: Achievement[];
  contact: Contact;
  copyright: string;
}

export const portfolioData: PortfolioData = {
  "name": "Nanda Kumar M",
  "headline": "Full Stack Web Developer",
  "location": "India",
  "summary": "Full-stack developer specializing in crafting efficient and engaging web applications that deliver value. Passionate about technology, enjoys creating, developing, and adapting to challenges with a tech-savvy, innovative mindset.",
  "skills": {
    "frontend": ["HTML", "CSS", "JavaScript", "React", "Tailwind CSS", "Redux"],
    "backend": ["Node Js", "Express Js"],
    "database": ["SQL", "Postgres SQL"]
  },
  "projects": [
    {
      "name": "Wheels Web, Lead & Disbursement Management System",
      "description": "A web app to manage leads and disbursements efficiently with features like secure authentication, dashboard, data entry, print option, and real-time database tables.",
      "tech_stack": ["Next JS", "Tailwind", "Postgres SQL", "Neon DB"],
      "github": "",
      "live": ""
    },
    {
      "name": "LabSet - Programming Lab Assistant",
      "description": "All-in-one programming lab resource platform with program previews, AI explanations, and code editing for students.",
      "tech_stack": ["React", "Tailwind", "Gemini AI API", "Node"],
      "github": "https://github.com/nknandakumar/labprogramsapp",
      "live": "https://labset.netlify.app/"
    },
    {
      "name": "Creative Abacus Academy (Client Project)",
      "description": "Website for an abacus coaching institution focused on speed, design, and user experience.",
      "tech_stack": ["Next JS", "TypeScript", "Tailwind CSS", "GSAP"],
      "github": "https://github.com/nknandakumar/Creative_Abacus_Academy",
      "live": "https://www.creativeabacusacademy.com/"
    },
    {
      "name": "Happy Bright Kids School (Client Project)",
      "description": "Modern, responsive school website for a client, optimized for speed and ease of use.",
      "tech_stack": ["React", "Tailwind CSS"],
      "github": "https://github.com/nknandakumar/Happy_Bright_Kids_School",
      "live": "https://www.happybrightkids.in/"
    },
    {
      "name": "30 Days, 30 JavaScript Projects",
      "description": "Collection of real-world JavaScript projects to strengthen core JS concepts.",
      "tech_stack": ["JavaScript", "HTML", "CSS"],
      "github": "https://github.com/nknandakumar/30-Days-30-JS-Projects",
      "live": "https://30-days-30-js-projects-ruby.vercel.app/"
    }
  ],
  "achievements": [
    {
      "title": "Secured 3rd Place in Hackathon",
      "details": "Built quizzes, clones, and projects within a limited timeframe at MS Ramaiah College, Bengaluru."
    },
    {
      "title": "Completed Full Stack Web Development Bootcamp",
      "details": "Gained skills in React, Node.js, Express, PostgreSQL."
    }
  ],
  "contact": {
    "email": "nandakumar.m.dev@gmail.com",
    "linkedin": "https://www.linkedin.com/in/nanda-kumar-m-852411339/",
    "github": "https://github.com/nknandakumar",
    "instagram": "https://www.instagram.com/nandakumar__05/",
    "twitter": "https://x.com/NandaKumarM_dev"
  },
  "copyright": "© 2025 Nanda Kumar M. All Rights Reserved."
};
