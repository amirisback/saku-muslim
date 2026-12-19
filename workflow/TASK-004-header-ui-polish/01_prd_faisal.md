# TASK-004: Header Navigation & Theme Switcher UI Polish - Product Requirement Document (PRD)

> **Author:** Faisal (Product Manager)  
> **Status:** ALIGNED  
> **Date:** 2026-12-19  

---

## 1. Business Objective & Root-Cause Summary

### Objective
Restore a clean, single-row, non-wrapping desktop header (`h-16` / `64px`) and modernize the theme switcher visual system across desktop (`1024px`, `1280px`, `1440px+`) and mobile viewports without breaking existing unit tests, E2E selectors, or Ramadhan conditional branding.

### Root-Cause Summary (Verified in Source)
Current desktop header (`src/components/shared/header.tsx` + `src/app/_components/theme-switcher.tsx`) suffers four structural layout defects between `1024px` and `1280px`:
1. **Brand Logo Wrapping & Vertical Clipping:** The brand block (`Saku Muslim` / `ISLAMIC COMPANION`) lacks `shrink-0` and `whitespace-nowrap`, causing text to wrap onto 4 lines and clip vertically against the `h-16` (`64px`) container.
2. **Horizontal Nav Overflow (~1,384px in 1,280px container):** All 8 navigation links (`Beranda`, `Jadwal Sholat`, `Al-Qur'an`, `Arah Kiblat`, `Doa & Dzikir`, `Asmaul Husna`, `Zakat`, `Kalender`) render inline without `whitespace-nowrap` or `shrink-0`, forcing 2-line wrapping on every multi-word link.
3. **Oversized Emoji Theme Switcher:** Desktop `ThemeSwitcher` renders raw OS emojis alongside full text labels (`☀️ Terang`, `🌙 Gelap`, `💻 Sistem`) at `xl:` (~240px wide), consuming excessive horizontal budget and clashing with the app's clean stroke SVG aesthetic.
4. **Redundant Right-Side CTA Pill:** The `"Waktu Sholat"` badge duplicates `"Jadwal Sholat"` already present in the primary nav, wraps onto 2 lines under pressure, and compresses its status dot into a vertical oval.

### Impact Metrics
- **0 wrapped links** and **0px vertical clipping** inside the `64px` header across `1024px`, `1280px`, and `1440px+` (both regular and `?ramadhan=true` modes).
- **100% pass rate** on existing `ramadhan-activation.test.tsx` unit tests and `quran-nu-alignment-theme.spec.ts` E2E tests.
- **WCAG AA** color contrast and `>= 44px` mobile touch target height in drawer controls.

---

## 2. Scope & Boundaries

### In Scope
- Refactor `src/components/shared/header.tsx` information architecture:
  - 5 primary inline links: `Beranda` (`/`), `Jadwal Sholat` (`/jadwal-sholat`), `Al-Qur'an` (`/quran`), `Arah Kiblat` (`/kiblat`), `Doa & Dzikir` (`/doa-dzikir`).
  - 1 desktop `"Lainnya"` dropdown trigger containing 3 secondary tools with stroke SVG icons and concise descriptions: `Asmaul Husna` (`/asmaul-husna`), `Kalkulator Zakat` (`/zakat`), `Kalender Hijriah` (`/kalender-hijriah`).
  - Remove redundant `"Waktu Sholat"` pill button from the header action bar.
  - Lock brand block, Ramadhan badge, nav links, and action group with `shrink-0` and `whitespace-nowrap`.
  - Polish mobile drawer with navigation icons, active indicator, `aria-expanded`/`aria-controls`, Escape-key dismissal, and dark/light contrast.
- Upgrade `src/app/_components/theme-switcher.tsx`:
  - Replace raw OS emojis (`☀️`, `🌙`, `💻`) with crisp stroke SVG icons (Sun, Moon, Monitor).
  - Desktop variant: compact icon-only segmented pill preserving accessible `aria-label` (`Terang`, `Gelap`, `Sistem`) and `title` tooltips.
  - Mobile variant: 3-column icon + label segmented control with `min-h-[44px]` tap targets.
- Add Playwright layout & interaction verification for header non-wrapping, `"Lainnya"` dropdown, mobile drawer, and SVG theme switcher.

### Out of Scope (YAGNI)
- No changes to `BottomNav`, `Footer`, page content, or routing paths.
- No new npm icon library dependencies (use lightweight inline stroke SVGs consistent with existing header/app icons).
- No `LanguageSwitcher` activation in the header.
- No backend or API modifications.

---

## 3. Acceptance Criteria (AC Matrix)

- [ ] **AC-01: Single-Row, Zero-Wrap, Zero-Clipping Desktop Header**
  ```gherkin
  Scenario: Desktop header renders on a single row without wrapping or clipping
    Given a user visits any page on a desktop viewport at 1024px, 1280px, or 1440px width
    When the header renders in either regular mode (isRamadhan=false) or Ramadhan mode (?ramadhan=true)
    Then the header height remains strictly 64px (h-16) with zero horizontal scroll overflow
    And the brand logo ("Saku Muslim" and "Islamic Companion") stays unclipped on two clean single lines with shrink-0
    And every visible desktop nav item and Ramadhan badge renders on a single line (no text wrapping)
  ```

- [ ] **AC-02: Primary Navigation & "Lainnya" Secondary Dropdown**
  ```gherkin
  Scenario: User accesses secondary tools via the desktop "Lainnya" dropdown
    Given the user is on a desktop viewport (>= 1024px)
    When the user inspects the main navigation bar
    Then exactly 5 primary links are shown inline: "Beranda", "Jadwal Sholat", "Al-Qur'an", "Arah Kiblat", and "Doa & Dzikir"
    And a "Lainnya" dropdown button with aria-expanded and aria-haspopup="menu" is displayed beside them
    When the user clicks "Lainnya"
    Then a styled dropdown panel opens listing "Asmaul Husna", "Kalkulator Zakat", and "Kalender Hijriah" with stroke SVG icons and short descriptions
    And pressing Escape, clicking outside, or selecting an item closes the dropdown
    And when the current route is /asmaul-husna, /zakat, or /kalender-hijriah, the "Lainnya" trigger displays active styling
  ```

- [ ] **AC-03: Redundant "Waktu Sholat" Pill Removal**
  ```gherkin
  Scenario: Right-side header action bar removes duplicate prayer time pill
    Given the user views the header on any viewport (mobile, tablet, or desktop)
    When the header renders
    Then no redundant "Waktu Sholat" CTA pill with pulsing dot is rendered on the right side
    And navigation to "/jadwal-sholat" remains directly accessible via the primary "Jadwal Sholat" nav link and mobile drawer
  ```

- [ ] **AC-04: Crisp SVG ThemeSwitcher (Desktop Compact Pill & Mobile Segmented Control)**
  ```gherkin
  Scenario: Desktop and mobile theme switchers render crisp SVG icons and toggle themes
    Given the user opens the application
    When the desktop ThemeSwitcher renders in the header
    Then it renders a compact icon-only 3-option segmented pill using crisp stroke SVG icons (Sun, Moon, Monitor) with zero raw OS emojis
    And each button preserves aria-label and title matching "Terang", "Gelap", and "Sistem" (or custom labels prop)
    And clicking "Gelap" adds class "dark" to <html>, and clicking "Terang" removes class "dark"
    When the user opens the mobile drawer (< 1024px)
    Then the mobile ThemeSwitcher renders a 3-column segmented control with SVG icon + label and min-h-[44px] touch targets
  ```

- [ ] **AC-05: Accessible Mobile Drawer Navigation**
  ```gherkin
  Scenario: Mobile drawer provides complete accessible navigation with keyboard support
    Given the user is on a mobile or tablet viewport (< 1024px)
    When the user clicks the mobile menu toggle button
    Then the button updates aria-expanded="true" and references the drawer panel via aria-controls
    And the drawer displays all 8 navigation items with stroke SVG icons, clear active route indicator, and WCAG AA contrast in both light and dark modes
    When the user presses the Escape key or selects a navigation link
    Then the mobile drawer closes and aria-expanded resets to "false"
  ```

- [ ] **AC-06: Non-Regression on Ramadhan Conditional & E2E Contracts**
  ```gherkin
  Scenario: Existing unit and E2E test suites pass without modification to contract expectations
    Given the refactored Header and ThemeSwitcher components are built
    When running Vitest (src/lib/__tests__/ramadhan-activation.test.tsx)
    Then <Header isRamadhan={false} /> renders "Saku Muslim" and "Islamic Companion" without "Ramadhan 1448 H"
    And <Header isRamadhan={true} /> renders "Ramadhan 1448 H", "Saku Muslim", and "Islamic Companion"
    When running Playwright (e2e/quran-nu-alignment-theme.spec.ts)
    Then AC-05 locates page.getByRole("button", { name: /Gelap/i }).first() and page.getByRole("button", { name: /Terang/i }).first() visible on desktop (1280px) and toggles dark mode cleanly
  ```

---

## 4. Constraints & Non-Regression Contracts

### Frozen Component & Test Contracts
1. **`HeaderProps` (`src/components/shared/header.tsx`):**
   - Preserve exported interface `HeaderProps { appName?: string; isRamadhan?: boolean; }` and default `appName = "Saku Muslim"`.
   - Preserve `<Suspense>` wrapper with `useSearchParams()` handling `?ramadhan=true` / `?ramadhan=false`.
   - Preserve exact strings `"Saku Muslim"`, `"Islamic Companion"`, and conditional `"Ramadhan 1448 H"` (only when `isRamadhan === true`) so `src/lib/__tests__/ramadhan-activation.test.tsx` remains green.
2. **`ThemeSwitcherProps` (`src/app/_components/theme-switcher.tsx`):**
   - Preserve exported interface `ThemeSwitcherProps { variant?: "desktop" | "mobile"; labels?: { light: string; dark: string; system: string; }; }`.
   - Preserve default accessible names `Terang`, `Gelap`, `Sistem` via `aria-label` and `title` on `<button type="button">`, directly visible on desktop (`1280px`) so `e2e/quran-nu-alignment-theme.spec.ts` AC-05 remains green.
   - Preserve `useSyncExternalStore` hydration guard (`isMounted`) to avoid SSR hydration mismatch, with skeleton dimensions matching the new compact desktop pill.
3. **Codebase Standards (`GUIDELINE.md`):**
   - Strict TypeScript (no `any`, no warning suppression comments).
   - Tailwind CSS v4 semantic tokens (`bg-background`, `text-foreground`, `bg-card`, `bg-muted`, `bg-secondary`, `border-border`, `text-primary`) supporting both light and `.dark` variants.
   - Zero new dependencies.

---

## 5. Cross-Role Alignment Summary

| Role | Focus Area / Constraint | Binding Decision |
|---|---|---|
| **Faisal (PM)** | IA simplification & test contract preservation | Lock 5 primary inline links + `"Lainnya"` dropdown (3 tools); drop redundant `"Waktu Sholat"` pill; freeze Ramadhan & E2E locator contracts. |
| **Angel (UI/UX)** | Visual hierarchy, spacing budget at `1024px`–`1440px`, SVG icon spec, WCAG AA | Specify exact widths/padding, `shrink-0`/`whitespace-nowrap` rules, `"Lainnya"` dropdown card geometry, Sun/Moon/Monitor SVG icon tokens, and mobile drawer states in `02_design_angel.md`. |
| **Fiqry (Frontend)** | React 19 + Tailwind v4 implementation, keyboard/outside-click handling | Refactor `header.tsx` and `theme-switcher.tsx` with clean state management, Escape/outside-click listeners, ARIA attributes, and zero lint/type errors in `03_build_frontend.md`. |
| **Sandra (QA)** | Automated verification, multi-viewport visual proof, accessibility | Execute Vitest, Playwright regression (`quran-nu-alignment-theme.spec.ts`), plus new header polish E2E assertions & screenshots across `390px`, `1024px`, `1280px`, `1440px` (light/dark/Ramadhan) in `04_qa_sandra.md`. |
| **Bryan (Backend)** | Backend / API impact | N/A (Frontend UI-only scope). |

---

## 6. Execution Tracks

- **Phase 2 (UI/UX Design - Angel):** Deliver `workflow/TASK-004-header-ui-polish/02_design_angel.md`.
- **Phase 3 (Frontend Build - Fiqry):** Implement `header.tsx` & `theme-switcher.tsx`, deliver `workflow/TASK-004-header-ui-polish/03_build_frontend.md`.
- **Phase 4 (QA Gate - Sandra):** Run Vitest + Playwright + visual checks, save proof in `workflow/TASK-004-header-ui-polish/proof/`, deliver `workflow/TASK-004-header-ui-polish/04_qa_sandra.md`.
- **Phase 5 (PM Sign-off - Faisal):** Verify all ACs and deliver `workflow/TASK-004-header-ui-polish/05_signoff_faisal.md`.
