# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users
- **Primary:** Hiring managers and engineering leads evaluating candidates for full-time full-stack software engineering roles (Mumbai or remote). They want to quickly verify real shipped engineering work, technical depth, code/architecture judgment, and contact or resume details.

## Product Purpose
Personal software engineering portfolio for Chinmay Ghadigaonkar showcasing personal full-stack builds first, alongside production systems built at Vighnotech, with direct routes to project case studies (`/projects`, `/projects/[slug]`), full resume (`/resume`, downloadable PDF), and contact (`/contact`, backed by `/api/contact`). Success means an evaluator can assess capabilities and reach out or download the resume without friction.

## Positioning
Lead with **personal full-stack projects first**, followed by workplace production experience at Vighnotech:
- Workplace product 1: an institutional **ERP** spanning TNP (Training & Placement), Student, Academic, CRM, Library, Admissions, and Alumni modules, plus Redis caching and automated certificate workflows.
- Workplace product 2: **offline examination software** built at Vighnotech for an institute (DGCA & EASA compliance).
- Keep the stated engineering focus general (**Full-Stack Systems**) rather than narrowly framed around a single tool subset.

## Operating Context
- Next.js 14 App Router web application deployed with static generation and hourly ISR revalidation (`revalidate = 3600`) for live GitHub stats (`src/lib/github.js`).
- Evaluators view the site on desktop and mobile browsers, often scanning quickly before downloading `public/Chinmay_Resume.pdf`, checking GitHub/LinkedIn/X links, or jumping to pages via the `⌘K` command palette.

## Capabilities and Constraints
- Routes: `/` (overview, live GitHub/LeetCode ledger, featured projects, interactive system architecture layer explorer, Vighnotech experience, skill index), `/projects` (filterable archive across All, Full-Stack, Real-Time, AI / Agents, Frontend), `/projects/[slug]` (SSG case studies), `/resume`, `/contact` (validated form with `/api/contact` Nodemailer delivery and mailto fallback).
- Live GitHub metrics (`chinmayGhadigaonkar`: contributions, public repositories, active coding days) are fetched server-side with hourly revalidation and fallback values; `100+` LeetCode solved is static.
- Email (`ghadigaonkarchinmay@gmail.com`) and phone (`+91-8591244736`) are configured in `src/lib/site.js`.
- Light/dark theme preference persists in `localStorage` (`theme`).

## Brand Commitments
- **Name:** Chinmay Ghadigaonkar
- **Voice:** Direct, grounded, understated senior engineering prose — avoid hype and template tropes.
- **Canonical links:** GitHub (`@chinmayGhadigaonkar`), LinkedIn, X/Twitter (`@ChinmayGhadiga1`).
- **Assets:** `public/image/chinmay-portrait.webp`, project screenshots under `public/image/`, and `public/Chinmay_Resume.pdf`.

## Evidence on Hand
- **Live data:** GitHub profile and contribution calendar fetched via `src/lib/github.js` (at last check: 814 contributions, 32 public repos, 215 active coding days).
- **Screenshots:** `public/image/slackClone.png`, `public/image/multiReasearchAgent.png`, `public/image/EcommerceStore.png`, `public/image/ChatApp.png`, `public/image/INoteBook.png`, `public/image/LernUp.png`, `public/image/BarberShop.png`, and additional images under `public/image/`.
- **Documents:** `public/Chinmay_Resume.pdf`.
- **Absences (do not fabricate):** Private Vighnotech systems (ERP, offline aviation exam software, Auto Certify) do not have public GitHub repositories, live public URLs, or public UI screenshots; represent them honestly without inventing live links, client logos, or unverified metrics.

## Product Principles
- **Personal work first, workplace systems second:** Foreground independently built projects before private company systems when prioritizing work.
- **General engineering identity:** Frame the developer's focus around full-stack systems broadly, backed by concrete stack details inside case studies and specifications.
- **Truthful evidence only:** Use live-fetched GitHub data or verified resume facts; mark private work clearly and never invent screenshots, URLs, or claims.
- **Fast path to evaluation:** Keep projects, case studies, resume PDF download, and direct contact immediately reachable on every route.

## Accessibility & Inclusion
- Preserve keyboard navigation (skip link, visible `:focus-visible` outlines, `⌘K` command palette with `Escape` close), semantic landmarks/headings, form error alerts (`role="alert"`), WCAG AA contrast in both light and dark themes, and `prefers-reduced-motion` support.
