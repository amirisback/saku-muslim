import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { HomeHeroContent } from "@/app/_components/home-hero";
import {
  MosqueSkylineBackdrop,
  CelestialStarAccent,
  HeroGeometricGrid,
  VerseOrnamentIllustration,
  VerseDividerRule,
  PrayerProgressArc,
  QuickMenuCornerAccent,
  QuickMenuHeaderAccent,
} from "@/components/shared/home-illustrations";

describe("TASK-005: Homepage Supportive Illustrations & Calm Animations", () => {
  describe("Decorative SVG Accessibility & Zero Inline Style Contract", () => {
    const decorativeCases: ReadonlyArray<{
      name: string;
      dataAttr: string;
      render: () => string;
    }> = [
      {
        name: "MosqueSkylineBackdrop",
        dataAttr: "mosque-skyline-backdrop",
        render: () => renderToString(<MosqueSkylineBackdrop />),
      },
      {
        name: "CelestialStarAccent",
        dataAttr: "celestial-star-accent",
        render: () => renderToString(<CelestialStarAccent />),
      },
      {
        name: "HeroGeometricGrid",
        dataAttr: "hero-geometric-grid",
        render: () => renderToString(<HeroGeometricGrid />),
      },
      {
        name: "VerseOrnamentIllustration",
        dataAttr: "verse-ornament-illustration",
        render: () => renderToString(<VerseOrnamentIllustration />),
      },
      {
        name: "VerseDividerRule",
        dataAttr: "verse-divider-rule",
        render: () => renderToString(<VerseDividerRule />),
      },
      {
        name: "PrayerProgressArc",
        dataAttr: "prayer-progress-arc",
        render: () => renderToString(<PrayerProgressArc completedCount={3} />),
      },
      {
        name: "QuickMenuCornerAccent",
        dataAttr: "quick-menu-corner-accent",
        render: () => renderToString(<QuickMenuCornerAccent />),
      },
      {
        name: "QuickMenuHeaderAccent",
        dataAttr: "quick-menu-header-accent",
        render: () => renderToString(<QuickMenuHeaderAccent />),
      },
    ];

    it.each(decorativeCases)(
      "$name enforces aria-hidden, focusable=false, pointer-events-none, data-illustration, and zero inline styles",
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

  describe("PrayerProgressArc step clamping & completion state", () => {
    it("clamps negative and >5 values cleanly and maps discrete step classes", () => {
      const zeroHtml = renderToString(<PrayerProgressArc completedCount={-2} />);
      expect(zeroHtml).toContain("prayer-arc-step-0");
      expect(zeroHtml).toContain('data-completed-steps="0"');

      const midHtml = renderToString(
        <PrayerProgressArc
          completedCount={3}
          completedPrayers={{ Subuh: true, Dzuhur: true, Ashar: true }}
        />
      );
      expect(midHtml).toContain("prayer-arc-step-3");
      expect(midHtml).toContain('data-completed-steps="3"');
      expect(midHtml).toContain("fill-emerald-500");

      const fullHtml = renderToString(
        <PrayerProgressArc
          completedCount={9}
          completedPrayers={{
            Subuh: true,
            Dzuhur: true,
            Ashar: true,
            Maghrib: true,
            Isya: true,
          }}
        />
      );
      expect(fullHtml).toContain("prayer-arc-step-5");
      expect(fullHtml).toContain('data-completed-steps="5"');
      expect(fullHtml).toContain("text-amber-500");
    });
  });

  describe("Mode Separation in HomeHeroContent", () => {
    it("renders regular hero illustrations and shared section artwork in Regular mode without inline styles", () => {
      const html = renderToString(<HomeHeroContent forcedQuery={null} />);

      expect(html).toContain('data-illustration="hero-ambient-halo"');
      expect(html).toContain('data-illustration="hero-geometric-grid"');
      expect(html).toContain('data-illustration="celestial-star-accent"');
      expect(html).toContain('data-illustration="mosque-skyline-backdrop"');
      expect(html).toContain('data-illustration="quick-menu-header-accent"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
      expect(html).toContain('data-illustration="verse-ornament-illustration"');
      expect(html).toContain('data-illustration="verse-divider-rule"');
      expect(html).toContain('data-illustration="prayer-progress-arc"');
      expect(html).toContain("animate-home-enter");
      expect(html).not.toContain("style=");
    });

    it("hides regular hero-only artwork in Ramadhan mode while preserving shared section illustrations", () => {
      const html = renderToString(<HomeHeroContent forcedQuery="true" />);

      expect(html).not.toContain('data-illustration="hero-ambient-halo"');
      expect(html).not.toContain('data-illustration="hero-geometric-grid"');
      expect(html).not.toContain('data-illustration="celestial-star-accent"');
      expect(html).not.toContain('data-illustration="mosque-skyline-backdrop"');

      expect(html).toContain('data-illustration="quick-menu-header-accent"');
      expect(html).toContain('data-illustration="quick-menu-corner-accent"');
      expect(html).toContain('data-illustration="verse-ornament-illustration"');
      expect(html).toContain('data-illustration="verse-divider-rule"');
      expect(html).toContain('data-illustration="prayer-progress-arc"');
    });
  });
});
