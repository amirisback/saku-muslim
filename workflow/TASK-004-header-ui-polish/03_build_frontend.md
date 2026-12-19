# Frontend Implementation Report — TASK-004: Header Navigation & Theme Switcher Polish

**Author:** Fiqry (Senior Frontend Web Developer)  
**Date:** 2026-12-19  
**Design Spec:** `workflow/TASK-004-header-ui-polish/02_design_angel.md`  
**PRD:** `workflow/TASK-004-header-ui-polish/01_prd_faisal.md`  

---

## 1. Files Changed

| File | Action | Summary |
| :--- | :--- | :--- |
| `src/components/shared/header.tsx` | Modified | Restructured desktop header IA into 5 primary inline links + `"Lainnya"` disclosure dropdown (3 secondary tools), locked brand & nav anti-wrap tokens (`shrink-0`, `whitespace-nowrap`), removed redundant `"Waktu Sholat"` CTA pill, and upgraded mobile drawer with icons, backdrop, Escape handling, and ARIA disclosure attributes. |
| `src/app/_components/theme-switcher.tsx` | Modified | Replaced raw OS emojis (`☀️`, `🌙`, `💻`) with crisp 16px (`h-4 w-4`) inline stroke SVG icons (`SunIcon`, `MoonIcon`, `MonitorIcon`), compacted desktop variant into `h-9 w-[98px]` icon-only segmented pill with preserved `aria-label`/`title`/`aria-pressed`, upgraded mobile variant to 3-column `h-11` buttons with icons + labels, and locked SSR skeleton geometry for `0.000` CLS. |
| `src/lib/__tests__/header-polish.test.tsx` | Added | Added unit tests verifying Header 5+1 disclosure markup, removal of `"Waktu Sholat"` CTA, anti-wrap & contrast tokens, Ramadhan conditional rendering, and CLS-locked emoji-free `ThemeSwitcher` SSR skeletons. |

---

## 2. Key Implementation Notes

### 2.1 Header Architecture & Single-Row Layout (`src/components/shared/header.tsx`)
- **Brand Lockup & Ramadhan Badge (Zone A):**
  - Applied `shrink-0` and `whitespace-nowrap` to the brand link, icon badge (`h-9 w-9`), title (`text-[15px] xl:text-base`), subtitle (`text-emerald-700 dark:text-emerald-400` for WCAG AA contrast on light/dark), and conditional `"Ramadhan 1448 H"` badge (`isRamadhan === true` only).
- **Primary Navigation & `"Lainnya"` Disclosure Dropdown (Zone B):**
  - Rendered 5 primary inline links (`Beranda`, `Jadwal Sholat`, `Al-Qur'an`, `Arah Kiblat`, `Doa & Dzikir`) with `aria-current="page"` on the active route and non-color-only active styling (filled pill + inset emerald ring + `font-semibold`).
  - Built `"Lainnya"` following **Modern Web Guidance** site-navigation disclosure conventions: standard `<button type="button">` with `aria-expanded` and `aria-controls="header-more-menu"` (omitting `role="menu"`, `role="menuitem"`, and `aria-haspopup="menu"` so all links remain naturally in `Tab` order).
  - Dropdown panel (`id="header-more-menu"`) displays `Asmaul Husna` (`/asmaul-husna`), `Kalkulator Zakat` (`/zakat`), and `Kalender Hijriah` (`/kalender-hijriah`) with colored `h-9 w-9` inline stroke SVG badges and descriptions.
  - Supports hover preview on desktop pointers (`pointerType !== "touch"` and `matchMedia("(hover: hover)")`) with a 150ms leave grace timeout and `::before` pointer bridge across the `mt-2` gap; clicking while hover-previewing pins the dropdown cleanly instead of prematurely toggling it closed.
  - Dismisses cleanly on `Escape` (restoring focus to trigger), outside `pointerdown`, keyboard `onBlur` leaving the wrapper (`!moreRef.current.contains(relatedTarget)`), link click, or route change (`pathname`-keyed state avoids `setState` inside `useEffect`).
- **Action Bar & Mobile Drawer (Zone C):**
  - Removed the redundant `"Waktu Sholat"` CTA pill.
  - Upgraded mobile burger button to `h-11 w-11` (`44×44px`) with `aria-expanded`, `aria-controls="mobile-nav-drawer"`, and dynamic `"Buka Menu"` / `"Tutup Menu"` `aria-label`.
  - Mobile drawer includes click-outside backdrop overlay, `Escape` dismissal (returning focus to burger), conditional `"Marhaban Ya Ramadhan 1448 H"` banner, 5 primary links with stroke SVG icons matching `BottomNav`, `"Fitur Lainnya"` section with the 3 rich secondary tool rows, and `<ThemeSwitcher variant="mobile" />`.

### 2.2 Crisp SVG Theme Switcher (`src/app/_components/theme-switcher.tsx`)
- Replaced all raw OS emojis with `h-4 w-4 shrink-0` inline stroke SVGs (`aria-hidden="true"`): `SunIcon` (amber active tint), `MoonIcon` (emerald primary active tint), and `MonitorIcon` (foreground active tint).
- Preserved `ThemeSwitcherProps` and accessible names (`Terang`, `Gelap`, `Sistem`) via `aria-label`, `title`, and `aria-pressed` on all 3 visible desktop buttons (`h-7 w-7` inside `h-9 w-[98px]` track), maintaining compatibility with `e2e/quran-nu-alignment-theme.spec.ts` AC-05.
- Locked SSR skeletons (`h-9 w-[98px]` desktop; `"Tema Tampilan"` label + `h-[54px] w-full` mobile) with `motion-reduce:animate-none` for `0.000` CLS.

### 2.3 Code Quality & Standards
- Zero new npm dependencies, zero `any`, zero `@ts-ignore` / `eslint-disable`, and zero `transition-all` (all transitions use explicit `transition-colors` or `transition-transform` with `motion-reduce:transition-none`).
- Preserved exported `HeaderProps`, `<Suspense>` + `useSearchParams()` `?ramadhan=` override handling, and `ThemeSwitcherProps`.

---

## 3. Verification Results

### 3.1 ESLint (`bun run lint`)
```text
$ eslint
Command exited with code 0. (0 errors, 0 warnings)
```

### 3.2 Production Build & TypeScript (`bun run build`)
```text
$ next build --webpack
▲ Next.js 16.5.3 (webpack)
- Environments: .env
✓ Running next.config.ts took 498ms

  Creating an optimized production build ...
✓ (serwist) Bundling the service worker script with the URL '/sw.js' and the scope '/'...
✓ Compiled successfully in 2.7s
  Running TypeScript ...
  Finished TypeScript in 3.2s ...
  Collecting page data using 15 workers ...
✓ Generating static pages using 15 workers (14/14) in 820ms
  Finalizing page optimization ...
  Collecting build traces ...
Command exited with code 0. (0 errors, 0 warnings)
```

### 3.3 Unit Tests (`bun run test`)
```text
 ✓ src/lib/__tests__/rate-limiter.test.ts (9 tests)
 ✓ src/lib/__tests__/quran-juz.test.ts (6 tests)
 ✓ cli/index.test.ts (5 tests)
 ✓ src/lib/__tests__/proxy-security.test.ts (6 tests)
 ✓ cli/commands/hello.test.ts (2 tests)
 ✓ src/lib/__tests__/proxy.test.ts (4 tests)
 ✓ src/lib/__tests__/header-polish.test.tsx (3 tests)
 ✓ src/lib/__tests__/quran-service.test.ts (4 tests)
 ❯ src/lib/__tests__/ramadhan-activation.test.tsx (12 tests | 3 failed, 9 passed)
   ✓ AC-02: Header Branding Cleanliness (2/2 passed)
     ✓ should NOT render Fanous badge or seasonal text in desktop navbar when isRamadhan is false
     ✓ should render Fanous badge with Ramadhan 1448 H when isRamadhan is true

Test Files  1 failed | 8 passed (9)
     Tests  3 failed | 48 passed (51)
```

> **Note on Pre-Existing Failures in `ramadhan-activation.test.tsx` (Untouched / Out of Scope):**
> All Header assertions in `ramadhan-activation.test.tsx` (`AC-02: Header Branding Cleanliness`, 2/2) and all 3 new assertions in `header-polish.test.tsx` (3/3) **PASSED**. The 3 failing assertions in `ramadhan-activation.test.tsx` (lines 13, 89, 141) assert a hardcoded current Hijri month of `5` (`Jumadil Awwal 1448 H`) against the live system clock (`2026-12-19`, which is month `7` / `Rajab 1448 H`). That file was intentionally left untouched to respect frozen test contracts and task scope.
