/* ============================================================
   SITE CONTENT: edit ONLY this file to update your portfolio.
   Empty "" or [] or false = that feature is hidden on the site.
   After editing: run  node tools/generate.js  (updates resume.json, vCard, QR)
   then: git add . -> git commit -m "content: ..." -> git push
   ============================================================ */
window.SITE_DATA = {

  site: {
    url: "https://sayakpari.github.io/Potfolio/",   // change if you move to sayakpari.github.io or a custom domain, then run tools/generate.js
    googleAnalyticsId: "",       // e.g. "G-XXXXXXX". Empty = no analytics
    formspreeId: "",             // from formspree.io. Empty = on-page form hidden
    showGithubGraph: false,      // FEATURE: GitHub activity graph. true when your graph shows regular activity
    githubUser: "sayakpari"
  },

  profile: {
    name: "Sayak Pari",
    role: "Software Developer | MERN Stack & AI",
    typing: ["I build full-stack MERN apps", "I write tested, secure APIs", "I'm exploring AI & LLM apps"],
    status: "Available now · Open to work · Immediate joiner · Open to relocate anywhere in India",
    location: "Hyderabad, Telangana, India",
    email: "sayakpari@gmail.com",
    phone: "",                   // optional, only for the downloadable contact card
    heroImage: "assets/images/profile-hero.png",
    aboutImage: "assets/images/profile-about.png",
    lookingFor: ["Software Engineer", "Full Stack Developer", "MERN Stack Developer", "Associate Software Engineer", "Graduate Engineer Trainee"],
    highlights: [
      "4 completed full-stack projects, 2 AI projects in progress",
      "750+ automated tests across Nestville, Smart Campus and AI Invoice Management",
      "Secure APIs: JWT with refresh tokens, role-based access, rate limiting",
      "Immediate joiner, open to relocate anywhere in India"
    ],
    links: {
      linkedin: "https://www.linkedin.com/in/sayakpari",
      github: "https://github.com/sayakpari",
      medium: "https://medium.com/@sayakpari",
      newsletter: "https://www.linkedin.com/in/sayakpari/recent-activity/newsletter/",
      googleForm: "https://docs.google.com/forms/d/e/1FAIpQLSfJEuTGad5Rw0-e7iHsSFHe_hfEKqaW5e7W0mlk9apxL8stgA/viewform",
      codingProfile: ""          // FEATURE: coding profile. e.g. "https://leetcode.com/u/sayakpari/"
    },
    codingSolved: ""             // FEATURE: coding profile. e.g. "250"
  },

  resume: { file: "assets/docs/sayak-pari-resume.pdf", downloadName: "Sayak-Pari-Resume.pdf" },

  journey: [
    { when: "2021", title: "Started B.Tech CSBS", text: "Netaji Subhash Engineering College, Kolkata" },
    { when: "2024", title: "First web projects", text: "HTML, CSS and JavaScript apps" },
    { when: "2025", title: "Graduated", text: "B.Tech in Computer Science and Business Systems" },
    { when: "2026", title: "Full-stack MERN", text: "Built JobTrack, Smart Campus and AI Invoice Management, rebuilt Nestville" },
    { when: "Now",  title: "AI projects", text: "Building PR Sentinel and SkillMatch AI with Python and FastAPI", current: true }
  ],

  // SKILLS: one row per group. learning: true = small yellow "Learning" tag.
  skillGroups: [
    { group: "Languages", items: [
      {name:"Java"}, {name:"JavaScript"}, {name:"TypeScript"}, {name:"Python", learning:true}, {name:"C"}, {name:"SQL"} ] },
    { group: "Frontend", items: [
      {name:"React"}, {name:"Vite"}, {name:"HTML/CSS"}, {name:"Tailwind"}, {name:"Bootstrap"} ] },
    { group: "Backend & databases", items: [
      {name:"Node.js"}, {name:"Express"}, {name:"REST APIs"}, {name:"JWT"}, {name:"MongoDB"}, {name:"MySQL"}, {name:"FastAPI", learning:true} ] },
    { group: "AI, testing & tools", items: [
      {name:"Gemini API", learning:true}, {name:"RAG"}, {name:"LangGraph", learning:true}, {name:"Jest"}, {name:"Playwright"}, {name:"Git"}, {name:"GitHub Actions"}, {name:"Vercel"}, {name:"Render"} ] }
  ],
  fundamentals: ["OOP", "DSA", "DBMS", "Computer Networks", "Operating Systems"],

  education: [
    { years: "2021–2025", title: "B.Tech in Computer Science and Business Systems (CSBS)", place: "Netaji Subhash Engineering College, Kolkata" },
    { years: "2019–2021", title: "Higher Secondary (Class 12)", place: "Rangamati Kironmoyee High School" },
    { years: "2019", title: "Secondary (Class 10)", place: "Gama Chakai A K Vidyapith" }
  ],

  currentlyLearning: {
    title: "PR Sentinel",
    tech: ["Python", "FastAPI", "LangGraph"],
    progress: "",
    note: "Works with sample AI data today · Live demo and accuracy results are next"
  },

  // PROJECTS. tags: "mern" and/or "ai" (filter buttons).
  // label = small grey text under the title (optional).
  // FEATURES: architecture = diagram on the card; demoVideo = "Watch demo" button; screenshot, live, github = shown when set.
  projects: [
    {
      title: "Nestville", label: "Final-year project", status: "Completed", tags: ["mern"],
      tech: ["React", "TypeScript", "Node.js", "Express", "MongoDB", "Tailwind CSS"],
      summary: "A broker-free accommodation finder: students and working professionals find a mess, PG or flat near their college or office, compare the real monthly cost and sign a digital agreement.",
      points: [
        "Search by distance, all-in monthly cost, food, safety and amenities, in list and map views",
        "Listing pages with cost breakdown, commute estimate and 360° room views",
        "Owner listing wizard, enquiries, digital agreements with PDF, and an admin approval panel",
        "Rotating refresh tokens, rate limiting and input validation shared by web app and API",
        "130+ automated tests plus Playwright end-to-end and accessibility checks in GitHub Actions"
      ],
      caseStudy: {
        problem: "Students struggle to find rooms near college without brokers or hidden costs.",
        challenge: "Stopping two tenants from booking the same last bed, solved with an atomic update at the final signature.",
        learned: "Geospatial search in MongoDB and sharing one set of validation rules across a TypeScript monorepo."
      },
      architecture: ["React + TypeScript", "Express API (Render)", "MongoDB Atlas"],
      screenshot: "assets/images/projects/nestville.webp", live: "https://nestville-ruby.vercel.app",
      github: "https://github.com/sayakpari/Nestville",
      demoVideo: "", note: "Final-year team project, later rebuilt by me as a full-stack app."
    },
    {
      title: "AI Invoice Management", status: "Completed", tags: ["ai", "mern"],
      tech: ["React", "Vite", "Tailwind CSS", "Node.js", "Express", "MongoDB", "Python", "FastAPI", "Gemini"],
      summary: "An AI-powered platform for Indian small businesses: upload supplier invoices, extract the data with AI, check GST and track payments.",
      points: [
        "Gemini reads PDF and photo invoices, with a review screen to correct and verify every field",
        "Checks GST arithmetic, CGST/SGST vs IGST and GSTIN format, and warns about duplicate bills",
        "Dashboard with monthly GST, outstanding and overdue amounts, payment tracking and Excel export",
        "AI assistant answers questions about invoices using exact figures from the database",
        "455 automated tests across the API, AI service and frontend, run on GitHub Actions"
      ],
      caseStudy: {
        problem: "Small businesses type supplier invoices by hand and miss GST errors.",
        challenge: "Making AI output safe for money: every reading goes through GST checks and human review.",
        learned: "Connecting a Node.js API to a Python AI service, and taking figures from the database instead of the language model."
      },
      architecture: ["React", "Express API", "MongoDB", "FastAPI + Gemini (AI service)"],
      screenshot: "assets/images/projects/ai-invoice-management.webp", live: "https://ai-invoice-management-six.vercel.app", github: "https://github.com/sayakpari/ai-invoice-management", demoVideo: "",
      note: "Click Try the demo to explore with sample data."
    },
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
      screenshot: "assets/images/projects/jobtrack.webp", live: "https://jobtrack-nine-iota.vercel.app",
      github: "https://github.com/sayakpari/JobTrack",
      demoVideo: "", note: ""
    },
    {
      title: "PR Sentinel", status: "In Progress", tags: ["ai", "python"],
      tech: ["Python", "FastAPI", "LangGraph", "SQLite", "Docker"],
      summary: "An AI code reviewer for Python pull requests on GitHub. It checks every AI finding against the real code change before showing it.",
      points: [
        "Finds bugs and security problems in GitHub pull requests",
        "Rejects an AI finding if the code it quotes is not in the real change",
        "Optional security and bug agents that run in parallel with LangGraph",
        "Daily spending limit checked before any AI call",
        "287 automated tests, with CI on GitHub Actions"
      ],
      caseStudy: {
        problem: "AI code reviewers sometimes invent files, code or line numbers.",
        challenge: "Proving that each AI finding points to real code.",
        learned: "Checking AI output with normal code instead of trusting it."
      },
      architecture: ["GitHub API", "FastAPI", "AI reviewer", "Validator", "SQLite"],
      screenshot: "", live: "", github: "https://github.com/sayakpari/pr-sentinel", demoVideo: "",
      note: "Works with sample AI data today. Live demo and accuracy results are next."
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
        "200+ automated tests"
      ],
      caseStudy: {
        problem: "One portal for three roles with very different permissions.",
        challenge: "Rotating refresh tokens safely without logging users out.",
        learned: "Role-based access control and testing at scale (200+ tests)."
      },
      architecture: ["React", "Express API (JWT auth)", "MongoDB"],
      screenshot: "assets/images/projects/smart-campus.webp", live: "https://smart-campus-kappa-lemon.vercel.app", github: "https://github.com/sayakpari/smart-campus", demoVideo: "",
      note: "Demo teacher and student logins are on the sign-in page."
    },
    {
      title: "SkillMatch AI", status: "In Progress", tags: ["ai"],
      tech: ["React", "Tailwind CSS", "Python", "FastAPI", "MongoDB"],
      summary: "A resume-to-job matching platform designed to explain every result: matched skills, gaps and what to learn next.",
      points: [
        "Built so far: accounts, sessions, protected pages and the app shell",
        "Argon2id password hashing and single-use rotating refresh tokens that detect replay",
        "Rate limits per IP and per account, and a start-up check that refuses unsafe settings",
        "110 automated tests passing",
        "Planned next: resume parsing, job description analysis and the matching engine"
      ],
      caseStudy: {
        problem: "Applicants rarely learn why their resume does or does not fit a job.",
        challenge: "Keeping sign-in safe when two browser tabs renew the session at once.",
        learned: "Designing secure authentication in Python with FastAPI."
      },
      architecture: ["React", "FastAPI", "MongoDB"],
      screenshot: "", live: "", github: "", demoVideo: "",
      note: "Early stage: the foundation is built and the matching features are planned."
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

  certifications: [],   // FEATURE: certifications. ONLY real ones: { name: "", issuer: "", year: "", url: "" }
  recommendations: [],  // ONLY real ones: { quote: "", name: "", role: "", url: "" }
  lighthouse: {}        // ONLY from a real run: { performance: 95, accessibility: 100, bestPractices: 100, seo: 100 }
};
