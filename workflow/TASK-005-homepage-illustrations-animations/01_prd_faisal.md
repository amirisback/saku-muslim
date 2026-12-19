# TASK-005: Homepage Supportive Illustrations & Calm Animations - Product Requirement Document (PRD)

> **Author:** Faisal (Product Manager)  
> **Status:** ALIGNED  
> **Date:** 2026-12-19  

---

## 1. Business Objective & Aesthetic Direction

### Problem Statement
The Saku Muslim homepage (`src/app/page.tsx` -> `src/app/_components/home-hero.tsx`) currently feels visually sparse and static in regular (non-Ramadhan) mode:
1. **Empty Hero Canvas in Regular Mode:** While Ramadhan mode renders `ArabesquePattern` and `FanousIcon`, regular mode has zero background architectural or geometric artwork on the emerald hero card.
2. **Flat Utility Sections:** `Menu Utama Ibadah`, `Ayat Hari Ini`, and `Pelacak Sholat Fardhu Hari Ini` render purely functional containers without supportive visual cues, ornamental framing, or progress visualization.
3. **Uncontrolled Motion Primitives:** `src/app/globals.css` defines `@keyframes subtle-float` and `@keyframes ramadhan-pulse-glow` without `prefers-reduced-motion` gating, while regular homepage sections lack calm entrance transitions and restrained micro-interactions.

### Aesthetic Direction: "Serene, Supportive, Non-Lebay Islamic Companion"
- **Tone:** Tranquil, dignified, and devotional. Visual elements support focus on prayer times, daily Quranic reflection, and worship habits without competing with core data.
- **Illustration Style:** Lightweight, crisp bespoke inline SVGs (subtle mosque dome/minaret skyline silhouette, fine Islamic geometric lattice, delicate Mushaf/corner ornaments, and minimal celestial progress visuals) calibrated at low opacity so text contrast remains sharp.
- **Motion Philosophy ("Gak Lebay"):** Meditative, subtle, and purposeful. Short gentle entrances, slow ambient drift on decorative backdrops, and refined hover/toggle micro-interactions using compositor-only properties (`transform`, `opacity`). Zero bouncy spins, zero rapid pulsing/flashing, and zero layout thrashing.

### User Persona & Impact Metrics
- **Persona:** Daily Muslim web/PWA users checking prayer countdowns, reading the daily verse, and tracking 5 daily prayers on mobile (`390px`) and desktop (`1280px+`) in Light or Dark mode.
- **Impact Metrics:**
  - **Visual Cohesion:** 4 homepage bands upgraded with crisp inline SVG artwork in both Light and Dark themes without text overlap or contrast degradation (WCAG AA preserved).
  - **Motion Safety:** 100% of animations gated via `@media (prefers-reduced-motion: no-preference)` with compositor-only properties (`transform`, `opacity`).
  - **Stability & Zero Regression:** `0px` horizontal overflow across `390px`, `768px`, `1280px`, `1440px`, `0` new npm dependencies, and 100% pass rate on `bun run lint`, `bun run test`, `bun run build`, and Playwright E2E.

---

## 2. Scope & Boundaries

### In Scope
- Create a dedicated, lightweight bespoke SVG illustration module (e.g., `src/components/shared/home-illustrations.tsx`) containing reusable, `aria-hidden="true"` inline SVG artwork tailored for the homepage:
  - **Hero Regular Mode Backdrop:** Serene mosque architectural skyline silhouette + subtle Islamic geometric star/lattice watermark (`pointer-events-none select-none`), cleanly separated from Ramadhan-only `FanousIcon` and `ArabesquePattern`.
  - **Quick Action Menu (`Menu Utama Ibadah`):** Understated decorative geometric framing or section accent that elevates hierarchy without adding visual clutter.
  - **Daily Verse (`Ayat Hari Ini`):** Subtle ornamental Mushaf / Islamic corner filigree accent framing the Quranic card cleanly in Light and Dark modes.
  - **Daily Prayer Tracker (`Pelacak Sholat Fardhu Hari Ini`):** Minimal celestial/progress bar indicator visualizing completion (`0/5` to `5/5`) alongside smooth checkbox state feedback.
- Upgrade `src/app/globals.css` with restrained, compositor-only animation utilities (`transform`, `opacity`) strictly opted in under `@media (prefers-reduced-motion: no-preference)`, and retroactively gate existing `.animate-subtle-float` and `.animate-pulse-glow` under the same media query.
- Integrate subtle staggered section entrances, calm ambient decorative motion, and refined card/ribbon/checkbox micro-interactions into `src/app/_components/home-hero.tsx`.
- Add automated unit and Playwright verification covering regular vs Ramadhan mode rendering, reduced-motion visibility, multi-viewport layout integrity, and Light/Dark visual proof.

### Out of Scope (YAGNI)
- Zero new npm dependencies (no Framer Motion, GSAP, Lottie, or external icon/illustration packs).
- No changes to subpages (`/jadwal-sholat`, `/quran`, `/kiblat`, `/doa-dzikir`, `/asmaul-husna`, `/zakat`, `/kalender-hijriah`).
- No modifications to `Header`, `ThemeSwitcher`, `LanguageSwitcher`, `BottomNav`, or `Footer`.
- No backend, API, i18n routing, or prayer calculation logic changes.
- No heavy raster images, canvas/WebGL particle systems, or loud celebratory animations.

---

## 3. Acceptance Criteria (AC Matrix)

- [ ] **AC-01: Bespoke Supportive SVG Illustrations across Homepage Sections**
  ```gherkin
  Scenario: Homepage renders tasteful inline SVG illustrations across all main bands
    Given a user loads the Saku Muslim homepage ("/") in regular mode in either Light or Dark theme
    When the homepage sections render
    Then the Hero card displays a subtle architectural mosque skyline and geometric lattice backdrop without obstructing prayer times or countdown copy
    And the Quick Action Menu ("Menu Utama Ibadah") displays understated ornamental framing that complements the 7 tool cards
    And the Daily Verse ("Ayat Hari Ini") card renders a delicate ornamental Mushaf or geometric corner accent cleanly in Light and Dark themes
    And the Daily Prayer Tracker ("Pelacak Sholat Fardhu Hari Ini") displays a clean visual progress or celestial indicator synchronized with completed prayers (0/5 to 5/5)
    And every decorative SVG illustration carries aria-hidden="true" and pointer-events-none so assistive tech and pointer interactions are unaffected
  ```

- [ ] **AC-02: Calm, Restrained ("Gak Lebay") Motion Language**
  ```gherkin
  Scenario: Homepage animations remain meditative, subtle, and GPU-composited
    Given a user visits the homepage with standard motion preferences (prefers-reduced-motion: no-preference)
    When the page enters and the user interacts with homepage controls
    Then main homepage bands reveal with a soft, staggered fade and slight upward shift using only transform and opacity
    And decorative background SVG elements exhibit slow, gentle ambient drift with calm pacing and no rapid flashing, bouncing, or spinning
    And Quick Action Menu cards, the 5-prayer time ribbon, and Prayer Tracker checkboxes respond with smooth, restrained micro-interactions on hover, focus, and toggle
  ```

- [ ] **AC-03: Accessibility & `prefers-reduced-motion` Compliance**
  ```gherkin
  Scenario: Reduced-motion users see immediate static final states with preserved contrast
    Given a user has prefers-reduced-motion set to reduce at the OS or browser level
    When the homepage loads in regular or Ramadhan mode
    Then all entrance, ambient, and continuous animations (including subtle-float and pulse-glow) are inactive via @media (prefers-reduced-motion: no-preference) opt-in rules
    And every homepage section and card renders immediately at full visibility (opacity: 1) without being trapped invisible
    And text contrast over all illustrated surfaces maintains WCAG AA legibility in both Light and Dark themes
  ```

- [ ] **AC-04: Regular vs Ramadhan Visual Mode Separation & Non-Regression**
  ```gherkin
  Scenario: Regular mode displays everyday Islamic artwork without leaking Ramadhan elements
    Given the homepage renders in default regular mode (forcedQuery=null or ?ramadhan=false)
    Then everyday bespoke Islamic illustrations appear in the Hero without rendering Fanous lanterns or Ramadhan-only strings
    And all regular mode strings remain intact ("Waktu Sholat Fardhu Berikutnya", "Jadwal Sholat & Ibadah Harian Presisi", "QS. An-Nisa: 103", "Menu Utama Ibadah", "7 Fitur Lengkap", "Ayat Hari Ini", "Pelacak Sholat Fardhu Hari Ini")
    And none of the Ramadhan-only strings appear ("Marhaban Ya Ramadhan 1448 H", "Bulan Penuh Ampunan", "Fokus Menuju Imsak", "Fokus Buka Puasa", "Doa Pilihan Ramadhan", "Mutaba'ah Yaumiyah")

  Scenario: Ramadhan mode preserves full thematic experience without visual clashing
    Given the homepage renders with ?ramadhan=true (forcedQuery="true")
    Then the Hero preserves FanousIcon, ArabesquePattern, Dual Imsak/Maghrib countdown cards, RamadhanDuaSuite, and RamadhanWorshipTracker
    And regular-mode-only hero illustrations do not stack awkwardly behind Ramadhan ornaments
  ```

- [ ] **AC-05: Responsive Integrity & Layout Stability**
  ```gherkin
  Scenario: Illustrated homepage maintains zero overflow and touch accessibility across breakpoints
    Given the user opens the homepage at 390px, 768px, 1280px, and 1440px viewport widths in Light and Dark themes
    When the user inspects all sections and toggles a Prayer Tracker checkbox
    Then horizontal scroll overflow remains strictly 0px across all viewports
    And all decorative SVGs clip cleanly within overflow-hidden containers without text clipping or layout shift
    And interactive controls (city select, Adzan CTA, 7 menu links, audio button, and 5 button[role='checkbox'] prayer toggles) maintain >= 44px minimum touch target size and preserve localStorage persistence
  ```

- [ ] **AC-06: Code Quality, Build & Test Gates**
  ```gherkin
  Scenario: All automated verification suites pass with zero new dependencies
    Given the homepage illustrations and animations implementation is complete
    When running dependency audit, linter, unit tests, production build, and E2E tests
    Then package.json contains zero newly added dependencies
    And TypeScript strict rules pass with zero "any" types and zero warning suppression comments
    And "bun run lint", "bun run test", "bun run build", and Playwright E2E tests all exit with status 0
  ```

---

## 4. Frozen Contracts & Technical Constraints (Phase 2 Alignment)

### Frozen Component & DOM Contracts
1. **Homepage Entry & Hero Props (`src/app/page.tsx`, `src/app/_components/home-hero.tsx`):**
   - Preserve exported `HomeHero` (`<Suspense>` wrapper) and `HomeHeroContent({ forcedQuery }: { forcedQuery: string | null })`.
   - Preserve `Hitung Mundur` visibility and `button[role='checkbox']` semantics (`aria-checked`, `aria-label="Tandai Sholat ..."`) with `localStorage` persistence (`prayer_tracker_YYYY-MM-DD`).
   - Preserve existing `ThemeSwitcher` and `LanguageSwitcher` header state untouched.
2. **Ramadhan Conditional Separation (`src/lib/__tests__/ramadhan-activation.test.tsx`):**
   - `HomeHeroContent` with `forcedQuery={null}` or `forcedQuery="false"` MUST pass every assertion in `AC-03` and `AC-04` of `ramadhan-activation.test.tsx`.
   - `HomeHeroContent` with `forcedQuery="true"` MUST pass every assertion in `AC-06` of `ramadhan-activation.test.tsx`.
   - Preserve exports in `src/components/shared/ramadhan-ornaments.tsx` (`FanousIcon`, `HilalStarIcon`, `ArabesquePattern`, `RamadhanBadge`).
3. **E2E Suite Contract (`e2e/saku-muslim.spec.ts`):**
   - Test 1 (`Beranda: Brand title, countdown, Ramadhan tracker & du'a tabs`) MUST pass unchanged: page title `/Saku Muslim/i`, visible `/Hitung Mundur/i`, clickable `button[role='checkbox']` toggling `aria-checked`.
4. **CSS & Motion Architecture (`src/app/globals.css`):**
   - Tailwind CSS v4 with `@variant dark (&:where(.dark, .dark *));` and existing semantic CSS variables (`--background`, `--foreground`, `--card`, `--primary`, `--secondary`, `--muted`, `--border`).
   - All keyframe animations must be compositor-only (`transform`, `opacity`) and enabled exclusively within `@media (prefers-reduced-motion: no-preference)` so default/reduced-motion state is static and fully visible (`opacity: 1`).
   - Avoid inline CSS styles in JSX where Tailwind utility classes apply (per `GUIDELINE.md`); use CSS custom properties or predefined animation delay utility classes cleanly in `globals.css`.

---

## 5. Cross-Role Alignment Meeting Log

| Role | Focus Area / Constraint | Binding Decision |
|---|---|---|
| **Faisal (PM)** | Aesthetic restraint ("gak lebay"), scope discipline (YAGNI), test contract freeze | Lock 4 homepage visual bands with bespoke inline SVGs + calm CSS motion; zero new npm packages; freeze `ramadhan-activation.test.tsx` and `e2e/saku-muslim.spec.ts` contracts. |
| **Angel (UI/UX)** | Illustration visual language, opacity/contrast calibration (Light & Dark), motion choreography & timing curves | Define exact SVG artwork motifs, opacity ceilings, Light/Dark color tokens, stagger timings (<= 600ms entrance, >= 6s calm ambient), and reduced-motion static fallbacks in `02_design_angel.md`. |
| **Fiqry (Frontend)** | React 19 + Next.js 16 + Tailwind v4 implementation, clean component modularization, SSR/hydration safety | Build `src/components/shared/home-illustrations.tsx`, update `src/app/globals.css` with opt-in `no-preference` motion rules, integrate cleanly into `src/app/_components/home-hero.tsx`, and document in `03_build_frontend.md`. |
| **Sandra (QA)** | Automated regression, `prefers-reduced-motion` emulation, multi-viewport visual & contrast audit | Execute `bun run lint`, `bun run test`, `bun run build`, Playwright E2E regression + new homepage illustration/reduced-motion tests, and capture Light/Dark/Ramadhan screenshots across `390px`, `768px`, `1280px`, `1440px` in `04_qa_sandra.md`. |
| **Bryan (Backend)** | API / DB / infrastructure impact | N/A (Frontend homepage UI & motion scope only). |

---

## 6. Execution Tracks (Fork-Join Pipeline)

- **Phase 2 (UI/UX Design - Angel):** Deliver `workflow/TASK-005-homepage-illustrations-animations/02_design_angel.md`.
- **Phase 3 (Frontend Build - Fiqry):** Implement bespoke SVG illustrations and calm CSS animations, deliver `workflow/TASK-005-homepage-illustrations-animations/03_build_frontend.md`.
- **Phase 4 (QA Gate - Sandra):** Run lint, Vitest, build, and Playwright verification with visual proof in `workflow/TASK-005-homepage-illustrations-animations/proof/`, deliver `workflow/TASK-005-homepage-illustrations-animations/04_qa_sandra.md`.
- **Phase 5 (PM Sign-off - Faisal):** Verify all ACs (`AC-01` through `AC-06`) and deliver `workflow/TASK-005-homepage-illustrations-animations/05_signoff_faisal.md`.
