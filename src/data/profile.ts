// EDIT THIS FILE FIRST. Everything shown on the site comes from here.
// Values in [brackets] are not known yet. Replace them with your real details.

export const profile = {
  name: "Isaac Seth Ihiga",
  shortName: "Isaac",
  monogram: "I",
  headline: "Software Engineering Student | Full Stack & Mobile Developer",
  roles: [
    "Full Stack Developer",
    "Flutter Developer",
    "Python & FastAPI Developer",
    "React Developer",
  ],
  location: "Nairobi, Kenya",
  email: "sethstein02@gmail.com",
  phone: "0114900024",
  whatsappUrl: "https://wa.me/254114900024",
  githubUser: "Seth002-ops",
  githubUrl: "https://github.com/Seth002-ops",
  linkedinUrl: "https://www.linkedin.com/in/isaac-seth-1515102b0",
  portfolioUrl: "https://isaac-seth-ihiga.vercel.app",
  photo: "/images/gallery/hero-3d.webp",
  photoAbout: "/images/isaac-about.webp",
  photoContact: "/images/isaac-contact.webp",
  avatar: "/images/isaac-avatar.webp",
  availability: "Open to software engineering internships and graduate developer roles",
  pitch:
    "I build secure, complete applications. From a Flutter point-of-sale app with M-Pesa STK Push payments to a live React and FastAPI mental health platform with 81 API endpoints, I take ideas from UI to database to deployment.",
  shortBio:
    "Early-career full-stack and mobile developer in Nairobi, Kenya. Computer Science student at Karatina University. I work with Python, JavaScript and Dart and focus on payments, security and real users.",
  summary:
    "Early-career software developer and student who builds complete, deployed applications. Shipped a multi-role mental health platform with React, FastAPI, PostgreSQL and Redis, live on Vercel. Built a Flutter and Firebase point-of-sale app with M-Pesa STK Push payments, Firestore security rules and a scheduled Cloudflare Worker.",
  about: [
    "I am a Computer Science student at Karatina University. I live in Nairobi, Kenya. I learn by building real products, and each of my main projects solves a problem I could see around me: how small shops take M-Pesa payments safely, how people find and book a licensed therapist, and how a mental awareness programme runs bookings and resources.",
    "My work sits at the point where frontend, backend and security meet. In DukaHub I moved payment logic into Cloud Functions so the API key never lives on the phone, wrote Firestore security rules for owner and cashier roles, and added a nightly Cloudflare Worker to reconcile payments with saved sales. In MentalCare Connect I built 81 API endpoints, a Redis rate-limiting and IP-blocking layer, caching with invalidation hooks, WebSocket chat and four AI features through an OpenAI-compatible API.",
    "I care about clear documentation, specific commit messages and honest claims. When something is a simulation or not yet tested live, I say so.",
  ],
  goals: [
    "Software engineering internship or graduate developer role in a team that ships real features.",
    "Deepen TypeScript and Next.js so I match modern full-stack job requirements.",
    "Add automated tests and CI to every main project.",
    "Learn Docker and cloud deployment beyond Vercel, Firebase and Cloudflare.",
  ],
  personality: [
    { title: "Builder", text: "I finish projects end to end: UI, API, data model, security and deployment.", icon: "Hammer" },
    { title: "Security-minded", text: "Rules, rate limits, webhook verification and idempotency keys are part of my normal workflow.", icon: "ShieldCheck" },
    { title: "Clear communicator", text: "I write READMEs, runbooks and commit messages that another developer can follow.", icon: "MessageSquare" },
    { title: "Practical", text: "I design for the real user, like older cashiers who need a simple, large layout.", icon: "Target" },
  ],
  education: {
    degree: "Bachelor of Science in Computer Science",
    university: "Karatina University",
    location: "Kenya",
    startYear: "2024",
    graduation: "2028",
    coursework: "Data Structures and Algorithms, Database Management Systems, Software Engineering, Computer Networks, Artificial Intelligence",
  },
  certificates: [
    {
      title: "C++ Essentials 1",
      issuer: "Cisco Networking Academy",
      issued: "28 Oct 2025",
      status: "Verified",
      badge: "/certificates/cpp-essentials-1.png",
    },
  ],
  timeline: [
    { date: "Nov 2024", title: "GitHub account created", text: "Started publishing code on GitHub.", tag: "Start" },
    { date: "Dec 2026", title: "Smart Traffic & Emergency Corridor System", text: "Built a browser-based four-way intersection simulator with Q-learning, a 40-rule expert system and an emergency green corridor. Private coursework repository.", tag: "Project" },
    { date: "Jun 2026", title: "HousePick", text: "Built a rental marketplace with Express, MongoDB and JWT auth: properties, dashboards and payment records. Code is on the main branch; node_modules was removed.", tag: "Project" },
    { date: "Apr 2026", title: "Smash & Heal", text: "Built a mental awareness booking website with an Express and MongoDB REST API. Also contributed 8 commits to a shared team repository (Anto7304/spaasInnovation): intake form, Intake model and admin intake access.", tag: "Project" },
    { date: "Jul 2026", title: "MentalCare Connect", text: "Started a multi-role mental health platform with React, FastAPI, PostgreSQL and Redis.", tag: "Project" },
    { date: "Oct-Dec 2026", title: "Security, caching and AI", text: "Added a Redis security layer, caching, WebSocket chat, AI chat, mood insights, SOAP notes and therapist matching. Deployed the frontend on Vercel.", tag: "Project" },
    { date: "Nov 2026", title: "DukaHub (ShopPOS)", text: "Started a Flutter and Firebase POS app with M-Pesa STK Push through Cloud Functions and Firestore security rules.", tag: "Project" },
    { date: "Dec 2026", title: "M-Pesa reconciliation and hardening", text: "Added a nightly Cloudflare Worker for payment reconciliation, an adaptive icon and hardened payment error handling.", tag: "Project" },
  ],
} as const;

export const techStack = [
  "Python",
  "JavaScript",
  "Dart",
  "React",
  "FastAPI",
  "Flutter",
  "Firebase",
  "PostgreSQL",
  "Redis",
  "MongoDB",
  "Express",
  "Cloudflare Workers",
  "Docker (learning)",
  "TypeScript (learning)",
];
