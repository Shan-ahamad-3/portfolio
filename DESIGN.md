# DESIGN.md — Direction 5 (Editorial Magazine Grid, Botanical Sage & Forest Emerald)

> Design specification for Mohammad Zeeshan Ahamad's portfolio (`direction-5-refined`), strictly aligned with `.agents/rules/portfolio-rules.md`.

## 1. Editorial Font System & 5-Tier Visual Hierarchy
- **Display (`--font-display`):** `Bricolage Grotesque` (weights 600, 700, tracking `-0.03em`) for Hero name, section headings, and entry titles.
- **Body (`--font-sans`):** `Plus Jakarta Sans` (weights 400, 500, 600) for descriptions, navigation, buttons, and narrative text.
- **Monospace (`--font-mono`):** `IBM Plex Mono` (weights 400, 500, `font-variant-numeric: tabular-nums`) strictly for years, KPI numbers, schema columns, and Python/SQL code—never for section headings.

### 5-Tier Scale
1. **Hero Name (`H1`):** `text-4xl sm:text-5xl lg:text-[54px] font-bold leading-[1.06] tracking-[-0.03em]` (`--font-display`)
2. **Section Headings (`H2`):** `text-2xl sm:text-[28px] font-bold tracking-[-0.02em]` (`--font-display`), never oversized banners and never prefixed with `01 //`
3. **Entry Titles (`H3`):** `text-lg sm:text-[19px] font-semibold leading-snug` (`--font-display`)
4. **Body Copy:** `text-[15px] sm:text-[15.5px] leading-[1.68] max-w-[62ch]` (`--font-sans`)
5. **Micro Metadata / Labels:** `text-[11.5px] font-medium uppercase tracking-[0.08em]` (`--font-sans` or `--font-mono` for numerals)

## 2. Unified Botanical Sage & Forest Emerald Palette
- **Light Mode (Default — `[data-mode="light"]`):**
  - Canvas: `#F5F4EF` (Warm Alabaster)
  - Elevated Surface: `#FFFFFF`
  - Toned Mat: `#E8E5DC` (Cert archival mat: `#E6E2D6`)
  - Primary Ink: `#161B18`
  - Muted Ink: `#4A5550`
  - Hairline Borders: `#D4D0C5`
  - Primary Accent: `#14532D` (Deep Forest, hover `#166534`, text on accent `#FFFFFF`)
- **Dark Mode (`[data-mode="dark"]`):**
  - Canvas: `#111412` (Warm Obsidian)
  - Elevated Surface: `#181D1A`
  - Toned Mat: `#202723` (Cert archival mat: `#1E2521`)
  - Primary Ink: `#ECEFED`
  - Muted Ink: `#A3B1AA`
  - Hairline Borders: `#2B342F`
  - Primary Accent: `#52B788` (Botanical Sage, hover `#6EE7B7`, ink on accent `#0A140F`)
- **Strict Color Discipline:** Reserve Deep Forest / Botanical Sage strictly for clickable buttons, links, and active interactive states. Static badges, score pills, and typographic skill rows use neutral tones.

## 3. Cohesive `max-w-5xl` Editorial Magazine Grid
- **Container & Rhythm:** Every section, Navbar, Hero, and Footer shares the `max-w-5xl mx-auto px-6` alignment axis with `py-14 lg:py-16` and `border-t border-[var(--border-subtle)]`.
- **Unified Section Header Pattern:** Crisp horizontal editorial header at the top of each section: `H2` title on left, subtle horizontal hairline divider in middle, concise right-aligned context label (`2021 — 2026`, `Data & Web`, `Core Competencies`, `Verified`, `Vizag Volunteers`, `Off-Screen`).
- **Hero:** Balanced 8/4 split (`lg:col-span-8` left typography + CTAs; `lg:col-span-4` right portrait card with integrated `Visakhapatnam, India` caption bar) fitting cleanly within a single `1440×810` desktop viewport.
- **Education:** Strictly the 3 completed degrees (`B.Sc. Computer Science`, `Intermediate (MPC)`, `SSC`) in a full-width 3-column horizontal ledger (`grid-cols-1 md:grid-cols-3 gap-8`) separated by vertical hairline dividers (`md:border-l`), with `IBM Plex Mono` year at top, `Bricolage Grotesque` degree title, institution underneath, and neutral score pill anchored at bottom.
- **Projects:** Balanced 5/7 spotlight for Hospital Appointment Pipeline (left: narrative + 2×2 `IBM Plex Mono` KPI grid + takeaway; right: height-matched `Tabular Schema` / `Python Routine` console) + full-width Zeeshan Restaurant Website band (`HTML5`, `CSS3`, `JavaScript`, `Live Demo` & `Repository`).
- **Technical Stack:** Clean 4-row aligned specification table (`md:grid-cols-12`: `md:col-span-4` category label on left, `md:col-span-8` typographic skill list with middot separators on right, separated by `divide-y` hairlines)—zero wireframe pill boxes.
- **Certifications:** Full-width 3-column archival gallery (`grid-cols-1 md:grid-cols-3 gap-6`) with `aspect-[16/10]` warm archival mats (`#E6E2D6` Light / `#1E2521` Dark, `p-4`) with `"View Credential"` hover cue and React `createPortal` lightbox.
- **Volunteering:** Balanced 5/7 split (`lg:col-span-5` single `vol-1.jpg` framed photo on left; `lg:col-span-7` narrative + aligned 3-column impact metrics on right).
- **Interests:** Balanced 5/7 split with interactive radial dial on left (`Badminton` default at `180°` down, cumulative 360° clockwise rotation on `onClick`, `whitespace-nowrap` labels) paired with active hobby typography and framed photography on right.
- **Footer:** Single colophon bar (`ZEESHAN.` + `© 2026 Mohammad Zeeshan Ahamad` on left; one-click `Copy Email`, `GitHub`, `LinkedIn`, `Resume (PDF)` on right).

## 4. Layout Math & GPU-Safe Motion
- **Touch Targets:** Minimum 44x44px (`min-h-[44px] min-w-[44px]`) on all interactive controls.
- **Motion:** 50ms row stagger (`staggerChildren: 0.05`), `scale(0.95)` modal origin, ~50% faster exits, `ease-in-out` switches, zero bounce, `viewport={{ once: true, amount: 0.1 }}`.
