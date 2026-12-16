// Only skills proven by code in the repositories are listed.
// Level is a self-assessment (1-5) based on how much the code uses the skill.
// "Since" is the year the skill first appears in evidence.

export type Skill = {
  name: string;
  level: number; // 1-5
  since: string;
  evidence: string;
  source: string;
};

export type SkillGroup = {
  id: string;
  label: string;
  blurb: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    label: "Languages",
    blurb: "Languages used in shipped code.",
    skills: [
      { name: "Python", level: 4, since: "2026", evidence: "FastAPI backend: 81 endpoints, 5,740 lines (main.py, models, security and cache services).", source: "mentalcare-connect/backend" },
      { name: "JavaScript", level: 4, since: "2026", evidence: "40+ React components (~16,600 lines), Express API, Cloudflare Worker, vanilla JS frontend.", source: "mentalcare-connect, smash-and-heal-, shoppos/source/mpesa-worker" },
      { name: "Dart", level: 4, since: "2026", evidence: "38 files, ~7,500 lines: POS screens, Riverpod providers, services, models.", source: "shoppos/source/lib" },
      { name: "SQL", level: 3, since: "2026", evidence: "SQLAlchemy 2 models for users, bookings, payments, mood, reviews, AI history and security events.", source: "mentalcare-connect/backend/models.py" },
      { name: "HTML5 & CSS3", level: 3, since: "2026", evidence: "Responsive multi-page site (94 KB HTML, 38 KB CSS) and React stylesheets.", source: "smash-and-heal-, mentalcare-connect" },
    ],
  },
  {
    id: "frontend",
    label: "Frontend",
    blurb: "Web and mobile interfaces.",
    skills: [
      { name: "React 18", level: 4, since: "2026", evidence: "40+ components, role dashboards, admin analytics, routing with React Router 6.", source: "mentalcare-connect/frontend" },
      { name: "React Router", level: 3, since: "2026", evidence: "Route structure, protected role flows and signup routing fixes in commit history.", source: "mentalcare-connect/frontend/src/App.js" },
      { name: "Flutter", level: 4, since: "2026", evidence: "Multi-branch POS UI with large, simple layout for cashiers; 23 screen files.", source: "shoppos/source/lib/screens" },
      { name: "Riverpod", level: 3, since: "2026", evidence: "App state via flutter_riverpod providers.", source: "shoppos/source/lib/providers" },
      { name: "Recharts", level: 3, since: "2026", evidence: "Admin analytics time-series charts and mood insights.", source: "mentalcare-connect/frontend" },
      { name: "Responsive UI", level: 3, since: "2026", evidence: "Mobile and desktop layouts across the static site and React app.", source: "smash-and-heal-, mentalcare-connect" },
      { name: "TypeScript", level: 2, since: "2026 (learning)", evidence: "Used to build this portfolio website only. Not yet used in the main projects.", source: "career/06-portfolio" },
      { name: "Next.js & Tailwind CSS", level: 2, since: "2026 (learning)", evidence: "Used to build this portfolio website only.", source: "career/06-portfolio" },
    ],
  },
  {
    id: "backend",
    label: "Backend",
    blurb: "APIs, real-time and cloud functions.",
    skills: [
      { name: "FastAPI", level: 4, since: "2026", evidence: "81 route handlers, Pydantic schemas, JWT guards, background email sending.", source: "mentalcare-connect/backend/main.py" },
      { name: "Express.js", level: 3, since: "2026", evidence: "REST API with 4 route groups, controllers, middleware, validators and Helmet.", source: "smash-and-heal-/backend" },
      { name: "REST API design", level: 4, since: "2026", evidence: "Domain-grouped endpoints, status codes, validation and role checks across three projects.", source: "mentalcare-connect, smash-and-heal-, shoppos" },
      { name: "Firebase Cloud Functions", level: 4, since: "2026", evidence: "stkPush, stkStatus, fortpesaWebhook and unsavedPayments on Node.js 22.", source: "shoppos/source/functions/index.js" },
      { name: "WebSockets", level: 3, since: "2026", evidence: "Room-based chat manager with JWT check and broadcast.", source: "mentalcare-connect/backend/main.py" },
      { name: "Cloudflare Workers", level: 3, since: "2026", evidence: "Worker with nightly cron trigger that reconciles M-Pesa payments.", source: "shoppos/source/mpesa-worker" },
      { name: "Pydantic", level: 3, since: "2026", evidence: "Request/response schemas for auth, bookings, payments and admin routes.", source: "mentalcare-connect/backend/schemas.py" },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    blurb: "Storage, caching and data modelling.",
    skills: [
      { name: "PostgreSQL", level: 3, since: "2026", evidence: "Production database via psycopg2 and SQLAlchemy 2; SQLite for local development.", source: "mentalcare-connect/backend/database.py" },
      { name: "SQLAlchemy 2", level: 3, since: "2026", evidence: "20+ tables mapped as ORM models with relationships.", source: "mentalcare-connect/backend/models.py" },
      { name: "Cloud Firestore", level: 4, since: "2026", evidence: "Multi-tenant POS data model with per-branch stock and sales.", source: "shoppos/source/lib/services" },
      { name: "Redis", level: 3, since: "2026", evidence: "Cache-aside service with invalidation hooks; rate-limit counters and IP block lists.", source: "mentalcare-connect/backend/cache_service.py, security_service.py" },
      { name: "MongoDB & Mongoose", level: 3, since: "2026", evidence: "User, Booking and Resource models with validation and indexes.", source: "smash-and-heal-/backend/models" },
    ],
  },
  {
    id: "security",
    label: "Security",
    blurb: "A real part of the work, not an add-on.",
    skills: [
      { name: "Firestore security rules", level: 4, since: "2026", evidence: "15 rule blocks: tenant isolation, owner/cashier roles, owner-PIN approvals and function-only payment writes.", source: "shoppos/source/firestore.rules" },
      { name: "Authentication & RBAC", level: 4, since: "2026", evidence: "JWT (python-jose, jsonwebtoken), bcrypt/passlib hashing, role guards on routes and WebSockets.", source: "mentalcare-connect, smash-and-heal-, shoppos" },
      { name: "Rate limiting & IP blocking", level: 3, since: "2026", evidence: "slowapi per-route limits plus a Redis service for request counts, temporary blocks and security events.", source: "mentalcare-connect/backend/security_service.py" },
      { name: "Webhook verification", level: 3, since: "2026", evidence: "Signed Fortpesa webhook with secret check and transaction re-check.", source: "shoppos/source/functions/index.js" },
      { name: "Input sanitization", level: 3, since: "2026", evidence: "bleach on the server, DOMPurify on the client.", source: "mentalcare-connect" },
      { name: "Idempotency", level: 3, since: "2026", evidence: "Idempotency-Key on STK Push plus a 6-state payment model.", source: "shoppos" },
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    blurb: "Where the apps run and how changes ship.",
    skills: [
      { name: "Vercel", level: 3, since: "2026", evidence: "Live MentalCare Connect frontend with cache headers in vercel.json.", source: "mentalcare-connect/vercel.json" },
      { name: "Firebase", level: 4, since: "2026", evidence: "Auth, Firestore, Cloud Functions and deploy scripts in the POS app.", source: "shoppos/source" },
      { name: "Render", level: 2, since: "2026", evidence: "Backend host referenced in the incident runbook; production URL meca-backend.onrender.com.", source: "mentalcare-connect/INCIDENT_RESPONSE.md" },
      { name: "Git & GitHub", level: 4, since: "2024", evidence: "6 repositories (4 public, 1 private, 1 shared team repo), merge history and specific commit messages across all projects.", source: "github.com/Seth002-ops" },
      { name: "GitHub Actions / CI", level: 1, since: "Not yet", evidence: "No CI workflow in any repository yet. On the roadmap.", source: "career/05-branding/CAREER_ROADMAP.md" },
      { name: "Docker", level: 1, since: "Not yet", evidence: "Not used in any repository yet. On the roadmap.", source: "career/05-branding/CAREER_ROADMAP.md" },
    ],
  },
  {
    id: "ai",
    label: "AI Integration",
    blurb: "Using LLM APIs inside product flows.",
    skills: [
      { name: "OpenAI-compatible APIs (Groq)", level: 3, since: "2026", evidence: "Support chat, mood insights, SOAP note drafting and therapist recommendation routes.", source: "mentalcare-connect/backend/main.py" },
      { name: "Prompt & feature design", level: 3, since: "2026", evidence: "Four separate AI flows with history storage and admin toggle.", source: "mentalcare-connect/backend/models.py, components/AiChatSidebar.js" },
    ],
  },
];

export const skillNotes =
  "Levels are self-assessed (1-5) from the amount of real code in the repositories. Only skills with code evidence are listed. No skill is claimed from courses alone.";
