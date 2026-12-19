import { describe, it, expect } from "vitest";
import { renderToString } from "react-dom/server";
import { Header } from "@/components/shared/header";
import { ThemeSwitcher } from "@/app/_components/theme-switcher";

describe("TASK-004: Header & ThemeSwitcher Polish Contracts", () => {
  it("renders 5 primary inline links, Lainnya disclosure button, and removes redundant Waktu Sholat CTA", () => {
    const html = renderToString(<Header isRamadhan={false} />);

    expect(html).toContain("Saku Muslim");
    expect(html).toContain("Islamic Companion");
    expect(html).toContain("Beranda");
    expect(html).toContain("Jadwal Sholat");
    expect(html).toContain("Al-Qur&#x27;an");
    expect(html).toContain("Arah Kiblat");
    expect(html).toContain("Doa &amp; Dzikir");
    expect(html).toContain("Lainnya");

    // Modern Web Guidance disclosure attributes (no role="menu" or aria-haspopup="menu")
    expect(html).toContain('aria-controls="header-more-menu"');
    expect(html).toContain('aria-expanded="false"');
    expect(html).not.toContain('role="menu"');
    expect(html).not.toContain('role="menuitem"');
    expect(html).not.toContain('aria-haspopup="menu"');

    // Redundant CTA removed
    expect(html).not.toContain("Waktu Sholat");

    // Brand lockup & single-row anti-wrap tokens
    expect(html).toContain("shrink-0");
    expect(html).toContain("whitespace-nowrap");
    expect(html).toContain("text-emerald-700");

    // Mobile burger disclosure attributes
    expect(html).toContain('aria-controls="mobile-nav-drawer"');
    expect(html).toContain("h-11 w-11");
  });

  it("preserves conditional Ramadhan 1448 H badge only when isRamadhan is true", () => {
    const regularHtml = renderToString(<Header isRamadhan={false} />);
    const ramadhanHtml = renderToString(<Header isRamadhan={true} />);

    expect(regularHtml).not.toContain("Ramadhan 1448 H");
    expect(ramadhanHtml).toContain("Ramadhan 1448 H");
  });

  it("renders exact CLS-locked SSR skeletons for ThemeSwitcher without emojis", () => {
    const desktopHtml = renderToString(<ThemeSwitcher variant="desktop" />);
    const mobileHtml = renderToString(<ThemeSwitcher variant="mobile" />);

    expect(desktopHtml).toContain("h-9 w-[98px]");
    expect(mobileHtml).toContain("Tema Tampilan");
    expect(mobileHtml).toContain("h-[54px] w-full");

    expect(desktopHtml).not.toMatch(/☀️|🌙|💻/);
    expect(mobileHtml).not.toMatch(/☀️|🌙|💻/);
  });
});
