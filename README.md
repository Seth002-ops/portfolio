# Portfolio Website

Next.js 15 (App Router), TypeScript, Tailwind CSS and Framer Motion. No database and no backend.

## Start

```bash
cd career/06-portfolio
npm install
npm run dev
```

Open http://localhost:3000.

## Build

```bash
npm run build
npm start
```

## Edit your details first

All content is in `src/data/`:

| File | What to edit |
| --- | --- |
| `src/data/profile.ts` | Name, phone, LinkedIn, photo, start year, graduation date and coursework |
| `src/data/projects.ts` | Project facts, links, screenshots list |
| `src/data/skills.ts` | Skills, levels and evidence |
| `src/data/blog.ts` | Blog posts |

Fill the remaining `[placeholders]` (portfolio URL, leadership roles, volunteer work). The edited portrait images are in `public/images/` and set in `profile.ts` (`photo`, `photoAbout`, `photoContact`, `avatar`). The verified C++ Essentials 1 badge lives in `public/certificates/` and is listed in `profile.ts`.

The CV and resume PDFs are in `public/CV.pdf` and `public/Resume.pdf`. Copy the new files from `career/02-cv/` after you rebuild them.

## Pages

| Path | Content |
| --- | --- |
| `/` | Hero with typewriter, photo placeholder, tech strip, featured projects, GitHub stats and contribution graph, activity, CTA |
| `/about` | Story, timeline, personality, goals, education summary |
| `/projects` | Search, category filter, tech filter, cards, case-study modal, GitHub and live links |
| `/experience` | Project experience (clearly marked; no invented jobs) |
| `/skills` | Group tabs, animated level bars, years, evidence and source file |
| `/education` | Education details and learning evidence |
| `/achievements` | Verified milestones and an honest "not claimed" list |
| `/blog` and `/blog/[slug]` | 3 posts based on real project lessons |
| `/contact` | Mailto contact form, links, CV and resume downloads |

## GitHub integration

`src/components/GitHubStats.tsx` calls the public GitHub API in the browser:

- `GET /users/Seth002-ops`
- `GET /users/Seth002-ops/repos`
- `GET /users/Seth002-ops/events/public`
- `GET <repo>/languages` for top repositories

It shows a fallback message if the API rate limit is hit. The contribution graph uses the public image service `ghchart.rshah.org/10B981/Seth002-ops`. No token is stored in the site.

## Deploy to Vercel

Live URL: https://isaac-seth-ihiga.vercel.app (Vercel project `isaac-seth-ihiga`, owner `seth002-ops`).

Code: https://github.com/Seth002-ops/portfolio. Pushes to the `main` branch deploy to production automatically.

1. Push this folder to a GitHub repository (for example `portfolio`).
2. In Vercel: **Add New -> Project**, import the repository.
3. Root directory: the folder that contains this `package.json` (if the repo is `career/06-portfolio`, set root to `06-portfolio` or push only this folder).
4. Framework preset: Next.js. Build command `npm run build`. No environment variables needed.
5. Redeploy with `npx vercel deploy --prod --project isaac-seth-ihiga` after you log in with `npx vercel login`.

## Contact form

The form sends messages through FormSubmit (`formsubmit.co/ajax/sethstein02@gmail.com`) directly to the Gmail inbox. It stores nothing on this site. The first submission triggers a one-time activation email from FormSubmit; click the link in that email to turn on delivery. The form also offers "Open in Gmail" and "Use email app" fallback links.

The form has a hidden `_honey` honeypot field. If a bot fills it, the form stops the submission before it is sent. FormSubmit's reCAPTCHA is left at its default (on); `_captcha` is not set to `false`.
