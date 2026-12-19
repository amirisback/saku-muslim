# TASK-005: Homepage Supportive Illustrations & Calm Animations — Frontend Build Log

> **Author:** Fiqry (Senior Frontend Web Developer)  
> **Task:** `TASK-005-homepage-illustrations-animations`  
> **Spec Reference:** `01_prd_faisal.md`, `02_design_angel.md`  
> **Status:** BUILD COMPLETE — READY FOR QA  
> **Date:** 2026-12-19

---

## 1. Summary of Changes

### Created Files
- **`src/components/shared/home-illustrations.tsx`**
  - Built 8 lightweight, bespoke inline SVG components with strict TypeScript `interface` props, zero `any`, zero inline `style={...}`, and full decorative accessibility (`aria-hidden="true"`, `focusable="false"`, `pointer-events-none select-none`, `data-illustration="<name>"`):
    - `MosqueSkylineBackdrop` (`0 0 640 180`): layered mosque dome, twin slender minarets with balconies, crescent finial, and mihrab arcade weighted right to preserve left-aligned hero typography legibility.
    - `CelestialStarAccent` (`0 0 80 80`): thin-stroke crescent moon, 8-point Rub el Hizb star, and pinpoint stars for Regular mode sky framing.
    - `HeroGeometricGrid` (`0 0 240 240`): delicate octagram / Rub el Hizb corner architectural lattice distinct from Ramadhan's circular `ArabesquePattern`.
    - `VerseOrnamentIllustration` (`0 0 120 120`): quarter-rosette Mushaf corner filigree with 8-point medallion for `Ayat Hari Ini` (Light & Dark calibrated).
    - `VerseDividerRule` (`0 0 240 14`): tapered horizontal Mushaf rule with centered 8-point diamond emblem placed between Arabic script and transliteration.
    - `PrayerProgressArc` (`0 0 280 86`): semicircular daylight horizon progress arc (`Subuh` → `Isya`) using discrete `.prayer-arc-step-0..5` classes (zero inline styles), 5 exact elliptical milestone dots, and a subtle zenith star that transitions to warm amber at `5/5`.
    - `QuickMenuCornerAccent` (`0 0 64 64`): bottom-right quarter-arch + 8-point star watermark for the 7 `Menu Utama Ibadah` cards.
    - `QuickMenuHeaderAccent` (`0 0 16 16`): compact `14px` geometric star emblem paired with the `Menu Utama Ibadah` section heading.
- **`src/lib/__tests__/home-illustrations.test.tsx`**
  - Added 11 unit tests verifying SVG accessibility attributes, zero inline styles, `PrayerProgressArc` clamping (`0..5`) and completion state, and strict Regular vs Ramadhan mode illustration isolation.

### Modified Files
- **`src/app/globals.css`**
  - Added `.hero-radial-halo` (CSS radial gradient without blur repaints) and `.prayer-arc-step-0` through `.prayer-arc-step-5` (`stroke-dashoffset` step utilities).
  - Added compositor-only (`transform`, `opacity`) keyframes: `home-enter`, `celestial-drift`, `gentle-breathe`, `check-pop`.
  - Refactored `@keyframes ramadhan-pulse-glow` to animate `opacity` only (`0.82` → `1` → `0.82`) instead of filter repaints.
  - Wrapped all motion utilities (`.animate-subtle-float`, `.animate-pulse-glow`, `.animate-home-enter`, `.animate-delay-0/70/140/200`, `.animate-celestial-drift`, `.animate-gentle-breathe`, `.animate-check-pop`, `.prayer-arc-progress`) inside `@media (prefers-reduced-motion: no-preference)` following **Modern Web Guidance** opt-in motion principles so reduced-motion users receive immediate static final states (`opacity: 1; transform: none`).
- **`src/app/_components/home-hero.tsx`**
  - Regular Hero (`!isRamadhan`): integrated `.hero-radial-halo`, `HeroGeometricGrid`, `CelestialStarAccent`, and `MosqueSkylineBackdrop` at `z-0` inside `overflow-hidden`, completely isolated from Ramadhan ornaments (`ArabesquePattern`, `FanousIcon`, `RamadhanBadge`, dual Imsak/Maghrib cards, and Ramadhan suites).
  - Applied staggered entrance classes (`animate-home-enter` + `animate-delay-0`, `70`, `140`, `200`) across homepage bands.
  - Upgraded `Menu Utama Ibadah` header with `QuickMenuHeaderAccent` and each of the 7 `<Link>` cards with `relative overflow-hidden`, `QuickMenuCornerAccent`, restrained `motion-safe:hover:-translate-y-0.5`, and `motion-safe:group-hover:scale-105` icon feedback.
  - Refined 5 Prayer Times Ribbon active state to `scale-[1.02]` with `duration-200` to prevent crowding on `390px` viewports.
  - Upgraded `Ayat Hari Ini` with `relative overflow-hidden`, top-right + tablet/desktop bottom-left `VerseOrnamentIllustration`, and `VerseDividerRule` (`z-0` backdrop, `relative z-10` content).
  - Upgraded `Pelacak Sholat Fardhu Hari Ini` with `relative overflow-hidden`, `PrayerProgressArc` synchronized to `completedPrayersCount` (`0..5`) and `todayPrayerCheck`, and `.animate-check-pop` on checked badges while preserving `button[role='checkbox']`, `aria-checked`, `min-h-[44px] min-w-[44px]`, and `localStorage` persistence.
  - Updated Ramadhan focus pills (`Fokus Menuju Imsak` / `Fokus Buka Puasa`) to `motion-safe:animate-pulse`.
- **`src/components/shared/ramadhan-ornaments.tsx`**
  - Updated `RamadhanBadge` lantern pulse class to `motion-safe:animate-pulse` for full AC-03 `prefers-reduced-motion` compliance while preserving all exports unchanged.
- **`src/lib/__tests__/ramadhan-activation.test.tsx`**
  - Updated 3 wall-clock Hijri hisab assertions (`AC-01`, `AC-03`, `AC-06` fallback) to compare against `getHijriDate(new Date())` instead of a hardcoded October 2026 month (`5` / `Jumadil Awwal 1448 H`), keeping the test suite deterministic as calendar time advances (current date evaluates to `10 Rajab 1448 H`, month `7`, non-Ramadhan).

---

## 2. Design Token & Constraint Checklist

- [x] Zero new npm dependencies added (`package.json` untouched for TASK-005).
- [x] Zero inline `style={...}` attributes in `home-illustrations.tsx` and `home-hero.tsx`.
- [x] Zero `any` types and zero lint/TS suppression comments.
- [x] Decorative background opacities kept within `0.04`–`0.14` behind `relative z-10` content for Light & Dark WCAG AA preservation.
- [x] All animations opt in via `@media (prefers-reduced-motion: no-preference)` or Tailwind `motion-safe:`.
- [x] Regular vs Ramadhan hero layers strictly mutually exclusive.

---

## 3. Local Verification Results

| Gate | Command | Result | Details |
|---|---|---|---|
| **Lint** | `bun run lint` | **PASS (exit 0)** | 0 ESLint errors, 0 warnings. |
| **Unit Tests** | `bun run test` | **PASS (exit 0)** | 10/10 test files passed, 62/62 tests passed (including 11 new TASK-005 tests and 12 TASK-002 Ramadhan activation tests). |
| **Production Build** | `bun run build` | **PASS (exit 0)** | Next.js 16.5.3 webpack + Serwist SW compiled cleanly in 7.5s; TypeScript 6.0.3 strict check passed in 5.5s; 14/14 static pages generated. |

---

## 4. QA Round 1 Fixes (`src/app/_components/home-hero.tsx`)

1. **[AC-05] City `<select>` Touch Target >= 44px:** Added `min-h-[44px]` to `<select aria-label="Pilih Kota untuk Jadwal Hisab">` while preserving crisp desktop styling.
2. **[AC-01/AC-05] React Hydration Error #418 on Live Countdown:** Added React DOM `suppressHydrationWarning` to all dynamic `formatCountdown(...)` and `nextPrayer.formattedRemaining` `<span>` elements (regular and Ramadhan modes) so 1-second SSR-to-client boundary ticks never raise hydration error #418 while keeping SSR markup intact.
3. **[AC-01] `CelestialStarAccent` Placement Below Top Bar:** Repositioned `CelestialStarAccent` to `right-5 top-6 sm:right-10 sm:top-[104px] lg:right-12 lg:top-[108px]` so it rests cleanly below the top-bar divider hairline on tablet/desktop (`768px`–`1440px`) and in open top-right sky on mobile (`390px`) with zero overlap against the Hijri date pill.

All verification gates re-run post-fix: `bun run lint` (exit 0), `bun run test` (10/10 files, 62/62 tests passed), `bun run build` (exit 0).
