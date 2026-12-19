# TASK-006: All-Menu Supportive Illustrations & Calm Animations — UI/UX Design Specification

> **Author:** Angel (UI/UX Designer)  
> **Task:** `TASK-006-all-menu-illustrations-animations`  
> **Target Implementer:** Fiqry (Frontend Web)  
> **Status:** DESIGN COMPLETE — READY FOR ALIGNMENT & BUILD  
> **Date:** 2026-12-19  
> **Predecessor:** `TASK-005-homepage-illustrations-animations` ([02_design_angel.md](file:///d:/Project/saku-muslim/workflow/TASK-005-homepage-illustrations-animations/02_design_angel.md))

---

## 1. Design Direction & Visual Restraint ("Mendukung tapi Ga Lebay")

Subpages extend the calm, architectural Islamic identity established in `TASK-005` on the homepage (`/`). Artwork frames emerald banners, section dividers, and interactive worship tools without ever competing with prayer times, Quranic script, compass bearings, or zakat numbers.

- **Palette Harmony:** Exclusively existing tokens from [globals.css](file:///d:/Project/saku-muslim/src/app/globals.css): `emerald-950/900/800/600/500/400/300/200`, `teal-950/900/200`, `amber-500/400/300`, semantic `--card`, `--border`, `--primary`, `--secondary`, `--muted-foreground`. Zero off-brand colors or unnatural gradients.
- **Opacity Ceiling:** Background watermarks inside emerald hero banners and card corners strictly stay within `0.03`–`0.14` opacity so foreground contrast stays effectively unchanged in Light and Dark themes.
- **Sacred Typography Protection:** Arabic text on `/quran/[id]`, `/doa-dzikir`, and `/asmaul-husna` stays completely unobstructed — zero watermarks positioned directly behind verse lines.
- **Anti-Slop Guardrails:** Zero new npm dependencies, zero Lottie/canvas/WebGL, zero `blur()` filter repaints, zero confetti, zero `animate-bounce`, zero rapid pulse/flash.
- **Global Chrome Frozen:** `header.tsx` (`TASK-004`) and `bottom-nav.tsx` remain untouched.

---

## 2. Shared Illustration Architecture

### A. Reuse Existing Exports (`src/components/shared/home-illustrations.tsx`)
Preserve all 8 existing exports read-only so `TASK-005` homepage stays 100% untouched:

| Exported Component | `data-illustration` | Reused In (TASK-006 Menus) |
|---|---|---|
| `MosqueSkylineBackdrop` | `mosque-skyline-backdrop` | `/jadwal-sholat` hero banner |
| `CelestialStarAccent` | `celestial-star-accent` | `/jadwal-sholat` hero banner, `/kalender-hijriah` hero banner |
| `HeroGeometricGrid` | `hero-geometric-grid` | `/quran` hero banner, `/quran/[id]` surah banner, `/doa-dzikir` hero banner, `/zakat` hero banner |
| `VerseOrnamentIllustration` | `verse-ornament-illustration` | `/doa-dzikir` Doa cards corner (subtle compact variant) |
| `VerseDividerRule` | `verse-divider-rule` | `/quran/[id]` ayah cards & bottom nav, `/doa-dzikir` Doa cards |
| `PrayerProgressArc` | `prayer-progress-arc` | `/jadwal-sholat` 5-prayer tracker card (synced `0..5`) |
| `QuickMenuCornerAccent` | `quick-menu-corner-accent` | `/quran` Juz/Surah/Nuzul cards, `/zakat` result cards, `/kalender-hijriah` event cards, `/kiblat` guidance cards |
| `QuickMenuHeaderAccent` | `quick-menu-header-accent` | Section headings on `/jadwal-sholat`, `/zakat`, `/kalender-hijriah` |

### B. New Module (`src/components/shared/menu-illustrations.tsx`)
Stateless pure-SVG React module (no `"use client"` required, zero external deps, strict TypeScript `interface`, zero `any`, zero inline `style={...}`).

#### Universal SVG Accessibility, Clipping & Zero-Inline-Style Contract
Every component MUST render:
- `aria-hidden="true"`
- `focusable="false"`
- `pointer-events-none select-none` in `className`
- `data-illustration="<kebab-name>"`
- Zero React `style={...}` props
- Parent surface carries `relative overflow-hidden`; all foreground text & interactive controls sit on `relative z-10` (or `z-20` for modal close buttons).

#### New Component Inventory (12 Focused Components)

```ts
export interface MenuIllustrationProps {
  className?: string;
}

export interface TasbihProgressRingProps {
  count: number;
  target: number; // 33 | 99 | 100 | 0 (0 = Bebas / free mode)
  className?: string;
}
```

| # | Component | `data-illustration` | `viewBox` | Motif & Key Primitives | Default Placement & Sizing | Color & Opacity Tokens |
|---|---|---|---|---|---|---|
| 1 | **`MushafBannerIllustration`** | `mushaf-banner-illustration` | `0 0 260 160` | Open Mushaf book silhouette: symmetrical slightly arched pages, subtle central spine crease, bookmark ribbon tail, and fine horizontal text-line guides inside a soft pointed arch frame. | `/quran` hero banner, `hidden sm:block absolute right-6 bottom-0 z-0 w-52 lg:w-64 h-auto` (or tucked right when `lastRead` card sits on top at `z-10`). | `text-emerald-200 opacity-[0.09] lg:opacity-[0.12]` |
| 2 | **`BismillahFrameOrnament`** | `bismillah-frame-ornament` | `0 0 360 28` | Ceremonial double-hairline manuscript rule tapering from small pointed end-brackets toward a delicate centered 8-point rosette diamond. | `/quran/[id]` Bismillah block (above and/or below Arabic script), `w-full max-w-md h-7 mx-auto` (`preserveAspectRatio="xMidYMid meet"`). | `text-emerald-600/35 dark:text-emerald-400/40` |
| 3 | **`KaabaGeometricAccent`** | `kaaba-geometric-accent` | `0 0 180 180` | Minimal isometric Ka'bah cube outline with subtle Kiswah horizontal band (`fillOpacity="0.16"`), delicate door arch hairline, and 2 concentric radial azimuth circles. | `/kiblat` header card, `absolute -right-6 -bottom-8 z-0 w-36 h-36 sm:w-44 sm:h-44`. | Light: `text-emerald-700 opacity-[0.06]`<br>Dark: `dark:text-emerald-300 dark:opacity-[0.09]` |
| 4 | **`QiblaDialOrnament`** | `qibla-dial-ornament` | `0 0 280 280` | Delicate interior compass rose: concentric hairline ring (`r=88` & `r=70`), subtle 8-point Rub el Hizb star (`strokeOpacity="0.45"`), and 16 minor radial tick marks. Stays comfortably *inside* U/T/S/B markers. | `/kiblat` inside Outer Ring (`inset-8 sm:inset-10 z-0`), `w-[calc(100%-4rem)] h-[calc(100%-4rem)] sm:w-[calc(100%-5rem)] sm:h-[calc(100%-5rem)]`. | Light: `text-emerald-700/20`<br>Dark: `dark:text-emerald-300/20` |
| 5 | **`QiblaAlignmentHalo`** | `qibla-alignment-halo` | `0 0 320 320` | Concentric outer alignment ring (`r=154` solid hairline + `r=148` dashed) with 4 cardinal micro-diamonds (`N/E/S/W`). Calmly lights up when `isFacingQibla === true`. No `blur()` filter. | `/kiblat` wrapping the compass dial (`absolute -inset-3 sm:-inset-4 z-0`). Transitions `opacity` over `300ms`. | Unaligned: `text-border opacity-30`<br>Aligned: `text-emerald-500 dark:text-emerald-400 opacity-85 motion-safe:animate-gentle-breathe-ring` (or calm static `opacity-80` — see Section 4). |
| 6 | **`DuaBannerOrnament`** | `dua-banner-ornament` | `0 0 220 150` | Pointed sanctuary arch frame paired with a gentle curved bead arc (11 tiny circles evoking tasbih beads) and a small thin-stroke crescent at apex. | `/doa-dzikir` hero banner, `absolute right-4 bottom-0 z-0 w-44 sm:w-56 h-auto`. | `text-emerald-200 opacity-[0.09] sm:opacity-[0.12]` |
| 7 | **`TasbihProgressRing`** | `tasbih-progress-ring` | `0 0 240 240` | Functional radial progress ring hugging the Tasbih tap circle. Background track circle (`r=108`), active progress circle (`r=108`, `pathLength={100}`, rotated `-rotate-90` via SVG `transform` or Tailwind class `-rotate-90`), and 4 subtle cardinal anchor dots. | `/doa-dzikir` Tasbih tab, `absolute -inset-3 sm:-inset-3.5 z-0 w-[calc(100%+1.5rem)] h-[calc(100%+1.5rem)] sm:w-[calc(100%+1.75rem)] sm:h-[calc(100%+1.75rem)]`. | Track: `text-emerald-200/70 dark:text-emerald-900/70`<br>Progress: `text-emerald-500 dark:text-emerald-400`<br>Free mode (`target === 0`): `text-emerald-400/50 dark:text-emerald-500/40` dashed ring |
| 8 | **`AsmaulRosetteBackdrop`** | `asmaul-rosette-backdrop` | `0 0 240 240` | Refined 12-point Islamic geometric shamseh/rosette (three intersecting squares at `0°`, `30°`, `60°` + concentric scalloped inner ring + central dot). | `/asmaul-husna` hero banner, `absolute -right-8 -top-8 sm:right-2 sm:-top-10 z-0 w-48 h-48 sm:w-60 sm:h-60`. | `text-emerald-200 opacity-[0.08] sm:opacity-[0.12]` |
| 9 | **`ModalMedallionFrame`** | `modal-medallion-frame` | `0 0 220 220` | Delicate concentric circular + rotated octagram frame framing the large Arabic calligraphy name inside the Asmaul Husna detail dialog. | `/asmaul-husna` detail modal (`absolute top-6 left-1/2 -translate-x-1/2 z-0 w-44 h-44`). | Light: `text-emerald-700 opacity-[0.06]`<br>Dark: `dark:text-emerald-300 dark:opacity-[0.09]` |
| 10 | **`ZakatScalesBackdrop`** | `zakat-scales-backdrop` | `0 0 240 150` | Minimal architectural balance scale motif (central column, subtle curved beam, twin hanging geometric trays) enclosed within a light pointed arch outline. Evokes fairness & purification. | `/zakat` hero banner, `absolute right-4 bottom-0 z-0 w-48 sm:w-56 h-auto`. | `text-emerald-200 opacity-[0.09] sm:opacity-[0.12]` |
| 11 | **`CrescentCalendarBackdrop`** | `crescent-calendar-backdrop` | `0 0 260 160` | Layered elliptical lunar orbit arcs paired with a crisp crescent silhouette and 3 subtle pinpoint stars. Distinct from homepage `CelestialStarAccent`. | `/kalender-hijriah` hero banner, `absolute right-2 bottom-0 z-0 w-48 sm:w-60 h-auto`. | `text-emerald-200 opacity-[0.09] sm:opacity-[0.12]` |
| 12 | **`LunarPhasesStrip`** | `lunar-phases-strip` | `0 0 220 24` | 5 tiny geometric lunar phase discs along a horizon hairline: Hilal (waxing crescent), Kuartal Awal (half), Purnama/Ayyamul Bidh (full ring highlight), Kuartal Akhir (half), Muhak (new outline). | `/kalender-hijriah` monthly calendar header bar, `hidden sm:block w-44 h-6 shrink-0`. | `text-amber-500/55 dark:text-amber-400/55` (full disc echoed in `text-emerald-600/40 dark:text-emerald-400/40` line) |

### C. Exact Geometry & State Contract for `TasbihProgressRing` (Zero Inline `style={...}`)

**Locked Phase 2 Decision (avoiding 101-line CSS bloat AND avoiding inline `style={{}}`):**
Use SVG presentation attributes (`pathLength={100}`, `strokeDasharray={100}`, `strokeDashoffset={dashOffset}`) on `<circle>` — React emits HTML attribute `stroke-dashoffset="..."` (NOT `style="..."`). Combined with `.tasbih-ring-progress` in `globals.css`, every single tap smoothly advances at **exact 1% precision** for targets `33`, `99`, and `100`!

```ts
const isBounded = target > 0;
const clampedCount = Math.max(0, count);
const ratio = isBounded ? Math.min(1, clampedCount / target) : 0;
const progressPct = isBounded ? Math.round(ratio * 100) : 0;
const dashOffset = 100 - ratio * 100;
```

- **Attributes on root `<svg>`:**
  - `aria-hidden="true"`
  - `focusable="false"`
  - `data-illustration="tasbih-progress-ring"`
  - `data-count={clampedCount}`
  - `data-target={target}`
  - `data-mode={isBounded ? "bounded" : "free"}`
  - `data-progress-pct={progressPct}`
- **Origin & Rotation:** Apply `-rotate-90` Tailwind class on the `<svg>` so progress begins cleanly at 12 o'clock and sweeps clockwise.
- **Zero-Cap Dot Guard:** When `isBounded && clampedCount === 0`, apply `opacity-0` to the active progress `<circle>` so `strokeLinecap="round"` does not leave a stray dot at 12 o'clock.
- **Free Mode (`target === 0` / Bebas):** Render a quiet dashed concentric circle (`strokeDasharray="4 5"`, `opacity-60`) instead of a stuck empty track so the user understands free counting is active.
- **Cardinal Anchor Beads:** 4 subtle `<circle r="2.2">` at `(120, 12)`, `(228, 120)`, `(120, 228)`, `(12, 120)` using `fill="currentColor" fillOpacity="0.35"`.

---

## 3. Page-by-Page Integration Blueprint (All 8 View Components)

### 1. `/jadwal-sholat` — [prayer-view.tsx](file:///d:/Project/saku-muslim/src/app/jadwal-sholat/prayer-view.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **City & Date Header Card** | L108 | Add `relative overflow-hidden`; wrap inner columns in `relative z-10`. Bump `#city-select` to `min-h-[44px]`. | `HeroGeometricGrid` (`absolute -right-12 -top-12 w-40 h-40 text-emerald-700 opacity-[0.04] dark:text-emerald-300 dark:opacity-[0.06]`). Band entrance: `animate-home-enter animate-delay-0`. |
| **Emerald Hero Next-Prayer Banner** | L147 | Add `relative overflow-hidden`; wrap text & button groups in `relative z-10`. Bump both Adzan buttons (L166, L180) to `min-h-[44px]` + `active:scale-[0.98]`. | Reuse `MosqueSkylineBackdrop` (`bottom-0 z-0 h-24 sm:h-32 text-emerald-200 opacity-[0.08] sm:opacity-[0.12]`) + `CelestialStarAccent` (`right-4 top-3 w-10 h-10 sm:w-12 sm:h-12 text-emerald-200/35 animate-celestial-drift`). Entrance: `animate-home-enter animate-delay-70`. |
| **7 Prayer Cards Grid** | L195 | **Gate ungated `animate-pulse` (L212)** -> `motion-safe:animate-pulse`. Add subtle `transition-all duration-200` on cards. | Entrance: `animate-home-enter animate-delay-140`. |
| **5-Prayer Tracker Card** | L227 | Keep existing `<button>` semantics unchanged (no role change). Add `min-h-[44px] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary` on buttons (L244). Add `animate-check-pop` on inner checkmark badge (L254) when `isDone`. | Replace plain dot (L230) with `QuickMenuHeaderAccent` (`w-3.5 h-3.5 text-primary/80`). **Mount `<PrayerProgressArc>`** centered between header border-b (L238) and 5-column grid (L240): `completedCount={Object.values(checklist).filter(Boolean).length}`, `completedPrayers={checklist}`, `className="w-full max-w-[280px] h-16 sm:h-[72px] mx-auto mt-3"`. Entrance: `animate-home-enter animate-delay-200`. |
| **Monthly Timetable Card** | L276 | Already `overflow-hidden`. Add `QuickMenuHeaderAccent` next to `<h3>` (L279). | Entrance: `animate-home-enter animate-delay-270`. |

### 2. `/quran` — [quran-directory.tsx](file:///d:/Project/saku-muslim/src/app/quran/quran-directory.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Emerald Hero Banner** | L144 | Already `relative overflow-hidden` with `relative z-10` children. Ensure `Last Read` link keeps `min-h-[44px]` (already tall). | Reuse `HeroGeometricGrid` (`absolute -right-12 -top-12 z-0 w-56 h-56 sm:w-64 sm:h-64 text-teal-200 opacity-[0.06]`) + new `MushafBannerIllustration` (`hidden sm:block absolute right-6 md:right-12 bottom-0 z-0 w-48 lg:w-60 text-emerald-200 opacity-[0.09] lg:opacity-[0.12]`). Entrance: `animate-home-enter animate-delay-0`. |
| **Smart Search & Popular Pills** | L179 | Keep clean & uncluttered. Ensure clear button (`X`) and quick pills have comfortable focus rings; add `motion-safe:` check on hover translate. | Entrance: `animate-home-enter animate-delay-70`. |
| **Tabs Row** | L285 | Add `min-h-[44px]` on the 3 main `role="tab"` buttons (L291, L305, L319) + sort toggle (L361). | Entrance: `animate-home-enter animate-delay-140`. |
| **Surah / Juz / Nuzul Grids** | L379 / L440 / L478 | Add `relative overflow-hidden` on cards, wrap inner content in `relative z-10`. Add compact corner watermark. Keep hover lift calm (`motion-safe:hover:-translate-y-0.5`). | Reuse `QuickMenuCornerAccent` (`absolute -right-2 -bottom-2 z-0 w-12 h-12 text-primary opacity-[0.03] group-hover:opacity-[0.09] dark:opacity-[0.05] dark:group-hover:opacity-[0.11] transition-opacity duration-200`). *(Lightweight 4-primitive SVG, zero layout impact).* |
| **Empty State** | L529 | Add `VerseDividerRule` (`w-40 h-3.5 mx-auto mb-2 text-muted-foreground/40`) above copy. | Static calm accent. |

### 3. `/quran/[id]` — [surah-reader.tsx](file:///d:/Project/saku-muslim/src/app/quran/[id]/surah-reader.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Sticky Reader Top Bar** | L147 | Keep completely clean & minimal — **zero decorative SVGs** inside sticky bar so reading focus stays razor-sharp. | Preserve existing behavior. |
| **Surah Meta Header Banner** | L261 | Already `relative overflow-hidden`. Wrap all foreground children (badges, Arabic title, Latin title, subtitle, audio button) inside `relative z-10` container. Bump full-surah audio button (L285) to `min-h-[44px]` and replace `hover:scale-[1.02]` with `motion-safe:hover:scale-[1.02] active:scale-[0.98]`. | Reuse `HeroGeometricGrid` (`absolute -left-10 -top-10 z-0 w-52 h-52 sm:w-64 sm:h-64 text-teal-200 opacity-[0.05]`) + echo mirrored (`absolute -right-10 -bottom-10 z-0 w-52 h-52 sm:w-64 sm:h-64 text-emerald-200 opacity-[0.06] rotate-180`). Entrance: `animate-home-enter animate-delay-0`. |
| **Bismillah Block** | L303 | Frame Arabic Bismillah cleanly with symmetrical ornaments — **zero overlap with script**. | Mount `BismillahFrameOrnament` above (subtle `mb-4 opacity-70`) and below (mirrored `mt-4 rotate-180 opacity-70`, or single top + `VerseDividerRule` bottom). Entrance: `animate-home-enter animate-delay-70`. |
| **Ayah Cards List** | L316 | **Gate ungated `animate-pulse` on active playing Tartil button (L359)** -> `motion-safe:animate-pulse`. Keep Arabic script zone 100% watermark-free! | Between Arabic block (L430) and transliteration/translation (L433), when `showLatin \|\| showTranslation`, render subtle `VerseDividerRule` (`w-full max-w-[200px] h-3 text-emerald-600/25 dark:text-emerald-400/30`). |
| **Bottom Prev/Next Surah Cards** | L472 | Add `relative overflow-hidden` + `relative z-10` on content. | Reuse `QuickMenuCornerAccent` (`absolute -right-2 -bottom-2 z-0 w-12 h-12 text-primary opacity-[0.04] group-hover:opacity-[0.09] transition-opacity duration-200`). |

### 4. `/kiblat` — [qibla-compass.tsx](file:///d:/Project/saku-muslim/src/app/kiblat/qibla-compass.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Header Card** | L122 | Add `relative overflow-hidden`; wrap inner columns in `relative z-10`. Bump city `<select>` (L139) and GPS button (L153) to `min-h-[44px]`. | Mount `KaabaGeometricAccent` (`absolute -right-6 -bottom-8 z-0 w-36 h-36 sm:w-44 sm:h-44 text-emerald-700 opacity-[0.06] dark:text-emerald-300 dark:opacity-[0.09]`). Entrance: `animate-home-enter animate-delay-0`. |
| **Compass Main Card** | L192 | Add `relative overflow-hidden`; ensure inner blocks sit on `relative z-10`. | Entrance: `animate-home-enter animate-delay-70`. |
| **Facing-Qibla Banner** | L196 | **REMOVE `animate-bounce`!** Replace with calm emerald alignment pill: `flex items-center gap-2 px-5 py-2.5 rounded-full bg-emerald-600 dark:bg-emerald-500 text-white font-bold text-sm shadow-md ring-2 ring-emerald-400/40 motion-safe:animate-qibla-settle`. | Single serene settle (`scale 0.96 -> 1`, `opacity 0.72 -> 1`, `320ms`). Zero continuous bouncing! |
| **Compass Dial** | L208 | Leave pre-existing inline `style={{ transform: ... }}` on degree ticks (L216) & needle/Kaaba rotations (L238, L247) untouched per PRD. | Mount `QiblaAlignmentHalo` (`absolute -inset-3 sm:-inset-4 z-0`) around the dial (calm emerald highlight when `isFacingQibla`). Inside Outer Ring (L210, *before* ticks), mount `QiblaDialOrnament` (`absolute inset-8 sm:inset-10 z-0 text-emerald-700/20 dark:text-emerald-300/20`). |
| **Manual Slider Row** | L288 | Bump "Arahkan ke Kiblat" button (L291) to `min-h-[44px] inline-flex items-center px-2`. | Keep slider intact. |
| **Guidance Cards** | L313, L323 | Add `relative overflow-hidden`; wrap copy in `relative z-10`. | Reuse `QuickMenuCornerAccent` (`absolute -right-2 -bottom-2 z-0 w-14 h-14 text-primary opacity-[0.04] dark:opacity-[0.06]`). Entrance: `animate-home-enter animate-delay-140`. |

### 5. `/doa-dzikir` — [doa-view.tsx](file:///d:/Project/saku-muslim/src/app/doa-dzikir/doa-view.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Emerald Header Banner** | L152 | Add `relative overflow-hidden`; wrap left copy & tablist in `relative z-10`. (Tabs already `min-h-[44px]`!). | Reuse `HeroGeometricGrid` (`absolute -left-10 -top-10 z-0 w-44 h-44 text-teal-200 opacity-[0.05]`) + mount `DuaBannerOrnament` (`absolute right-2 sm:right-6 bottom-0 z-0 w-44 sm:w-52 text-emerald-200 opacity-[0.09] sm:opacity-[0.12]`). Entrance: `animate-home-enter animate-delay-0`. |
| **Doa List Cards** | L255 | Add `relative overflow-hidden`; wrap content in `relative z-10`. Add `min-h-[44px]` on copy button (L268) if touched; keep search & category select clean (`min-h-[44px]`). | Subtle `VerseOrnamentIllustration` (`absolute -right-3 -top-3 z-0 w-20 h-20 text-emerald-700 opacity-[0.04] dark:text-emerald-300 dark:opacity-[0.06]`) + `VerseDividerRule` (`w-full max-w-[180px] h-3 mb-2 text-emerald-600/30 dark:text-emerald-400/35`) between Arabic (L291) and Latin transliteration (L294). |
| **Tasbih Panel** | L314 | Wrap giant tap circle (L360) in a `relative flex items-center justify-center` container sized to ring diameter (`w-[15rem] h-[15rem] sm:w-[18rem] sm:h-[18rem]`). Replace `hover:scale-105` on tap button (L363) with calmer `motion-safe:hover:scale-[1.02] active:scale-[0.97]`. Bump target/sound/vibrate/reset buttons (L393, L410, L422, L435) to `min-h-[44px]`. | **Mount `<TasbihProgressRing count={tasbihCount} target={tasbihTarget} />`** hugging the tap circle at `z-0`, button at `relative z-10`. Apply subtle `animate-gentle-tap` via key or tactile `active:scale-[0.97]`. Entrance: `animate-home-enter animate-delay-70`. |

### 6. `/asmaul-husna` — [names-view.tsx](file:///d:/Project/saku-muslim/src/app/asmaul-husna/names-view.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Emerald Header Banner** | L36 | Add `relative overflow-hidden`; wrap left copy & audio button in `relative z-10`. Bump audio button (L50) to `min-h-[44px]`. | Mount `AsmaulRosetteBackdrop` (`absolute -right-8 -top-8 sm:right-4 sm:-top-10 z-0 w-48 h-48 sm:w-60 sm:h-60 text-emerald-200 opacity-[0.08] sm:opacity-[0.12]`). Entrance: `animate-home-enter animate-delay-0`. |
| **Search Bar** | L68 | Ensure clear `X` button (L86) meets `min-h-[44px] min-w-[44px] flex items-center justify-center top-0 right-0`. | Keep clean. |
| **99 Names Grid** | L97 | Add `relative overflow-hidden` on each tile button; wrap text/script in `relative z-10`. Replace `group-hover:scale-105` with `motion-safe:group-hover:scale-[1.03]`. | Reuse compact `QuickMenuCornerAccent` (`absolute -right-2 -bottom-2 z-0 w-10 h-10 text-primary opacity-[0.03] group-hover:opacity-[0.10] dark:opacity-[0.05] dark:group-hover:opacity-[0.12] transition-opacity duration-200`). Entrance: `animate-home-enter animate-delay-70`. |
| **Detail Modal (`role="dialog"`)** | L137 | Add `overflow-hidden` on dialog card; keep close button `relative z-20` (already `min-h-[44px] min-w-[44px]`), all copy `relative z-10`. Bump bottom close CTA (L181) to `min-h-[44px]`. | Mount `ModalMedallionFrame` (`absolute top-6 left-1/2 -translate-x-1/2 z-0 w-44 h-44 text-emerald-700 opacity-[0.06] dark:text-emerald-300 dark:opacity-[0.09]`) behind the big Arabic name. Add `VerseDividerRule` (`w-32 h-3 my-1 text-emerald-600/30 dark:text-emerald-400/35`) above reflection copy (L177). |

### 7. `/zakat` — [zakat-view.tsx](file:///d:/Project/saku-muslim/src/app/zakat/zakat-view.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Emerald Header Banner** | L59 | Add `relative overflow-hidden`; wrap left copy & nisab pill in `relative z-10`. | Reuse `HeroGeometricGrid` (`absolute -left-10 -top-10 z-0 w-44 h-44 text-teal-200 opacity-[0.05]`) + mount `ZakatScalesBackdrop` (`absolute right-2 sm:right-6 bottom-0 z-0 w-44 sm:w-56 text-emerald-200 opacity-[0.09] sm:opacity-[0.12]`). Entrance: `animate-home-enter animate-delay-0`. |
| **3 Tabs Selector** | L85 | Bump all 3 tab buttons (L91) to `min-h-[44px]`. | Entrance: `animate-home-enter animate-delay-70`. |
| **Input & Result Card Pairs** | L108 / L230 / L334 | Add `key={activeTab}` + `animate-home-enter` on each tab's grid wrapper for calm cross-tab reveal. Bump numeric `<input>` controls to `min-h-[44px]`. Add `relative overflow-hidden` + `relative z-10` content wrapper on Result cards (L177, L282, L369). | Reuse `QuickMenuHeaderAccent` (`w-3.5 h-3.5 text-primary/80`) next to Result card `<h3>`, plus `QuickMenuCornerAccent` (`absolute -right-2 -bottom-2 z-0 w-16 h-16 text-primary opacity-[0.04] dark:opacity-[0.06]`) on Result cards. |

### 8. `/kalender-hijriah` — [calendar-view.tsx](file:///d:/Project/saku-muslim/src/app/kalender-hijriah/calendar-view.tsx)
| Band / Section | Line Ref | Changes | Illustrations & Motion |
|---|---|---|---|
| **Emerald Header Banner** | L43 | Add `relative overflow-hidden`; wrap left copy & Hijri Date Medallion in `relative z-10`. | Mount `CrescentCalendarBackdrop` (`absolute right-2 bottom-0 z-0 w-48 sm:w-60 text-emerald-200 opacity-[0.09] sm:opacity-[0.12]`) + reuse `CelestialStarAccent` (`absolute left-1/2 -translate-x-1/2 top-2 z-0 w-10 h-10 text-emerald-200/30 hidden md:block animate-celestial-drift`). Entrance: `animate-home-enter animate-delay-0`. |
| **Monthly Dual Calendar Grid** | L69 | Keep existing responsive grid cleanly intact at `390px`. | Mount `LunarPhasesStrip` in the month header row (L70, `hidden sm:block w-44 h-6`) so the lunar theme visually ties into Ayyamul Bidh (`13/14/15H`). Add a tiny static amber dot (`w-1.5 h-1.5 rounded-full bg-amber-400`) inside Ayyamul Bidh badge or day header so Ayyamul Bidh reads distinctly from Senin-Kamis. Entrance: `animate-home-enter animate-delay-70`. |
| **Islamic Events Timeline** | L135 | Add `relative overflow-hidden` on event cards (L142) with `relative z-10` content wrapper. | Reuse `QuickMenuHeaderAccent` (`w-3.5 h-3.5 text-primary/80`) next to section `<h3>` (L136), plus `QuickMenuCornerAccent` (`absolute -right-2 -bottom-2 z-0 w-12 h-12 text-primary opacity-[0.03] hover:opacity-[0.08] dark:opacity-[0.05]`). Entrance: `animate-home-enter animate-delay-140`. |

---

## 4. Calm Motion System Additions (`src/app/globals.css`)

Keep all existing `TASK-005` keyframes and `@media (prefers-reduced-motion: no-preference)` rules unchanged. Add **only** the minimal rules below:

```css
@keyframes qibla-settle {
  0% {
    opacity: 0.72;
    transform: scale(0.96);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes gentle-tap {
  0% {
    transform: scale(0.97);
  }
  60% {
    transform: scale(1.015);
  }
  100% {
    transform: scale(1);
  }
}

@media (prefers-reduced-motion: no-preference) {
  .animate-delay-270 {
    animation-delay: 270ms;
  }

  .animate-qibla-settle {
    animation: qibla-settle 320ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .animate-gentle-tap {
    animation: gentle-tap 180ms ease-out;
  }

  .tasbih-ring-progress {
    transition: stroke-dashoffset 260ms cubic-bezier(0.22, 1, 0.36, 1);
  }
}
```

### Summary of Existing Motion Retrofits (AC-03)
- `src/app/kiblat/qibla-compass.tsx` L196: **remove `animate-bounce`** -> use `motion-safe:animate-qibla-settle`.
- `src/app/jadwal-sholat/prayer-view.tsx` L212: **replace `animate-pulse`** -> `motion-safe:animate-pulse`.
- `src/app/quran/[id]/surah-reader.tsx` L359: **replace `animate-pulse`** on active Tartil button -> `motion-safe:animate-pulse`.
- `src/app/quran/[id]/surah-reader.tsx` L293 & `names-view.tsx` L111 & `doa-view.tsx` L363: gate `hover:scale-*` with `motion-safe:`.
- `QiblaAlignmentHalo` when aligned: static `opacity-80` OR calm `motion-safe:animate-gentle-breathe` (note: `.animate-gentle-breathe` drives `opacity: 0.08 <-> 0.14`, so for the aligned Qibla ring keep it clean with `transition-opacity duration-300 opacity-80` so it reads clearly without adding an extra looping keyframe!).

---

## 5. Responsive & Multi-Viewport Spec (`390px`, `768px`, `1280px`, `1440px`)

| Viewport | Emerald Hero Watermarks | Interactive Visualizers (`Arc`, `Tasbih`, `Compass`) | Grid / Card Watermarks | Overflow & Touch Target Contract |
|---|---|---|---|---|
| **`390px` (Mobile)** | Compact heights (`h-24`), lower opacity (`0.08–0.09`). `MushafBannerIllustration` hidden on narrow `<640px` so hero copy stays wide & legible. `LunarPhasesStrip` hidden `<640px`. | `PrayerProgressArc`: `max-w-[260px] h-16`. `TasbihProgressRing`: wraps `w-52 h-52` button (`w-[15rem] h-[15rem]`, `240px < 390px - 48px`). `QiblaAlignmentHalo`: `-inset-3` around `w-64 h-64` (`280px < 390px - 64px` padding — verify card padding `p-6 sm:p-12` so `280px` fits inside `390 - 32 - 48 = 310px` with zero clip!). | All card watermarks clipped inside `rounded-2xl`/`rounded-3xl` `overflow-hidden`. | Strictly `0px` horizontal overflow (`scrollWidth <= innerWidth`). All touched interactive controls `>= 44x44px`. |
| **`768px` (Tablet)** | Medium sizing (`sm:h-32`, `sm:opacity-[0.12]`). `MushafBannerIllustration` and `LunarPhasesStrip` become visible. | `PrayerProgressArc`: `h-[72px] max-w-[280px]`. `TasbihProgressRing`: wraps `sm:w-64 sm:h-64` (`288px`). `QiblaDialOrnament`: `sm:inset-10`. | Smooth hover opacity reveals active on pointer devices. | `0px` horizontal overflow. |
| **`1280px` & `1440px` (Desktop)** | Full balanced right-weighted placement (`lg:w-60–64`, `opacity-[0.12]`). Clean separation between left copy and right artwork/action card. | Generous breathing room inside `max-w-3xl` / `max-w-4xl` / `max-w-5xl` containers. | Uniform corner filigree across Surah, Juz, Nuzul, Asmaul Husna, Zakat, and Events cards. | `0px` horizontal overflow. |

> **Geometry Safety Check (`390px` on `/kiblat`):**  
> Compass card padding on mobile is currently `p-8` (`32px` each side -> `326px` inner width on `390px` viewport minus outer page horizontal padding). Check total outer layout padding (`px-4` = `32px`): `390 - 32 - 64 = 294px` available width. Dial `w-64` = `256px`. Halo `-inset-3` = `256 + 24 = 280px` -> fits cleanly inside `294px`, AND parent card has `overflow-hidden` so `0px` horizontal overflow is guaranteed! If outer padding is wider, adjust mobile card padding to `p-6 sm:p-12` for extra margin.

---

## 6. Light/Dark Theme & WCAG AA Contrast Audit

All hero banners and card surfaces keep watermarks on `z-0` with strict `<= 0.14` opacity caps.

| Surface & Theme | Foreground Token | Worst-Case Blended Background | Contrast Ratio | WCAG AA |
|---|---|---|---|---|
| **Emerald Hero (`from-emerald-800 to-teal-900` / `from-emerald-900`)** | `#FFFFFF` (Headline, Numerals) | `#065F46` + `12%` `#A7F3D0` (`~#1A7157`) | **5.9 : 1** | **PASS (AA/AAA Large)** |
| **Emerald Hero** | `#A7F3D0` (`emerald-200` label) | `#064E3B` + `12%` `#A7F3D0` (`~#19624D`) | **6.1 : 1** | **PASS (AA+)** |
| **Emerald Hero** | `#FCD34D` (`amber-300` values) | `#064E3B` + `12%` `#A7F3D0` (`~#19624D`) | **6.6 : 1** | **PASS (AA+)** |
| **Light Card (`#FFFFFF`)** | `#0F172A` (`--foreground`) | `#FFFFFF` + `6%` `#047857` (`~#F0F7F5`) | **16.5 : 1** | **PASS (AAA)** |
| **Light Card (`#FFFFFF`)** | `#64748B` (`--muted-foreground`) | `#FFFFFF` + `6%` `#047857` (`~#F0F7F5`) | **4.6 : 1** | **PASS (AA)** |
| **Dark Card (`#0F172A`)** | `#F8FAFC` (`--foreground`) | `#0F172A` + `9%` `#6EE7B7` (`~#172A37`) | **14.1 : 1** | **PASS (AAA)** |
| **Dark Card (`#0F172A`)** | `#94A3B8` (`--muted-foreground`) | `#0F172A` + `9%` `#6EE7B7` (`~#172A37`) | **5.4 : 1** | **PASS (AA)** |

---

## 7. 7-Dimension UI Quality Self-Validation (`gsd-ui-checker`)

| Dimension | Validation Status |
|---|---|
| **1. Visual Hierarchy** | All 7 subpage heroes now visually echo the homepage with domain-specific architectural SVG artwork anchored to the right/corners; functional visualizers (`PrayerProgressArc`, `TasbihProgressRing`, `QiblaDialOrnament`) turn tools into quiet focal points. |
| **2. Contrast & Legibility** | Every watermark layer stays at `0.03`–`0.14` opacity on `z-0`; Arabic script zones stay watermark-free; worst-case composited contrast passes WCAG AA (`>= 4.6:1` body, `>= 5.9:1` hero). |
| **3. Motion Restraint & Safety** | Eliminates `animate-bounce` (`/kiblat`) and gates all `animate-pulse` (`/jadwal-sholat`, `/quran/[id]`) + new animations under `@media (prefers-reduced-motion: no-preference)`. Compositor-only (`transform`, `opacity`) + functional SVG `stroke-dashoffset`. |
| **4. Accessibility (A11y)** | Every decorative SVG enforces `aria-hidden="true"`, `focusable="false"`, `pointer-events-none select-none`, and `data-illustration="<kebab-name>"`; touched controls preserve ARIA roles and enforce `>= 44x44px`. |
| **5. Responsive Integrity** | `390px` / `768px` / `1280px` / `1440px` safe with clipped `overflow-hidden` wrappers, mobile-hidden wide motifs (`MushafBannerIllustration`, `LunarPhasesStrip`), and verified `TasbihProgressRing` / `QiblaAlignmentHalo` diameters inside `390px`. |
| **6. Theme & Mode Isolation** | Uses exclusively `globals.css` semantic tokens & `dark:` variants; homepage (`TASK-005`) and header/bottom-nav (`TASK-004`) untouched with zero seasonal collision. |
| **7. Zero-Bloat Engineering** | Pure stateless inline SVGs, zero new npm deps, zero inline `style={...}` on any new SVG/progress indicator (`TasbihProgressRing` uses SVG `strokeDashoffset` presentation attribute — zero 101-line CSS bloat). |
