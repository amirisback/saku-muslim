# TASK-006: All-Menu Supportive Illustrations & Calm Animations — QA Baseline Plan & Test Matrix

> **Author:** Sandra (QA & Security Gatekeeper)  
> **Task:** `TASK-006-all-menu-illustrations-animations`  
> **Date:** 2026-12-19  
> **Phase:** Phase 2 (Alignment Input) & Phase 3 Track C (QA Baseline Test Matrix)  
> **Status:** `DRAFT — AWAITING BUILD`

---

## 1. Scope & Verification Strategy

This baseline QA plan governs verification of **7 non-home menu routes (8 client view components)** plus shared illustration and motion assets:

- **Shared Modules:** `src/components/shared/menu-illustrations.tsx` (new), `src/components/shared/home-illustrations.tsx` (reused, zero regression), `src/app/globals.css` (calm motion & discrete SVG step classes).
- **Target Routes / Views:**
  1. `/jadwal-sholat` → `src/app/jadwal-sholat/prayer-view.tsx`
  2. `/quran` → `src/app/quran/quran-directory.tsx`
  3. `/quran/[id]` → `src/app/quran/[id]/surah-reader.tsx` (primary `/quran/1`, plus edge checks on `/quran/2` or `/quran/36` for Bismillah ornament block and `/quran/9` At-Taubah for Bismillah suppression)
  4. `/kiblat` → `src/app/kiblat/qibla-compass.tsx`
  5. `/doa-dzikir` → `src/app/doa-dzikir/doa-view.tsx`
  6. `/asmaul-husna` → `src/app/asmaul-husna/names-view.tsx`
  7. `/zakat` → `src/app/zakat/zakat-view.tsx`
  8. `/kalender-hijriah` → `src/app/kalender-hijriah/calendar-view.tsx`

Test suites will mirror existing repository conventions:
- **Vitest SSR Unit Tests:** `src/lib/__tests__/menu-illustrations.test.tsx` (matching `src/lib/__tests__/home-illustrations.test.tsx` using `renderToString` from `react-dom/server`).
- **Playwright E2E Tests:** `e2e/menu-illustrations.spec.ts` (matching `e2e/homepage-illustrations.spec.ts` helpers: `setDesktopTheme`, `emulateMedia`, `[data-illustration]` DOM audit, overflow audit, touch-target audit, console/page error listeners).

> **Note:** Implementation has not started. Do NOT create or execute `menu-illustrations.test.tsx` / `e2e/menu-illustrations.spec.ts` until Track A (`02_design_angel.md`) locks exact component names/data attributes and Frontend Build (`03_build_frontend.md`) completes.

---

## 2. Acceptance Criteria Verification Matrix (`AC-01` – `AC-06`)

| AC ID | Requirement Summary | Planned Unit Tests (`menu-illustrations.test.tsx`) | Planned Playwright E2E Checks (`e2e/menu-illustrations.spec.ts`) | Proof Artifacts (`proof/`) | Regression / Gate |
|---|---|---|---|---|---|
| **AC-01** | Every non-home menu view (7 routes / 8 views) renders domain-relevant bespoke inline SVG artwork with no external raster images or new icon libs. | Render every exported SVG component from `menu-illustrations.tsx` and confirm `<svg`, expected `data-illustration`, and zero `<img`. Smoke-SSR each of the 8 view components where feasible (or mock Next/browser globals) to confirm domain motifs appear. | Visit `/jadwal-sholat`, `/quran`, `/quran/1`, `/kiblat`, `/doa-dzikir` (both Doa & Tasbih tabs), `/asmaul-husna` (grid + open modal), `/zakat` (all 3 tabs), and `/kalender-hijriah`. Assert `>= 1` bespoke `svg[data-illustration]` per view, zero external raster `<img>` introduced by TASK-006. | `proof_jadwal_sholat_desktop_light.png`<br>`proof_quran_desktop_light.png`<br>`proof_quran_reader_desktop_light.png`<br>`proof_kiblat_desktop_light.png`<br>`proof_doa_tasbih_desktop_light.png`<br>`proof_asmaul_husna_modal_desktop_dark.png`<br>`proof_zakat_desktop_light.png`<br>`proof_kalender_desktop_dark.png` | `bun run test`<br>`bun run test:e2e` |
| **AC-02** | All newly added decorative SVGs have `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, `select-none`, unique kebab-case `data-illustration`, watermark opacity `<= 0.14`, and zero inline `style` attributes. | Parameterized `it.each` over every export in `menu-illustrations.tsx` asserting `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, `select-none`, kebab-case `data-illustration`, and `expect(html).not.toContain("style=")`. | On all 8 routes, audit every `[data-illustration]` element and its descendants: verify `aria-hidden="true"`, `focusable="false"` (on SVGs), `pointer-events-none`, `select-none`, `hasInlineStyle === false`, `hasDescendantInlineStyle === false`, and computed `opacity <= 0.14` on background watermark layers. **Scoped strictly to `[data-illustration]`** so pre-existing compass rotation/tick styles on `/kiblat` (lines 216, 238, 247) are excluded. | Automated assertion log (`proof_ac06_playwright.txt`) | Static scan: zero `style={` inside `menu-illustrations.tsx` |
| **AC-03** | Calm compositor-only animations (`transform`, `opacity`, discrete `stroke-dashoffset`) strictly under `@media (prefers-reduced-motion: no-preference)`. Remove `animate-bounce` on `/kiblat` and replace/gate ungated `animate-pulse` on `/jadwal-sholat` (plus check `surah-reader.tsx:359`). Reduced motion shows immediate `opacity: 1` with zero active animations. | Check `menu-illustrations.tsx` & touched views contain zero `animate-bounce` and zero ungated `animate-pulse` strings (via source check or rendered class assertion). | Under `reducedMotion: "no-preference"`: assert calm alignment feedback on `/kiblat` (no `animate-bounce` class, non-bouncing alignment animation/glow), gated dot on `/jadwal-sholat`. Under `reducedMotion: "reduce"`: visit all 8 routes, verify every `.animate-home-enter` and any new TASK-006 motion class has `opacity === "1"` and `animationName === "none"`, and progress arc/ring `transitionDuration === "0s"`. | Automated assertion log (`proof_ac06_playwright.txt`) | Static CSS audit of `src/app/globals.css` (`@media (prefers-reduced-motion: no-preference)`) |
| **AC-04** | Functional interactive visualizers preserve existing state: `PrayerProgressArc` on `/jadwal-sholat`, Tasbih radial progress ring on `/doa-dzikir`, compass dial ornament & calm facing-Qibla glow on `/kiblat`. | **Tasbih Ring unit tests:** clamp negative, mid-range, `>= target`, and `target = 0` (Bebas/free mode — neutral track, zero `NaN`/`Infinity`, valid step class). **Reused `PrayerProgressArc`:** covered in existing `home-illustrations.test.tsx`. | **1) `/jadwal-sholat`:** clear `prayer_tracker_*`, toggle all 5 fardhu buttons, assert `svg[data-illustration="prayer-progress-arc"]` updates `data-completed-steps="0".."5"` & `.prayer-arc-step-0..5`, and persists across `page.reload()`.<br>**2) `/doa-dzikir` (Tasbih):** select `33x`, tap counter circle (verify progress attribute/class advances), test wrap-around on `33` → `0` + `Putaran Selesai: 1x`, switch to `Bebas` (`target=0`, verify neutral/complete state with no NaN/crash), click `Reset Hitungan` (verify reset to 0).<br>**3) `/kiblat`:** verify geometric dial ring ornament visible without obscuring U/T/S/B markers or gold pointer; click `Arahkan ke Kiblat`, assert facing banner `Anda Tepat Menghadap Kiblat!` appears without `animate-bounce` and calm glow state attribute/class toggles on. | `proof_kiblat_aligned_desktop_dark.png`<br>`proof_doa_tasbih_desktop_light.png`<br>`proof_jadwal_sholat_desktop_light.png` | Existing `localStorage` schemas preserved unchanged |
| **AC-05** | Light/Dark theme harmony & WCAG AA readability. Decorative backdrops sit on `z-0` inside `relative overflow-hidden`; foreground text/controls sit on `relative z-10`; theme-aware `currentColor` / semantic Tailwind classes. | Confirm exported SVGs use `currentColor` (no hardcoded `#fff`/`#000` opaque fills obscuring dark/light themes) and never include interactive controls. | Toggle theme via `setDesktopTheme(page, "light" | "dark")` across key views; inspect stacking context (`overflow: hidden` + `z-0` backdrop vs `relative z-10` content container) and visually audit PNG proofs for text/Arabic/badge/input contrast in both Light and Dark modes. | `proof_jadwal_sholat_desktop_dark.png`<br>`proof_kiblat_aligned_desktop_dark.png`<br>`proof_asmaul_husna_modal_desktop_dark.png`<br>`proof_kalender_desktop_dark.png`<br>(paired with Light proofs) | Manual visual inspection of all Light/Dark PNG proofs |
| **AC-06** | Responsive `0px` horizontal overflow (`390/768/1280/1440`), `>= 44x44px` touch targets on touched controls, zero console/page errors, zero new npm deps, full regression pass. | Existing unit suite (`src/lib/__tests__/*.test.tsx`) + new `menu-illustrations.test.tsx` all green. | Loop viewports `390x844`, `768x1024`, `1280x900`, `1440x900` across all 8 routes: assert `scrollWidth <= clientWidth` (`0px` overflow), zero `console.error`, zero `pageerror`. On `390x844`, audit `>= 44x44px` bounding boxes for interactive controls touched by TASK-006 (flagging pre-existing `<44px` controls in Section 7 for Phase 2 decision). Verify `e2e/homepage-illustrations.spec.ts` still passes untouched. | `proof_mobile_390_jadwal_sholat.png`<br>`proof_mobile_390_kiblat.png`<br>`proof_mobile_390_doa_tasbih.png`<br>`proof_ac06_lint.txt`<br>`proof_ac06_vitest.txt`<br>`proof_ac06_build.txt`<br>`proof_ac06_playwright.txt` | `bun run lint`<br>`bun run test`<br>`bun run build`<br>`bun run test:e2e`<br>`git diff package.json` (0 new deps) |

---

## 3. Planned Unit Test Suite (`src/lib/__tests__/menu-illustrations.test.tsx`)

Mirror `src/lib/__tests__/home-illustrations.test.tsx` conventions:

1. **Contract Test (`it.each` over every export in `src/components/shared/menu-illustrations.tsx`):**
   - Contains `<svg`, `aria-hidden="true"`, `focusable="false"`, `pointer-events-none`, `select-none`.
   - Contains unique kebab-case `data-illustration="<name>"`.
   - Contains zero inline `style=` attributes.
   - Supports optional `className` passthrough cleanly.
2. **Tasbih Radial Progress Ring Logic & Edge Cases:**
   - `count = 0, target = 33` → step `0`, zero opacity/empty arc as designed.
   - `count = 16, target = 33` → mid-range discrete step class (~50%), valid `data-*` attribute.
   - `count = 33, target = 33` and `count = 50, target = 33` → clamped cleanly at max step (no overflow / negative offset).
   - `count = -5, target = 33` → clamped cleanly to `0`.
   - `target = 0` (Bebas / Free Mode) with `count = 0` and `count = 42` → neutral/free-mode state without `NaN`, `Infinity`, or broken class names.
   - `target = -1` (defensive input) → treated identically to `target = 0` (graceful fallback).
3. **Qibla Dial Ornament & Alignment Prop Contract (if parameterized):**
   - Both `aligned={false}` and `aligned={true}` render valid SVG, zero inline styles, zero `animate-bounce`.
4. **Bismillah Ornament / Quran Divider Props (if exported):**
   - Pure decorative SVG contract satisfied without hiding or wrapping Arabic text.
5. **Reused `home-illustrations.tsx` Exports Integrity:**
   - Verify no regression in existing `home-illustrations.test.tsx` (all 8 exports intact).

---

## 4. Planned Playwright E2E Suite (`e2e/menu-illustrations.spec.ts`)

Structure into focused `test.describe("TASK-006: All-Menu Supportive Illustrations & Calm Animations E2E", ...)` blocks:

1. **`AC-01 / AC-02: All 7 menu routes + /quran/1 render bespoke SVGs with a11y, opacity <= 0.14 watermarks, and zero inline styles on [data-illustration]`**
   - Iterates all 8 routes in Desktop `1280x900` Light mode (plus Dark mode spot-checks and captures Light/Dark PNG proofs).
   - Switches tabs where needed (`/doa-dzikir` → Tasbih, `/zakat` → Maal/Fitrah, `/asmaul-husna` → opens a card detail modal).
   - Also tests **Quran Bismillah edge cases:**
     - `/quran/1` (Al-Fatihah): verifies separate Bismillah ornament block is NOT duplicated (since `surah.number !== 1` suppresses it), while Surah header & ayah dividers render cleanly.
     - `/quran/2` (Al-Baqarah) or `/quran/36` (Yasin): verifies the framed Bismillah ornament block renders cleanly above Ayah 1.
     - `/quran/9` (At-Taubah): verifies Bismillah block is absent (`bismillahPre === false`).
   - Collects `console.error` and `pageerror` — expects `[]`.
2. **`AC-03: Calm motion under no-preference and zero active animations under reduce`**
   - Emulates `reducedMotion: "no-preference"`: confirms `/kiblat` facing-Qibla banner has zero `animate-bounce` class, `/jadwal-sholat` active prayer dot is gated (not ungated `animate-pulse`), and any new entrance/glow keyframes animate compositor-only properties.
   - Emulates `reducedMotion: "reduce"`: visits all 8 routes, asserts every `.animate-home-enter` and new TASK-006 animated element renders at `opacity === "1"` with `animationName === "none"`, and functional progress transitions have `transitionDuration === "0s"`.
3. **`AC-04: Interactive visualizers preserve state & localStorage`**
   - `/jadwal-sholat`: clear `prayer_tracker_*`, reload, toggle all 5 fardhu prayers (note: locate buttons by prayer name text inside tracker section, NOT `role="checkbox"` unless Fiqry explicitly adds it), verify `PrayerProgressArc` steps `0 → 5` and persists across reload.
   - `/doa-dzikir` (Tasbih): click `Tasbih Digital` tab, verify initial ring state, tap counter circle 3x, verify count & ring update; test `Bebas` (`target=0`) free mode; test wrap-around (`33` taps or seeded `localStorage` `tasbih_count = "32"` + reload + 1 tap → wraps to `0` and shows `Putaran Selesai: 1x`); click `Reset Hitungan` and verify clean reset.
   - `/kiblat`: click `Arahkan ke Kiblat`, assert `Anda Tepat Menghadap Kiblat!` is visible, calm glow state attribute/class activates without `animate-bounce`, and dial markers (`U`, `T`, `S`, `B`) remain unobscured & readable.
4. **`AC-05 / AC-06: Multi-viewport overflow (390/768/1280/1440), mobile touch targets (>= 44px), and mobile visual proofs`**
   - Loops 4 viewports across all 8 routes asserting `document.documentElement.scrollWidth <= document.documentElement.clientWidth`.
   - On `390x844`, audits touched interactive controls for `width >= 44 && height >= 44` and captures the 3 mobile PNG proofs.

---

## 5. Compact Representative Proof Screenshot Manifest

All screenshots saved under `workflow/TASK-006-all-menu-illustrations-animations/proof/`:

| # | Filename | Route & State | Viewport | Theme | Primary AC Covered |
|---|---|---|---|---|---|
| 1 | `proof_jadwal_sholat_desktop_light.png` | `/jadwal-sholat` (tracker 3/5) | `1280x900` | Light | AC-01, AC-04, AC-05 |
| 2 | `proof_jadwal_sholat_desktop_dark.png` | `/jadwal-sholat` | `1280x900` | Dark | AC-01, AC-05 |
| 3 | `proof_quran_desktop_light.png` | `/quran` (Surah directory) | `1280x900` | Light | AC-01, AC-05 |
| 4 | `proof_quran_reader_desktop_light.png` | `/quran/1` (Al-Fatihah reader) | `1280x900` | Light | AC-01, AC-05 |
| 5 | `proof_kiblat_desktop_light.png` | `/kiblat` (default unaligned) | `1280x900` | Light | AC-01, AC-04, AC-05 |
| 6 | `proof_kiblat_aligned_desktop_dark.png` | `/kiblat` (facing Qibla calm glow) | `1280x900` | Dark | AC-03, AC-04, AC-05 |
| 7 | `proof_doa_tasbih_desktop_light.png` | `/doa-dzikir` (Tasbih tab, mid-progress ring) | `1280x900` | Light | AC-01, AC-04, AC-05 |
| 8 | `proof_asmaul_husna_modal_desktop_dark.png` | `/asmaul-husna` (grid + detail modal open) | `1280x900` | Dark | AC-01, AC-05 |
| 9 | `proof_zakat_desktop_light.png` | `/zakat` (Penghasilan tab) | `1280x900` | Light | AC-01, AC-05 |
| 10 | `proof_kalender_desktop_dark.png` | `/kalender-hijriah` (dual calendar + timeline) | `1280x900` | Dark | AC-01, AC-05 |
| 11 | `proof_mobile_390_jadwal_sholat.png` | `/jadwal-sholat` | `390x844` | Light | AC-06 |
| 12 | `proof_mobile_390_kiblat.png` | `/kiblat` | `390x844` | Light | AC-06 |
| 13 | `proof_mobile_390_doa_tasbih.png` | `/doa-dzikir` (Tasbih tab) | `390x844` | Light | AC-06 |

*(13 compact, high-signal screenshots covering all 7 menu routes + `/quran/1`, Light & Dark modes, key interactive states, and Mobile 390px. Optional spot-check of `/quran/2` Bismillah ornament can be added during QA run if visually helpful.)*

---

## 6. Mandatory Regression & Security Gates

After Frontend Build finishes, Sandra will run and archive verbatim logs in `proof/`:

1. `bun run lint` → exit `0`, zero warnings/errors (`proof/proof_ac06_lint.txt`)
2. `bun run test` → exit `0`, 100% pass including existing `home-illustrations.test.tsx` + new `menu-illustrations.test.tsx` (`proof/proof_ac06_vitest.txt`)
3. `bun run build` → exit `0`, TypeScript strict pass + Next.js webpack + Serwist SW (`proof/proof_ac06_build.txt`)
4. `bun run test:e2e` → exit `0`, 100% pass including `e2e/homepage-illustrations.spec.ts` (TASK-005), TASK-004, TASK-003, core regression, and new `e2e/menu-illustrations.spec.ts` (`proof/proof_ac06_playwright.txt`)
5. **Static & Dependency Audit:**
   - `git diff package.json` → `0` new dependencies.
   - Zero `: any`, `as any`, `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, `dangerouslySetInnerHTML`, or `style={` inside `src/components/shared/menu-illustrations.tsx`.

---

## 7. Pre-Build Risks, Edge Cases & Testability Hooks (Phase 2 Alignment Input)

The following concrete findings from inspecting the 8 existing view components are flagged for **Faisal, Angel, and Fiqry** to resolve/lock during Phase 2:

| # | Area / File & Lines | Risk / Edge Case | Recommended Action / Testability Hook |
|---|---|---|---|
| **R-1** | `src/app/kiblat/qibla-compass.tsx:216, 238, 247` | **3** pre-existing dynamic inline `style={{ transform: ... }}` exist (degree ticks at **216**, needle container at **238**, Qibla gold pointer at **247**). PRD line 68 currently cites only line 216. | Clarify PRD Out-of-Scope note to cite lines `216, 238, 247`. QA zero-inline-style assertions will scope strictly to `[data-illustration]` nodes and descendants. |
| **R-2** | `src/app/quran/[id]/surah-reader.tsx:303` | Bismillah block renders only when `surah.bismillahPre && surah.number !== 1`. Checking only `/quran/1` **cannot verify** the framed Bismillah ornament, while `/quran/9` (At-Taubah) must hide it completely. | Keep Surah 1 & 9 Islamic correctness untouched. Add `/quran/2` (or `/quran/36`) and `/quran/9` assertions in E2E for AC-01/Bismillah ornament coverage. |
| **R-3** | `src/app/quran/[id]/surah-reader.tsx:359` | Active ayah audio button uses **ungated `animate-pulse`**. Not listed in PRD (which only cited `prayer-view.tsx:212`). | Gate under `motion-safe:` or replace with calm indicator in `globals.css` under `@media (prefers-reduced-motion: no-preference)`. |
| **R-4** | `src/app/doa-dzikir/doa-view.tsx:36-51, 96-102` | **Tasbih `target=0` (Bebas), wrap-around, & hydration:** (a) When `tasbihTarget === 0`, division `count / target` risks `NaN`/`Infinity`. (b) On wrap-around (`next >= tasbihTarget`), count resets straight to `0` immediately — confirm ring resets cleanly without negative offset flash. (c) `tasbihCount` reads `localStorage` inside `useState` initializer, risking React #418 hydration mismatch if `tasbih_count` is non-zero before reload. | Add `data-illustration="tasbih-progress-ring"`, `data-tasbih-target={tasbihTarget}`, and `data-tasbih-step={step}` (discrete CSS classes, zero inline `style`). Add `suppressHydrationWarning` on count readout if needed, and verify `target=0` renders a calm neutral track. |
| **R-5** | `src/app/jadwal-sholat/prayer-view.tsx:16-47, 244-248` | **Hydration & tracker selector difference:** (a) `checklist` reads `localStorage` inside `useState` initializer → potential React #418 hydration warning when `PrayerProgressArc` renders `data-completed-steps` with saved prayers. (b) Tracker buttons are plain `<button type="button">` (unlike homepage `button[role="checkbox"]`). | Decide whether to keep plain `<button>` + `aria-pressed={isDone}` or match `role="checkbox"` + `aria-checked={isDone}` (without breaking existing contracts). Add `suppressHydrationWarning` on live countdown / `data-completed-steps` check if SSR/client diverge. |
| **R-6** | Multiple views (`< 44px` touch targets on mobile) | Pre-existing compact buttons/selects fall under `44px` height on `390px`:<br>• `prayer-view.tsx:128-136` (`#city-select` uses `py-2`)<br>• `prayer-view.tsx:168-190` (Adzan buttons use `py-2.5`)<br>• `doa-view.tsx:271, 393-441` (`Salin`, target pills `33x/99x/100x/Bebas`, `Suara`, `Getar`, `Reset Hitungan` use `py-1.5`)<br>• `names-view.tsx:86-91` (search clear `✕` button)<br>• `zakat-view.tsx:91-102` (3 tab buttons use `py-2.5`) | Ensure any interactive control **touched** by TASK-006 receives `min-h-[44px]` (and `min-w-[44px]` for icon buttons), matching `TASK-005`'s `city-select` fix. Flag untouched pre-existing controls as out-of-scope so AC-06 stays unambiguous. |
| **R-7** | `src/app/kiblat/qibla-compass.tsx:169` & `src/app/asmaul-husna/names-view.tsx:136` | Legacy classes `animate-in fade-in` are used, though `tw-animate-css` is NOT installed in `package.json` (currently inert no-ops). | Leave untouched or replace with calm reduced-motion-safe CSS utility if animating modal/status banner. Do NOT install `tw-animate-css`. |
| **R-8** | Testability hooks for AC-02 / AC-03 / AC-04 | Need deterministic selectors without brittle visual-only assertions. | Lock stable attributes in Track A (`02_design_angel.md`):<br>• `data-illustration="<kebab-case>"` on all new SVGs<br>• `data-qibla-aligned={isFacingQibla ? "true" : "false"}` on compass dial wrapper / banner<br>• `data-tasbih-target` & `data-tasbih-step` on Tasbih ring<br>• Reuse `data-completed-steps` & `.prayer-arc-step-0..5` on `PrayerProgressArc`<br>• Consistent `.animate-home-enter` / documented new motion classes for reduced-motion audit |
| **R-9** | `src/app/kalender-hijriah/calendar-view.tsx:11, 52` | `useState<Date>(new Date())` and locale-formatted today string can cause hydration text mismatch near midnight UTC/WIB. | Consider `suppressHydrationWarning` on today date display if SSR timezone differs from client browser timezone. |

---

## 8. Sign-off Readiness

- **Current Status:** `DRAFT — AWAITING BUILD`
- **Next Gate:** Phase 2 Alignment close-out → Track A (`02_design_angel.md`) → Frontend Build (`03_build_frontend.md`) → Sandra creates & executes `menu-illustrations.test.tsx`, `e2e/menu-illustrations.spec.ts`, regression suite, and updates this document with final results & `APPROVED` / `CHANGES REQUESTED` decision.
