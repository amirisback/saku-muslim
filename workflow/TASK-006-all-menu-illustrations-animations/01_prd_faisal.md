# TASK-006: All-Menu Supportive Illustrations & Calm Animations - Product Requirement Document (PRD)

> **Author:** Faisal (Product Manager & Business Analyst)  
> **Status:** FROZEN  
> **Date:** 2026-12-19  
> **Predecessor:** `TASK-005-homepage-illustrations-animations` (Completed)

---

## 1. Business Objective & Context

### Problem Statement
`TASK-005` established a serene, architectural SVG illustration library (`src/components/shared/home-illustrations.tsx`) and reduced-motion-safe CSS motion utilities (`src/app/globals.css`) on the homepage (`/`). However, all 7 remaining menu routes (8 client view components) still feel visually flat, inconsistent with the homepage identity, or contain overly energetic default Tailwind animations:

1. **Visual Discontinuity Across Menus:** Subpages (`/jadwal-sholat`, `/quran`, `/quran/[id]`, `/kiblat`, `/doa-dzikir`, `/asmaul-husna`, `/zakat`, `/kalender-hijriah`) render plain emerald hero banners and utility cards without domain-relevant geometric or architectural artwork.
2. **Missing Functional Visualizers:** Interactive worship tools lack calm visual progress feedback: `/jadwal-sholat` checklist does not reuse `PrayerProgressArc`, `/doa-dzikir` Tasbih lacks a radial progress ring bound to `tasbihCount / tasbihTarget`, and `/kiblat` lacks a subtle geometric compass ring ornament and calm alignment glow.
3. **Unrestrained Motion on Subpages:** `src/app/kiblat/qibla-compass.tsx` uses Tailwind's loud `animate-bounce` (line 196) when facing Qibla, `src/app/jadwal-sholat/prayer-view.tsx` uses `animate-pulse` (line 212) on the active prayer dot, and `src/app/quran/[id]/surah-reader.tsx` uses `animate-pulse` (line 359) on the active playing Tartil button without `prefers-reduced-motion` opt-in gating.

### Aesthetic Direction: "Mendukung tapi Ga Lebay" (Supportive, Serene, Dignified)
- **Tone:** Consistent with `TASK-005` homepage. Calm, architectural Islamic companion where visual craft supports worship focus without distracting from prayer times, Quran verses, compass bearings, or calculations.
- **Illustration Style:** Crisp, lightweight bespoke inline SVGs using `currentColor`, calibrated low opacity (`<= 0.14` for background watermarks), and clean clip framing inside `overflow-hidden` containers. Reuse `home-illustrations.tsx` components where semantically fitting (`HeroGeometricGrid`, `MosqueSkylineBackdrop`, `CelestialStarAccent`, `VerseOrnamentIllustration`, `VerseDividerRule`, `PrayerProgressArc`, `QuickMenuCornerAccent`, `QuickMenuHeaderAccent`), and add domain-specific components in a new `src/components/shared/menu-illustrations.tsx`.
- **Motion Philosophy:** Compositor-only (`transform`, `opacity`, plus discrete SVG `stroke-dashoffset` where functional). Strictly opted in under `@media (prefers-reduced-motion: no-preference)`. Zero bounce, zero rapid pulse/flash, zero blur repaint transitions, and zero layout shifts.

### User Persona & Impact Metrics
- **Persona:** Daily Muslim web/PWA users navigating between prayer schedules, Quran reading, Qibla direction, daily prayers/tasbih, 99 Names, zakat calculation, and Hijri calendar on mobile (`390px`), tablet (`768px`), and desktop (`1280px` / `1440px`) in Light or Dark mode.
- **Impact Metrics:**
  - **Coverage:** 100% of remaining menus (7 routes / 8 view components) upgraded with bespoke inline SVG artwork and calm entrance/interaction motion.
  - **Motion Safety:** 100% of new and updated animations gated by `@media (prefers-reduced-motion: no-preference)`; zero `animate-bounce` remaining on `/kiblat`.
  - **Zero Bloat & Regression:** `0` new npm dependencies, `0px` horizontal overflow across all 4 viewports, `>= 44x44px` touch targets on touched controls, and 100% pass rate on lint, Vitest, production build, and Playwright E2E (including `TASK-005` homepage).

### User Stories
- **US-01:** As a daily user opening any Saku Muslim menu, I want subtle, domain-relevant Islamic illustrations so every page feels cohesive with the homepage without crowding the text or data.
- **US-02:** As a user sensitive to motion, I want animations to stay calm and respect `prefers-reduced-motion: reduce` so content is immediately visible and comfortable to read.
- **US-03:** As a worshipper using Prayer Tracker, Digital Tasbih, or Qibla Compass, I want quiet visual progress and alignment cues (arc, ring, subtle glow) instead of jarring bouncing alerts.

---

## 2. Scope & Boundaries

### In Scope
1. **Shared Illustration Modules:**
   - Create `src/components/shared/menu-illustrations.tsx` with domain-specific, reusable inline SVG components for subpage heroes, dividers, ornaments, and functional visualizers.
   - Reuse existing exports from `src/components/shared/home-illustrations.tsx` where appropriate without breaking homepage usage.
2. **All 7 Menu Routes (8 Client View Components):**
   - `/jadwal-sholat` -> `src/app/jadwal-sholat/prayer-view.tsx`: City header card, emerald hero next-prayer banner (skyline/geometric backdrop), 7 prayer cards grid (replace ungated `animate-pulse` dot), 5-prayer tracker checklist synced with `PrayerProgressArc`, monthly timetable header polish.
   - `/quran` -> `src/app/quran/quran-directory.tsx`: Emerald hero banner with Last Read card (Mushaf/geometric accent), smart search + popular pills, tabs Surah/Juz/Nuzul + grid corner accents.
   - `/quran/[id]` -> `src/app/quran/[id]/surah-reader.tsx`: Sticky reader bar (minimal/clean), emerald surah meta header banner, Bismillah ornament block (rendered strictly when `surah.bismillahPre && surah.number !== 1`), gate ungated `animate-pulse` on active playing Tartil button (line 359) with `motion-safe:animate-pulse`, ayah cards list (subtle dividers/accents that never crowd Arabic text).
   - `/kiblat` -> `src/app/kiblat/qibla-compass.tsx`: Header card, interactive compass dial card with subtle geometric dial ring ornament, `data-qibla-aligned={isFacingQibla ? "true" : "false"}`, and calm facing-Qibla alignment glow (replace `animate-bounce` on line 196 with `motion-safe:animate-qibla-settle`), stats row, guidance cards.
   - `/doa-dzikir` -> `src/app/doa-dzikir/doa-view.tsx`: Emerald header banner with Doa/Tasbih tabs, Doa cards list corner accents, Tasbih interactive tap circle with functional radial progress ring synced to `tasbihCount / tasbihTarget`.
   - `/asmaul-husna` -> `src/app/asmaul-husna/names-view.tsx`: Emerald header banner, search bar, 99 names grid (subtle tile ornament), detail modal ornament framing.
   - `/zakat` -> `src/app/zakat/zakat-view.tsx`: Emerald header banner with nisab pill, 3 tabs (income/maal/fitrah), input/result card pairs with understated geometric framing.
   - `/kalender-hijriah` -> `src/app/kalender-hijriah/calendar-view.tsx`: Emerald header banner with Hijri date medallion (celestial/lunar crest), monthly dual calendar grid, Islamic events timeline ornament accents.
3. **Calm CSS Motion Utilities (`src/app/globals.css`):**
   - Reuse existing `.animate-home-enter`, `.animate-delay-0/70/140/200`, `.animate-celestial-drift`, `.animate-gentle-breathe`, `.animate-check-pop`, `.prayer-arc-progress`, `.prayer-arc-step-0..5`, and `.hero-radial-halo`.
   - Add minimal new keyframes/utilities only where needed (e.g., calm Qibla alignment glow/fade, Tasbih ring transition, optional small stagger delays), strictly inside `@media (prefers-reduced-motion: no-preference)`.
4. **Global Navigation Scope Decision:**
   - `src/components/shared/header.tsx` (completed in `TASK-004-header-ui-polish`) and `src/components/shared/bottom-nav.tsx` are kept untouched to avoid unnecessary churn and preserve `TASK-004` sign-off integrity. Any alignment adjustments are limited to inside each page view container.
5. **Automated Verification:**
   - Extend unit tests (Vitest) and Playwright E2E coverage to validate new illustration attributes, reduced-motion behavior, functional visualizer state sync, multi-viewport overflow, and Light/Dark visual proof.

### Out of Scope (YAGNI)
- No changes or regressions to homepage `/` (`src/app/page.tsx`, `src/app/_components/home-hero.tsx`, or `src/components/shared/ramadhan-ornaments.tsx`).
- No modifications to `Header` layout/logic from `TASK-004` or `BottomNav`.
- No new backend endpoints, API integrations, database schemas, or environment variables.
- No new npm dependencies (no Framer Motion, GSAP, Lottie, or external illustration/icon packs).
- No changes to business calculation logic (prayer times, Qibla bearing formulas, zakat nisab/math, Hijri conversion, Quran audio/API data, or `localStorage` key schemas).
- No heavy raster images, canvas/WebGL effects, confetti bursts, or loud looping animations.
- No refactoring of pre-existing dynamic inline `style={{ transform: ... }}` sites in `src/app/kiblat/qibla-compass.tsx` (lines 216 degree ticks, 238 needle container, 247 Qibla gold pointer); the zero-inline-style rule in AC-02 scopes strictly to `[data-illustration]` nodes and their descendants.

---

## 3. Acceptance Criteria (AC Matrix)

- [ ] **AC-01: Complete Coverage Across All 7 Menu Routes / 8 View Components**
  ```gherkin
  Scenario: Every non-home menu view renders domain-relevant bespoke inline SVG artwork
    Given a user navigates to each menu route in Light or Dark mode:
      "/jadwal-sholat", "/quran", "/quran/1", "/kiblat", "/doa-dzikir", "/asmaul-husna", "/zakat", and "/kalender-hijriah"
    When each page finishes rendering
    Then each view renders at least one domain-appropriate inline SVG illustration from "menu-illustrations.tsx" or reused from "home-illustrations.tsx"
    And artwork matches the domain motif (skyline/arc for prayer, mushaf/rosette for Quran, compass ring/star for Qibla, tasbih ring/crescent for Doa & Dzikir, calligraphic rosette for Asmaul Husna, balance/geometric crest for Zakat, lunar medallion/timeline for Hijri Calendar)
    And no view introduces external raster images or unapproved icon libraries
  ```

- [ ] **AC-02: Accessibility, Opacity Restraint, and Zero Inline Styles on New Decorative SVGs**
  ```gherkin
  Scenario: All newly added decorative SVGs remain non-intrusive, accessible, and style-attribute free
    Given the DOM is inspected across all 8 menu views after rendering
    When querying all newly added decorative SVG elements carrying data-illustration attributes
    Then every decorative SVG includes aria-hidden="true", focusable="false", pointer-events-none, select-none, and a unique kebab-case data-illustration="<name>" attribute
    And background watermark layers inside emerald heroes and card corners use restrained opacity (<= 0.14) so foreground copy stays primary
    And zero [data-illustration] SVG elements or their descendants use inline React style={...} props (pre-existing dynamic transform styles on qibla-compass.tsx lines 216, 238, and 247 are explicitly excluded)
  ```

- [ ] **AC-03: Calm Compositor-Only Animations with Strict Reduced-Motion Opt-In**
  ```gherkin
  Scenario: Motion remains gentle under no-preference and completely calm under reduce
    Given a user visits any of the 8 menu views with prefers-reduced-motion set to "no-preference"
    When the page enters and the user interacts with tabs, cards, or compass alignment
    Then animations use only compositor-friendly properties (transform, opacity) plus discrete SVG stroke-dashoffset transitions where functional
    And "src/app/kiblat/qibla-compass.tsx" no longer uses "animate-bounce" on the facing-Qibla banner (line 196), replacing it with "motion-safe:animate-qibla-settle"
    And "src/app/jadwal-sholat/prayer-view.tsx" (line 212 active prayer dot) and "src/app/quran/[id]/surah-reader.tsx" (line 359 active playing Tartil button) gate "animate-pulse" with "motion-safe:animate-pulse"

  Scenario: Reduced-motion users see immediate full-opacity content with zero active animations
    Given a user has prefers-reduced-motion set to "reduce"
    When any of the 8 menu views loads
    Then all entrance, ambient, and continuous animations added or touched by TASK-006 are inactive
    And every section, card, modal, and interactive control renders immediately at full visibility (opacity: 1)
  ```

- [ ] **AC-04: Functional Interactive Visualizers Preserving Existing State**
  ```gherkin
  Scenario: Prayer tracker arc syncs with checklist state on /jadwal-sholat
    Given a user opens "/jadwal-sholat"
    When the user toggles any of the 5 fardhu prayer buttons (Subuh, Dzuhur, Ashar, Maghrib, Isya)
    Then the PrayerProgressArc updates data-completed-steps (0 through 5) and stroke-dashoffset class in sync with the checked count
    And existing checklist persistence in localStorage continues to work unchanged

  Scenario: Digital Tasbih radial progress ring syncs with count and target on /doa-dzikir
    Given a user opens "/doa-dzikir" and switches to the Tasbih tab
    When the user selects a target (33, 99, 100, or Bebas/0), taps the counter circle, or clicks Reset
    Then the radial SVG progress ring (data-illustration="tasbih-progress-ring") exposes data-count, data-target, data-mode ("bounded" | "free"), and data-progress-pct
    And bounded targets (33, 99, 100) hide the arc at count === 0 (opacity-0) and map progress via SVG presentation attributes (pathLength={100}, strokeDasharray={100}, strokeDashoffset={100 - ratio * 100}) with zero inline style props
    And free mode (target === 0) renders a neutral dashed ring with zero NaN or Infinity values
    And existing counter, round completion, audio, vibration, and preset selection behavior remain unchanged

  Scenario: Compass dial ornament and alignment glow respond calmly on /kiblat
    Given a user opens "/kiblat"
    When the compass renders in either unaligned or facing-Qibla state
    Then the dial wrapper or facing banner exposes data-qibla-aligned="true" or "false"
    And the dial displays a subtle geometric ring ornament that does not obscure U/T/S/B markers or the Qibla needle
    And the facing-Qibla state applies a calm visual highlight/glow via motion-safe:animate-qibla-settle without bouncing or layout jitter

  Scenario: Quran Bismillah ornament respects surah edge cases on /quran/[id]
    Given a user navigates to "/quran/1" (Al-Fatihah), "/quran/2" or "/quran/36", and "/quran/9" (At-Taubah)
    When each surah page renders
    Then "/quran/1" does not duplicate Bismillah inside the ornament block
    And "/quran/2" or "/quran/36" renders the Bismillah ornament block cleanly
    And "/quran/9" omits the Bismillah ornament block because surah.bismillahPre is false
  ```

- [ ] **AC-05: Light/Dark Theme Harmony and WCAG AA Contrast Preservation**
  ```gherkin
  Scenario: Illustrated surfaces keep readable contrast in both Light and Dark themes
    Given each of the 8 menu views is rendered in both Light and Dark modes
    When inspecting stacked illustration backdrops and foreground typography
    Then decorative backdrop layers sit on z-0 inside relative overflow-hidden containers while interactive text and controls sit on relative z-10
    And SVG strokes/fills rely on theme-aware currentColor / Tailwind semantic classes matching src/app/globals.css
    And no text, badge, input, button, or Arabic script loses WCAG AA readability against illustrated backgrounds
  ```

- [ ] **AC-06: Responsive Integrity, Touch Targets, and Zero Regression**
  ```gherkin
  Scenario: All illustrated menus remain stable across viewports and pass full test gates
    Given all 8 menu views are opened at 390px, 768px, 1280px, and 1440px viewport widths
    When inspecting layout bounds, interactive controls, and console logs
    Then horizontal scroll overflow is strictly 0px at every tested viewport
    And all interactive controls touched by TASK-006 maintain >= 44x44px minimum touch target size (min-h-[44px], plus min-w-[44px] for icon buttons such as search clear "X")
    And zero console errors or uncaught page errors occur
    And package.json contains zero newly added dependencies
    And TypeScript strict check, "bun run lint", "bun run test", "bun run build", and Playwright E2E (including TASK-005 homepage tests) all exit with status 0
  ```

---

## 4. Technical Constraints & Frozen Contracts (Phase 2 Alignment)

### Shared Module Structure
- **New:** `src/components/shared/menu-illustrations.tsx` (12 bespoke domain SVGs)
  - Pure server/client-safe stateless SVG React components (no `"use client"` required unless needed, zero external deps, zero inline `style` props).
  - Consistent props contract extending `{ className?: string }` (plus typed numeric/boolean props only for functional visualizers like `TasbihProgressRing`).
- **Existing (Reused Read-Only):** `src/components/shared/home-illustrations.tsx`
  - Preserve all 8 existing exports unchanged so `TASK-005` homepage behavior and tests stay untouched.
- **Stylesheet & Motion:** `src/app/globals.css`
  - Keep all Tailwind v4 `@variant dark` and existing `TASK-005` animation rules intact.
  - Wrap every new keyframe activation and transition rule inside `@media (prefers-reduced-motion: no-preference)`.
  - **`TasbihProgressRing` Contract (Frozen):** Use SVG presentation attributes (`pathLength={100}`, `strokeDasharray={100}`, `strokeDashoffset={100 - ratio * 100}`) with zero inline `style=` and zero 101-class CSS bloat. Bounded targets (`33`/`99`/`100`): `opacity-0` at `count === 0`. Free mode (`target === 0`): neutral dashed ring, zero `NaN`/`Infinity`. Attributes: `data-illustration="tasbih-progress-ring"`, `data-count`, `data-target`, `data-mode` (`bounded` | `free`), `data-progress-pct`.
  - **Inert `animate-in fade-in` & Hydration Safety:** Leave inert `animate-in fade-in` (`tw-animate-css` not installed) untouched or swap to calm reduced-motion-safe utilities without adding npm deps; add `suppressHydrationWarning` only if a runtime hydration warning occurs on dynamic date/`localStorage` reads.

### Frozen Behavioral & Route Contracts
- Do not rename routes, tabs, ARIA roles/labels, search params, or `localStorage` keys across any of the 8 view components.
- Preserve existing Quran reader features (NU Online alignment, Bismillah block, sticky reader bar, audio controls), Zakat formulas (income/maal/fitrah), Hijri calendar conversion, Doa/Tasbih audio & haptics, Asmaul Husna detail modal, and Qibla bearing calculation.
- **Track B (Backend / DevOps):** **N/A.** Pure frontend presentation, bespoke SVG illustration, and CSS motion task with zero API, database, schema, or environment variable changes.

---

## 5. Cross-Role Alignment Meeting Log

### Cross-Role Alignment Meeting Log

| ID | Role(s) | Topic / Constraint | Resolution / Binding Decision |
|---|---|---|---|
| **R-1** | **Angel, Sandra** | Kiblat dynamic inline `style={{ transform: ... }}` sites (`qibla-compass.tsx` lines 216, 238, 247) | **Faisal (PM Decision):** Leave lines 216 (degree ticks), 238 (needle container), and 247 (Qibla gold pointer) untouched. AC-02 zero-inline-style checks scope strictly to `[data-illustration]` nodes and their descendants. |
| **R-2** | **Angel, Sandra** | Quran Bismillah rendering edge cases (`surah-reader.tsx:303`) | **Faisal (PM Decision):** Preserve `surah.bismillahPre && surah.number !== 1` guard. QA verifies `/quran/1` (no duplicate), `/quran/2` or `/quran/36` (ornament rendered), and `/quran/9` At-Taubah (no Bismillah). |
| **R-3** | **Sandra, Fiqry** | Additional ungated `animate-pulse` (`surah-reader.tsx:359` active Tartil button) alongside `prayer-view.tsx:212` | **Faisal (PM Decision):** Gate both `prayer-view.tsx:212` and `surah-reader.tsx:359` with `motion-safe:animate-pulse` so reduced-motion users see calm static active indicators. |
| **R-4** | **Angel, Fiqry** | `TasbihProgressRing` SVG implementation without CSS class bloat | **Faisal (PM Decision):** Adopt Angel's SVG presentation-attribute contract: `pathLength={100}`, `strokeDasharray={100}`, `strokeDashoffset={100 - ratio * 100}`, zero inline `style=`, zero 101-class CSS bloat. Bounded targets (`33`/`99`/`100`) use `opacity-0` at `count === 0`. Free mode (`target === 0`) renders a neutral dashed ring with zero `NaN`/`Infinity`. Required data attributes: `data-illustration="tasbih-progress-ring"`, `data-count`, `data-target`, `data-mode` (`bounded` \| `free`), `data-progress-pct`. |
| **R-5** | **Angel, Sandra** | Qibla facing-alignment testability and removal of `animate-bounce` (L196) | **Faisal (PM Decision):** Add `data-qibla-aligned={isFacingQibla ? "true" : "false"}` on the `/kiblat` compass dial wrapper or facing banner. Remove `animate-bounce` on line 196 and replace with `motion-safe:animate-qibla-settle`. |
| **R-6** | **Angel, Sandra** | Touch target sizing consistency with `TASK-005` | **Faisal (PM Decision):** Every control touched in `TASK-006` must meet `min-h-[44px]`, and icon-only buttons (such as search clear `X`) must also meet `min-w-[44px]`. |
| **R-7** | **Fiqry, Sandra** | Inert `animate-in fade-in` (`tw-animate-css` absent) and SSR hydration safety | **Faisal (PM Decision):** Leave inert `animate-in fade-in` classes untouched or swap to calm reduced-motion-safe utilities without adding npm dependencies. Add `suppressHydrationWarning` only if a runtime hydration warning occurs on dynamic date/`localStorage` reads. |
| **R-8** | **Angel, Fiqry, Bryan** | Shared illustration module boundary & Track B status | **Faisal (PM Decision):** Reuse `src/components/shared/home-illustrations.tsx` read-only and add 12 bespoke SVGs in `src/components/shared/menu-illustrations.tsx`. Track B (Backend/DevOps) is confirmed **N/A** (pure frontend presentation & motion task). |

**Contract Status:** **FROZEN** for Phase 3 (Frontend Build) and Phase 4 (QA Gate).

---

## 6. Execution Tracks (Fork-Join Pipeline)

- **Track A (UI/UX Design - Angel):** Deliver `workflow/TASK-006-all-menu-illustrations-animations/02_design_angel.md`.
- **Track B (Backend / DevOps - Bryan):** **N/A** (no backend/API/DB/env changes).
- **Track C (QA Prep & Gate - Sandra):** Prepare verification matrix and execute full regression/visual gate in `workflow/TASK-006-all-menu-illustrations-animations/04_qa_sandra.md` with screenshots in `proof/`.
- **Frontend Build (Fiqry):** Implement `menu-illustrations.tsx`, `globals.css` calm utilities, and integrate across all 8 menu views; document in `workflow/TASK-006-all-menu-illustrations-animations/03_build_frontend.md`.
- **Final Sign-off (Faisal):** Verify `AC-01` through `AC-06` and deliver `workflow/TASK-006-all-menu-illustrations-animations/05_signoff_faisal.md`.
