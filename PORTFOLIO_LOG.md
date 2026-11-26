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
- **`Navbar.jsx`** — Sticky top navigation bar with the `ZEESHAN.` brand mark, 6 section links (`Education`, `Projects`, `Stack`, `Certifications`, `Volunteering`, `Interests`), Resume PDF link, Light/Dark theme toggle, and a mobile menu drawer.
- **`TerminalBootIntro.jsx`** — Brief Python-themed typing intro overlay that plays once per browser session (with an `ESC` / `Skip` button).
- **`Hero.jsx`** — Top introduction section featuring Zeeshan's name, role title, plain-English bio, LinkedIn/GitHub/Email buttons, and a framed portrait card (`B.Sc. CS` / `Visakhapatnam, India`) sized to fit above the fold on `1440×810`.
- **`Journey.jsx`** — `Education` monograph section. Displays a 3-column horizontal ledger separated by vertical hairline rules for B.Sc. Computer Science, Intermediate (MPC), and SSC with `IBM Plex Mono` years, institution names, and uniform neutral aggregate pills.
- **`Projects.jsx`** — `Projects` monograph section. Showcases the Adhoc Network Data Analytics Internship in an asymmetrical 5/7 spotlight (with a 2×2 metric grid and interactive `Tabular Schema` / `Python Routine` switcher) and a full-width secondary editorial band for the Zeeshan Restaurant Website (`HTML5 · CSS3 · JavaScript`, with verified `Live Demo` and `Repository` links).
- **`TechFoundations.jsx`** — `Technical Stack` monograph section. Displays 4 skill categories (`Core Languages`, `Data Science & Analytics`, `Web Fundamentals`, `Developer Tools & Infrastructure`) as clean middot-separated (`·`) typographic rows without bordered pill boxes.
- **`Certifications.jsx`** — `Certifications` monograph section. Displays 3 verified certificates (`Python Essentials 2`, `Python for Data Science`, `Essentials of Generative AI`) inside warm archival mats (`#E6E2D6` / `#1E2521`, `p-4`, `object-contain`), with a `"View Credential"` hover cue and clickable previews that open a full-screen lightbox modal mounted via React `createPortal`.
- **`Volunteering.jsx`** — `Volunteering` monograph section. Unboxed split screen highlighting Zeeshan's role as Volunteer Team Lead at Vizag Volunteers, pairing a single verified event photo (`vol-1.jpg`) with a lightbox preview and 3 balanced metrics (`20+ Volunteers Led`, `1,000+ Event Attendees`, `Major Civic Ops: Vizag Navy Marathon & Yogasandhya`).
- **`Pursuits.jsx`** — `Interests` monograph section. Unboxed 5/7 split screen with an interactive 4-point compass dial (`Chess`, `Karate`, `Badminton`, `Reading & Poetry`) starting at `180°` down on `Badminton`, cumulative 360° clockwise rotation on click, untruncated node labels (`whitespace-nowrap`), warm conversational copy, and an image lightbox.
- **`ContactModal.jsx`** — Modal dialog with direct contact links (email, phone, LinkedIn, location) and a `mailto:` message form.
- **`Footer.jsx`** — Single-row editorial colophon bar with `ZEESHAN.` and `© 2026 Mohammad Zeeshan Ahamad` on the left, and one-click `Copy Email` (`"Copied"` feedback), `GitHub`, `LinkedIn`, and `Resume (PDF)` aligned on the right.

### Reusable UI Primitives (`src/components/ui/`)
- **`Section.jsx`** — Shared section wrapper on `max-w-5xl mx-auto px-6` with a unified horizontal editorial header (`H2` title, hairline divider, and right-aligned context label).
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

### 2026-11-26 — Step 4: Editorial Layout, Color Discipline, Light Mode Deep Teal, Visual Audit Fixes & Verified Restaurant Links (`direction-5-refined`)
**Why:** Removed remaining Bento card nesting, unified section headers and alignment, restored Light Mode Deep Teal (`#0E4F4A`) with accessible border/toggle contrast, fixed 3 interactive UI bugs, and added verified Zeeshan Restaurant links.

**Files touched:** `src/index.css`, `src/data/resume.js`, `src/hooks/useActiveSection.js`, `src/components/ui/Section.jsx`, `src/components/ui/Chip.jsx`, `src/components/ui/ThemeToggle.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Journey.jsx`, `src/components/Projects.jsx`, `src/components/TechFoundations.jsx`, `src/components/Certifications.jsx`, `src/components/Volunteering.jsx`, `src/components/Pursuits.jsx`, `src/components/Footer.jsx`, and `PORTFOLIO_LOG.md`.

**What changed:**
1. **Unified Section Headers & Alignment Edge (`Section.jsx`, `Projects.jsx`, `TechFoundations.jsx`):** Standardized `01 //` through `06 //` headers to one crisp left alignment edge (`max-w-[1140px]`), renamed `02 // INTERNSHIPS & DELIVERABLES` to `02 // SELECTED PROJECTS`, and removed redundant `01–04` sub-numbering inside `TechFoundations.jsx`.
2. **Anti-Bento Editorial Layouts (`Hero.jsx`, `Journey.jsx`, `Projects.jsx`, `TechFoundations.jsx`, `Certifications.jsx`, `Volunteering.jsx`, `Pursuits.jsx`):**
   - `Hero.jsx`: Open asymmetrical 2/3 + 1/3 layout with `B.SC. CS '26` aligned cleanly beneath the portrait.
   - `Journey.jsx`: F-pattern hairline rows (`border-t`) with uniform `p-6` padding and identical warm neutral score pills across all 3 academic entries.
   - `Projects.jsx`: Open-canvas magazine spotlight for the Hospital Appointment Pipeline (keeping the `Tabular Schema` / `Python Routine` switcher) plus a compact secondary editorial band for Zeeshan Restaurant Website.
   - `TechFoundations.jsx`: F-pattern 2-column editorial index separated by hairline rules instead of 4 heavy boxes.
   - `Certifications.jsx`: Uniform `aspect-[16/10]` `object-contain` frames on warm matting, removed the permanently blurred overlay on Card 01, unified all 3 index pills (`01`, `02`, `03`) to subtle neutral styling, and preserved React `createPortal` lightbox mounting.
   - `Volunteering.jsx` & `Pursuits.jsx`: Open-canvas split-screen layouts without nested cards inside outer frames (keeping single `vol-1.jpg` photo).
3. **Color Discipline & Light Mode Deep Teal (`index.css`, `ThemeToggle.jsx`, `Chip.jsx`, `Pursuits.jsx`):** Reserved primary accent (`#CB792C` Dark / `#CC5500` Light) for clickable actions and active states, unified tech tags to one neutral/warm shade, restored Light Mode Deep Teal (`#0E4F4A`), darkened Light Mode `--border-subtle` to `rgba(14, 79, 74, 0.26)`, and enforced >= 4.5:1 contrast on the theme toggle and Pursuits radial pointer beam.
4. **Footer Cleanup (`Footer.jsx`):** Removed the stray `|` after `ZEESHAN.`, aligned `Resume (PDF)` to the right grid edge, and added GitHub, LinkedIn, and Email links.
5. **Interactive Bug Fixes (`useActiveSection.js`, `Navbar.jsx`, `Pursuits.jsx`, section components):** Fixed scroll-spy active underline across all 6 sections, prevented `Karate` node clipping on click while preserving cumulative 360° clockwise rotation, and standardized `viewport={{ once: true, amount: 0.1 }}` so fast upward scrolling never leaves invisible cards.
6. **Verified Restaurant Links (`resume.js`, `Projects.jsx`):** Set `webProject.liveUrl` to `https://zeeshan-resto.vercel.app` (`Live Demo` button opening in a new tab with `rel="noopener noreferrer"`) and `webProject.repoUrl` to `https://github.com/Shan-ahamad-3/Resto-repo` (`Repository` button).
- Left all `src/` files untouched.


### 2026-11-26 — Step 4B: Unboxed Editorial Architecture & Option C Palette (`direction-5-refined`)
**Why:** Overhauled the portfolio from rounded Bento containers to an unboxed Editorial Architecture, switched the design system to Option C (Warm Alabaster `#F5F4EF` & Forest Emerald `#14532D` default Light Mode; `#0E1311` & `#34D399` Dark Mode), and resolved all 11 walkthrough UI/UX defects.

**Files touched:** `DESIGN.md`, `src/index.css`, `src/data/resume.js`, `src/hooks/useTheme.js`, `src/hooks/useActiveSection.js`, `src/App.jsx`, `src/components/ui/Section.jsx`, `src/components/ui/ThemeToggle.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Journey.jsx`, `src/components/Projects.jsx`, `src/components/TechFoundations.jsx`, `src/components/Certifications.jsx`, `src/components/Volunteering.jsx`, `src/components/Pursuits.jsx`, `src/components/Footer.jsx`, and `PORTFOLIO_LOG.md`.

**What changed:**
1. **Option C Color System (`DESIGN.md`, `src/index.css`, `useTheme.js`, `ThemeToggle.jsx`):** Set Light Mode (`#F5F4EF` canvas, `#FFFFFF` surface, `#ECEAE2` mat, `#14532D` Forest Emerald accent) as the default initial mode persisted to `localStorage`, paired with Dark Mode (`#0E1311` canvas, `#161D1A` surface, `#1E2723` mat, `#34D399` Emerald Mint accent). Reserved accent green strictly for clickable actions and active states.
2. **Unboxed Editorial Layout (`App.jsx`, `Section.jsx`, `Hero.jsx`, `Journey.jsx`, `Projects.jsx`, `TechFoundations.jsx`, `Certifications.jsx`, `Volunteering.jsx`, `Pursuits.jsx`):**
   - Standardized container alignment to `max-w-6xl mx-auto px-6` with `1px` hairline dividers.
   - `Hero.jsx`: Open 7/5 asymmetrical split with `VISAKHAPATNAM, IN` beneath the portrait.
   - `Journey.jsx`: Compact 3-row F-pattern ledger with dominant `font-display text-xl font-semibold` degree headlines, institution underneath, and identical neutral score pills across all 3 completed degrees.
   - `Projects.jsx`: Asymmetrical 5/7 spotlight (overview + compact 2x2 metric grid on left, interactive `Tabular Schema` / `Python Routine` switcher on right) and full-width `Responsive Web Application` secondary band with verified `Live Demo` and `Repository` links.
   - `TechFoundations.jsx`: Unboxed 2-column Swiss/editorial index (4 cols category title, 8 cols bordered skill tags).
   - `Certifications.jsx`: Uniform `aspect-[16/10]` toned archival mats (`#ECEAE2` / `#1E2723`, `p-3`, `object-contain`) and identical neutral `01`–`03` markers with React `createPortal` lightbox preserved.
   - `Volunteering.jsx`: Unboxed split screen with `vol-1.jpg` and corrected `KEY CIVIC EVENTS` metric eyebrow above `Vizag Navy Marathon & Yogasandhya`.
   - `Pursuits.jsx` & `resume.js`: Unboxed 5/7 split screen; set initial active node to `Badminton` (`180°` down) with `Singles & Doubles Court Play` subtitle, prevented `Karate` clipping with `whitespace-nowrap`, preserved cumulative 360° clockwise `onClick` rotation, and aligned `Literature` copy with non-fiction + English/Hindi poetry.
3. **Navbar & Footer Fixes (`Navbar.jsx`, `useActiveSection.js`, `Footer.jsx`):** Switched Navbar to `sticky top-0 z-50` with translucent canvas blur, fixed scroll-spy so Hero has no falsely active link, fixed Footer `GitHub` icon spacing (`shrink-0`), and consolidated Footer into a single-row aligned editorial bar.

### 2026-11-26 — Step 5: Editorial Monograph Grid, Botanical Sage Dark Mode, Natural Copy & Section Polish (`direction-5-refined`)
**Why:** Removed remaining coded prefixes (`01 //`–`06 //`) and `"Pursuits Beyond Code"` phrasing, unified the palette to Deep Forest (`#14532D`) + Botanical Sage (`#52B788`), tightened Hero viewport fit, replaced wireframe skill pills with clean typographic rows, and refined hobby copy and footer colophon.

**Files touched:** `DESIGN.md`, `src/index.css`, `src/data/resume.js`, `src/hooks/useActiveSection.js`, `src/App.jsx`, `src/components/ui/Section.jsx`, `src/components/ui/ThemeToggle.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Journey.jsx`, `src/components/Projects.jsx`, `src/components/TechFoundations.jsx`, `src/components/Certifications.jsx`, `src/components/Volunteering.jsx`, `src/components/Pursuits.jsx`, `src/components/Footer.jsx`, and `PORTFOLIO_LOG.md`.

**What changed:**
1. **Editorial Monograph Grid (`Section.jsx`, `Navbar.jsx`, `App.jsx`):** Removed all `01 //`–`06 //` prefixes and `"Pursuits Beyond Code"`. Structured sections into a 2-column monograph grid (`lg:col-span-3` plain-English title, `lg:col-span-9` content) with updated Navbar links (`Education`, `Projects`, `Stack`, `Certifications`, `Volunteering`, `Interests`) and removed the redundant `Contact` pill button.
2. **Botanical Sage & Forest Emerald Palette (`DESIGN.md`, `src/index.css`, `ThemeToggle.jsx`):** Preserved default Light Mode (`#F5F4EF` / `#14532D`) and updated Dark Mode to Warm Obsidian (`#111412`) with Botanical Sage (`#52B788`) accent.
3. **Hero & Scroll-Spy (`Hero.jsx`, `useActiveSection.js`):** Tightened Hero spacing (`py-12 lg:py-16`) with `Visakhapatnam, India` inside the portrait footer for clean `1440×810` above-the-fold fit, standardized `100K+` capitalization, and stripped stale `#projects` hashes on top-of-page load.
4. **Section Refinements:**
   - `Journey.jsx`: Removed calendar icons and tightened 3-row spacing (`B.Sc. Computer Science`, `Intermediate (MPC)`, `SSC`).
   - `Projects.jsx` & `resume.js`: Balanced 5/7 Hospital Pipeline spotlight (`100K+ Records`, `4.8% via IQR`, `< 1.4s Vectorized`, `28% Drop (>14d)`), updated Zeeshan Restaurant Website tech stack to `HTML5 · CSS3 · JavaScript` with `Live Demo` & `Repository`.
   - `TechFoundations.jsx`: Replaced 22 wireframe pill boxes with clean middot-separated (`·`) typographic rows.
   - `Certifications.jsx`: Removed `01–03` index pills, deepened archival mats (`#E6E2D6` Light / `#1E2521` Dark, `p-4`), kept `"View Credential"` hover cue and `createPortal` lightbox.
   - `Volunteering.jsx`: Balanced 3-column metrics (`20+ Volunteers Led`, `1,000+ Event Attendees`, `Major Civic Ops: Vizag Navy Marathon & Yogasandhya`).
   - `Pursuits.jsx` & `resume.js`: Replaced stiff hobby bullets with warm conversational copy for Chess, Karate, Badminton, and Reading & Poetry, removed the icon box, kept `Badminton` (`180°` down) default and cumulative 360° clockwise rotation.
   - `Footer.jsx`: Replaced duplicate nav row with a single colophon bar featuring one-click `Copy Email` (`"Copied"` feedback), `GitHub`, `LinkedIn`, and `Resume (PDF)`.

### 2026-11-26 — Step 5 Visual QA Fixes: Hero Portrait Caption & Projects Table Fit (`direction-5-refined`)
**Why:** Resolved 2 layout clipping defects reported by `@visual-qa` at `1440×810`.

**Files touched:** `src/components/Hero.jsx`, `src/components/Projects.jsx`, and `PORTFOLIO_LOG.md`.

**What changed:**
- `Hero.jsx`: Moved `aspect-[4/5] overflow-hidden` onto the inner image wrapper so the `B.Sc. CS` / `Visakhapatnam, India` footer bar renders visibly inside the portrait frame without being clipped.
- `Projects.jsx`: Removed `min-w-[440px]` and tightened cell padding/sizing on the `Tabular Schema` table so all columns fit cleanly without horizontal scrolling at `1440px`.

### 2026-11-26 — Step 6: Editorial Magazine Grid, Font System Upgrade & 5-Tier Hierarchy (`direction-5-refined`)
**Why:** Re-architected the portfolio from a squeezed 3/9 monograph rail into a cohesive `max-w-5xl` editorial magazine grid, upgraded typography to `Bricolage Grotesque` + `Plus Jakarta Sans` + `IBM Plex Mono`, and enforced a strict 5-tier visual hierarchy across every section.

**Files touched:** `index.html`, `src/index.css`, `DESIGN.md`, `src/App.jsx`, `src/components/ui/Section.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Journey.jsx`, `src/components/Projects.jsx`, `src/components/TechFoundations.jsx`, `src/components/Certifications.jsx`, `src/components/Volunteering.jsx`, `src/components/Pursuits.jsx`, `src/components/Footer.jsx`, and `PORTFOLIO_LOG.md`.

**What changed:**
1. **Editorial Font System & 5-Tier Hierarchy (`index.html`, `src/index.css`, `DESIGN.md`):**
   - Loaded `Bricolage Grotesque` (600, 700), `Plus Jakarta Sans` (400, 500, 600, 700), and `IBM Plex Mono` (400, 500 with `tabular-nums`) and mapped them to `--font-display`, `--font-sans`, and `--font-mono`.
   - Enforced the 5-tier scale across all components: Hero Name (`H1`, 54px desktop), Section Headings (`H2`, 28px), Entry Titles (`H3`, 19px), Body Copy (15–15.5px, `leading-[1.68]`, `max-w-[62ch]`), and Micro Metadata (`11.5px` uppercase `tracking-[0.08em]`).
2. **Cohesive `max-w-5xl` Editorial Magazine Grid (`Section.jsx`, `App.jsx`, `Navbar.jsx`, `Footer.jsx`):**
   - Removed the `lg:col-span-3` left rail and standardized all sections, Navbar, Hero, and Footer on `max-w-5xl mx-auto px-6` with `py-14 lg:py-16` and `border-t border-[var(--border-subtle)]`.
   - Added a unified horizontal section header (`H2` on left, hairline divider in middle, concise right-aligned context label: `2021 — 2026`, `Data & Web`, `Core Competencies`, `Verified`, `Vizag Volunteers`, `Off-Screen`).
3. **Section Layout Upgrades:**
   - `Hero.jsx`: Balanced 8/4 split (`lg:col-span-8` left typography + CTAs; `lg:col-span-4` right portrait card with integrated `Visakhapatnam, India` caption bar).
   - `Journey.jsx`: Full-width 3-column horizontal ledger (`B.Sc. Computer Science`, `Intermediate (MPC)`, `SSC`) separated by vertical hairline dividers, `IBM Plex Mono` years at top, and neutral score pills anchored at the bottom.
   - `Projects.jsx`: Height-matched 5/7 Hospital Pipeline spotlight (`IBM Plex Mono` 2×2 KPI grid + `Tabular Schema` / `Python Routine` switcher) and full-width Zeeshan Restaurant Website band (`Live Demo` & `Repository`).
   - `TechFoundations.jsx`: 4-row aligned specification table (`md:col-span-4` category label, `md:col-span-8` middot-separated skill list).
   - `Certifications.jsx`: Full-width 3-column archival gallery with `aspect-[16/10]` warm archival mats and intact `createPortal` lightbox.
   - `Volunteering.jsx`: Balanced 5/7 split with `vol-1.jpg` on left and narrative + 3-column impact metrics (`20+` Volunteers Led, `1,000+` Attendees Coordinated, `Vizag Navy Marathon & Yogasandhya`) on right.
   - `Pursuits.jsx`: Balanced 5/7 split with interactive radial dial (cumulative 360° clockwise `onClick` rotation, `Badminton` default at `180°`, untruncated `Karate`) and active hobby typography + photo on right.

### 2026-11-26 — Step 7: Spacing, Alignment & Code-Cutoff Fixes + Editorial Motion Choreography (`direction-5-refined`)
**Why:** Fixed walkthrough layout, spacing, and code-cutoff issues and added refined Framer Motion choreography across navigation, hero, interactive tabs, and the interests dial.

**Files touched:** `src/index.css`, `src/data/resume.js`, `src/components/ui/Section.jsx`, `src/components/Navbar.jsx`, `src/components/Hero.jsx`, `src/components/Journey.jsx`, `src/components/Projects.jsx`, `src/components/TechFoundations.jsx`, `src/components/Certifications.jsx`, `src/components/Volunteering.jsx`, `src/components/Pursuits.jsx`, and `PORTFOLIO_LOG.md`.

**What changed:**
1. **Sticky Glass Navbar & Scroll Alignment (`Navbar.jsx`, `Section.jsx`, `src/index.css`):** Added `2px` `useScroll` + `useSpring` progress bar, `layoutId="activeNavIndicator"` scroll-spy underline, `scroll-mt-24` on sections (without duplicate `scroll-padding-top` stacking), and `viewport={{ once: true, amount: 0.15 }}` on sections.
2. **Hero & Education (`Hero.jsx`, `Journey.jsx`):** Added staggered mount choreography and CTA hover lift on Hero with compact `VISAKHAPATNAM, INDIA` portrait caption; tightened Education padding (`py-12 lg:py-14`) and expanded score pill padding (`px-3.5 py-1.5 whitespace-nowrap`).
3. **Projects (`Projects.jsx`, `resume.js`):** Added `px-4 py-2.5` table cell padding, formatted `Python Routine` to `<= 68` chars per line (zero cutoff), added `layoutId="activeProjectTab"` + `AnimatePresence mode="wait"` tab transitions, and restructured Zeeshan Restaurant into a balanced 7/5 split with architectural highlights and a Core Stack action card.
4. **Tech Stack, Certifications & Volunteering (`TechFoundations.jsx`, `Certifications.jsx`, `Volunteering.jsx`):** Converted Technical Stack into a 2×2 editorial grid (`border-t pt-5`); reduced Certifications archival mat padding to `p-2.5` with aligned 2-line subtitle heights and hover zoom; vertically centered Volunteering 5/7 split with a single-line `Vizag Volunteers • Visakhapatnam` caption.
5. **Interests Dial & Hobby Panel (`Pursuits.jsx`):** Added spring-driven pointer rotation (`stiffness: 120, damping: 18`), animated pulse ring on the active node, `whileHover`/`whileTap` node feedback, and `AnimatePresence mode="wait"` hobby card transitions while preserving cumulative 360° clockwise rotation and untruncated `Karate`.
