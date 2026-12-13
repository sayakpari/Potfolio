/* ============================================================
   SITE CONTENT: edit ONLY this file to update your portfolio.
   Empty "" or [] = that feature is hidden on the site.
   After editing: run  node tools/generate.js  (updates resume.json, vCard, QR)
   then: git add . -> git commit -m "content: ..." -> git push
   ============================================================ */
window.SITE_DATA = {

  site: {
    url: "https://sayakpari.github.io/Potfolio/",   // change once if you move to sayakpari.github.io or a custom domain, then run tools/generate.js
    googleAnalyticsId: "",                          // e.g. "G-XXXXXXX". Empty = no analytics
    formspreeId: "",                                // e.g. "xyzabcd" from formspree.io. Empty = form hidden
    showGithubGraph: false,                         // true only when your GitHub graph shows regular activity
    githubUser: "sayakpari"
  },

  profile: {
    name: "Sayak Pari",
    role: "Software Developer | MERN Stack & AI",
    typing: ["I build full-stack MERN apps", "I write tested, secure APIs", "I'm exploring AI & LLM apps"],
    status: "Available now · Open to work · Immediate joiner · Open to relocate anywhere in India",
    location: "Hyderabad, Telangana, India",
    email: "sayakpari@gmail.com",
    phone: "",                    // optional, only used in the downloadable contact card. Empty = left out
    heroImage: "assets/images/profile-hero.png",
    aboutImage: "assets/images/profile-about.png",
    lookingFor: ["Software Engineer", "Full Stack Developer", "MERN Stack Developer", "Associate Software Engineer", "Graduate Engineer Trainee"],
    highlights: [                 // shown in the 60-second recruiter summary
      "2 completed full-stack MERN projects, 1 AI project in progress",
      "132 automated tests written for Smart Campus",
      "Secure APIs: JWT with refresh tokens, role-based access, rate limiting",
      "Immediate joiner, open to relocate anywhere in India"
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/sayakpari",
      github: "https://github.com/sayakpari",
      medium: "https://medium.com/@sayakpari",
      newsletter: "https://www.linkedin.com/in/sayakpari/recent-activity/newsletter/",
      googleForm: "https://docs.google.com/forms/d/e/1FAIpQLSfJEuTGad5Rw0-e7iHsSFHe_hfEKqaW5e7W0mlk9apxL8stgA/viewform",
      codingProfile: ""
    },
    codingSolved: ""
  },

  resume: { file: "assets/docs/sayak-pari-resume.pdf", downloadName: "Sayak-Pari-Resume.pdf" },

  journey: [
    { when: "2021", title: "Started B.Tech CSBS", text: "Netaji Subhash Engineering College, Kolkata" },
    { when: "2024", title: "First web projects", text: "HTML, CSS and JavaScript apps" },
    { when: "2025", title: "Graduated", text: "B.Tech in Computer Science and Business Systems" },
    { when: "2026", title: "Full-stack MERN", text: "Built JobTrack and Smart Campus" },
    { when: "Now",  title: "AI Invoice Manager", text: "Python, FastAPI, Gemini and RAG", current: true }
  ],

  currentlyLearning: {
    title: "AI Invoice Manager",
    tech: ["FastAPI", "RAG", "Gemini API"],
    progress: 65,
    note: "Backend and AI service done · React frontend in progress"
  },

  skillGroups: [
    { group: "Languages", items: [
      { name: "Java", usedIn: ["DSA practice", "Coding tests"] },
      { name: "JavaScript (ES6+)", usedIn: ["JobTrack", "Smart Campus", "AI Invoice Manager"] },
      { name: "Python", usedIn: ["AI Invoice Manager"], level: "Learning" },
      { name: "C", usedIn: ["College coursework"] },
      { name: "SQL", usedIn: ["DBMS coursework"] } ] },
    { group: "Frontend", items: [
      { name: "React + Vite", usedIn: ["JobTrack", "Smart Campus", "AI Invoice Manager"] },
      { name: "HTML, CSS, Tailwind, Bootstrap", usedIn: ["JobTrack", "This portfolio"] } ] },
    { group: "Backend", items: [
      { name: "Node.js + Express", usedIn: ["JobTrack", "Smart Campus", "AI Invoice Manager"] },
      { name: "REST APIs, JWT, role-based access", usedIn: ["Smart Campus"] },
      { name: "FastAPI", usedIn: ["AI Invoice Manager"], level: "Learning" } ] },
    { group: "Databases", items: [
      { name: "MongoDB + Mongoose + Atlas", usedIn: ["JobTrack", "Smart Campus", "AI Invoice Manager"] },
      { name: "MySQL", usedIn: ["DBMS coursework"] } ] },
    { group: "AI", items: [
      { name: "Gemini API, RAG, OCR", usedIn: ["AI Invoice Manager"], level: "Learning" } ] },
    { group: "Testing & Tools", items: [
      { name: "Jest + Supertest", usedIn: ["JobTrack", "Smart Campus (132 tests)"] },
      { name: "Git, GitHub, GitHub Actions, Postman, JIRA", usedIn: ["All projects"] },
      { name: "Vercel, Render, GitHub Pages", usedIn: ["JobTrack", "This portfolio"] } ] }
  ],
  fundamentals: ["OOP", "Data Structures & Algorithms", "DBMS", "Computer Networks", "Operating Systems"],

  education: [
    { years: "2021–2025", title: "B.Tech in Computer Science and Business Systems (CSBS)", place: "Netaji Subhash Engineering College, Kolkata" },
    { years: "2019–2021", title: "Higher Secondary (Class 12)", place: "Rangamati Kironmoyee High School" },
    { years: "2019", title: "Secondary (Class 10)", place: "Gama Chakai A K Vidyapith" }
  ],

  projects: [
    {
      title: "JobTrack", status: "Completed", tags: ["mern"],
      tech: ["React", "Vite", "Node.js", "Express", "MongoDB Atlas", "Tailwind CSS"],
      summary: "A full-stack MERN application to track and manage job applications.",
      points: [
        "Add, edit and delete job applications",
        "Track status: Applied, Interview, Rejected, Selected",
        "Filters plus a dashboard with status and monthly charts",
        "REST API with request validation, Helmet and rate limiting, covered by automated API tests",
        "Deployed: frontend on Vercel, backend on Render"
      ],
      caseStudy: {
        problem: "Job applications were scattered across emails and spreadsheets.",
        challenge: "Securing a public API with validation and rate limiting.",
        learned: "Writing automated API tests with Jest and Supertest."
      },
      architecture: ["React (Vercel)", "Express API (Render)", "MongoDB Atlas"],
      screenshot: "", live: "",
      github: "https://github.com/sayakpari/JobTrack",
      demoVideo: "", note: ""
    },
    {
      title: "Smart Campus", status: "Completed", tags: ["mern"],
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      summary: "A MERN University Management System with one secure portal for admins, teachers and students.",
      points: [
        "Role-based dashboards and access control",
        "Secure login with JWT, rotating refresh tokens and rate limiting",
        "Departments, courses, enrollment, attendance, exams and results",
        "Announcements, notifications and CSV reports",
        "115 backend + 17 frontend automated tests"
      ],
      caseStudy: {
        problem: "One portal for three roles with very different permissions.",
        challenge: "Rotating refresh tokens safely without logging users out.",
        learned: "Role-based access control and testing at scale (132 tests)."
      },
      architecture: ["React", "Express API (JWT auth)", "MongoDB"],
      screenshot: "", live: "", github: "", demoVideo: "",
      note: "Source code and live demo coming soon."
    },
    {
      title: "AI Invoice Manager", status: "In Progress", tags: ["ai", "mern"],
      tech: ["React", "Node.js", "Express", "MongoDB", "Python", "FastAPI", "Gemini"],
      summary: "An AI-powered invoice platform for Indian small businesses: upload supplier invoices, extract data with AI, check GST and track payments.",
      points: [
        "AI extraction pipeline: Gemini vision, PDF text parsing, OCR fallback",
        "GST arithmetic, GSTIN checks, duplicate detection, payment tracking",
        "Chat assistant that answers questions from invoice data (hybrid RAG)",
        "Backend API and Python AI service built and tested; React frontend in progress"
      ],
      caseStudy: {
        problem: "Small businesses type supplier invoices by hand and miss GST errors.",
        challenge: "Getting reliable data out of messy scanned invoices.",
        learned: "Combining Gemini vision, PDF parsing and OCR with a fallback chain."
      },
      architecture: ["React", "Express API", "MongoDB", "FastAPI + Gemini (AI service)"],
      screenshot: "", live: "", github: "", demoVideo: "",
      note: "Source code coming soon."
    }
  ],

  blogs: [
    {
      date: "March 2026", platform: "Medium", topics: ["AI", "Research Papers"],
      title: "The Paper That Created Modern AI (And Why I'm Starting Here)",
      summary: "Why I am starting my AI learning journey with the research paper behind modern AI.",
      url: "https://medium.com/@sayakpari/the-paper-that-created-modern-ai-and-why-im-starting-here-8f60c0246534"
    }
  ],

  certifications: [],   // ONLY real ones: { name: "", issuer: "", year: "", url: "" }
  recommendations: [],  // ONLY real ones: { quote: "", name: "", role: "", url: "" }
  // Measured 13 Dec 2026: Lighthouse 13.8, mobile, median of 3 runs. Re-check on the live site
  // (https://pagespeed.web.dev) and update, or set back to {} to hide the badges.
  lighthouse: { performance: 90, accessibility: 100, bestPractices: 100, seo: 100 }
};
