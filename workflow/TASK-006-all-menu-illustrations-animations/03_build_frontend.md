# TASK-006: All-Menu Supportive Illustrations & Calm Animations — Frontend Build Log

> **Author:** Fiqry (`fiqry_frontend`, Senior Frontend Web Developer)  
> **Task:** `TASK-006-all-menu-illustrations-animations`  
> **Status:** BUILD COMPLETE — VERIFIED (READY FOR QA)  
> **Date:** 2026-12-19  
> **Design Spec:** [02_design_angel.md](file:///d:/Project/saku-muslim/workflow/TASK-006-all-menu-illustrations-animations/02_design_angel.md)  
> **PRD:** [01_prd_faisal.md](file:///d:/Project/saku-muslim/workflow/TASK-006-all-menu-illustrations-animations/01_prd_faisal.md)

---

## 1. Summary of Changes

Implemented all 12 bespoke, pure-SVG decorative and functional illustration components in a new shared module, added calm reduced-motion-safe motion utilities to `globals.css`, and integrated illustrations, motion retrofits, and `>= 44px` touch target polish across all 7 menu routes / 8 client view components — with zero new dependencies, zero `any`, zero lint/TS suppressions, and zero inline `style={...}` on any newly added SVG.

### Files Created
1. [`src/components/shared/menu-illustrations.tsx`](file:///d:/Project/saku-muslim/src/components/shared/menu-illustrations.tsx) — Stateless pure-SVG React module exporting 12 components:
   - `MushafBannerIllustration` (`data-illustration="mushaf-banner-illustration"`, `viewBox="0 0 260 160"`)
   - `BismillahFrameOrnament` (`data-illustration="bismillah-frame-ornament"`, `viewBox="0 0 360 28"`)
   - `KaabaGeometricAccent` (`data-illustration="kaaba-geometric-accent"`, `viewBox="0 0 180 180"`)
   - `QiblaDialOrnament` (`data-illustration="qibla-dial-ornament"`, `viewBox="0 0 280 280"`)
   - `QiblaAlignmentHalo` (`data-illustration="qibla-alignment-halo"`, `viewBox="0 0 320 320"`, `data-aligned`)
   - `DuaBannerOrnament` (`data-illustration="dua-banner-ornament"`, `viewBox="0 0 220 150"`)
   - `TasbihProgressRing` (`data-illustration="tasbih-progress-ring"`, `viewBox="0 0 240 240"`, SVG `pathLength={100}` / `strokeDasharray={100}` / `strokeDashoffset={dashOffset}` presentation attributes, `data-count`, `data-target`, `data-mode`, `data-progress-pct`, zero-cap `opacity-0` guard when `count === 0`, neutral dashed ring for `target === 0` / Bebas, guards against negative/non-finite inputs)
   - `AsmaulRosetteBackdrop` (`data-illustration="asmaul-rosette-backdrop"`, `viewBox="0 0 240 240"`)
   - `ModalMedallionFrame` (`data-illustration="modal-medallion-frame"`, `viewBox="0 0 220 220"`)
   - `ZakatScalesBackdrop` (`data-illustration="zakat-scales-backdrop"`, `viewBox="0 0 240 150"`)
   - `CrescentCalendarBackdrop` (`data-illustration="crescent-calendar-backdrop"`, `viewBox="0 0 260 160"`)
   - `LunarPhasesStrip` (`data-illustration="lunar-phases-strip"`, `viewBox="0 0 220 24"`)
2. [`src/lib/__tests__/menu-illustrations.test.tsx`](file:///d:/Project/saku-muslim/src/lib/__tests__/menu-illustrations.test.tsx) — 27 Vitest unit & SSR smoke tests covering:
   - Accessibility (`aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, `select-none`, exact `data-illustration`) and zero `style=` across all 12 new SVG components.
   - `TasbihProgressRing` bounded (`0`, partial `11/33`, overflow `50/33`), free (`target=0`), negative, and non-finite edge cases with zero `NaN`/`Infinity`.
   - `QiblaAlignmentHalo` aligned/unaligned states, `ModalMedallionFrame`, `LunarPhasesStrip`.
   - SSR smoke tests across all 8 menu views verifying expected `data-illustration` markers, zero `animate-bounce` on `/kiblat`, and zero ungated `animate-pulse` on `/jadwal-sholat` and `/quran/[id]`.

### Files Modified
1. [`src/app/globals.css`](file:///d:/Project/saku-muslim/src/app/globals.css) — Added `@keyframes qibla-settle`, `@keyframes gentle-tap`, and `.animate-delay-270`, `.animate-qibla-settle`, `.animate-gentle-tap`, `.tasbih-ring-progress` strictly inside `@media (prefers-reduced-motion: no-preference)`. Preserved all existing `TASK-005` keyframes and tokens.
2. [`src/app/jadwal-sholat/prayer-view.tsx`](file:///d:/Project/saku-muslim/src/app/jadwal-sholat/prayer-view.tsx) — Integrated `HeroGeometricGrid` (city header), `MosqueSkylineBackdrop` + `CelestialStarAccent` (hero banner), `QuickMenuHeaderAccent` + `PrayerProgressArc` synced to `Object.values(checklist).filter(Boolean).length` (tracker card), `QuickMenuHeaderAccent` (monthly table header), `animate-home-enter` staggers (`0/70/140/200/270`), `animate-check-pop` on checked icons, `motion-safe:animate-pulse` on active prayer dot, `min-h-[44px]` on `#city-select`, Adzan buttons, and tracker buttons, `suppressHydrationWarning` on dynamic date/countdown spans.
3. [`src/app/quran/quran-directory.tsx`](file:///d:/Project/saku-muslim/src/app/quran/quran-directory.tsx) — Integrated `HeroGeometricGrid` + `MushafBannerIllustration` (hero banner, hidden `<640px`), `QuickMenuCornerAccent` across Surah/Juz/Nuzul cards (with `relative overflow-hidden` + `relative z-10` content + `motion-safe:hover:-translate-y-0.5`), `VerseDividerRule` in empty state, `min-h-[44px]` on `lastRead`, tabs, sort toggle, Juz open link, and `min-h-[44px] min-w-[44px]` on search clear button `X`, `motion-safe:` gating on hover scale/translate.
4. [`src/app/quran/[id]/surah-reader.tsx`](file:///d:/Project/saku-muslim/src/app/quran/[id]/surah-reader.tsx) — Kept sticky reader top bar clean (zero decorative SVGs). Added dual mirrored `HeroGeometricGrid` on surah meta banner with `relative z-10` foreground wrapper, symmetrical `BismillahFrameOrnament` above & below Bismillah block, subtle `VerseDividerRule` between Arabic text and Latin/translation (Arabic zone 100% watermark-free), `QuickMenuCornerAccent` on bottom Prev/Next surah cards, `motion-safe:animate-pulse` on active Tartil button, `motion-safe:hover:scale-*` on full-surah audio & ayah jump modal buttons, `min-h-[44px]` on full-surah audio button.
5. [`src/app/kiblat/qibla-compass.tsx`](file:///d:/Project/saku-muslim/src/app/kiblat/qibla-compass.tsx) — Added `KaabaGeometricAccent` (header card), `QiblaAlignmentHalo` + `QiblaDialOrnament` (compass dial), `QuickMenuCornerAccent` (guidance cards). Removed `animate-bounce` and replaced with `motion-safe:animate-qibla-settle` calm alignment pill. Added `data-qibla-aligned={isFacingQibla ? "true" : "false"}` on facing banner wrapper and dial wrapper. Changed compass card padding to `p-6 sm:p-12` for clean `390px` margin. Bumped city `<select>`, GPS button, and manual align button to `min-h-[44px]`. Preserved pre-existing inline `style={{ transform }}` on compass ticks and needle/Kaaba rotations untouched.
6. [`src/app/doa-dzikir/doa-view.tsx`](file:///d:/Project/saku-muslim/src/app/doa-dzikir/doa-view.tsx) — Added `HeroGeometricGrid` + `DuaBannerOrnament` (hero banner), `VerseOrnamentIllustration` + `VerseDividerRule` (Doa cards, keeping Arabic script unobstructed), functional `TasbihProgressRing` hugging the Tasbih tap circle (`w-[15rem] h-[15rem] sm:w-[18.5rem] sm:h-[18.5rem]`), `motion-safe:hover:scale-[1.02] active:scale-[0.97]` on tap button, `min-h-[44px]` on search input, category select, copy button, target/sound/vibrate/reset buttons. Preserved existing `localStorage`, audio, vibration, and round logic.
7. [`src/app/asmaul-husna/names-view.tsx`](file:///d:/Project/saku-muslim/src/app/asmaul-husna/names-view.tsx) — Added `AsmaulRosetteBackdrop` (hero banner), `QuickMenuCornerAccent` (99 name tiles with `motion-safe:group-hover:scale-[1.03]`), `ModalMedallionFrame` + `VerseDividerRule` (detail dialog with `overflow-hidden`, `z-20` close button, `z-10` content). Bumped audio button, search input, clear `X` (`min-h-[44px] min-w-[44px]`), and modal close CTA to `>= 44px`.
8. [`src/app/zakat/zakat-view.tsx`](file:///d:/Project/saku-muslim/src/app/zakat/zakat-view.tsx) — Added `HeroGeometricGrid` + `ZakatScalesBackdrop` (hero banner), `QuickMenuHeaderAccent` + `QuickMenuCornerAccent` across all 3 result cards, `key={activeTab}` + `animate-home-enter` cross-tab entrance, `min-h-[44px]` on tabs and numeric inputs with centered `Rp`/`gram` affixes.
9. [`src/app/kalender-hijriah/calendar-view.tsx`](file:///d:/Project/saku-muslim/src/app/kalender-hijriah/calendar-view.tsx) — Added `CrescentCalendarBackdrop` + `CelestialStarAccent` (hero banner), `LunarPhasesStrip` (monthly grid header, hidden `<640px`), tiny static amber dot distinguishing Ayyamul Bidh (`13/14/15H`) fasting days, `QuickMenuHeaderAccent` + `QuickMenuCornerAccent` (Islamic events timeline), `suppressHydrationWarning` on dynamic date/Hijri spans. Date math unchanged.

### Untouched Frozen Files
- `src/components/shared/home-illustrations.tsx`
- `src/app/_components/home-hero.tsx`
- `src/components/shared/header.tsx`
- `src/components/shared/bottom-nav.tsx`
- `package.json` (zero new dependencies)
- All backend/API/calculator/data files

---

## 2. Verification Gates

| Command | Result | Details |
|---|---|---|
| `bun run lint` | **PASS (exit 0)** | ESLint v9 — 0 errors, 0 warnings |
| `bun run test` | **PASS (exit 0)** | Vitest v5.1.2 — 11 test files, 89 tests passed (incl. 27 new tests in `menu-illustrations.test.tsx`) in 2.08s |
| `bun run build` | **PASS (exit 0)** | Next.js 16.5.3 (webpack) + Serwist SW bundled + TypeScript strict check passed in 13.0s + 14/14 static pages generated |

---

## 3. Notes for QA (Sandra)
- Verify `prefers-reduced-motion: reduce` vs `no-preference` across all 7 routes / 8 views (note: `PrayerView`, `SurahReader`, `QiblaCompass`, and `DoaDzikirView` Tasbih tab).
- Verify `390px`, `768px`, `1280px`, `1440px` horizontal overflow (`0px`) — pay special attention to `/kiblat` compass halo (`p-6 sm:p-12`) and `/doa-dzikir` Tasbih ring (`w-[15rem] sm:w-[18.5rem]`).
- Verify Light & Dark theme contrast, especially hero watermarks (`opacity <= 0.12`) and unobstructed Arabic text on `/quran/[id]`, `/doa-dzikir`, and `/asmaul-husna`.
- Verify interactive state sync:
  - `/jadwal-sholat`: toggling 5 fardhu prayers updates `PrayerProgressArc` `data-completed-steps="0..5"`.
  - `/doa-dzikir` Tasbih tab: tapping increments `TasbihProgressRing` `data-count` / `data-progress-pct`, target `Bebas` switches to `data-mode="free"` dashed ring.
  - `/kiblat`: clicking "Arahkan ke Kiblat" switches `data-qibla-aligned="true"`, shows calm `motion-safe:animate-qibla-settle` pill (no `animate-bounce`), highlights `QiblaAlignmentHalo`.
- Note: `public/sw.js` was regenerated by Serwist as a normal side effect of `bun run build`.
