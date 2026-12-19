export interface MenuIllustrationProps {
  className?: string;
}

export interface QiblaAlignmentHaloProps {
  aligned?: boolean;
  className?: string;
}

export interface TasbihProgressRingProps {
  count: number;
  target: number; // 33 | 99 | 100 | 0 (0 = Bebas / free mode)
  className?: string;
}

const TASBIH_CARDINAL_BEADS: ReadonlyArray<{ cx: number; cy: number; label: string }> = [
  { cx: 120, cy: 12, label: "top" },
  { cx: 228, cy: 120, label: "right" },
  { cx: 120, cy: 228, label: "bottom" },
  { cx: 12, cy: 120, label: "left" },
];

const DUA_BEAD_ARC: ReadonlyArray<{ cx: number; cy: number; r: number }> = [
  { cx: 34, cy: 124, r: 2.2 },
  { cx: 46, cy: 103, r: 2.4 },
  { cx: 62, cy: 84, r: 2.5 },
  { cx: 81, cy: 70, r: 2.6 },
  { cx: 102, cy: 61, r: 2.7 },
  { cx: 124, cy: 58, r: 2.8 },
  { cx: 146, cy: 61, r: 2.7 },
  { cx: 167, cy: 70, r: 2.6 },
  { cx: 186, cy: 84, r: 2.5 },
  { cx: 202, cy: 103, r: 2.4 },
  { cx: 214, cy: 124, r: 2.2 },
];

const QIBLA_MINOR_TICKS: ReadonlyArray<number> = [
  0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5, 180, 202.5, 225, 247.5, 270, 292.5, 315, 337.5,
];

/**
 * MushafBannerIllustration
 * Open Mushaf silhouette framed by a soft pointed sanctuary arch for /quran hero banner.
 */
export function MushafBannerIllustration({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 260 160"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="mushaf-banner-illustration"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Subtle pointed arch enclosure */}
      <path
        d="M36 160V98C36 52 78 20 130 8C182 20 224 52 224 98V160"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <path
        d="M52 160V102C52 64 86 35 130 24C174 35 208 64 208 102V160"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.3"
        strokeDasharray="3 4"
      />

      {/* Open Mushaf cover plinth */}
      <path
        d="M40 144L130 156L220 144V138L130 150L40 138V144Z"
        fill="currentColor"
        fillOpacity="0.45"
      />

      {/* Left arched page */}
      <path
        d="M130 142C108 134 78 131 46 135V72C78 68 108 73 130 84V142Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Right arched page */}
      <path
        d="M130 142C152 134 182 131 214 135V72C182 68 152 73 130 84V142Z"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Central spine crease */}
      <line x1="130" y1="84" x2="130" y2="148" stroke="currentColor" strokeWidth="1.4" strokeOpacity="0.7" />

      {/* Subtle text-line guides (left page) */}
      <g stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" strokeLinecap="round">
        <path d="M60 88C78 86 98 87 116 92" />
        <path d="M60 99C78 97 98 98 116 103" />
        <path d="M60 110C78 108 98 109 116 114" />
        <path d="M60 121C78 119 98 120 116 125" />
      </g>

      {/* Subtle text-line guides (right page) */}
      <g stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" strokeLinecap="round">
        <path d="M144 92C162 87 182 86 200 88" />
        <path d="M144 103C162 98 182 97 200 99" />
        <path d="M144 114C162 109 182 108 200 110" />
        <path d="M144 125C162 120 182 119 200 121" />
      </g>

      {/* Bookmark ribbon tail */}
      <path
        d="M126 142L126 159L130 155.5L134 159V142"
        fill="currentColor"
        fillOpacity="0.55"
      />

      {/* Small apex diamond above Mushaf */}
      <polygon
        points="130,36 135,44 130,52 125,44"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.6"
        fill="currentColor"
        fillOpacity="0.18"
      />
    </svg>
  );
}

/**
 * BismillahFrameOrnament
 * Ceremonial double-hairline manuscript rule with pointed brackets and centered 8-point rosette.
 */
export function BismillahFrameOrnament({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 360 28"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="bismillah-frame-ornament"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Left tapered end bracket */}
      <path
        d="M16 14L26 9L32 14L26 19L16 14Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M32 14H158"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M44 10H150M44 18H150"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />

      {/* Right tapered end bracket */}
      <path
        d="M344 14L334 9L328 14L334 19L344 14Z"
        stroke="currentColor"
        strokeWidth="1"
        fill="currentColor"
        fillOpacity="0.12"
      />
      <path
        d="M202 14H328"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M210 10H316M210 18H316"
        stroke="currentColor"
        strokeWidth="0.65"
        strokeOpacity="0.35"
        strokeLinecap="round"
      />

      {/* Flanking accent dots */}
      <circle cx="164" cy="14" r="1.4" fill="currentColor" fillOpacity="0.75" />
      <circle cx="196" cy="14" r="1.4" fill="currentColor" fillOpacity="0.75" />

      {/* Centered 8-point rosette diamond */}
      <g transform="translate(180, 14)" stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
        <rect x="-6.5" y="-6.5" width="13" height="13" fill="currentColor" fillOpacity="0.08" />
        <rect x="-6.5" y="-6.5" width="13" height="13" transform="rotate(45)" />
        <circle cx="0" cy="0" r="2" fill="currentColor" fillOpacity="0.6" stroke="none" />
      </g>
    </svg>
  );
}

/**
 * KaabaGeometricAccent
 * Minimal isometric Ka'bah silhouette with Kiswah band and concentric azimuth circles for /kiblat header.
 */
export function KaabaGeometricAccent({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="kaaba-geometric-accent"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Concentric radial azimuth rings */}
      <circle cx="96" cy="94" r="72" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.4" strokeDasharray="3 5" />
      <circle cx="96" cy="94" r="56" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" />

      {/* Cardinal micro-hairlines */}
      <g stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.4">
        <line x1="96" y1="12" x2="96" y2="28" />
        <line x1="96" y1="160" x2="96" y2="174" />
        <line x1="14" y1="94" x2="30" y2="94" />
        <line x1="162" y1="94" x2="174" y2="94" />
      </g>

      {/* Isometric Ka'bah roof diamond */}
      <polygon
        points="96,46 138,66 96,84 54,66"
        fill="currentColor"
        fillOpacity="0.12"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Left cube face */}
      <polygon
        points="54,66 96,84 96,136 54,116"
        fill="currentColor"
        fillOpacity="0.18"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Right cube face */}
      <polygon
        points="96,84 138,66 138,116 96,136"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Kiswah horizontal calligraphic band */}
      <polygon
        points="54,79 96,97 138,79 138,87 96,105 54,87"
        fill="currentColor"
        fillOpacity="0.16"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.5"
      />

      {/* Delicate door arch hairline on right face */}
      <path
        d="M111 128V109C111 105.5 113.5 103 116.5 101.8C119.5 100.6 122 101.2 122 104.5V123"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
    </svg>
  );
}

/**
 * QiblaDialOrnament
 * Delicate interior compass rose staying safely inside U/T/S/B markers on /kiblat.
 */
export function QiblaDialOrnament({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 280 280"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="qibla-dial-ornament"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Concentric hairline rings */}
      <circle cx="140" cy="140" r="88" stroke="currentColor" strokeWidth="1" />
      <circle cx="140" cy="140" r="70" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.7" strokeDasharray="3 4" />

      {/* Subtle 8-point Rub el Hizb star */}
      <g stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.45" strokeLinejoin="round">
        <rect x="92" y="92" width="96" height="96" />
        <rect x="92" y="92" width="96" height="96" transform="rotate(45 140 140)" />
      </g>

      {/* 16 minor radial tick marks */}
      <g stroke="currentColor" strokeLinecap="round">
        {QIBLA_MINOR_TICKS.map((deg) => {
          const isMajor = deg % 90 === 0;
          return (
            <line
              key={deg}
              x1="140"
              y1={isMajor ? "44" : "50"}
              x2="140"
              y2="58"
              strokeWidth={isMajor ? "1.3" : "0.85"}
              strokeOpacity={isMajor ? "0.75" : "0.45"}
              transform={`rotate(${deg} 140 140)`}
            />
          );
        })}
      </g>
    </svg>
  );
}

/**
 * QiblaAlignmentHalo
 * Concentric outer alignment ring with 4 cardinal micro-diamonds wrapping the Qibla dial.
 */
export function QiblaAlignmentHalo({ aligned = false, className = "" }: QiblaAlignmentHaloProps) {
  const toneClass = aligned
    ? "text-emerald-500 dark:text-emerald-400 opacity-80"
    : "text-border opacity-30";

  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="qibla-alignment-halo"
      data-aligned={aligned ? "true" : "false"}
      className={`pointer-events-none select-none transition-opacity duration-300 ${toneClass} ${className}`}
    >
      {/* Solid outer alignment ring */}
      <circle cx="160" cy="160" r="154" stroke="currentColor" strokeWidth={aligned ? "2" : "1.1"} />
      {/* Dashed inner resonance ring */}
      <circle
        cx="160"
        cy="160"
        r="148"
        stroke="currentColor"
        strokeWidth="1"
        strokeDasharray="4 6"
        strokeOpacity="0.65"
      />

      {/* 4 cardinal micro-diamonds (N/E/S/W) */}
      <g fill="currentColor">
        <polygon points="160,2 164,6 160,10 156,6" />
        <polygon points="318,160 314,164 310,160 314,156" />
        <polygon points="160,318 164,314 160,310 156,314" />
        <polygon points="2,160 6,164 10,160 6,156" />
      </g>
    </svg>
  );
}

/**
 * DuaBannerOrnament
 * Pointed sanctuary arch paired with curved 11-bead tasbih arc and delicate crescent at apex.
 */
export function DuaBannerOrnament({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 150"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="dua-banner-ornament"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Pointed sanctuary arch frame */}
      <path
        d="M24 150V96C24 54 64 26 124 12C184 26 208 54 208 96V150"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.6"
      />
      <path
        d="M40 150V100C40 66 74 42 124 30C174 42 192 66 192 100V150"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.35"
      />

      {/* Curved tasbih bead cord */}
      <path
        d="M34 124C52 80 86 58 124 58C162 58 196 80 214 124"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.4"
      />

      {/* 11 tiny tasbih beads along the arc */}
      <g fill="currentColor" fillOpacity="0.72">
        {DUA_BEAD_ARC.map((bead, index) => (
          <circle key={index} cx={bead.cx} cy={bead.cy} r={bead.r} />
        ))}
      </g>

      {/* Thin-stroke crescent at apex */}
      <path
        d="M124 38C118.5 38 114 42.5 114 48C114 50.8 115.2 53.3 117.1 55.1C116.5 52.8 116.8 50.1 118.2 47.9C119.8 45.4 122.7 44.1 125.5 44.4C128 44.6 130.2 45.8 131.6 47.6C131.8 46.8 132 46 132 45.1C132 41.2 128.4 38 124 38Z"
        fill="currentColor"
        fillOpacity="0.55"
      />
    </svg>
  );
}

/**
 * TasbihProgressRing
 * Functional radial progress ring synced to count / target using SVG presentation attributes (zero inline style).
 */
export function TasbihProgressRing({ count, target, className = "" }: TasbihProgressRingProps) {
  const safeTarget = Number.isFinite(target) && target > 0 ? target : 0;
  const isBounded = safeTarget > 0;
  const clampedCount = Number.isFinite(count) ? Math.max(0, count) : 0;
  const ratio = isBounded ? Math.min(1, clampedCount / safeTarget) : 0;
  const progressPct = isBounded ? Math.round(ratio * 100) : 0;
  const dashOffset = 100 - ratio * 100;

  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="tasbih-progress-ring"
      data-count={clampedCount}
      data-target={safeTarget}
      data-mode={isBounded ? "bounded" : "free"}
      data-progress-pct={progressPct}
      className={`pointer-events-none select-none -rotate-90 ${className}`}
    >
      {/* Background circular track */}
      <circle
        cx="120"
        cy="120"
        r="108"
        stroke="currentColor"
        strokeWidth="5"
        className="text-emerald-200/70 dark:text-emerald-900/70"
      />

      {isBounded ? (
        <circle
          cx="120"
          cy="120"
          r="108"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={dashOffset}
          stroke="currentColor"
          strokeWidth="5.5"
          strokeLinecap="round"
          className={`text-emerald-500 dark:text-emerald-400 tasbih-ring-progress ${
            clampedCount === 0 ? "opacity-0" : "opacity-100"
          }`}
        />
      ) : (
        <circle
          cx="120"
          cy="120"
          r="108"
          stroke="currentColor"
          strokeWidth="4.5"
          strokeDasharray="4 5"
          strokeLinecap="round"
          className="text-emerald-400/50 dark:text-emerald-500/40 opacity-60"
        />
      )}

      {/* 4 cardinal anchor beads */}
      <g className="text-emerald-600 dark:text-emerald-300">
        {TASBIH_CARDINAL_BEADS.map((bead) => (
          <circle
            key={bead.label}
            cx={bead.cx}
            cy={bead.cy}
            r="2.2"
            fill="currentColor"
            fillOpacity="0.35"
          />
        ))}
      </g>
    </svg>
  );
}

/**
 * AsmaulRosetteBackdrop
 * Refined 12-point Islamic geometric shamseh/rosette for /asmaul-husna hero banner.
 */
export function AsmaulRosetteBackdrop({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="asmaul-rosette-backdrop"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer framing ring */}
      <circle cx="120" cy="120" r="108" stroke="currentColor" strokeWidth="1" strokeOpacity="0.45" />

      {/* 12-point shamseh: three intersecting squares at 0, 30, 60 degrees */}
      <g stroke="currentColor" strokeWidth="1.05" strokeLinejoin="round">
        <rect x="52" y="52" width="136" height="136" />
        <rect x="52" y="52" width="136" height="136" transform="rotate(30 120 120)" />
        <rect x="52" y="52" width="136" height="136" transform="rotate(60 120 120)" />
      </g>

      {/* Concentric scalloped inner ring */}
      <circle
        cx="120"
        cy="120"
        r="58"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
        strokeDasharray="6 4"
      />
      <circle cx="120" cy="120" r="42" stroke="currentColor" strokeWidth="0.95" strokeOpacity="0.6" />

      {/* Central rosette anchor dot */}
      <circle cx="120" cy="120" r="5" fill="currentColor" fillOpacity="0.45" />
    </svg>
  );
}

/**
 * ModalMedallionFrame
 * Delicate concentric circular + rotated octagram frame for Asmaul Husna detail modal.
 */
export function ModalMedallionFrame({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="modal-medallion-frame"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Outer concentric halo circles */}
      <circle cx="110" cy="110" r="102" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.5" />
      <circle
        cx="110"
        cy="110"
        r="92"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.4"
        strokeDasharray="3 5"
      />

      {/* Rotated octagram framing */}
      <g stroke="currentColor" strokeWidth="1" strokeLinejoin="round">
        <rect x="46" y="46" width="128" height="128" />
        <rect x="46" y="46" width="128" height="128" transform="rotate(45 110 110)" />
      </g>

      {/* Inner circular aperture */}
      <circle cx="110" cy="110" r="54" stroke="currentColor" strokeWidth="0.9" strokeOpacity="0.55" />
    </svg>
  );
}

/**
 * ZakatScalesBackdrop
 * Minimal architectural balance scale motif enclosed in a pointed arch for /zakat hero banner.
 */
export function ZakatScalesBackdrop({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 240 150"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="zakat-scales-backdrop"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Pointed arch backdrop */}
      <path
        d="M36 150V94C36 52 74 24 120 12C166 24 204 52 204 94V150"
        stroke="currentColor"
        strokeWidth="1.1"
        strokeOpacity="0.45"
      />

      {/* Base plinth */}
      <path
        d="M84 146H156M96 140H144"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeOpacity="0.7"
      />

      {/* Central column & apex finial */}
      <line x1="120" y1="36" x2="120" y2="140" stroke="currentColor" strokeWidth="1.5" strokeOpacity="0.8" />
      <polygon
        points="120,26 125,34 120,42 115,34"
        fill="currentColor"
        fillOpacity="0.35"
        stroke="currentColor"
        strokeWidth="1"
      />

      {/* Curved balance beam */}
      <path
        d="M58 58C78 46 100 44 120 44C140 44 162 46 182 58"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Left tray & suspension cords */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <line x1="58" y1="58" x2="40" y2="96" strokeWidth="0.95" strokeOpacity="0.65" />
        <line x1="58" y1="58" x2="76" y2="96" strokeWidth="0.95" strokeOpacity="0.65" />
        <path
          d="M36 96H80C78 108 69 115 58 115C47 115 38 108 36 96Z"
          fill="currentColor"
          fillOpacity="0.22"
          strokeWidth="1.2"
        />
      </g>

      {/* Right tray & suspension cords */}
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round">
        <line x1="182" y1="58" x2="164" y2="96" strokeWidth="0.95" strokeOpacity="0.65" />
        <line x1="182" y1="58" x2="200" y2="96" strokeWidth="0.95" strokeOpacity="0.65" />
        <path
          d="M160 96H204C202 108 193 115 182 115C171 115 162 108 160 96Z"
          fill="currentColor"
          fillOpacity="0.22"
          strokeWidth="1.2"
        />
      </g>
    </svg>
  );
}

/**
 * CrescentCalendarBackdrop
 * Layered elliptical lunar orbit arcs paired with a crisp crescent and pinpoint stars for /kalender-hijriah.
 */
export function CrescentCalendarBackdrop({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 260 160"
      fill="none"
      preserveAspectRatio="xMaxYMax meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="crescent-calendar-backdrop"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Layered elliptical lunar orbit arcs */}
      <ellipse
        cx="166"
        cy="126"
        rx="110"
        ry="52"
        transform="rotate(-14 166 126)"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.45"
      />
      <ellipse
        cx="166"
        cy="126"
        rx="82"
        ry="38"
        transform="rotate(-14 166 126)"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.35"
        strokeDasharray="3 4"
      />

      {/* Crisp crescent moon silhouette */}
      <path
        d="M174 30C151.9 30 134 47.9 134 70C134 92.1 151.9 110 174 110C186.4 110 197.5 104.3 204.8 95.5C199.7 97.2 194.2 98 188.5 97.4C168.8 95.5 154 78.9 154 59C154 47.4 159.1 37.1 167.1 30C169.4 30 171.7 30 174 30Z"
        fill="currentColor"
        fillOpacity="0.28"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Three subtle pinpoint stars */}
      <circle cx="114" cy="48" r="2" fill="currentColor" fillOpacity="0.8" />
      <circle cx="218" cy="44" r="1.6" fill="currentColor" fillOpacity="0.7" />
      <circle cx="100" cy="86" r="1.3" fill="currentColor" fillOpacity="0.6" />
      <path
        d="M202 22V28M199 25H205"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        strokeOpacity="0.65"
      />
    </svg>
  );
}

/**
 * LunarPhasesStrip
 * Five tiny geometric lunar phase discs along a horizon hairline for /kalender-hijriah monthly grid header.
 */
export function LunarPhasesStrip({ className = "" }: MenuIllustrationProps) {
  return (
    <svg
      viewBox="0 0 220 24"
      fill="none"
      preserveAspectRatio="xMidYMid meet"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      data-illustration="lunar-phases-strip"
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Horizon hairline */}
      <line
        x1="8"
        y1="12"
        x2="212"
        y2="12"
        stroke="currentColor"
        strokeWidth="0.9"
        strokeOpacity="0.35"
        className="text-emerald-600/40 dark:text-emerald-400/40"
      />

      {/* 1. Hilal (waxing crescent) */}
      <g transform="translate(26, 12)">
        <circle cx="0" cy="0" r="6.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <path
          d="M0 -6.5A6.5 6.5 0 0 1 0 6.5A3.6 6.5 0 0 0 0 -6.5Z"
          fill="currentColor"
          fillOpacity="0.85"
        />
      </g>

      {/* 2. Kuartal Awal (first quarter) */}
      <g transform="translate(68, 12)">
        <circle cx="0" cy="0" r="6.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <path d="M0 -6.5A6.5 6.5 0 0 1 0 6.5Z" fill="currentColor" fillOpacity="0.85" />
      </g>

      {/* 3. Purnama / Ayyamul Bidh (full ring highlight) */}
      <g transform="translate(110, 12)">
        <circle cx="0" cy="0" r="9" stroke="currentColor" strokeWidth="0.75" strokeOpacity="0.45" strokeDasharray="2 2" />
        <circle cx="0" cy="0" r="6.5" fill="currentColor" fillOpacity="0.92" />
      </g>

      {/* 4. Kuartal Akhir (last quarter) */}
      <g transform="translate(152, 12)">
        <circle cx="0" cy="0" r="6.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.65" />
        <path d="M0 -6.5A6.5 6.5 0 0 0 0 6.5Z" fill="currentColor" fillOpacity="0.85" />
      </g>

      {/* 5. Muhak (new moon outline) */}
      <g transform="translate(194, 12)">
        <circle cx="0" cy="0" r="6.5" stroke="currentColor" strokeWidth="1" strokeOpacity="0.55" strokeDasharray="2 2" />
      </g>
    </svg>
  );
}
