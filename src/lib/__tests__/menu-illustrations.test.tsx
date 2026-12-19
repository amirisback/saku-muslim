import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import {
  MushafBannerIllustration,
  BismillahFrameOrnament,
  KaabaGeometricAccent,
  QiblaDialOrnament,
  QiblaAlignmentHalo,
  DuaBannerOrnament,
  TasbihProgressRing,
  AsmaulRosetteBackdrop,
  ModalMedallionFrame,
  ZakatScalesBackdrop,
  CrescentCalendarBackdrop,
  LunarPhasesStrip,
} from "@/components/shared/menu-illustrations";
import { PrayerView } from "@/app/jadwal-sholat/prayer-view";
import { QuranDirectory } from "@/app/quran/quran-directory";
import { SurahReader } from "@/app/quran/[id]/surah-reader";
import { QiblaCompass } from "@/app/kiblat/qibla-compass";
import { DoaDzikirView } from "@/app/doa-dzikir/doa-view";
import { NamesView } from "@/app/asmaul-husna/names-view";
import { ZakatView } from "@/app/zakat/zakat-view";
import { CalendarView } from "@/app/kalender-hijriah/calendar-view";
import type { SurahDetailFull } from "@/lib/quran-service";

const MOCK_SURAH: SurahDetailFull = {
  number: 2,
  nameArabic: "البقرة",
  nameLatin: "Al-Baqarah",
  nameIndonesian: "Sapi Betina",
  revelationType: "Madaniyah",
  numberOfAyahs: 2,
  description: "Surah uji coba untuk SSR smoke test.",
  audioFullSurah: "https://example.com/002.mp3",
  bismillahPre: true,
  previousSurah: { number: 1, nameLatin: "Al-Fatihah" },
  nextSurah: { number: 3, nameLatin: "Ali 'Imran" },
  ayahs: [
    {
      numberInSurah: 1,
      numberInQuran: 8,
      arabic: "الۤمّۤ ۚ",
      transliteration: "Alif Laam Miim",
      translation: "Alif Lam Mim.",
      audioUrl: "https://example.com/002001.mp3",
      tafsirShort: "Ringkasan uji.",
    },
  ],
};

describe("TASK-006: All-Menu Supportive Illustrations & Calm Animations", () => {
  describe("Decorative SVG Accessibility & Zero Inline Style Contract (12 New Components)", () => {
    const decorativeCases: ReadonlyArray<{
      name: string;
      dataAttr: string;
      render: () => string;
    }> = [
      {
        name: "MushafBannerIllustration",
        dataAttr: "mushaf-banner-illustration",
        render: () => renderToString(<MushafBannerIllustration />),
      },
      {
        name: "BismillahFrameOrnament",
        dataAttr: "bismillah-frame-ornament",
        render: () => renderToString(<BismillahFrameOrnament />),
      },
      {
        name: "KaabaGeometricAccent",
        dataAttr: "kaaba-geometric-accent",
        render: () => renderToString(<KaabaGeometricAccent />),
      },
      {
        name: "QiblaDialOrnament",
        dataAttr: "qibla-dial-ornament",
        render: () => renderToString(<QiblaDialOrnament />),
      },
      {
        name: "QiblaAlignmentHalo",
        dataAttr: "qibla-alignment-halo",
        render: () => renderToString(<QiblaAlignmentHalo aligned />),
      },
      {
        name: "DuaBannerOrnament",
        dataAttr: "dua-banner-ornament",
        render: () => renderToString(<DuaBannerOrnament />),
      },
      {
        name: "TasbihProgressRing",
        dataAttr: "tasbih-progress-ring",
        render: () => renderToString(<TasbihProgressRing count={11} target={33} />),
      },
      {
        name: "AsmaulRosetteBackdrop",
        dataAttr: "asmaul-rosette-backdrop",
        render: () => renderToString(<AsmaulRosetteBackdrop />),
      },
      {
        name: "ModalMedallionFrame",
        dataAttr: "modal-medallion-frame",
        render: () => renderToString(<ModalMedallionFrame />),
      },
      {
        name: "ZakatScalesBackdrop",
        dataAttr: "zakat-scales-backdrop",
        render: () => renderToString(<ZakatScalesBackdrop />),
      },
      {
        name: "CrescentCalendarBackdrop",
        dataAttr: "crescent-calendar-backdrop",
        render: () => renderToString(<CrescentCalendarBackdrop />),
      },
      {
        name: "LunarPhasesStrip",
        dataAttr: "lunar-phases-strip",
        render: () => renderToString(<LunarPhasesStrip />),
      },
    ];

    it.each(decorativeCases)(
      "$name enforces aria-hidden, focusable=false, pointer-events-none, select-none, data-illustration, and zero inline styles",
      ({ dataAttr, render }) => {
        const html = render();
        expect(html).toContain('aria-hidden="true"');
        expect(html).toContain('focusable="false"');
        expect(html).toContain("pointer-events-none");
        expect(html).toContain("select-none");
        expect(html).toContain(`data-illustration="${dataAttr}"`);
        expect(html).not.toContain("style=");
      }
    );
  });

  describe("TasbihProgressRing bounded, free, and edge cases", () => {
    it("renders bounded count=0 cleanly with opacity-0 guard and dashoffset=100", () => {
      const html = renderToString(<TasbihProgressRing count={0} target={33} />);
      expect(html).toContain('data-mode="bounded"');
      expect(html).toContain('data-count="0"');
      expect(html).toContain('data-target="33"');
      expect(html).toContain('data-progress-pct="0"');
      expect(html).toContain('stroke-dashoffset="100"');
      expect(html).toContain("opacity-0");
      expect(html).not.toContain("NaN");
      expect(html).not.toContain("Infinity");
      expect(html).not.toContain("style=");
    });

    it("renders bounded partial progress accurately without inline styles", () => {
      const html = renderToString(<TasbihProgressRing count={11} target={33} />);
      expect(html).toContain('data-mode="bounded"');
      expect(html).toContain('data-count="11"');
      expect(html).toContain('data-target="33"');
      expect(html).toContain('data-progress-pct="33"');
      expect(html).toContain("opacity-100");
      expect(html).toContain("tasbih-ring-progress");
      expect(html).not.toContain("NaN");
      expect(html).not.toContain("Infinity");
      expect(html).not.toContain("style=");
    });

    it("clamps overflow count to 100% progress and dashoffset=0", () => {
      const html = renderToString(<TasbihProgressRing count={50} target={33} />);
      expect(html).toContain('data-mode="bounded"');
      expect(html).toContain('data-progress-pct="100"');
      expect(html).toContain('stroke-dashoffset="0"');
      expect(html).not.toContain("NaN");
      expect(html).not.toContain("Infinity");
    });

    it("handles free mode (target=0) with dashed neutral ring and zero NaN/Infinity", () => {
      const html = renderToString(<TasbihProgressRing count={17} target={0} />);
      expect(html).toContain('data-mode="free"');
      expect(html).toContain('data-count="17"');
      expect(html).toContain('data-target="0"');
      expect(html).toContain('data-progress-pct="0"');
      expect(html).toContain('stroke-dasharray="4 5"');
      expect(html).not.toContain("NaN");
      expect(html).not.toContain("Infinity");
      expect(html).not.toContain("style=");
    });

    it("guards against negative and non-finite inputs", () => {
      const negHtml = renderToString(<TasbihProgressRing count={-4} target={33} />);
      expect(negHtml).toContain('data-count="0"');
      expect(negHtml).toContain('data-progress-pct="0"');

      const nanHtml = renderToString(
        <TasbihProgressRing count={Number.POSITIVE_INFINITY} target={Number.NaN} />
      );
      expect(nanHtml).toContain('data-mode="free"');
      expect(nanHtml).not.toContain("NaN");
      expect(nanHtml).not.toContain("Infinity");
    });
  });

  describe("QiblaAlignmentHalo, ModalMedallionFrame, and LunarPhasesStrip", () => {
    it("toggles aligned and unaligned visual states on QiblaAlignmentHalo", () => {
      const alignedHtml = renderToString(<QiblaAlignmentHalo aligned />);
      expect(alignedHtml).toContain('data-aligned="true"');
      expect(alignedHtml).toContain("text-emerald-500");
      expect(alignedHtml).not.toContain("style=");

      const unalignedHtml = renderToString(<QiblaAlignmentHalo aligned={false} />);
      expect(unalignedHtml).toContain('data-aligned="false"');
      expect(unalignedHtml).toContain("text-border");
      expect(unalignedHtml).not.toContain("style=");
    });

    it("renders ModalMedallionFrame octagram framing and LunarPhasesStrip 5 phase discs", () => {
      const medallionHtml = renderToString(<ModalMedallionFrame />);
      expect(medallionHtml).toContain('viewBox="0 0 220 220"');
      expect(medallionHtml).toContain("rotate(45 110 110)");

      const lunarHtml = renderToString(<LunarPhasesStrip />);
      expect(lunarHtml).toContain('viewBox="0 0 220 24"');
      expect(lunarHtml).toContain("translate(110, 12)");
    });
  });

  describe("Smoke SSR across all 8 menu views", () => {
    it("renders PrayerView with skyline, geometric grid, celestial star, progress arc, and gated pulse", () => {
      const html = renderToString(<PrayerView />);
      expect(html).toContain('data-illustration="hero-geometric-grid"');
      expect(html).toContain('data-illustration="mosque-skyline-backdrop"');
      expect(html).toContain('data-illustration="celestial-star-accent"');
      expect(html).toContain('data-illustration="prayer-progress-arc"');
      expect(html).toContain('data-illustration="quick-menu-header-accent"');
      expect(html).not.toMatch(/(?<!motion-safe:)animate-pulse/);
    });

    it("renders QuranDirectory with mushaf banner, geometric grid, and corner accents", () => {
      const html = renderToString(<QuranDirectory />);
      expect(html).toContain('data-illustration="hero-geometric-grid"');
      expect(html).toContain('data-illustration="mushaf-banner-illustration"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
    });

    it("renders SurahReader with bismillah frame, hero grid, divider rule, and corner accents", () => {
      const html = renderToString(<SurahReader surah={MOCK_SURAH} />);
      expect(html).toContain('data-illustration="hero-geometric-grid"');
      expect(html).toContain('data-illustration="bismillah-frame-ornament"');
      expect(html).toContain('data-illustration="verse-divider-rule"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
      expect(html).not.toMatch(/(?<!motion-safe:)animate-pulse/);
    });

    it("renders QiblaCompass with Kaaba accent, dial ornament, alignment halo, and zero animate-bounce", () => {
      const html = renderToString(<QiblaCompass />);
      expect(html).toContain('data-illustration="kaaba-geometric-accent"');
      expect(html).toContain('data-illustration="qibla-dial-ornament"');
      expect(html).toContain('data-illustration="qibla-alignment-halo"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
      expect(html).toContain("data-qibla-aligned=");
      expect(html).not.toContain("animate-bounce");
    });

    it("renders DoaDzikirView with dua banner, geometric grid, verse ornament, and divider rule", () => {
      const html = renderToString(<DoaDzikirView />);
      expect(html).toContain('data-illustration="hero-geometric-grid"');
      expect(html).toContain('data-illustration="dua-banner-ornament"');
      expect(html).toContain('data-illustration="verse-ornament-illustration"');
      expect(html).toContain('data-illustration="verse-divider-rule"');
    });

    it("renders NamesView with rosette backdrop and tile corner accents", () => {
      const html = renderToString(<NamesView />);
      expect(html).toContain('data-illustration="asmaul-rosette-backdrop"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
    });

    it("renders ZakatView with scales backdrop, geometric grid, header and corner accents", () => {
      const html = renderToString(<ZakatView />);
      expect(html).toContain('data-illustration="hero-geometric-grid"');
      expect(html).toContain('data-illustration="zakat-scales-backdrop"');
      expect(html).toContain('data-illustration="quick-menu-header-accent"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
    });

    it("renders CalendarView with crescent backdrop, celestial star, lunar phases strip, and event accents", () => {
      const html = renderToString(<CalendarView />);
      expect(html).toContain('data-illustration="crescent-calendar-backdrop"');
      expect(html).toContain('data-illustration="celestial-star-accent"');
      expect(html).toContain('data-illustration="lunar-phases-strip"');
      expect(html).toContain('data-illustration="quick-menu-header-accent"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
    });
  });
});
