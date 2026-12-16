export type Project = {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  categories: string[];
  tech: string[];
  featured: boolean;
  status: string;
  repoUrl?: string;
  demoUrl?: string;
  note?: string;
  overview: string;
  problem: string;
  solution: string[];
  architecture: string[];
  challenges: string[];
  screenshots: string[];
  lessons: string[];
  impact: string[];
  future: string[];
  highlights: { label: string; value: string }[];
  accent: string;
};

export const projects: Project[] = [
  {
    id: "dukahub",
    title: "DukaHub (ShopPOS)",
    subtitle: "Point-of-Sale and Stock Management App for Retail Shops",
    period: "Nov 2026 - Present",
    categories: ["Mobile", "Backend Systems", "Cloud", "APIs", "Security", "Database"],
    tech: ["Flutter", "Dart", "Riverpod", "Firebase Auth", "Cloud Firestore", "Cloud Functions", "Cloudflare Workers", "M-Pesa (Fortpesa)"],
    featured: true,
    status: "Built and tested locally; Fortpesa live-payment onboarding in progress",
    repoUrl: "https://github.com/Seth002-ops/shoppos",
    note: "Private repository. A public case study is planned.",
    overview:
      "A Flutter and Firebase point-of-sale app for small retail shops. Cashiers sell fast, take cash or M-Pesa, and print or send receipts. Owners control branches, cashiers, discounts, stock and reports.",
    problem:
      "Small shops often track sales in a book, lose track of stock, and cannot tell whether an M-Pesa code was real and paid. Owners need to give cashiers the till without letting them change prices, give away stock or fake payments. Many cashiers are older and need a simple, large interface.",
    solution: [
      "Cashier flow: multi-item cart, quick pay, cash with change, M-Pesa prompt or typed M-Pesa code, receipts by WhatsApp or SMS, start and end of day cash count.",
      "Owner flow: branches, cashiers, discount limits, Owner PIN for loss-making sales, products and stock per branch, expenses, reports by day/week/month/year, low-stock list and activity log.",
      "M-Pesa flow: the cashier sends an STK Push to the customer's phone. The customer enters their PIN and the sale is marked paid automatically. A typed M-Pesa code still works as a fallback.",
    ],
    architecture: [
      "Flutter app with Riverpod state and a service layer for auth, business, inventory, sales, payments, reports and audit.",
      "Firebase Auth and Cloud Firestore as the data store; direct writes are limited by 15 Firestore security-rule blocks.",
      "4 Firebase Cloud Functions: stkPush and stkStatus (callable), fortpesaWebhook (signed request) and unsavedPayments (callable). The Fortpesa API key stays on the server.",
      "Cloudflare Worker with a nightly cron trigger (15 21 * * * UTC = 00:15 Kenya time) reconciles paid payments with saved sales, shop by shop.",
      "Payment state model: pending, processing, success, failed, cancelled, expired. Idempotency keys prevent duplicate charges.",
    ],
    challenges: [
      "Keeping the payment API key off the phone: moved all payment calls to Cloud Functions.",
      "Late webhooks and duplicate pushes: added idempotency keys, state checks and a nightly reconciliation worker.",
      "Multi-shop isolation without unreadable rules: helper functions plus post-write checks (getAfter) to block privilege escalation.",
      "Release builds on an 8 GB machine: tuned the Gradle heap.",
    ],
    screenshots: [
      "Login and business sign-up",
      "Cashier home and quick sell",
      "Cart with discount and live profit",
      "M-Pesa prompt waiting screen",
      "Receipt screen",
      "End-of-day cash count",
      "Owner reports by cashier, branch and category",
      "Low stock list and activity log",
    ],
    lessons: [
      "Server-side checks are not optional when money is involved.",
      "Security rules are application code and need the same care as the app.",
      "A simple UI is a feature for the target user.",
      "A small scheduled worker solves late payments and reconciliation better than extra app logic.",
    ],
    impact: [
      "38 Dart files, about 7,500 lines of code.",
      "4 Cloud Functions, 15 Firestore security-rule blocks and one nightly reconciliation Worker.",
      "Reports for today, week, month and year by cashier, branch, category and payment method.",
      "Not yet in production or used by paying shops. No real transaction volume is claimed.",
    ],
    future: [
      "Finish the live Fortpesa payment test.",
      "Returns and refunds, PDF export, low-stock and daily-summary push alerts.",
      "iOS build and Google Play release.",
    ],
    highlights: [
      { label: "Dart lines", value: "~7,500" },
      { label: "Rule blocks", value: "15" },
      { label: "Cloud Functions", value: "4" },
    ],
    accent: "#34d399",
  },
  {
    id: "mentalcare-connect",
    title: "MentalCare Connect (Mecac)",
    subtitle: "Multi-Role Mental Health Platform",
    period: "Jul 2026 - Dec 2026",
    categories: ["Web Development", "Backend Systems", "AI / ML Integration", "Database", "Security", "APIs"],
    tech: ["React 18", "FastAPI", "PostgreSQL", "Redis", "SQLAlchemy", "WebSockets", "Groq / OpenAI API", "Vercel"],
    featured: true,
    status: "Live on Vercel (frontend); backend on Render",
    repoUrl: "https://github.com/Seth002-ops/mentalcare-connect",
    demoUrl: "https://mentalcare-connect-gold.vercel.app",
    overview:
      "A multi-role platform that connects clients with licensed therapists. Clients book sessions, track mood and chat with an AI support companion. Therapists manage availability, notes and earnings. Admins verify licences and watch security.",
    problem:
      "Finding a licensed therapist is hard, and student pricing is rarely clear. Clients need private booking, mood tracking and support between sessions. Therapists need availability, client notes and payouts. Admins need licence checks and safety tools.",
    solution: [
      "Client dashboard: browse and match with therapists, book and pay (simulated), video room link, chat, mood log and weekly insights, reviews and rage room booking.",
      "Therapist dashboard: registration, licence upload, approval status, profile, availability slots, bookings, session notes with an AI SOAP draft, earnings, withdrawals and messages.",
      "Admin dashboard: analytics over time, user management, therapist approval, bookings and refunds, withdrawals, university pricing, payment config and a security hub.",
      "AI support: chat assistant, mood insights, SOAP note drafting and therapist recommendation using an OpenAI-compatible API through Groq.",
    ],
    architecture: [
      "React 18 frontend (40+ components, about 16,600 lines) deployed on Vercel; FastAPI backend on Render; PostgreSQL in production with SQLite for local development; Redis for cache and security.",
      "81 route handlers grouped by domain: auth, users, therapists, bookings, payments, mood, reviews, notifications, admin, rage rooms, AI and security.",
      "Security layer: JWT auth, bcrypt hashing, slowapi per-route limits, plus a Redis service that counts requests per IP, temporarily blocks abusers and records SecurityEvent rows for admins.",
      "Redis cache service with invalidation hooks for universities, rage rooms and therapists.",
      "WebSocket chat rooms, with bleach sanitization on the server and DOMPurify on the client. Email through Resend for verification and password reset.",
    ],
    challenges: [
      "Production blank-page crash and routing bugs: added an error boundary and cleaned up routes.",
      "Rate limiting behind a proxy: read the client IP from x-forwarded-for and x-real-ip.",
      "Dashboard performance: code-splitting and a WebP hero image.",
      "AI failures and loops: decoupled the AI widget from router navigation and stopped retry loops.",
      "Keeping cache fresh: invalidation hooks on write routes.",
    ],
    screenshots: [
      "Landing page",
      "Sign-up and login",
      "Client dashboard",
      "Therapist browse and booking with availability slots",
      "Payment screen",
      "Therapist dashboard with sessions and earnings",
      "Admin analytics and pending approvals",
      "AI chat sidebar and mood insights chart",
      "Security hub with blocked IPs and events",
    ],
    lessons: [
      "Add an error boundary before users find the blank page.",
      "Rate limiting needs proxy-aware IP handling.",
      "A 2,800-line main.py is a maintenance cost: split it into routers next.",
      "README claims must match the code. I am correcting the encryption wording and payment status.",
    ],
    impact: [
      "Live frontend at mentalcare-connect-gold.vercel.app (HTTP 200 on 15 Dec 2026).",
      "81 API endpoints, 40+ React components, three role dashboards and four AI features.",
      "Redis caching and a layered rate-limiting and IP-blocking security system.",
      "No verified user numbers are claimed.",
    ],
    future: [
      "Split the backend into modular APIRouter modules.",
      "Replace one-off scripts with Alembic migrations and add pytest coverage and CI.",
      "Real M-Pesa integration and real video calling (WebRTC).",
      "Accessibility audit and cleanup of stale TODO notes.",
    ],
    highlights: [
      { label: "API endpoints", value: "81" },
      { label: "React components", value: "40+" },
      { label: "Frontend lines", value: "~16.6k" },
    ],
    accent: "#5eead4",
  },
  {
    id: "smash-and-heal",
    title: "Smash & Heal",
    subtitle: "Mental Awareness Booking Platform",
    period: "Apr 2026",
    categories: ["Web Development", "Backend Systems", "APIs", "Database"],
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    featured: true,
    status: "Code complete; not deployed",
    repoUrl: "https://github.com/Seth002-ops/smash-and-heal-",
    note: "No live demo yet.",
    overview:
      "A mental awareness programme website with session booking, a resource library, a user dashboard and an admin dashboard, backed by a Node.js REST API.",
    problem:
      "A mental awareness programme needed a simple way for people to book sessions, read resources and pay, while admins manage bookings and payments.",
    solution: [
      "Multi-page responsive frontend: home, about, services, resources, contact, login, user dashboard and admin dashboard.",
      "Express REST API with /api/auth, /api/bookings, /api/resources and /api/admin routes.",
      "Mongoose models: User, Booking (session type, price in KSh, payment status, receipt number) and Resource (guide, pdf, video, article).",
    ],
    architecture: [
      "Static HTML, CSS and JavaScript frontend calling a stateless Express API.",
      "MongoDB Atlas storage through Mongoose models.",
      "JWT in Authorization: Bearer, checked by auth and authorize middleware.",
      "Route chain: auth -> express-validator -> controller -> model; Helmet security headers and CORS enabled.",
    ],
    challenges: [
      "Role separation (user vs admin) with a small middleware layer.",
      "Validation and error handling across four route groups.",
      "Writing setup documentation another student could follow.",
    ],
    screenshots: [
      "Home page",
      "Services and booking page",
      "Login",
      "User dashboard",
      "Admin dashboard",
      "API JSON response",
      "MongoDB collections view",
    ],
    lessons: [
      "Small route files and controllers are easier to reason about.",
      "Helmet and validation belong in from day one.",
      "Do not commit node_modules; use .gitignore.",
      "One giant commit hides the story of the work; commit in steps.",
    ],
    impact: [
      "Complete REST API with 4 route groups, 3 models and 4 controllers.",
      "11 markdown documentation files covering setup, API, deployment and integration.",
      "Payments are a placeholder simulation, not live M-Pesa. No user numbers are claimed.",
    ],
    future: [
      "Deploy the frontend and API.",
      "Add integration tests and connect the M-Pesa sandbox.",
      "Remove node_modules from the repository and add screenshots.",
    ],
    highlights: [
      { label: "API route groups", value: "4" },
      { label: "Mongoose models", value: "3" },
      { label: "Docs written", value: "11" },
    ],
    accent: "#60a5fa",
  },
  {
    id: "smart-traffic",
    title: "Smart Traffic & Emergency Corridor System",
    subtitle: "Hybrid AI Traffic Light Simulator with Emergency Priority",
    period: "Dec 2026",
    categories: ["AI / ML Integration", "Web Development"],
    tech: ["HTML5", "CSS3", "JavaScript", "A-Frame 1.6", "Chart.js 4.4", "Q-learning", "Forward chaining", "Expert systems"],
    featured: false,
    status: "Coursework prototype (COM 316 Assignment 2, Case Study A6). Runs in the browser from index.html; not deployed.",
    repoUrl: "https://github.com/Seth002-ops/smart-traffic-lights-and-emergency-corridor-management-system",
    note: "Private repository. I can share access or a walkthrough on request.",
    overview:
      "A browser-based four-way intersection simulator that combines a Q-learning agent, a 40-rule forward-chaining expert system and an explainable AI dashboard. When an emergency vehicle appears, it opens a green corridor for that approach and holds the other approaches red.",
    problem:
      "Fixed-time signal cycles do not respond well to changing queues and can delay emergency response. The prototype models a four-way junction, adapts normal phases to queue levels and overrides normal control for an emergency vehicle.",
    solution: [
      "Simulates North, South, East and West approaches with changing queues, waits and vehicles.",
      "Uses tabular Q-learning with state, action and reward to choose which approach gets green.",
      "Matches sensor facts against 40 production rules with forward chaining and explicit priority levels.",
      "Opens an emergency corridor for an ambulance, fire engine or police vehicle, then restores normal control after passage.",
      "Shows a live XAI console with confidence, fired rules, reward, state, action, charts and an event timeline.",
    ],
    architecture: [
      "Client-side only: no server, build step or package install. Open index.html in a desktop browser.",
      "A-Frame 1.6.0 for the 3D scene built from primitives, and Chart.js 4.4.7 for the dashboard charts, both from CDN.",
      "Nine JavaScript modules: traffic generator, emergency detector, Q-learning, knowledge base, inference engine, traffic controller, scene manager, XAI dashboard and main loop.",
      "Data files: data/rules.json (40 rules), data/qtable.json (initial Q table) and four low-poly GLB sample models in assets/.",
    ],
    challenges: [
      "Combining a learned Q-table and a rule-based expert system, with a clear priority order when they disagree.",
      "Keeping the app working from file:// by bundling rule logic in knowledgeBase.js instead of fetching JSON at runtime.",
      "Making decisions inspectable: showing fired rules, confidence and a plain-language reason in the XAI panel.",
    ],
    screenshots: [
      "3D four-way intersection",
      "Decision console and XAI metrics",
      "Emergency corridor active",
      "Generated traffic and charts",
      "Fired rules and event timeline",
    ],
    lessons: [
      "A clear priority order (Emergency 100, Accident 80, High/Medium/Low congestion) makes hybrid control easier to reason about.",
      "Explainability needs to be built in from the start; showing fired rules and reasons makes the AI easier to test and trust.",
      "A client-side app with CDN libraries is easy to run, but it needs a network connection for the 3D and chart libraries.",
    ],
    impact: [
      "40 production rules, 9 JavaScript modules and a 4-approach simulation.",
      "Q-learning rewards queue reduction (+10), large reductions (+15) and emergency passage (+50), with penalties for congestion.",
      "Not deployed. The prototype needs a network connection for the A-Frame and Chart.js CDN files.",
    ],
    future: [
      "Persist learned Q values and metrics in local storage.",
      "Calibrate confidence from real detector data.",
      "Add turn movements, pedestrian phases, accident simulation and route diversion.",
      "Add automated browser tests and configurable road sensor inputs.",
    ],
    highlights: [
      { label: "Production rules", value: "40" },
      { label: "JS modules", value: "9" },
      { label: "Approaches", value: "4" },
    ],
    accent: "#38bdf8",
  },
  {
    id: "housepick",
    title: "HousePick",
    subtitle: "Online House-Hunting Marketplace",
    period: "Jun 2026",
    categories: ["Web Development", "Backend Systems", "APIs", "Database"],
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "bcrypt"],
    featured: false,
    status: "Code complete; not deployed. M-PESA payments are a placeholder.",
    repoUrl: "https://github.com/Seth002-ops/housepick-",
    note: "Code is on the master branch. The default main branch holds only a README.",
    overview:
      "A rental marketplace where landlords list homes and tenants browse, search and start payments, with tenant, landlord and admin dashboards backed by a Node.js and MongoDB REST API.",
    problem:
      "Rental hunters need one place to search homes and pay safely, landlords need to list properties and track earnings, and admins need to watch users, listings and transactions.",
    solution: [
      "Public landing page with location search and property cards loaded from the API.",
      "Register and login pages with JWT tokens and role-based access for tenant, landlord and admin.",
      "Property routes to browse available homes and let landlords create, update and delete listings.",
      "Payment records with a 90/10 landlord and platform split, plus landlord withdrawal requests with a Ksh 1,000 minimum.",
      "Dashboard pages for tenants, landlords and admins, and a 4-group Express API.",
    ],
    architecture: [
      "Express 4 server with routes for auth, properties, payments and dashboards, and a /api/health check.",
      "MongoDB through Mongoose with 4 models: User, Property, Transaction and Message.",
      "JWT auth middleware with checkRole guards, bcrypt password hashing in a pre-save hook and a comparePassword method.",
      "Static HTML, CSS and JavaScript frontend that calls the API at http://localhost:3000/api.",
    ],
    challenges: [
      "Splitting each payment into landlord and platform shares and tracking transaction status.",
      "Role-based access for tenants, landlords and admins.",
      "Writing setup, API, security and deployment guides for a full-stack project.",
    ],
    screenshots: [
      "Home page and search",
      "Login and register",
      "Tenant dashboard",
      "Landlord dashboard",
      "Admin dashboard",
      "Property listing loaded from the API",
    ],
    lessons: [
      "The default branch matters: the full code was on master while main only had a README.",
      "README claims must match the code: M-PESA, encrypted chat and rate limiting are listed but not implemented yet.",
      "Do not commit node_modules: the backend folder in the repo includes node_modules.",
    ],
    impact: [
      "4 Express route groups, 4 Mongoose models and 6 HTML pages for tenant, landlord and admin flows.",
      "JWT auth, bcrypt password hashing and role guards are in place.",
      "Not deployed. Payments are a placeholder: payments.js has a TODO for the Safaricom Daraja API.",
    ],
    future: [
      "Move the code from master to the default main branch, or switch the default branch.",
      "Implement the Safaricom Daraja M-PESA integration and payment callbacks.",
      "Remove node_modules, add a .gitignore, tests and real rate limiting.",
    ],
    highlights: [
      { label: "API route groups", value: "4" },
      { label: "Mongoose models", value: "4" },
      { label: "HTML pages", value: "6" },
    ],
    accent: "#f97316",
  },
  {
    id: "smash-and-heal-team",
    title: "Smash & Heal (Team Repository)",
    subtitle: "Shared Repository for the Smash & Heal Platform",
    period: "Apr 2026",
    categories: ["Web Development", "Backend Systems", "APIs", "Database"],
    tech: ["HTML5", "CSS3", "JavaScript", "Node.js", "Express", "MongoDB", "Mongoose", "JWT"],
    featured: false,
    status: "Shared repository; last commit 22 Apr 2026; backend link in the repo returned HTTP 500 on 15 Dec 2026",
    repoUrl: "https://github.com/Anto7304/spaasInnovation",
    note: "Shared team repository owned by Anto7304. I am one of two contributors with 8 commits each.",
    overview:
      "A shared team repository for the Smash & Heal mental awareness platform. It has an HTML, CSS and JavaScript frontend with 18 pages, and an Express and MongoDB REST API.",
    problem:
      "The Smash & Heal programme needed one codebase for both developers: a public website, user and admin dashboards, session booking, an intake form and a resource library.",
    solution: [
      "Frontend pages for home, services, booking, resources, intake, consent, chat assistant, registration, login, user dashboard and admin tools.",
      "Express API with routes and controllers for auth, bookings, resources, intake, chat and admin.",
      "Mongoose models for User, Booking, Resource and Intake.",
    ],
    architecture: [
      "Static HTML, CSS and JavaScript frontend in a frontend folder.",
      "Node.js and Express backend in a backend folder with config, controllers, middleware, models and routes.",
      "MongoDB through Mongoose; JWT auth with auth and authorize middleware.",
      "11 markdown guides covering setup, API reference, testing, deployment and frontend integration.",
    ],
    challenges: [
      "Sharing one codebase between two developers and keeping both sides in step.",
      "Designing the Intake schema and connecting it to admin intake management.",
      "Giving admins access to user intake submissions without breaking role checks.",
    ],
    screenshots: [
      "Intake form",
      "Admin intake management page",
      "Contact page",
      "User and admin dashboards",
    ],
    lessons: [
      "Clear commit messages make team work easier to review.",
      "Document the API before the frontend depends on it.",
      "Schema changes need matching admin screens and access checks.",
    ],
    impact: [
      "8 commits by me, equal to the other contributor.",
      "Added the intake form, Intake model and admin access to intake submissions.",
      "Team repository with 2 contributors and 16 commits in total.",
      "The backend URL listed in the repo returned HTTP 500 on 15 Dec 2026. No live service is claimed.",
    ],
    future: [
      "Fix the backend deployment and confirm the live URL.",
      "Add tests for the intake and admin routes.",
      "Add screenshots to the README.",
    ],
    highlights: [
      { label: "My commits", value: "8" },
      { label: "Contributors", value: "2" },
      { label: "API models", value: "4" },
    ],
    accent: "#a78bfa",
  },
];

export const projectCategories = [
  "All",
  "Web Development",
  "Mobile",
  "Backend Systems",
  "APIs",
  "Database",
  "Security",
  "Cloud",
  "AI / ML Integration",
];

export const allTech = Array.from(new Set(projects.flatMap((p) => p.tech))).sort();
