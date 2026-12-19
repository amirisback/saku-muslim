# TASK-005: Homepage Supportive Illustrations & Calm Animations — QA & Security Gate Report

> **Author:** Sandra (QA & Security Gatekeeper)  
> **Task:** `TASK-005-homepage-illustrations-animations`  
> **Date:** 2026-12-19  
> **Cycle:** Round 2 (Final Re-Verification)  
> **Quality Gate Decision:** **APPROVED**

---

## 1. Executive Summary

All 3 defects reported in QA Round 1 (`city-select` `< 44px` touch target height, intermittent React #418 hydration text mismatch on live countdown spans, and desktop `CelestialStarAccent` overlap behind the Hijri date pill) have been surgically resolved by Fiqry in `src/app/_components/home-hero.tsx` and verified end-to-end in QA Round 2.

Every automated quality gate exited with status `0` (`bun run lint`, `bun run test` 62/62, `bun run build` 14/14 pages, and `bun run test:e2e` 21/21 including all 5 new TASK-005 specs and all 16 existing regression specs), and visual inspection of all 4 refreshed PNG proofs confirms serene, high-contrast, non-lebay ("mendukung tapi gak lebay") execution across Light, Dark, Ramadhan, and `390px` mobile viewports.

---

## 2. Acceptance Criteria Verification Matrix (`AC-01` – `AC-06`)

| AC ID | Requirement | Round 1 | Round 2 (Final) | Evidence Artifact | Verification Notes |
|---|---|---|---|---|---|
| **AC-01** | Bespoke supportive inline SVG illustrations across all 4 homepage bands, `aria-hidden="true"`, zero inline `style` | FAIL | **PASS** | `proof/proof_ac01_desktop_light_regular.png`<br>`proof/proof_ac01_desktop_dark_regular.png`<br>`proof/proof_ac06_playwright.txt` | All 16 `[data-illustration]` nodes rendered (`hero-ambient-halo`, `mosque-skyline-backdrop`, `celestial-star-accent`, `hero-geometric-grid`, `quick-menu-header-accent`, 7x `quick-menu-corner-accent`, 2x `verse-ornament-illustration`, `verse-divider-rule`, `prayer-progress-arc`) with `aria-hidden="true"`, `focusable="false"` (SVGs), `pointer-events-none select-none`, `0` inline `style` attributes, `0` console/page errors, and clean desktop `CelestialStarAccent` placement in open sky below the top bar. |
| **AC-02** | Calm, restrained motion language & interactive `PrayerProgressArc` (`0..5` steps + `localStorage`) | PASS | **PASS** | `proof/proof_ac06_playwright.txt`<br>`proof/proof_ac06_vitest.txt` | Compositor-only ambient `celestial-drift` and `gentle-breathe` active under `no-preference`; `PrayerProgressArc` dynamically advances `.prayer-arc-step-0` -> `.prayer-arc-step-5` and `data-completed-steps="0".."5"` across all 5 checkboxes and persists cleanly across `page.reload()` via `prayer_tracker_YYYY-MM-DD`. |
| **AC-03** | Accessibility & `prefers-reduced-motion: reduce` compliance (Regular & Ramadhan) | PASS | **PASS** | `proof/proof_ac06_playwright.txt` | Under `reducedMotion: "reduce"` on both `/` and `/?ramadhan=true`, all `.animate-home-enter` sections immediately render at `opacity === "1"` with `animationName === "none"`, all ambient/Ramadhan motion utilities resolve to `animationName === "none"`, and `.prayer-arc-progress` has `transitionDuration === "0s"`. |
| **AC-04** | Regular vs Ramadhan visual mode separation & zero string leakage | PASS | **PASS** | `proof/proof_ac04_desktop_ramadhan.png`<br>`proof/proof_ac06_playwright.txt`<br>`proof/proof_ac06_vitest.txt` | Under `/?ramadhan=true`, all 4 regular-only hero layers (`hero-ambient-halo`, `mosque-skyline-backdrop`, `celestial-star-accent`, `hero-geometric-grid`) have count `0`; Ramadhan ornaments (`FanousIcon`, `ArabesquePattern`, dual Imsak/Maghrib spotlight, `Doa Pilihan Ramadhan`, `Amalan Harian Ramadhan`) and shared lower-section artwork render cleanly. Under `/`, all regular strings are intact and zero Ramadhan strings leak. |
| **AC-05** | Responsive `0px` overflow (`390/768/1280/1440`), `>= 44px` touch targets, `0` console/page errors | FAIL | **PASS** | `proof/proof_ac05_mobile_390px_regular.png`<br>`proof/proof_ac06_playwright.txt` | Strictly `0px` horizontal overflow (`scrollWidth <= clientWidth`) across `390x844`, `768x1024`, `1280x900`, `1440x900`. All interactive controls (`city-select`, `adzan-cta`, `verse-audio-btn`, 7 quick menu links, and 5 `button[role="checkbox"]` toggles) measure `>= 44x44px`. `0` console errors and `0` uncaught page errors. |
| **AC-06** | Code quality, zero new dependencies, `lint` / `test` / `build` / `test:e2e` exit 0 | FAIL | **PASS** | `proof/proof_ac06_lint.txt`<br>`proof/proof_ac06_vitest.txt`<br>`proof/proof_ac06_build.txt`<br>`proof/proof_ac06_playwright.txt` | `bun run lint` exit `0`, `bun run test` exit `0` (`10/10` files, `62/62` tests), `bun run build` exit `0` (`14/14` pages), `bun run test:e2e` exit `0` (`21/21` tests passed in 44.1s). Zero new npm dependencies added to `package.json`. |

---

## 3. Round 1 Defect Resolution Audit

| Defect | Severity | File & Lines | Resolution Verified in Round 2 |
|---|---|---|---|
| **#1: City `<select>` height 32px (`< 44px`)** | BLOCKER (AC-05) | `src/app/_components/home-hero.tsx:228` | **RESOLVED** — Added `min-h-[44px]`; Playwright AC-05 touch audit now passes with `0` violations across all interactive controls. |
| **#2: React Hydration Error #418 (`text`) on countdown spans** | BLOCKER (AC-01/AC-05) | `src/app/_components/home-hero.tsx:334, 386, 448, 454, 495` | **RESOLVED** — Added React `suppressHydrationWarning` on live countdown spans (regular + Ramadhan); Playwright `pageErrors` and `consoleErrors` both `[]` while preserving SSR output in Vitest. |
| **#3: Desktop `CelestialStarAccent` overlap behind Hijri pill** | MEDIUM (AC-01 Visual) | `src/app/_components/home-hero.tsx:190` | **RESOLVED** — Repositioned to `right-5 top-6 sm:right-10 sm:top-[104px] lg:right-12 lg:top-[108px]`; visually verified in `proof_ac01_desktop_light_regular.png` and `proof_ac01_desktop_dark_regular.png` sitting cleanly in open sky below the top-bar hairline. |

---

## 4. Visual Audit Notes (Round 2 PNG Proofs)

Inspected all 4 refreshed full-page screenshots via `read_file`:

1. **`proof/proof_ac01_desktop_light_regular.png` (`1280x900`, Light):**
   - `CelestialStarAccent` now rests gracefully in open emerald sky below the top-bar hairline on the right of the headline, completely clear of the `10 Rajab 1448 H` pill.
   - `DKI Jakarta` city selector (`min-h-[44px]`) looks crisp and balanced inside the top bar.
   - `MosqueSkylineBackdrop` and `HeroGeometricGrid` frame the hero at restrained low opacity; prayer time numerals, countdown digits, and 5-prayer ribbon remain razor-sharp.
   - `Menu Utama Ibadah` (`QuickMenuHeaderAccent` + 7 `QuickMenuCornerAccent`), `Ayat Hari Ini` (`VerseOrnamentIllustration` + `VerseDividerRule`), and `Pelacak Sholat Fardhu Hari Ini` (`PrayerProgressArc`) exhibit cohesive, dignified visual restraint.
2. **`proof/proof_ac01_desktop_dark_regular.png` (`1280x900`, Dark):**
   - Dark surfaces (`#0f172a` cards, subtle `dark:opacity-[0.06..0.09]` ornaments, crisp emerald/slate typography) maintain clean WCAG AA legibility across all 4 bands with zero washed-out contrast or glaring highlights.
   - `CelestialStarAccent` sits cleanly in open sky with zero pill collision.
3. **`proof/proof_ac04_desktop_ramadhan.png` (`1280x900`, Light, `/?ramadhan=true`):**
   - Complete visual mode isolation verified: Regular-only hero SVGs are absent; Ramadhan `FanousIcon`, `ArabesquePattern`, Dual Imsak/Maghrib cards, `Doa Pilihan Ramadhan`, and `Amalan Harian Ramadhan` render cleanly alongside shared lower-section illustrations.
4. **`proof/proof_ac05_mobile_390px_regular.png` (`390x844`, Light):**
   - Zero horizontal overflow; `CelestialStarAccent` rests cleanly in open top-right sky on mobile; `DKI Jakarta` select is touch-friendly (`>= 44px`); 2-column quick menu grid, single-column `Ayat Hari Ini` (bottom-left filigree hidden on mobile via `hidden sm:block`), and 5-column `Pelacak Sholat` checkboxes with `PrayerProgressArc` all render cleanly with zero wrapping or clipping.

---

## 5. Code & Security Audit Notes

- **Dependency Audit (`git diff package.json`):** `0` new dependencies added (exact same 8 `dependencies` and 10 `devDependencies`; no Framer Motion, GSAP, Lottie, or external icon libraries).
- **Static Security & Quality Scan (Round 2):** Scanned `src/components/shared/home-illustrations.tsx`, `src/app/_components/home-hero.tsx`, `src/components/shared/ramadhan-ornaments.tsx`, `src/app/globals.css`, `src/lib/__tests__/home-illustrations.test.tsx`, and `e2e/homepage-illustrations.spec.ts` for `: any`, `as any`, `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, `dangerouslySetInnerHTML`, and JSX `style={`: **0 matches**.
- **Motion Safety Audit (`src/app/globals.css`):** Every animation binding (`.animate-subtle-float`, `.animate-pulse-glow`, `.animate-home-enter`, `.animate-delay-*`, `.animate-celestial-drift`, `.animate-gentle-breathe`, `.animate-check-pop`, `.prayer-arc-progress`) is declared inside `@media (prefers-reduced-motion: no-preference)`. All keyframes strictly animate compositor-only properties (`transform`, `opacity`).

---

## 6. Verification Command Log Summary (Round 2)

| Gate | Command | Exit Code | Result Summary | Proof File |
|---|---|---|---|---|
| **ESLint** | `bun run lint` | `0` | 0 errors, 0 warnings | `proof/proof_ac06_lint.txt` |
| **Vitest Unit** | `bun run test` | `0` | `10/10` test files, `62/62` tests passed | `proof/proof_ac06_vitest.txt` |
| **Next.js Production Build** | `bun run build` | `0` | Compiled cleanly (webpack + Serwist SW), TypeScript 6.0.3 strict pass, `14/14` pages | `proof/proof_ac06_build.txt` |
| **Playwright E2E (Full Suite)** | `bun run test:e2e` | `0` | `21/21` tests passed (5 TASK-005 + 4 TASK-004 + 4 TASK-003 + 8 core regression) in 44.1s | `proof/proof_ac06_playwright.txt` |

---

## 7. Final Quality Gate Decision

**DECISION: `APPROVED`**

All Acceptance Criteria (`AC-01` through `AC-06`), automated test suites, security/static checks, and multi-viewport Light/Dark/Ramadhan visual proofs pass with zero defects. Ready for Phase 6 PM Sign-off (`05_signoff_faisal.md`).
