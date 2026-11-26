# DESIGN.md — Direction 5 (Editorial Refinement)

> Design specification for Mohammad Zeeshan Ahamad's portfolio (`direction-5-refined`), strictly aligned with `.agents/rules/portfolio-rules.md`.

## 1. Typography
- **Headings:** `Bricolage Grotesque` (1.25x modular scale).
- **Body:** `Manrope` (1.4–1.6 line-height).
- **Header Grammar:** Unified `01`–`06` numbering across all 6 main sections on one left alignment edge; never reuse `01–04` numbering inside subsection cards.

## 2. Colors
- **Dark Mode:** Warm Mocha `#140E0C`, Burnt Amber `#CB792C`, Sage Green `#9CAF88`, Champagne Gold `#F6D5A0`.
- **Light Mode:** Editorial Cream `#F1EEE8`, Deep Teal `#0E4F4A`, Coral `#CC5500` / `#FF6F5E`, crisp >= 4.5:1 borders and toggles.
- **Color Discipline:** Reserve the primary accent strictly for clickable actions and active states (no orange static education badges). Use one neutral/warm hue scale for secondary borders and uniform tech tags. Never rely on color alone for states (>= 4.5:1 text contrast).

## 3. Section Layout Map
- **Hero:** Asymmetrical two-thirds + one-third split (`B.SC. CS '26` tag only).
- **01 Academic Milestones:** F-Pattern hairline rows, 3 equal-height entries, uniform pill styling.
- **02 Projects:** Magazine / Asymmetrical spotlight (internship + `KEY RESULTS`) + compact secondary band (hackathon `Repository` link only).
- **03 Technical Foundations:** F-Pattern 2-column editorial index, uniform tech tags.
- **04 Certifications:** 3-column uniform 16:10 preview grid (no uneven letterboxing) + React `createPortal` lightbox.
- **05 Volunteering & 06 Pursuits:** Split Screen, zero nested cards inside outer frames (open canvas, hairline `border-t` rules, typographic hierarchy; borders only on interactive elements).

## 4. Components & Interactive Controls
- **Pursuits Dial:** Cumulative 360° clockwise rotation (`onClick` only), clearly visible Light Mode radial pointer beam, no `CADENCE` text or `Active Focus` badge, untruncated labels.
- **Touch Targets:** Minimum 44x44px (`min-h-[44px] min-w-[44px]`) on all interactive controls.

## 5. Layout Math & GPU-Safe Motion
- **Spacing & Radii:** Uniform sibling padding (4px/8px grid); `R_inner = R_outer - Padding`; one clean left alignment edge across `01`–`06`.
- **Motion:** 50ms row stagger (`staggerChildren: 0.05`), `scale(0.95)` modal origin, ~50% faster exits, `ease-in-out` switches, zero bounce, `viewport={{ once: true, amount: 0.1 }}`.
