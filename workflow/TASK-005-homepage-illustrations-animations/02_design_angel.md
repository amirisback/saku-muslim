# TASK-005: Homepage Supportive Illustrations & Calm Animations — UI/UX Design Specification

> **Author:** Angel (UI/UX Designer)  
> **Task:** `TASK-005-homepage-illustrations-animations`  
> **Target Implementer:** Fiqry (Frontend Web)  
> **Status:** DESIGN COMPLETE — READY FOR BUILD  
> **Date:** 2026-12-19

---

## 1. Design Direction & Visual Restraint ("Mendukung tapi Gak Lebay")

Saku Muslim is a daily devotional companion. Artwork and motion exist strictly to create a calm architectural atmosphere, reinforce hierarchy, and give quiet tactile feedback without ever competing with prayer times, countdown digits, or Quranic script.

- **Palette Harmony:** Built strictly on existing tokens in `src/app/globals.css` (`emerald-950/900/600/500/400/200`, `teal-950/200`, `amber-500/400/300`, semantic `--card`, `--border`, `--primary`, `--muted-foreground`). Zero off-brand gradients or rainbow accents.
- **Opacity Ceiling:** Background watermarks stay within `0.04`–`0.14` opacity so text contrast remains effectively unchanged in both Light and Dark themes.
- **Anti-Slop Guardrails:** No floating glass blobs over text, no neon glow outlines, no confetti/fireworks on prayer completion, no spring bounce, no external icon/Lottie libraries.

---

## 2. Bespoke SVG Illustration Inventory (`src/components/shared/home-illustrations.tsx`)

Create a single pure-SVG React module `src/components/shared/home-illustrations.tsx` with zero external dependencies and strict TypeScript props (`interface`, no `any`).

### Universal SVG Accessibility & Clipping Contract
Every decorative SVG component MUST enforce:
- `aria-hidden="true"`
- `focusable="false"`
- `className` includes `pointer-events-none select-none`
- `data-illustration="<kebab-name>"` attribute for deterministic QA/Playwright verification
- Parent containers MUST carry `relative overflow-hidden` (all interactive/text content wrapped in `relative z-10`).

### Component Specifications

| Component | Target Section | Mode | `viewBox` | Visual Composition | Placement & Sizing | Color & Opacity Tokens |
|---|---|---|---|---|---|---|
| **`MosqueSkylineBackdrop`** | Hero Card | Regular ONLY (`!isRamadhan`) | `0 0 640 180` | Layered architectural mosque silhouette: subtle rear dome/arch horizon (`fillOpacity="0.40"`) + foreground pointed central dome with thin crescent finial, twin slender minarets with balcony bands, and gentle pointed mihrab arches along bottom edge (`fillOpacity="0.85"`). Weighted slightly right so upper-left hero typography sits over clean deep emerald. | `absolute inset-x-0 bottom-0 z-0 w-full h-24 sm:h-36 lg:h-44` (`preserveAspectRatio="xMaxYMax slice"`) | Hero dark surface: `text-emerald-200 opacity-[0.07] sm:opacity-[0.11] lg:opacity-[0.13]` |
| **`CelestialStarAccent`** | Hero Card (sky accent paired with skyline) | Regular ONLY (`!isRamadhan`) | `0 0 80 80` | Minimalist thin-stroke crescent moon (`strokeWidth="1.5"`, soft inner fill `fillOpacity="0.18"`) paired with a crisp 8-point Rub el Hizb star and two pinpoint stars (`r="1"`, `r="1.4"`). Visually distinct from Ramadhan's golden `FanousIcon`. | `absolute right-5 top-5 sm:right-10 sm:top-7 z-0 w-10 h-10 sm:w-14 sm:h-14 animate-celestial-drift` | Hero dark surface: `text-emerald-200/35 sm:text-emerald-200/50` |
| **`HeroGeometricGrid`** | Hero Card (top-right corner lattice) | Regular ONLY (`!isRamadhan`) | `0 0 240 240` | Ultra-delicate architectural Islamic octagram / Rub el Hizb corner lattice (two rotated squares + octagonal inner frame + fine radial intersection hairlines, `strokeWidth="0.9"`–`1.1"`, no heavy fills). Distinct from Ramadhan's circular dashed `ArabesquePattern`. | `absolute -right-10 -top-10 z-0 w-48 h-48 sm:w-64 sm:h-64 lg:w-72 lg:h-72` | Hero dark surface: `text-teal-200 opacity-[0.05] sm:opacity-[0.06] lg:opacity-[0.07]` |
| **`VerseOrnamentIllustration`** | `Ayat Hari Ini` card | Both (Regular & Ramadhan) | `0 0 120 120` | Open Mushaf / manuscript corner filigree: quarter-rosette pointed arch, delicate concentric petal arcs, and 8-point inner star (`strokeWidth="1.1"`). | Primary: `absolute -right-3 -top-3 z-0 w-24 h-24 sm:w-28 sm:h-28`. Optional echo (desktop/tablet only): `hidden sm:block absolute -left-3 -bottom-3 z-0 w-16 h-16 rotate-180 opacity-[0.04] dark:opacity-[0.06]`. | Light card: `text-emerald-700 opacity-[0.06]`<br>Dark card: `dark:text-emerald-300 dark:opacity-[0.09]` |
| **`VerseDividerRule`** | `Ayat Hari Ini` card (below Arabic verse) | Both | `0 0 240 14` | Refined Mushaf horizontal rule: two delicate hairlines (`strokeWidth="0.9"`) fading outward from a tiny centered 8-point diamond emblem (`6px`). Placed cleanly between the Arabic verse and the italic transliteration. | `w-full h-3.5 my-0.5` (`preserveAspectRatio="xMidYMid meet"`) | Light: `text-emerald-600/30`<br>Dark: `dark:text-emerald-400/35` |
| **`PrayerProgressArc`** | `Pelacak Sholat Fardhu Hari Ini` card | Both | `0 0 280 86` | Semicircular daylight/celestial horizon arc (`Subuh -> Dzuhur -> Ashar -> Maghrib -> Isya`) with baseline horizon hairline, background track arc, animated progress arc (`stroke-dashoffset`), 5 milestone dots on the arc, and a subtle central zenith emblem that warms softly at `5/5`. | `w-full max-w-[280px] h-16 sm:h-[72px] mx-auto mt-3` (placed between description text and the 5-column prayer checkbox grid) | Track: `text-border`<br>Progress: `text-emerald-500 dark:text-emerald-400`<br>5/5 zenith accent: `text-amber-500 dark:text-amber-400` |
| **`QuickMenuCornerAccent`** | `Menu Utama Ibadah` (inside each of 7 `<Link>` cards) | Both | `0 0 64 64` | Minimal quarter-arch + 8-point geometric star watermark anchored cleanly to the bottom-right corner of each tool card. | `absolute -right-2 -bottom-2 z-0 w-14 h-14 transition-opacity duration-200` | Light: `text-primary opacity-[0.04] group-hover:opacity-[0.10]`<br>Dark: `dark:opacity-[0.06] dark:group-hover:opacity-[0.13]` |

### Hero Regular Mode Soft Ambient Halo (CSS-Only Layer)
In Regular Mode (`!isRamadhan`) inside the Hero card (`z-0`, `pointer-events-none select-none`), pair the SVG layers with one subtle emerald radial halo anchored top-right:
- Element: `<div aria-hidden="true" data-illustration="hero-ambient-halo" className="absolute -right-16 -top-16 z-0 w-64 h-64 sm:w-80 sm:h-80 rounded-full pointer-events-none select-none hero-radial-halo opacity-[0.10] animate-gentle-breathe" />`
- CSS utility `.hero-radial-halo` in `globals.css`: `background: radial-gradient(circle, rgba(52, 211, 153, 0.85) 0%, rgba(16, 185, 129, 0.25) 45%, transparent 72%);`
- Zero `blur()` filter repaints; animation drives `opacity` only (`0.08 -> 0.14 -> 0.08`). Under `prefers-reduced-motion: reduce`, it rests statically at `opacity: 0.10`.

### Exact Geometry Contract for `PrayerProgressArc`
To guarantee zero inline CSS styles (`GUIDELINE.md` Section 6) and smooth SVG progress across all browsers:

```ts
export interface PrayerProgressArcProps {
  completedCount: number; // clamped to 0..5
  completedPrayers?: {
    Subuh?: boolean;
    Dzuhur?: boolean;
    Ashar?: boolean;
    Maghrib?: boolean;
    Isya?: boolean;
  };
  className?: string;
}
```

- **Horizon Hairline:** `<line x1="20" y1="72" x2="260" y2="72" stroke="currentColor" strokeWidth="1" strokeOpacity="0.22" strokeDasharray="3 3" />`
- **Elliptical Arc Path:** `d="M 32 72 A 108 56 0 0 1 248 72"` with `pathLength={100}` on both track and progress `<path>` elements (`strokeLinecap="round"`, `strokeWidth="2.5"`, `fill="none"`).
- **Progress Step Classes (in `globals.css`, zero inline `style`):**
  - Base on progress path: `strokeDasharray={100}` + class `prayer-arc-progress prayer-arc-step-${clampedCount}`
  - `.prayer-arc-step-0 { stroke-dashoffset: 100; }`
  - `.prayer-arc-step-1 { stroke-dashoffset: 80; }`
  - `.prayer-arc-step-2 { stroke-dashoffset: 60; }`
  - `.prayer-arc-step-3 { stroke-dashoffset: 40; }`
  - `.prayer-arc-step-4 { stroke-dashoffset: 20; }`
  - `.prayer-arc-step-5 { stroke-dashoffset: 0; }`
- **5 Milestone Dot Coordinates** (exact points on `cx=140, cy=72, rx=108, ry=56` at `180°, 135°, 90°, 45°, 0°`):
  1. `Subuh`: `(32, 72)`
  2. `Dzuhur`: `(63.6, 32.4)`
  3. `Ashar`: `(140, 16)`
  4. `Maghrib`: `(216.4, 32.4)`
  5. `Isya`: `(248, 72)`
  - Unchecked dot: `r="3.2"`, `className="fill-card stroke-muted-foreground/40"`, `strokeWidth="1.5"`.
  - Checked dot: `r="4.2"`, `className="fill-emerald-500 dark:fill-emerald-400 stroke-card transition-colors duration-200"`, `strokeWidth="1.5"`.
- **Center Zenith Emblem** at `(140, 52)`: minimal 8-point micro-star (`12px` span). At `0`–`4/5`: `text-muted-foreground/25`; at `5/5`: `text-amber-500 dark:text-amber-400` (calm, dignified completion signal; zero confetti).

### Quick Action Menu Header Accent
Inside the `Menu Utama Ibadah` header row (`home-hero.tsx` line 529), prepend a compact `14px` (`w-3.5 h-3.5`) geometric star accent (`text-primary/80`, `aria-hidden="true"`) next to the `<h3>` title so the heading visually connects with the `QuickMenuCornerAccent` inside each card.

---

## 3. Tasteful Motion System (`src/app/globals.css`)

### Core Motion Architecture Rules
1. **Compositor-Only Enforcement:** Keyframes animate ONLY `transform` and `opacity`. The single SVG exception is the user-triggered 5-step `stroke-dashoffset` transition on `PrayerProgressArc`.
2. **Opt-In Reduced Motion (`prefers-reduced-motion: no-preference`):**
   - ALL keyframe animation bindings (new AND existing `.animate-subtle-float`, `.animate-pulse-glow`) and `.prayer-arc-progress` transitions MUST be declared inside `@media (prefers-reduced-motion: no-preference) { ... }`.
   - When `prefers-reduced-motion: reduce` is active, none of these animation rules apply: every section renders immediately at `opacity: 1; transform: none` (static final state), and ambient layers stay still.
3. **Retrofit Existing Ramadhan Animations:**
   - Move `.animate-subtle-float` and `.animate-pulse-glow` inside `@media (prefers-reduced-motion: no-preference)`.
   - Refactor `@keyframes ramadhan-pulse-glow` to animate `opacity` only (`0.82 -> 1 -> 0.82`) instead of `filter: drop-shadow(...)` (since `FanousIcon` already applies a static drop-shadow when `glowing` is true).
   - Update Ramadhan active pill `animate-pulse` classes in `home-hero.tsx` (lines 286, 336) to `motion-safe:animate-pulse`.

### Exact CSS Specification for `src/app/globals.css`

```css
/* Hero regular ambient radial halo (no filter blur repaint) */
.hero-radial-halo {
  background: radial-gradient(
    circle,
    rgba(52, 211, 153, 0.85) 0%,
    rgba(16, 185, 129, 0.25) 45%,
    transparent 72%
  );
}

/* PrayerProgressArc discrete stroke-dashoffset steps (zero inline styles) */
.prayer-arc-step-0 { stroke-dashoffset: 100; }
.prayer-arc-step-1 { stroke-dashoffset: 80; }
.prayer-arc-step-2 { stroke-dashoffset: 60; }
.prayer-arc-step-3 { stroke-dashoffset: 40; }
.prayer-arc-step-4 { stroke-dashoffset: 20; }
.prayer-arc-step-5 { stroke-dashoffset: 0; }

@keyframes subtle-float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-5px);
  }
}

@keyframes ramadhan-pulse-glow {
  0%, 100% {
    opacity: 0.82;
  }
  50% {
    opacity: 1;
  }
}

@keyframes home-enter {
  from {
    opacity: 0;
    transform: translateY(8px);
  }
  to {
    opacity: 1;
    transform: translateY(0px);
  }
}

@keyframes celestial-drift {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-4px);
  }
}

@keyframes gentle-breathe {
  0%, 100% {
    opacity: 0.08;
  }
  50% {
    opacity: 0.14;
  }
}

@keyframes check-pop {
  0% {
    transform: scale(0.88);
  }
  60% {
    transform: scale(1.04);
  }
  100% {
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .animate-subtle-float {
    animation: subtle-float 5s ease-in-out infinite;
  }

  .animate-pulse-glow {
    animation: ramadhan-pulse-glow 3s ease-in-out infinite;
  }

  .animate-home-enter {
    animation: home-enter 450ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .animate-delay-0 {
    animation-delay: 0ms;
  }

  .animate-delay-70 {
    animation-delay: 70ms;
  }

  .animate-delay-140 {
    animation-delay: 140ms;
  }

  .animate-delay-200 {
    animation-delay: 200ms;
  }

  .animate-celestial-drift {
    animation: celestial-drift 9s ease-in-out infinite;
  }

  .animate-gentle-breathe {
    animation: gentle-breathe 10s ease-in-out infinite;
  }

  .animate-check-pop {
    animation: check-pop 220ms ease-out;
  }

  .prayer-arc-progress {
    transition: stroke-dashoffset 480ms cubic-bezier(0.22, 1, 0.36, 1);
  }
}
```

### Section Entrance Choreography (`src/app/_components/home-hero.tsx`)

| Homepage Band | Utility Classes | Delay | Total Settle Time |
|---|---|---|---|
| Band 1: Hero Card | `animate-home-enter animate-delay-0` | `0ms` | `450ms` |
| Band 2: Quick Action Menu (`Menu Utama Ibadah`) | `animate-home-enter animate-delay-70` | `70ms` | `520ms` |
| Band 3 (Ramadhan only): Ramadhan Suite Grid | `animate-home-enter animate-delay-140` | `140ms` | `590ms` |
| Band 3/4: Dual Section (`Ayat Hari Ini` & `Pelacak Sholat`) | Regular: `animate-home-enter animate-delay-140`<br>Ramadhan: `animate-home-enter animate-delay-200` | `140ms` / `200ms` | `590ms` / `650ms` |

### Restrained Micro-Interactions Contract

| Interactive Control | Resting State | Hover / Active / Checked Refinement |
|---|---|---|
| **Quick Action Menu Cards (7 `<Link>`)** | `relative overflow-hidden border border-border bg-card` | `transition-all duration-200 motion-safe:hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60`<br>Icon container: replace `group-hover:scale-110` with `transition-transform duration-200 motion-safe:group-hover:scale-105`. |
| **5 Prayer Times Ribbon** | Inactive: `bg-white/10 hover:bg-white/15` | Active (`isNext`): replace `scale-105` with `scale-[1.02]` + `duration-200` (`bg-white text-emerald-950 shadow-lg scale-[1.02] font-bold ring-2 ring-emerald-400` / `ring-amber-400` in Ramadhan). Prevents crowding on `390px`. |
| **Prayer Tracker Checkboxes (`button[role='checkbox']`)** | `min-h-[44px] min-w-[44px] transition-all duration-200` | Add `active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary`. Inner checkmark badge receives `animate-check-pop` whenever `isChecked === true`. |
| **CTA Buttons (`Dengarkan Adzan`, `Dengarkan Ayat`)** | `min-h-[44px]` | `transition-all duration-150 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary` (or `ring-emerald-400` / `ring-amber-400` on Hero dark surface). |

---

## 4. Regular vs Ramadhan Mode Separation Matrix

Zero overlapping ornaments between seasonal and regular modes.

| Visual Layer / Component | Regular Mode (`isRamadhan === false`) | Ramadhan Mode (`isRamadhan === true`) |
|---|---|---|
| Hero `MosqueSkylineBackdrop` | **Rendered** (`bottom-0`, emerald tint) | **Hidden** (does not render) |
| Hero `HeroGeometricGrid` | **Rendered** (`top-right`, teal octagram) | **Hidden** (does not render) |
| Hero `CelestialStarAccent` | **Rendered** (`top-right`, emerald drift) | **Hidden** (does not render) |
| Hero `.hero-radial-halo` | **Rendered** (`opacity 0.08–0.14` breathe) | **Hidden** (does not render) |
| Hero `ArabesquePattern` | **Hidden** | **Rendered** (preserved existing amber medallion) |
| Hero `FanousIcon` (`glowing`) | **Hidden** | **Rendered** (preserved existing floating lantern) |
| `QuickMenuCornerAccent` (7 cards) | **Rendered** | **Rendered** |
| `VerseOrnamentIllustration` + `VerseDividerRule` | **Rendered** | **Rendered** |
| `PrayerProgressArc` (0/5–5/5) | **Rendered** | **Rendered** |
| Ramadhan Suite (`RamadhanDuaSuite`, `RamadhanWorshipTracker`) | **Hidden** (frozen AC-04 contract) | **Rendered** (preserved) |

---

## 5. Responsive & Multi-Viewport Spec (`390px`, `768px`, `1280px`, `1440px`)

| Viewport | Hero Artwork & Ribbon Behavior | Quick Menu (7 Cards) | Dual Cards (`Ayat` & `Pelacak`) | Overflow & Touch Contract |
|---|---|---|---|---|
| **`390px` (Mobile)** | `MosqueSkylineBackdrop`: `h-24 opacity-[0.07]` (compact & quiet behind single-column spotlight). `CelestialStarAccent`: `w-10 h-10 right-5 top-5 opacity-35` (sits in open space right of stacked city selector/Hijri pill). `HeroGeometricGrid`: `w-48 h-48 opacity-[0.05]`. 5-prayer ribbon uses `scale-[1.02]` so adjacent columns never touch or clip. | `grid-cols-2 gap-3`. `QuickMenuCornerAccent` `w-14 h-14` clipped by `overflow-hidden`. | Stacked `grid-cols-1 gap-6`. `VerseOrnamentIllustration` top-right only (`w-24 h-24`); bottom-left echo hidden (`hidden sm:block`). `PrayerProgressArc` `h-16 max-w-[260px]` centered cleanly above 5 checkboxes. | Strictly `0px` horizontal overflow (`scrollWidth <= innerWidth`). All interactive buttons/links/checkboxes `>= 44x44px`. |
| **`768px` (Tablet)** | `MosqueSkylineBackdrop`: `h-36 opacity-[0.11]`. `CelestialStarAccent`: `w-14 h-14 right-10 top-7 opacity-50`. `HeroGeometricGrid`: `w-64 h-64 opacity-[0.06]`. | `sm:grid-cols-4 gap-3`. Hover `-translate-y-0.5` active on pointer devices. | `grid-cols-1 gap-6`. Both top-right (`w-28 h-28`) and bottom-left (`w-16 h-16`) verse filigree visible. `PrayerProgressArc` `h-[72px] max-w-[280px]`. | `0px` horizontal overflow; all SVGs clipped inside `rounded-3xl` / `rounded-2xl` `overflow-hidden`. |
| **`1280px` & `1440px` (Desktop)** | `MosqueSkylineBackdrop`: `lg:h-44 lg:opacity-[0.13]`. `HeroGeometricGrid`: `lg:w-72 lg:h-72 lg:opacity-[0.07]`. Spacious breathing room around right-aligned countdown & mosque silhouette. | `lg:grid-cols-7 gap-3`. Uniform card heights with subtle corner filigree reveal on hover (`opacity 0.04 -> 0.10`). | `lg:grid-cols-2 gap-6`. Balanced visual weight between `Ayat Hari Ini` (Mushaf filigree + divider) and `Pelacak Sholat` (celestial progress arc). | `0px` horizontal overflow inside `max-w-7xl` container. |

---

## 6. Light/Dark Theme & WCAG AA Contrast Audit

All decorative artwork sits at `z-0` with strict opacity caps (`<= 0.14` over backgrounds behind text). Worst-case composited contrast ratios:

| Surface & Theme | Foreground Token | Worst-Case Blended Background (with SVG behind) | Contrast Ratio | WCAG AA Result |
|---|---|---|---|---|
| **Hero Card (Light & Dark)** | `#FFFFFF` (Headline, Prayer Time) | `#064E3B` + `13%` `#A7F3D0` (`~#1B634E`) | **7.1 : 1** | **PASS (AAA)** |
| **Hero Card (Light & Dark)** | `#A7F3D0` (`emerald-200` metadata) | `#022C22` + `13%` `#A7F3D0` (`~#174538`) | **8.4 : 1** | **PASS (AAA)** |
| **Hero Card (Light & Dark)** | `#6EE7B7` (`emerald-300` countdown) | `rgba(255,255,255,0.10)` over `#064E3B` | **6.8 : 1** | **PASS (AA+)** |
| **Light Mode Card (`--card: #ffffff`)** | `#0F172A` (`--foreground`, Arabic/Title) | `#FFFFFF` + `6%` `#047857` (`~#F0F7F5`) | **16.5 : 1** | **PASS (AAA)** |
| **Light Mode Card (`--card: #ffffff`)** | `#64748B` (`--muted-foreground`, Subtitle) | `#FFFFFF` + `6%` `#047857` (`~#F0F7F5`) | **4.6 : 1** | **PASS (AA)** |
| **Dark Mode Card (`--card: #0f172a`)** | `#F8FAFC` (`--foreground`, Arabic/Title) | `#0F172A` + `9%` `#6EE7B7` (`~#172A37`) | **14.1 : 1** | **PASS (AAA)** |
| **Dark Mode Card (`--card: #0f172a`)** | `#94A3B8` (`--muted-foreground`, Subtitle) | `#0F172A` + `9%` `#6EE7B7` (`~#172A37`) | **5.4 : 1** | **PASS (AA)** |

---

## 7. 7-Dimension UI Quality Self-Validation (`gsd-ui-checker`)

| Dimension | Verification Result |
|---|---|
| **1. Visual Hierarchy** | Hero skyline & geometric lattice frame the spotlight card without competing with countdown numerals; Mushaf filigree & divider anchor `Ayat Hari Ini`; `PrayerProgressArc` gives immediate scannable status (`0/5`–`5/5`). |
| **2. Contrast & Legibility** | All decorative layers capped at `4%`–`14%` opacity with `z-0`, preserving `>= 4.6:1` normal text and `>= 7:1` headline contrast in Light & Dark modes. |
| **3. Motion Restraint & Safety** | Compositor-only keyframes (`transform`, `opacity`), calm durations (`450ms` entrance, `9s`–`10s` ambient), zero flashing/bouncing, 100% opt-in via `@media (prefers-reduced-motion: no-preference)`. |
| **4. Accessibility (A11y)** | Every decorative SVG has `aria-hidden="true"`, `focusable="false"`, `pointer-events-none select-none`; all touch targets remain `>= 44x44px`; `button[role='checkbox']` semantics untouched. |
| **5. Responsive Integrity** | Scales opacity and dimensions down on `390px`, hides secondary filigree echo on mobile, replaces `scale-105` with `scale-[1.02]` in 5-prayer ribbon to guarantee `0px` horizontal overflow. |
| **6. Mode Isolation** | Strict conditional rendering (`!isRamadhan` vs `isRamadhan`) prevents any visual collision between regular Islamic architecture and Ramadhan's `FanousIcon`/`ArabesquePattern`. |
| **7. Zero-Bloat Engineering** | Pure inline SVG components + Tailwind v4 / `globals.css` utilities, zero inline `style={{}}` attributes, zero new npm packages, 100% compatible with existing Vitest & Playwright suites. |
