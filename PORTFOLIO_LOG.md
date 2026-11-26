# Portfolio Documentation & Change Log (`PORTFOLIO_LOG.md`)

> A plain-English guide to how this portfolio website is built, what each file does, and every change made over time.

---

## 1. Project Overview & Tools

### What This Site Is
This is the personal portfolio website for **Mohammad Zeeshan Ahamad** (`B.Sc. Computer Science`, Class of 2026), focused on Python data processing, data analytics, and web development. It presents his academic background, internship and hackathon projects, technical skills, verified certificates, volunteer leadership, and personal pursuits.

### Tech Stack
- **React 19** — Builds the page out of reusable UI components.
- **Vite 8** — Development server and production bundler (`npm run dev`, `npm run build`).
- **Tailwind CSS v4** — Utility-first styling with CSS custom properties for Light and Dark themes.
- **Framer Motion** — Smooth animations and modal/lightbox transitions.
- **React Icons (`react-icons/fi`, `fa`, `gi`)** — Clean vector icons across cards, buttons, and navigation.

### Git Branches & Saved Rollback Points
- **Active working branch:** `direction-5-refined` (all new edits happen here).
- **Saved rollback branches / tags (do not modify):**
  - `main` / `v1-dev-tool`
  - `direction-2-data-architect` / `v2-data-architect`
  - `direction-5-warm-leader` / `v5-warm-editorial`

### Local `.agents/` Rules & Skills
- **`.agents/rules/portfolio-rules.md`:** Hard rules that every AI assistant must follow when working on this repo—including verified personal facts, banned buzzwords, design/motion constraints, git branch rules, and mandatory logging to this file (`PORTFOLIO_LOG.md`).
- **`.agents/skills/`:** Local frontend and design skills (`impeccable`, `design-taste-frontend`, `design-motion-principles`, `web-design-guidelines`) that guide copy clarity, accessibility, and visual quality.

---

## 2. File & Component Guide

### Root & Configuration
- **`package.json`** — Lists project dependencies (`react`, `framer-motion`, `tailwindcss`, `vite`, etc.) and scripts (`dev`, `build`, `lint`, `preview`).
- **`.gitignore`** — Controls which files/folders Git ignores (such as `node_modules`, build output, and local environment files).
- **`PORTFOLIO_LOG.md`** — This documentation and chronological change log.
- **`DESIGN.md`** — Design system reference (typography, Dark/Light palettes, color discipline, section layout map, layout math, and motion rules) derived from `.agents/rules/portfolio-rules.md`.
- **`.impeccable/config.json`** — Project configuration for the Impeccable skill (design hook disabled via `/impeccable hooks off`).

### Data & Hooks (`src/`)
- **`src/data/resume.js`** — Central data file holding verified facts: profile info, education history, Data Analytics internship details (schema, Python IQR snippet, metrics), hackathon web project, skills, certifications, volunteering, and pursuits.
- **`src/App.jsx`** — Main application shell. Manages the one-time-per-session terminal boot intro (`TerminalBootIntro`), theme state (`useTheme`), active section scroll-spy (`useActiveSection`), the contact modal (`ContactModal`), and renders all page sections in order inside `<main>`.
- **`src/hooks/useTheme.js`** — Manages Light/Dark mode state and applies theme classes.
- **`src/hooks/useActiveSection.js`** — Tracks which section is currently visible in the viewport so the Navbar can highlight the active link.
- **`src/hooks/useCopyToClipboard.js`** — Helper hook for copying text to the clipboard.

### Page Sections & Modals (`src/components/`)
- **`Navbar.jsx`** — Sticky top navigation bar with the `ZEESHAN.` brand mark, 6 section links (`Milestones`, `Projects`, `Foundations`, `Certifications`, `Leadership`, `Pursuits`), Contact modal trigger, Resume PDF link, Light/Dark theme toggle, and a mobile menu drawer.
- **`TerminalBootIntro.jsx`** — Brief Python-themed typing intro overlay that plays once per browser session (with an `ESC` / `Skip` button).
- **`Hero.jsx`** — Top introduction section featuring Zeeshan's name, role title, plain-English bio, LinkedIn/GitHub/Email buttons, and a framed portrait card tagged `B.SC. CS '26`.
- **`Journey.jsx`** — Section `01` (`Academic Ledger`). Displays 3 equal-height cards for B.Sc. Computer Science, Intermediate (MPC), and SSC with school name, year, and aggregate score.
- **`Projects.jsx`** — Section `02` (`Selected Engineering Works`). Showcases the Adhoc Network Data Analytics Internship (with an interactive `Tabular Schema` / `Python Routine` switcher and a `KEY RESULTS` panel) and the Zeeshan Restaurant Website hackathon project (with a `Repository` link).
- **`TechFoundations.jsx`** — Section `03` (`Technical Foundations`). Displays 4 skill categories (`Core Languages`, `Data Science & Analytics`, `Web Fundamentals`, `Developer Tools & Infrastructure`) with concise descriptions and skill tags.
- **`Certifications.jsx`** — Section `04` (`Verified Credentials`). Displays 3 verified certificates (`Python Essentials 2`, `Python for Data Science`, `Essentials of Generative AI`) with clickable previews that open a full-screen lightbox modal mounted via React `createPortal`.
- **`Volunteering.jsx`** — Section `05` (`Volunteering Leadership`). Highlights Zeeshan's role as Volunteer Team Lead at Vizag Volunteers, pairing a single verified event photo (`vol-1.jpg`) with a lightbox preview and 3 key metrics (`Volunteers Led`, `Attendees Coordinated`, `Events`).
- **`Pursuits.jsx`** — Section `06` (`Pursuits Beyond Code`). Interactive 4-point compass dial (`Chess`, `Karate`, `Badminton`, `Literature`) with smooth 360° rotation on click, paired with a detail panel and image lightbox.
- **`ContactModal.jsx`** — Modal dialog with direct contact links (email, phone, LinkedIn, location) and a `mailto:` message form.
- **`Footer.jsx`** — Bottom footer with `ZEESHAN.` brand, copyright notice, the same 6 section links as `Navbar.jsx`, and a `Resume (PDF)` button.

### Reusable UI Primitives (`src/components/ui/`)
- **`Section.jsx`** — Shared section wrapper providing consistent spacing, section index label, heading, and optional subtitle.
- **`Card.jsx`** — Shared card container with theme-aware surface background and borders.
- **`Chip.jsx`** — Small pill/tag component used for tech stack labels.
- **`ThemeToggle.jsx`** — Button that switches between Light and Dark themes.

### Static Assets (`public/`)
- **`public/resume.pdf`** — Downloadable PDF resume linked from the Navbar and Footer.
- **`public/cert-python.jpg`**, **`public/cert-infosys.jpg`**, **`public/cert-microsoft.jpg`** — Certificate preview images used in `Certifications.jsx`.
- **`public/images/headshot.jpg`** — Portrait photo used in `Hero.jsx`.
- **`public/images/vol-1.jpg`** — Verified Vizag Volunteers photo used in `Volunteering.jsx`.
- **`public/images/pursuits/`** — Photos (`chess.jpg`, `karate.jpg`, `badminton.jpg`, `literature.jpg`) used in `Pursuits.jsx`.

---

## 3. Chronological Change Log

### Prior Setup (Before Content Purge)
- **Branch & Safety Setup:** Created working branch `direction-5-refined` from the Direction 5 editorial build while preserving rollback tags (`v1-dev-tool`, `v2-data-architect`, `v5-warm-editorial`).
- **Local `.agents` & `.gitignore` Setup:** Added `.agents/rules/portfolio-rules.md` and local `.agents/skills/` (`impeccable`, `design-taste-frontend`, `design-motion-principles`, `web-design-guidelines`), and updated `.gitignore` for clean repo tracking.

### 2026-11-26 — Content, Fact, and Link Purge (`direction-5-refined`)
**Why:** Removed AI-generated filler, inflated or inaccurate claims, corporate/military jargon, and broken links while keeping existing layouts and CSS intact.

**Files modified:** `src/data/resume.js`, `src/components/Hero.jsx`, `src/components/Journey.jsx`, `src/components/Projects.jsx`, `src/components/TechFoundations.jsx`, `src/components/Certifications.jsx`, `src/components/Volunteering.jsx`, `src/components/Pursuits.jsx`, `src/components/Navbar.jsx`, `src/components/Footer.jsx`, `.agents/rules/portfolio-rules.md`, and created `PORTFOLIO_LOG.md`.

**Before → After Summary:**
1. **Hero (`Hero.jsx`, `resume.js`):**
   - Removed the glowing `Available for Python & Data Analytics Roles` status pill.
   - Removed `VISAKHAPATNAM, IN` from the portrait footer tag so only `B.SC. CS '26` appears.
   - Rewrote the Hero summary and `profile.bio` in plain engineering English (removed `"automated ETL hygiene"` and `"high-performance analytical pipelines"`).
2. **Academic Milestones (`Journey.jsx`, `resume.js`):**
   - Removed the section-level filler `subtitle` (`"Structured educational trajectory..."`) and stripped all 3 card filler paragraphs.
   - Combined the B.Sc. score into a single uniform badge: `80% Aggregate • 9.00 SGPA Final Sem` (matching `62% Aggregate` and `99% Aggregate` on the other 2 cards).
3. **Projects (`Projects.jsx`, `resume.js`):**
   - Removed the section-level filler `subtitle`.
   - Hospital Appointment Pipeline: replaced `"99.2% Data Integrity & Vectorized Hygiene"` with `"IQR Outlier Filtering & Lead-Time Analysis"`, renamed `IMPACT LEDGER` to `KEY RESULTS`, renamed `Hygiene Note` to `Cleaning Note`, and removed redundant `"hygiene"` / `"purged"` phrasing.
   - Zeeshan Restaurant Website: completely deleted the `Live Deployment` button and `liveUrl`, leaving only the `Repository` link, and removed `"desktop-first precision"` / `"fluid viewport scaling"`.
4. **Tech Foundations (`TechFoundations.jsx`, `resume.js`):**
   - Deleted `"responsive luxury styling"` and `"Statistical Hygiene"` / `"Data Hygiene & Validation"`; tightened all 4 category descriptions into concise engineering copy.
5. **Certifications (`Certifications.jsx`, `resume.js`):**
   - Replaced `"Modern Machine Learning & AI Architectures"` on `Essentials of Generative AI` with `"Foundational Generative AI Concepts & Prompting"`, and synced `resume.js` to the 3 verified certificates.
6. **Volunteering (`Volunteering.jsx`, `resume.js`):**
   - Replaced jargon (`On-Ground Operations`, `Live Execution`, `Cohort Led`, `Public Scale`, `Key Engagements`, `"rapid incident resolution"`) with plain human labels (`Community Volunteering`, `Volunteers Led`, `Attendees Coordinated`, `Events`) and grounded copy. Kept single `vol-1.jpg` photo.
7. **Pursuits Beyond Code (`Pursuits.jsx`, `resume.js`):**
   - Removed `CADENCE` center text and the static `Active Focus` badge.
   - Updated all 4 disciplines accurately: Chess (District-level competitor), Karate (Brown Belt • National-level competitor; removed `Dan 3`, `ages 15–16`, repeated `kata precision`), Badminton (Recreational hobby), Literature (introspective poetry by Mary Oliver & Rupi Kaur, practical non-fiction, Hindi/English verse).
8. **Navigation & Footer (`Navbar.jsx`, `Footer.jsx`):**
   - Synced both Navbar and Footer to the exact same 6 links and labels: `Milestones` (`#milestones`), `Projects` (`#projects`), `Foundations` (`#skills`), `Certifications` (`#certifications`), `Leadership` (`#volunteering`), `Pursuits` (`#pursuits`).
9. **Documentation & Rules (`PORTFOLIO_LOG.md`, `.agents/rules/portfolio-rules.md`):**
   - Created `PORTFOLIO_LOG.md` and added `## 4. Mandatory Automatic Logging` to `.agents/rules/portfolio-rules.md`.

### 2026-11-26 — Impeccable Hook Config & `DESIGN.md` Creation (`direction-5-refined`)
**Why:** Silenced the `.codex/hooks.json` diagnostic finding and documented the Direction 5 design system in `DESIGN.md` ahead of the upcoming visual/editorial refactoring pass.

**Files touched:** `.impeccable/config.json` (via `impeccable hooks off`), `DESIGN.md` (created), `PORTFOLIO_LOG.md` (updated).

**What changed:**
- Ran `impeccable hooks off`, writing `hook.enabled: false` to `.impeccable/config.json` so new edits will not trigger the automatic design hook.
- Created `DESIGN.md` strictly from `.agents/rules/portfolio-rules.md`, documenting typography (`Bricolage Grotesque` + `Manrope`), Dark/Light palettes, color discipline, the `01–06` section layout map, layout math (`4px/8px` grid, `R_inner = R_outer - Padding`, `44x44px` touch targets), and GPU-safe motion rules.
- Left all `src/` files untouched.
