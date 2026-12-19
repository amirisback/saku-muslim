export interface IllustrationProps {
  className?: string;
}

export interface PrayerProgressArcProps {
  completedCount: number;
  completedPrayers?: {
    Subuh?: boolean;
    Dzuhur?: boolean;
    Ashar?: boolean;
    Maghrib?: boolean;
    Isya?: boolean;
  };
  className?: string;
}

const PRAYER_ARC_MILESTONES: ReadonlyArray<{
  key: keyof NonNullable<PrayerProgressArcProps["completedPrayers"]>;
  cx: number;
  cy: number;
}> = [
  { key: "Subuh", cx: 32, cy: 72 },
  { key: "Dzuhur", cx: 63.6, cy: 32.4 },
  { key: "Ashar", cx: 140, cy: 16 },
  { key: "Maghrib", cx: 216.4, cy: 32.4 },
  { key: "Isya", cx: 248, cy: 72 },
];

/**
 * MosqueSkylineBackdrop
 * Siluet arsitektur masjid berlapis untuk latar hero mode reguler (!isRamadhan).
 * Komposisi condong ke kanan agar area tipografi kiri atas tetap lapang & kontras.
 */
export function MosqueSkylineBackdrop({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 640 180"
      fill="none"
      preserveAspectRatio="xMaxYMax slice"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="mosque-skyline-backdrop"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Layer 1: Distant architectural horizon domes & courtyard arcade */}
      <g fill="currentColor" fillOpacity="0.4">
        {/* Soft far-left receding dome & parapet */}
        <path d="M0 180V154H58C64 140 76 132 92 132C108 132 120 140 126 154H212C220 135 236 124 256 124C276 124 292 135 300 154H352V180H0Z" />
        {/* Far-left slender distant minaret */}
        <path d="M168 154V104L172 90L176 104V154H168Z" />
        <rect x="165" y="114" width="14" height="3" rx="1" />
        {/* Right-side receding courtyard dome */}
        <path d="M566 152C574 137 588 128 606 128C622 128 634 135 640 146V180H566V152Z" />
      </g>

      {/* Layer 2: Foreground sanctuary silhouette — pointed dome, twin minarets, mihrab arcade */}
      <g fill="currentColor" fillOpacity="0.85">
        {/* Left Minaret (x=348) */}
        <path d="M342 146L344 76H352L354 146H342Z" />
        <path d="M344 76L348 54L352 76H344Z" />
        {/* Left minaret balconies */}
        <rect x="339" y="88" width="18" height="3.5" rx="1" />
        <rect x="340.5" y="112" width="15" height="3" rx="1" />
        {/* Left minaret finial */}
        <rect x="347.3" y="45" width="1.4" height="9.5" />

        {/* Right Minaret (x=572) */}
        <path d="M566 146L568 76H576L578 146H566Z" />
        <path d="M568 76L572 54L576 76H568Z" />
        {/* Right minaret balconies */}
        <rect x="563" y="88" width="18" height="3.5" rx="1" />
        <rect x="564.5" y="112" width="15" height="3" rx="1" />
        {/* Right minaret finial */}
        <rect x="571.3" y="45" width="1.4" height="9.5" />

        {/* Flanking Left & Right Pointed Half-Domes */}
        <path d="M366 138C366 116 378 103 396 96C414 103 426 116 426 138H366Z" />
        <path d="M494 138C494 116 506 103 524 96C542 103 554 116 554 138H494Z" />

        {/* Central Grand Pointed Dome (centered at x=460) */}
        <path d="M406 124C406 90 426 68 460 52C494 68 514 90 514 124H406Z" />
        {/* Dome drum & collar */}
        <rect x="403" y="122" width="114" height="16" rx="1" />
        {/* Central finial spire */}
        <rect x="459.1" y="34" width="1.8" height="19" />
        <circle cx="460" cy="44" r="2.2" />

        {/* Sanctuary Base Wall with Pointed Mihrab Arches */}
        <path d="M268 180V152H318V138H602V152H640V180H618V166C618 160 614 156 609 154C604 156 600 160 600 166V180H564V162C564 154 559 149 552 146C545 149 540 154 540 162V180H512V162C512 154 507 149 500 146C493 149 488 154 488 162V180H474V158C474 149 468 143 460 139C452 143 446 149 446 158V180H432V162C432 154 427 149 420 146C413 149 408 154 408 162V180H380V162C380 154 375 149 368 146C361 149 356 154 356 162V180H320V166C320 160 316 156 311 154C306 156 302 160 302 166V180H268Z" />
        {/* Continuous bottom grounding band */}
        <rect x="0" y="175" width="640" height="5" />
      </g>

      {/* Delicate architectural highlight lines & crescent finials */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        {/* Central dome crescent finial */}
        <path
          d="M463.2 27.6C461.9 26.7 460.1 26.6 458.6 27.4C456.6 28.5 456 31 457.2 32.9C458.4 34.7 460.9 35.1 462.8 33.9C461.1 34 459.6 32.8 459.4 31.1C459.2 29.5 460.3 28 461.9 27.7C462.3 27.6 462.8 27.6 463.2 27.6Z"
          fill="currentColor"
          fillOpacity="0.85"
          stroke="none"
        />
        {/* Subtle dome ribs */}
        <path
          d="M460 54C446 74 438 96 438 122M460 54C474 74 482 96 482 122"
          strokeWidth="0.9"
          strokeOpacity="0.3"
        />
        {/* Subtle horizon line */}
        <line
          x1="0"
          y1="175"
          x2="640"
          y2="175"
          strokeWidth="0.8"
          strokeOpacity="0.25"
        />
      </g>
    </svg>
  );
}

/**
 * CelestialStarAccent
 * Bulan sabit bergaris tipis & bintang 8-sudut Rub el Hizb untuk aksen langit hero reguler.
 */
export function CelestialStarAccent({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 80 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="celestial-star-accent"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Thin-stroke crescent moon with soft inner fill */}
      <path
        d="M36 18C24.95 18 16 26.95 16 38C16 49.05 24.95 58 36 58C42.2 58 47.74 55.18 51.4 50.75C48.85 51.62 46.1 52 43.25 51.72C33.4 50.76 26 42.45 26 32.5C26 26.72 28.54 21.54 32.56 18.02C33.68 18.01 34.84 18 36 18Z"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Crisp 8-point Rub el Hizb star */}
      <g transform="translate(56, 24)" stroke="currentColor" strokeWidth="1.15" strokeLinejoin="round">
        <rect x="-5.5" y="-5.5" width="11" height="11" />
        <rect x="-5.5" y="-5.5" width="11" height="11" transform="rotate(45)" />
        <circle cx="0" cy="0" r="1.4" fill="currentColor" stroke="none" />
      </g>

      {/* Two subtle pinpoint stars */}
      <circle cx="19" cy="18" r="1" fill="currentColor" fillOpacity="0.8" />
      <circle cx="62" cy="48" r="1.4" fill="currentColor" fillOpacity="0.7" />
      <path
        d="M46 10V14M44 12H48"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

/**
 * HeroGeometricGrid
 * Kisi geometris oktagram Islam halus (Rub el Hizb) di sudut kanan atas hero reguler.
 */
export function HeroGeometricGrid({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="hero-geometric-grid"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer Rub el Hizb octagram (two intersecting squares) */}
      <rect
        x="42"
        y="42"
        width="156"
        height="156"
        stroke="currentColor"
        strokeWidth="1.05"
      />
      <rect
        x="42"
        y="42"
        width="156"
        height="156"
        transform="rotate(45 120 120)"
        stroke="currentColor"
        strokeWidth="1.05"
      />

      {/* Mid-scale rotated octagonal lattice */}
      <rect
        x="68"
        y="68"
        width="104"
        height="104"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeOpacity="0.85"
      />
      <rect
        x="68"
        y="68"
        width="104"
        height="104"
        transform="rotate(45 120 120)"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeOpacity="0.85"
      />

      {/* Inner octagonal frame & central 8-point rosette */}
      <polygon
        points="120,78 150,90 162,120 150,150 120,162 90,150 78,120 90,90"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.75"
      />
      <polygon
        points="120,96 127,113 144,120 127,127 120,144 113,127 96,120 113,113"
        stroke="currentColor"
        strokeWidth="0.95"
      />

      {/* Fine radial architectural hairlines */}
      <g stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.55">
        <line x1="120" y1="10" x2="120" y2="78" />
        <line x1="120" y1="162" x2="120" y2="230" />
        <line x1="10" y1="120" x2="78" y2="120" />
        <line x1="162" y1="120" x2="230" y2="120" />
        <line x1="42" y1="42" x2="90" y2="90" />
        <line x1="198" y1="42" x2="150" y2="90" />
        <line x1="42" y1="198" x2="90" y2="150" />
        <line x1="198" y1="198" x2="150" y2="150" />
      </g>
    </svg>
  );
}

/**
 * VerseOrnamentIllustration
 * Filigri sudut mushaf (quarter-rosette & bintang 8-sudut) untuk kartu Ayat Hari Ini.
 */
export function VerseOrnamentIllustration({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="verse-ornament-illustration"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer quarter-rosette pointed manuscript arch */}
      <path
        d="M14 0C16 42 42 74 74 92C90 101 104 106 120 106"
        stroke="currentColor"
        strokeWidth="1.15"
        strokeLinecap="round"
      />
      {/* Concentric delicate petal arcs */}
      <path
        d="M32 0C34 32 54 58 82 74C95 81 107 86 120 86"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <path
        d="M52 0C54 22 68 42 88 54C98 60 109 64 120 64"
        stroke="currentColor"
        strokeWidth="0.95"
        strokeOpacity="0.65"
      />
      {/* Pointed filigree scallops along inner arch */}
      <path
        d="M24 12C34 16 38 24 36 34C46 34 54 40 56 50C66 50 74 56 76 66C86 64 94 70 98 78C106 76 113 80 118 86"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* 8-point inner star medallion */}
      <g transform="translate(88, 32)" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round">
        <rect x="-8" y="-8" width="16" height="16" />
        <rect x="-8" y="-8" width="16" height="16" transform="rotate(45)" />
        <circle cx="0" cy="0" r="3" fill="currentColor" fillOpacity="0.22" />
      </g>
      {/* Subtle manuscript corner framing dots */}
      <circle cx="14" cy="10" r="1.4" fill="currentColor" fillOpacity="0.7" />
      <circle cx="110" cy="106" r="1.4" fill="currentColor" fillOpacity="0.7" />
    </svg>
  );
}

/**
 * VerseDividerRule
 * Garis pemisah mushaf halus dengan emblem berlian 8-sudut di tengah.
 */
export function VerseDividerRule({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 14"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="verse-divider-rule"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer fading hairlines */}
      <line
        x1="12"
        y1="7"
        x2="104"
        y2="7"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.3"
        strokeLinecap="round"
      />
      <line
        x1="56"
        y1="7"
        x2="104"
        y2="7"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <line
        x1="136"
        y1="7"
        x2="228"
        y2="7"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.3"
        strokeLinecap="round"
      />
      <line
        x1="136"
        y1="7"
        x2="184"
        y2="7"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      {/* Flanking micro dots */}
      <circle cx="109" cy="7" r="1.1" fill="currentColor" fillOpacity="0.65" />
      <circle cx="131" cy="7" r="1.1" fill="currentColor" fillOpacity="0.65" />
      {/* Centered 8-point diamond emblem */}
      <polygon
        points="120,2 122.2,4.8 125,7 122.2,9.2 120,12 117.8,9.2 115,7 117.8,4.8"
        stroke="currentColor"
        strokeWidth="0.95"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

/**
 * PrayerProgressArc
 * Busur progres sholat 5 waktu (Subuh -> Isya) tanpa inline CSS style.
 */
export function PrayerProgressArc({
  completedCount,
  completedPrayers,
  className = "",
}: PrayerProgressArcProps) {
  const clampedCount = Math.max(0, Math.min(5, Math.round(completedCount)));
  const isComplete = clampedCount === 5;

  return (
    <svg
      viewBox="0 0 280 86"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="prayer-progress-arc"
      data-completed-steps={clampedCount}
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Horizon hairline */}
      <line
        x1="20"
        y1="72"
        x2="260"
        y2="72"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.22"
        strokeDasharray="3 3"
      />

      {/* Background elliptical track arc */}
      <path
        d="M 32 72 A 108 56 0 0 1 248 72"
        pathLength={100}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className="text-border"
      />

      {/* Animated progress arc (discrete step classes in globals.css, zero inline styles) */}
      <path
        d="M 32 72 A 108 56 0 0 1 248 72"
        pathLength={100}
        strokeDasharray={100}
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        className={`text-emerald-500 dark:text-emerald-400 prayer-arc-progress prayer-arc-step-${clampedCount} ${
          clampedCount === 0 ? "opacity-0" : "opacity-100"
        }`}
      />

      {/* Center zenith 8-point micro-star emblem */}
      <g
        transform="translate(140, 52)"
        className={`transition-colors duration-300 ${
          isComplete
            ? "text-amber-500 dark:text-amber-400"
            : "text-muted-foreground/25"
        }`}
      >
        <polygon
          points="0,-6 1.8,-1.8 6,0 1.8,1.8 0,6 -1.8,1.8 -6,0 -1.8,-1.8"
          fill="currentColor"
          fillOpacity={isComplete ? "0.9" : "0.65"}
        />
        <circle
          cx="0"
          cy="0"
          r="9"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity={isComplete ? "0.45" : "0.2"}
          strokeDasharray="2 2"
        />
      </g>

      {/* 5 Prayer milestone dots along the elliptical horizon */}
      {PRAYER_ARC_MILESTONES.map((milestone) => {
        const isChecked = Boolean(completedPrayers?.[milestone.key]);
        return (
          <circle
            key={milestone.key}
            cx={milestone.cx}
            cy={milestone.cy}
            r={isChecked ? 4.2 : 3.2}
            strokeWidth="1.5"
            className={
              isChecked
                ? "fill-emerald-500 dark:fill-emerald-400 stroke-card transition-colors duration-200"
                : "fill-card stroke-muted-foreground/40 transition-colors duration-200"
            }
          />
        );
      })}
    </svg>
  );
}

/**
 * QuickMenuCornerAccent
 * Watermark lengkung seperempat & bintang 8-sudut di sudut kanan bawah tiap kartu menu utama.
 */
export function QuickMenuCornerAccent({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="quick-menu-corner-accent"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Quarter architectural arch */}
      <path
        d="M14 64C16 40 34 20 64 14"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeLinecap="round"
      />
      <path
        d="M28 64C30 47 42 33 64 28"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.65"
        strokeLinecap="round"
      />
      {/* 8-point geometric star */}
      <g transform="translate(46, 46)" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
        <rect x="-5.5" y="-5.5" width="11" height="11" />
        <rect x="-5.5" y="-5.5" width="11" height="11" transform="rotate(45)" />
        <circle cx="0" cy="0" r="1.4" fill="currentColor" stroke="none" />
      </g>
    </svg>
  );
}

/**
 * QuickMenuHeaderAccent
 * Aksen bintang geometris mini 14px untuk judul Menu Utama Ibadah.
 */
export function QuickMenuHeaderAccent({ className = "" }: IllustrationProps) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="quick-menu-header-accent"
      className={`pointer-events-none select-none ${className}`}
    >
      <rect
        x="4.2"
        y="4.2"
        width="7.6"
        height="7.6"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <rect
        x="4.2"
        y="4.2"
        width="7.6"
        height="7.6"
        transform="rotate(45 8 8)"
        stroke="currentColor"
        strokeWidth="1.2"
      />
      <circle cx="8" cy="8" r="1.3" fill="currentColor" />
    </svg>
  );
}
