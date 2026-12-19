# UI/UX Design Specification — TASK-004: Header & Theme Switcher Polish

**Author:** Angel (UI/UX Designer)  
**Target Files:**
- `src/components/shared/header.tsx`
- `src/app/_components/theme-switcher.tsx`
**Design System Base:** Tailwind CSS v4 (`src/app/globals.css`), Geist Sans, zero new npm dependencies (crisp inline SVGs only).

---

## 0. Hard Contracts & Resolved Defects

### Defects Eliminated
1. **4-line vertical wrap on Brand Lockup** → Fixed via `shrink-0` + `whitespace-nowrap` on lockup wrapper and text lines.
2. **2-line wrapping on 8 flat desktop nav links at 1024px–1280px** → Fixed by restructuring IA into **5 Primary Links + `"Lainnya"` Disclosure Dropdown** (`3 secondary routes`).
3. **Bulky ~240px ThemeSwitcher with raw OS emojis (`☀️`, `🌙`, `💻`)** → Replaced with crisp **16px inline SVGs** inside a compact **`98px` wide** desktop segmented pill (`h-9`, 3× `28×28px` buttons).
4. **Redundant `"Waktu Sholat"` header CTA** → **Removed**. `Jadwal Sholat` is already Link #2 in the desktop nav, mobile drawer, and mobile bottom navigation.

### Preserved Contracts (Non-Negotiable)
- Header renders `{appName}` (`"Saku Muslim"`) and `"Islamic Companion"`.
- `"Ramadhan 1448 H"` desktop/tablet badge and `"Marhaban Ya Ramadhan 1448 H"` mobile drawer banner render **ONLY** when `isRamadhan === true`.
- Desktop `ThemeSwitcher` renders **3 visible `<button>` elements** with accessible names matching `/Terang/i`, `/Gelap/i`, `/Sistem/i` via `aria-label`, `title`, and `aria-pressed`.
- No `transition-all` (use explicit property transitions with `motion-reduce:` fallbacks).

---

## 1. Header Anatomy & Responsive Width Budget

### Structural Zones (`<header>` — fixed `h-16` / `64px` single row)
```
+---------------------------------------------------------------------------------+
| [Zone A: Brand Lockup + Optional Ramadhan Badge]  [Zone B: Nav]  [Zone C: Ctrl] |
+---------------------------------------------------------------------------------+
```
- **Outer `<header>`:** `sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80`
- **Inner container:** `mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 xl:px-8`
  - Note: Using `px-6` at `lg` (`1024px`) and `xl:px-8` at `1280px+` provides `976px` usable width at `1024px` without cramping.

### Width Budget Proof (Geist Sans, Worst-Case: `isRamadhan === true`)

| Viewport | Container Inner Width | Zone A: Brand (+ Ramadhan Badge) | Zone B: Desktop Nav (5 + Lainnya) | Zone C: Controls (Theme + Burger) | Total Used | Free Slack | Wrap / Overflow |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| **`375px` (Mobile)** | `343px` (`px-4`) | `152px` (Badge in drawer) | `0px` (hidden) | `44px` (Burger `h-11 w-11`) | **`196px`** | **`147px`** | **0 wrap / 0px** |
| **`768px` (`md`)** | `720px` (`px-6`) | `300px` (`152` + `10` + `138` badge) | `0px` (hidden) | `152px` (`98` Theme + `10` + `44` Burger) | **`452px`** | **`268px`** | **0 wrap / 0px** |
| **`1024px` (`lg`)** | `976px` (`px-6`) | `286px` (`152` + `8` + `126` compact badge) | `533px` (`text-[13px]`, `px-2.5`, `gap-0.5`) | `98px` (Theme pill only) | **`917px`** | **`59px`** | **0 wrap / 0px** |
| **`1280px` (`xl`)** | `1216px` (`px-8`) | `304px` (`156` + `10` + `138` full badge) | `598px` (`text-sm`, `px-3`, `gap-1`) | `98px` (Theme pill only) | **`1000px`** | **`216px`** | **0 wrap / 0px** |
| **`1440px` (`2xl`)** | `1216px` (`max-w-7xl`) | `304px` | `598px` | `98px` | **`1000px`** | **`216px`** | **0 wrap / 0px** |

> **Without Ramadhan badge (`isRamadhan === false`):** `1024px (lg)` drops to `783px` used (**`193px` slack**); `1280px+` drops to `852px` used (**`364px` slack**).

---

## 2. Zone A — Brand Lockup & Ramadhan Badge Spec

### Brand Lockup (`<Link href="/">`)
- **Wrapper:** `flex shrink-0 items-center gap-2.5 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background group`
- **Icon Badge:** `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 text-white shadow-xs transition-transform duration-150 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100`
  - Crescent & Star SVG: `h-[18px] w-[18px]` (`aria-hidden="true"`, `strokeWidth={2}`).
- **Text Stack:** `flex min-w-0 flex-col leading-none`
  - **Title (`{appName}`):** `whitespace-nowrap text-[15px] xl:text-base font-bold tracking-tight text-foreground leading-tight`
  - **Subtitle (`Islamic Companion`):** `whitespace-nowrap text-[10px] font-semibold tracking-wider text-emerald-700 dark:text-emerald-400 uppercase mt-0.5`
    - *Contrast verified:* `#047857` on `#f8fafc` = **5.2:1 (AA)**; `#34d399` on `#090d16` = **10.7:1 (AAA)** (fixes prior `#059669` 3.6:1 contrast miss on light mode).

### Ramadhan Badge (`isRamadhan === true` only)
- **Container:** `hidden sm:inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-amber-200/80 bg-amber-50 px-2 py-0.5 xl:px-2.5 xl:py-1 text-[11px] xl:text-xs font-semibold text-amber-900 shadow-2xs dark:border-amber-500/30 dark:bg-amber-950/60 dark:text-amber-300`
- **Icon:** `<FanousIcon className="h-3.5 w-3.5 shrink-0 text-amber-500 animate-pulse motion-reduce:animate-none" />`
- **Copy:** `<span>Ramadhan 1448 H</span>`

---

## 3. Zone B — Desktop Navigation IA (`lg:flex`)

### Primary Links (5 Items — Flat, Single Row)
| Order | Label | Route (`href`) | Active Match Rule |
| :---: | :--- | :--- | :--- |
| 1 | `Beranda` | `/` | `pathname === "/"` |
| 2 | `Jadwal Sholat` | `/jadwal-sholat` | `pathname.startsWith("/jadwal-sholat")` |
| 3 | `Al-Qur'an` | `/quran` | `pathname.startsWith("/quran")` |
| 4 | `Arah Kiblat` | `/kiblat` | `pathname.startsWith("/kiblat")` |
| 5 | `Doa & Dzikir` | `/doa-dzikir` | `pathname.startsWith("/doa-dzikir")` |

- **`<nav>` container:** `hidden lg:flex items-center gap-0.5 xl:gap-1` with `aria-label="Navigasi Utama"`.
- **Link base classes:** `inline-flex shrink-0 items-center whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-1.5 xl:py-2 text-[13px] xl:text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`
- **Active link (`aria-current="page"`):** `bg-secondary text-secondary-foreground font-semibold ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25`
  - *Non-color-only cue:* Distinct filled pill + inset border ring + `font-semibold` weight step.
- **Inactive link:** `font-medium text-muted-foreground hover:bg-muted hover:text-foreground`

### `"Lainnya"` Disclosure Dropdown (3 Secondary Routes)
- **Wrapper:** `relative shrink-0` (holds `ref={moreRef}` for outside-click & focus-out checks).
- **Trigger `<button>`:**
  - Attributes: `type="button"`, `aria-expanded={moreOpen}`, `aria-controls="header-more-menu"`, `data-active={isMoreActive ? "true" : undefined}`.
  - Classes: Same base pill classes as primary links + `gap-1 cursor-pointer`.
  - When `isMoreActive === true` (current route is `/asmaul-husna`, `/zakat`, or `/kalender-hijriah`): applies the exact Active Link pill style (`bg-secondary text-secondary-foreground font-semibold ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25`).
  - When `moreOpen && !isMoreActive`: `bg-muted text-foreground font-medium`.
  - Chevron SVG (`14×14px`, `aria-hidden="true"`): `h-3.5 w-3.5 shrink-0 transition-transform duration-150 motion-reduce:transition-none` + `${moreOpen ? "rotate-180" : ""}`.
    - Path: `M6 9l6 6 6-6` (`strokeWidth={2}`).
- **Dropdown Panel (`id="header-more-menu"`):**
  - Rendered when `moreOpen` is `true` (or toggled with `hidden` / visibility, mounted cleanly).
  - Positioning & Surface: `absolute right-0 top-full mt-2 z-50 w-72 origin-top-right rounded-2xl border border-border bg-popover/98 p-1.5 shadow-lg shadow-slate-900/10 backdrop-blur-xl dark:shadow-black/40`
  - **Rich 2-Line Dropdown Rows:**

| Label | Route | Subtitle | Icon Badge Token | Inline SVG (`h-[18px] w-[18px]`, `strokeWidth={1.75}`) |
| :--- | :--- | :--- | :--- | :--- |
| **Asmaul Husna** | `/asmaul-husna` | `99 nama indah Allah & maknanya` | `bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/15 dark:text-emerald-400` | Sparkle / 4-point star (`M12 3l2.2 5.8L20 11l-5.8 2.2L12 19l-2.2-5.8L4 11l5.8-2.2L12 3Z`) |
| **Kalkulator Zakat** | `/zakat` | `Hitung zakat maal, profesi & fitrah` | `bg-amber-500/10 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400` | Calculator (`rect x="4" y="2" width="16" height="20" rx="2"`, screen line `M8 6h8`, keypad dots) |
| **Kalender Hijriah** | `/kalender-hijriah` | `Tanggal Hijriah & hari besar Islam` | `bg-sky-500/10 text-sky-600 dark:bg-sky-500/15 dark:text-sky-400` | Calendar (`rect x="3" y="4" width="18" height="18" rx="2"`, top pins `M16 2v4`, `M8 2v4`, header rule `M3 10h18`) |

- **Row `<Link>` classes:**
  - Base: `group flex items-center gap-3 rounded-xl px-2.5 py-2.5 transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`
  - Active (`aria-current="page"`): `bg-secondary/90 text-secondary-foreground ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25` + trailing check/dot `h-1.5 w-1.5 shrink-0 rounded-full bg-primary`
  - Inactive: `text-popover-foreground hover:bg-muted/80`
  - Icon box: `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl` + badge token above.
  - Text stack:
    - Title: `block text-sm font-semibold leading-tight`
    - Subtitle: `block text-xs text-muted-foreground leading-snug mt-0.5`

### Dropdown Interaction & Keyboard Contract (WAI-ARIA Disclosure Pattern)
1. **Click / Enter / Space on trigger:** Toggles `moreOpen`.
2. **Hover (fine pointer):** `onMouseEnter` clears pending close timeout and opens menu; `onMouseLeave` schedules close after `150ms` so diagonal pointer traversal never drops the menu.
3. **Escape key:** Closes menu immediately and restores focus to `moreTriggerRef.current?.focus()`.
4. **Click / Pointer outside:** `pointerdown` listener closes menu if target is outside `moreRef`.
5. **Focus exit (`onBlur`):** If `relatedTarget` is outside `moreRef`, closes menu so keyboard Tab cleanly advances to `ThemeSwitcher`.
6. **Route click:** Clicking any dropdown `<Link>` immediately sets `moreOpen(false)`.

---

## 4. Zone C — Refined `ThemeSwitcher` Spec (`src/app/_components/theme-switcher.tsx`)

### Iconography (Zero Emojis — 16px Crisp Inline SVGs)
All three icons share: `className="h-4 w-4 shrink-0"`, `viewBox="0 0 24 24"`, `fill="none"`, `stroke="currentColor"`, `strokeWidth="2"`, `strokeLinecap="round"`, `strokeLinejoin="round"`, `aria-hidden="true"`.
- **Light (`Terang`) — Sun:**
  - `<circle cx="12" cy="12" r="4" />`
  - `<path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />`
  - Active icon tint: `text-amber-500 dark:text-amber-400`
- **Dark (`Gelap`) — Moon:**
  - `<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />`
  - Active icon tint: `text-primary`
- **System (`Sistem`) — Monitor:**
  - `<rect width="20" height="14" x="2" y="3" rx="2" /><path d="M8 21h8M12 17v4" />`
  - Active icon tint: `text-foreground`

### Desktop Variant (`variant="desktop"`) — Compact Icon Segmented Pill
- **Container:** `role="group" aria-label="Pilih Tema"`
  - Classes: `inline-flex h-9 w-[98px] shrink-0 items-center justify-between gap-0.5 rounded-full border border-border bg-muted/80 p-1 dark:bg-muted/60`
- **Each `<button>` (3 visible buttons):**
  - Attributes: `type="button"`, `aria-label={label}`, `title={label}`, `aria-pressed={theme === mode}`.
  - Dimensions: `flex h-7 w-7 shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted`
  - Target size: `28×28px` (exceeds WCAG 2.2 AA `24×24px` pointer minimum).
  - Active (`theme === mode`): `bg-card text-foreground shadow-xs ring-1 ring-border/70`
  - Inactive: `text-muted-foreground hover:text-foreground hover:bg-card/50`
- **Unmounted Skeleton (0.000 CLS):**
  - `<div aria-hidden="true" className="h-9 w-[98px] shrink-0 rounded-full border border-border bg-muted/60 animate-pulse motion-reduce:animate-none" />`
  - Exact `36px × 98px` lock matches mounted pill pixel-for-pixel.

### Mobile Variant (`variant="mobile"`) — 3-Column Segmented Control
- **Wrapper:** `flex w-full flex-col gap-1.5`
- **Label:** `<span className="px-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">Tema Tampilan</span>`
- **Track:** `role="group" aria-label="Pilih Tema"` → `grid grid-cols-3 gap-1 rounded-2xl border border-border bg-muted/80 p-1 dark:bg-muted/60`
- **Each `<button>`:**
  - Attributes: `type="button"`, `aria-label={label}`, `aria-pressed={theme === mode}`.
  - Classes: `flex h-11 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring`
  - Active: `bg-card text-foreground font-bold shadow-xs ring-1 ring-border/70`
  - Inactive: `text-muted-foreground hover:text-foreground`
  - Children: `<Icon />` + `<span>{label}</span>` (visible labels `Terang`, `Gelap`, `Sistem`).
- **Unmounted Skeleton (0.000 CLS):**
  - Renders same label + `<div aria-hidden="true" className="h-[54px] w-full rounded-2xl border border-border bg-muted/60 animate-pulse motion-reduce:animate-none" />` (`44px` button + `8px` padding + `2px` border = `54px`).

---

## 5. Mobile Header & Drawer Spec (`< 1024px`)

### Top Bar Controls
- **`< 640px` (`375px`):** Zone A (Brand Lockup) + Zone C (Hamburger button only).
- **`640px–1023px` (`sm` / `md`):** Zone A (Brand Lockup + Ramadhan Badge if active) + Zone C (`ThemeSwitcher variant="desktop"` + `gap-2.5` + Hamburger button).
- **Hamburger `<button>`:**
  - Attributes: `type="button"`, `aria-expanded={mobileMenuOpen}`, `aria-controls="mobile-nav-drawer"`, `aria-label={mobileMenuOpen ? "Tutup Menu" : "Buka Menu"}`.
  - Classes: `lg:hidden flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-border bg-card/60 text-foreground transition-colors duration-150 hover:bg-muted motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background cursor-pointer`
  - Touch target: **`44×44px`** (upgraded from `40×40px`).

### Mobile Drawer (`id="mobile-nav-drawer"`)
- **Dismiss Backdrop:** When `mobileMenuOpen`, render `<div aria-hidden="true" onClick={() => setMobileMenuOpen(false)} className="fixed inset-x-0 top-16 bottom-0 z-30 bg-slate-950/25 backdrop-blur-[2px] lg:hidden" />`.
- **Drawer Surface:** `relative z-40 lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-b border-border bg-card/98 px-4 py-4 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:shadow-black/40`
- **Keyboard:** `Escape` closes drawer and returns focus to hamburger button.
- **Section Order:**
  1. **Ramadhan Banner** (`isRamadhan === true` only): preserves `"Marhaban Ya Ramadhan 1448 H"` + `"Bulan Berkah"` + `FanousIcon`.
  2. **Primary Nav List (5 links):** Each row `min-h-11` (`flex items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-sm`), left 18px inline SVG icon (matching `BottomNav` iconography) + label, right active dot (`h-2 w-2 rounded-full bg-primary`) when active + `aria-current="page"`.
     - Active row: `bg-secondary text-secondary-foreground font-semibold ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25`.
     - Inactive row: `font-medium text-foreground hover:bg-muted`.
  3. **Secondary Group (`Fitur Lainnya`):** Separated by `mt-3 border-t border-border/80 pt-3`, micro label `px-1 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground`. Renders the 3 rich 2-line rows (`Asmaul Husna`, `Kalkulator Zakat`, `Kalender Hijriah`) with colored `h-9 w-9` icon badges, full `min-h-11` hit area, active ring/pill + active dot when active.
  4. **Mobile Theme Switcher:** `mt-3 border-t border-border pt-3` → `<ThemeSwitcher variant="mobile" />`.

---

## 6. Tailwind v4 Recipes & 8-State Accessibility Matrix

### Copy-Ready Class Recipes
```txt
Header Bar:
sticky top-0 z-40 w-full border-b border-border/80 bg-background/90 backdrop-blur-md supports-[backdrop-filter]:bg-background/80

Header Inner:
mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 xl:px-8

Nav Pill (Base):
inline-flex shrink-0 items-center whitespace-nowrap rounded-lg px-2.5 xl:px-3 py-1.5 xl:py-2 text-[13px] xl:text-sm transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background

Nav Pill (Active):
bg-secondary text-secondary-foreground font-semibold ring-1 ring-inset ring-emerald-600/20 dark:ring-emerald-400/25

Nav Pill (Inactive):
font-medium text-muted-foreground hover:bg-muted hover:text-foreground

Dropdown Panel:
absolute right-0 top-full mt-2 z-50 w-72 origin-top-right rounded-2xl border border-border bg-popover/98 p-1.5 shadow-lg shadow-slate-900/10 backdrop-blur-xl dark:shadow-black/40

Theme Pill (Desktop):
inline-flex h-9 w-[98px] shrink-0 items-center justify-between gap-0.5 rounded-full border border-border bg-muted/80 p-1 dark:bg-muted/60

Theme Button (Desktop):
flex h-7 w-7 shrink-0 items-center justify-center rounded-full cursor-pointer transition-colors duration-150 motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-muted
```

### 8-State & Accessibility Checklist
| # | State | Requirement & Verification Criterion |
| :---: | :--- | :--- |
| 1 | **Default** | Single-row `64px` bar; zero wrapped text on brand, badge, or nav items across `375px–1440px`. |
| 2 | **Hover** | Subtle surface fill (`hover:bg-muted` / `hover:bg-card/50`) and foreground contrast bump; cursor pointer on buttons. |
| 3 | **Active / Current** | `aria-current="page"` on active links; `aria-pressed="true"` on active theme button; non-color-only cue (pill + inset ring + weight step / dot). |
| 4 | **Focus-Visible** | Every link and button shows instant `2px` `--ring` (`#059669` / `#10b981`) outline with `ring-offset-2` via keyboard `Tab`. |
| 5 | **Open / Expanded** | `"Lainnya"` & Mobile Burger expose `aria-expanded` + `aria-controls`; chevron rotates `180deg`; Escape, outside click, and link navigation all dismiss and restore focus. |
| 6 | **Dark Mode** | All surfaces (`bg-background/90`, `bg-popover/98`, `bg-card`, `bg-secondary`, `border-border`) and subtitle/badge contrast exceed WCAG AA (`≥ 4.5:1`) in both light and `.dark`. |
| 7 | **Reduced Motion** | `motion-reduce:transition-none` on all animated elements; `motion-reduce:animate-none` on `FanousIcon` pulse and loading skeletons. |
| 8 | **Loading Skeleton** | `ThemeSwitcher` unmounted state reserves exact `h-9 w-[98px]` (desktop) and `h-[54px] w-full` (mobile) to guarantee `0.000` CLS on hydration. |
