import fs from "node:fs";
import path from "node:path";
import { test, expect } from "@playwright/test";

const PROOF_DIR = path.resolve(
  process.cwd(),
  "workflow/TASK-004-header-ui-polish/proof"
);

test.beforeAll(() => {
  fs.mkdirSync(PROOF_DIR, { recursive: true });
});

test.describe("TASK-004: Header Navigation & Theme Switcher UI Polish E2E", () => {
  test("AC-01 & AC-03: Desktop header stays single-row, zero-wrap, zero-overflow across 1024/1280/1440 (regular & Ramadhan)", async ({
    page,
  }) => {
    const viewports = [
      { width: 1024, height: 720 },
      { width: 1280, height: 720 },
      { width: 1440, height: 720 },
    ];
    const routes = [
      { url: "/", isRamadhan: false },
      { url: "/?ramadhan=true", isRamadhan: true },
    ];

    for (const vp of viewports) {
      await page.setViewportSize(vp);

      for (const route of routes) {
        await page.goto(route.url, { waitUntil: "networkidle" });

        const header = page.locator("header").first();
        await expect(header).toBeVisible();

        // Wait for ThemeSwitcher hydration to complete (3 buttons rendered)
        await expect(
          header.getByRole("button", { name: /Gelap/i })
        ).toBeVisible();

        // Capture tightest desktop viewport with Ramadhan badge
        if (vp.width === 1024 && route.isRamadhan) {
          await page.screenshot({
            path: path.join(PROOF_DIR, "proof_desktop_1024_ramadhan.png"),
          });
        }

        const metrics = await page.evaluate((expectRamadhan: boolean) => {
          const headerEl = document.querySelector("header");
          if (!headerEl) throw new Error("Header not found");

          const headerRect = headerEl.getBoundingClientRect();
          const innerEl = headerEl.firstElementChild as HTMLElement | null;
          if (!innerEl) throw new Error("Header inner container not found");

          const innerRect = innerEl.getBoundingClientRect();

          // Brand spans
          const brandLink = headerEl.querySelector<HTMLAnchorElement>('a[href="/"]');
          const brandSpans = brandLink
            ? Array.from(brandLink.querySelectorAll("span"))
            : [];
          const brandMetrics = brandSpans.map((span) => {
            const range = document.createRange();
            range.selectNodeContents(span);
            const rects = Array.from(range.getClientRects());
            const box = span.getBoundingClientRect();
            return {
              text: span.textContent?.trim() ?? "",
              lineCount: rects.length,
              height: box.height,
              top: box.top,
              bottom: box.bottom,
            };
          });

          // Primary nav links + Lainnya button
          const navEl = headerEl.querySelector('nav[aria-label="Navigasi Utama"]');
          const navLinks = navEl
            ? Array.from(navEl.querySelectorAll<HTMLAnchorElement>(":scope > a"))
            : [];
          const navLinkMetrics = navLinks.map((a) => {
            const range = document.createRange();
            range.selectNodeContents(a);
            const rects = Array.from(range.getClientRects());
            const box = a.getBoundingClientRect();
            return {
              text: a.textContent?.trim() ?? "",
              href: a.getAttribute("href") ?? "",
              lineCount: rects.length,
              height: box.height,
              right: box.right,
            };
          });

          const moreBtn = navEl?.querySelector<HTMLButtonElement>(
            'button[aria-controls="header-more-menu"]'
          );
          const moreBtnBox = moreBtn ? moreBtn.getBoundingClientRect() : null;
          const moreLabelSpan = moreBtn?.querySelector("span");
          let moreLineCount = 0;
          if (moreLabelSpan) {
            const range = document.createRange();
            range.selectNodeContents(moreLabelSpan);
            moreLineCount = range.getClientRects().length;
          }

          // Ramadhan badge check
          const headerText = headerEl.textContent ?? "";
          const hasRamadhanText = headerText.includes("Ramadhan 1448 H");
          let ramadhanBadgeHeight = 0;
          if (expectRamadhan) {
            const spans = Array.from(headerEl.querySelectorAll("span"));
            const badgeSpan = spans.find(
              (s) => s.textContent?.trim() === "Ramadhan 1448 H"
            );
            ramadhanBadgeHeight = badgeSpan
              ? badgeSpan.getBoundingClientRect().height
              : -1;
          }

          return {
            headerHeight: headerRect.height,
            headerTop: headerRect.top,
            headerBottom: headerRect.bottom,
            innerScrollWidth: innerEl.scrollWidth,
            innerClientWidth: innerEl.clientWidth,
            innerRight: innerRect.right,
            hasWaktuSholat: headerText.includes("Waktu Sholat"),
            hasEmoji: /☀️|🌙|💻/.test(headerText),
            hasRamadhanText,
            ramadhanBadgeHeight,
            brandMetrics,
            navLinkMetrics,
            moreBtnHeight: moreBtnBox?.height ?? 0,
            moreLineCount,
          };
        }, route.isRamadhan);

        // Header height ~64-65px
        expect(metrics.headerHeight).toBeGreaterThanOrEqual(63);
        expect(metrics.headerHeight).toBeLessThanOrEqual(66);

        // Zero horizontal overflow
        expect(metrics.innerScrollWidth).toBeLessThanOrEqual(
          metrics.innerClientWidth
        );

        // Zero redundant CTA & zero raw emojis
        expect(metrics.hasWaktuSholat).toBe(false);
        expect(metrics.hasEmoji).toBe(false);

        // Ramadhan conditional text
        expect(metrics.hasRamadhanText).toBe(route.isRamadhan);
        if (route.isRamadhan) {
          expect(metrics.ramadhanBadgeHeight).toBeGreaterThan(0);
          expect(metrics.ramadhanBadgeHeight).toBeLessThanOrEqual(24);
        }

        // Brand title & subtitle single-line and unclipped inside header
        expect(metrics.brandMetrics.length).toBe(2);
        for (const bm of metrics.brandMetrics) {
          expect(bm.lineCount).toBe(1);
          expect(bm.height).toBeLessThanOrEqual(24);
          expect(bm.top).toBeGreaterThanOrEqual(metrics.headerTop);
          expect(bm.bottom).toBeLessThanOrEqual(metrics.headerBottom);
        }

        // Exactly 5 primary inline links, all single-line
        expect(metrics.navLinkMetrics.map((l) => l.text)).toEqual([
          "Beranda",
          "Jadwal Sholat",
          "Al-Qur'an",
          "Arah Kiblat",
          "Doa & Dzikir",
        ]);
        for (const lm of metrics.navLinkMetrics) {
          expect(lm.lineCount).toBe(1);
          expect(lm.height).toBeLessThanOrEqual(40);
          expect(lm.right).toBeLessThanOrEqual(metrics.innerRight + 1);
        }

        // Lainnya trigger single-line
        expect(metrics.moreLineCount).toBe(1);
        expect(metrics.moreBtnHeight).toBeGreaterThan(24);
        expect(metrics.moreBtnHeight).toBeLessThanOrEqual(40);
      }
    }
  });

  test("AC-04: Desktop SVG ThemeSwitcher toggles Light/Dark cleanly and captures visual proof", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/", { waitUntil: "networkidle" });

    const header = page.locator("header").first();
    const themeGroup = header.getByRole("group", { name: "Pilih Tema" });
    await expect(themeGroup).toBeVisible();

    const lightBtn = themeGroup.getByRole("button", { name: "Terang" });
    const darkBtn = themeGroup.getByRole("button", { name: "Gelap" });
    const systemBtn = themeGroup.getByRole("button", { name: "Sistem" });

    await expect(lightBtn).toBeVisible();
    await expect(darkBtn).toBeVisible();
    await expect(systemBtn).toBeVisible();

    // Compact pill geometry & crisp SVG icons (zero emojis)
    const pillBox = await themeGroup.boundingBox();
    expect(pillBox).not.toBeNull();
    if (pillBox) {
      expect(pillBox.width).toBeLessThanOrEqual(102);
      expect(pillBox.height).toBeLessThanOrEqual(38);
    }

    await expect(lightBtn.locator("svg")).toHaveCount(1);
    await expect(darkBtn.locator("svg")).toHaveCount(1);
    await expect(systemBtn.locator("svg")).toHaveCount(1);

    // Light mode proof
    await lightBtn.click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
    await expect(lightBtn).toHaveAttribute("aria-pressed", "true");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_desktop_1280_light.png"),
    });

    // Dark mode proof
    await darkBtn.click();
    await expect(page.locator("html")).toHaveClass(/dark/);
    await expect(darkBtn).toHaveAttribute("aria-pressed", "true");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_desktop_1280_dark.png"),
    });

    // Restore light mode
    await lightBtn.click();
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  });

  test("AC-02: Desktop Lainnya disclosure dropdown semantics, Escape/outside-click dismiss, and /zakat active state", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 720 });
    await page.goto("/", { waitUntil: "networkidle" });

    const moreTrigger = page
      .locator("header")
      .getByRole("button", { name: /Lainnya/i });
    await expect(moreTrigger).toBeVisible();
    await expect(moreTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(moreTrigger).toHaveAttribute(
      "aria-controls",
      "header-more-menu"
    );

    // Modern Web Guidance: NO role="menu" or aria-haspopup="menu" on nav disclosure
    expect(await moreTrigger.getAttribute("aria-haspopup")).toBeNull();

    // Open via click
    await moreTrigger.click();
    await expect(moreTrigger).toHaveAttribute("aria-expanded", "true");

    const dropdown = page.locator("#header-more-menu");
    await expect(dropdown).toBeVisible();
    expect(await dropdown.getAttribute("role")).toBeNull();
    await expect(dropdown.locator('[role="menuitem"]')).toHaveCount(0);

    await expect(
      dropdown.getByRole("link", { name: /Asmaul Husna/i })
    ).toBeVisible();
    await expect(
      dropdown.getByRole("link", { name: /Kalkulator Zakat/i })
    ).toBeVisible();
    await expect(
      dropdown.getByRole("link", { name: /Kalender Hijriah/i })
    ).toBeVisible();

    // Escape closes dropdown & restores focus to trigger
    await page.keyboard.press("Escape");
    await expect(dropdown).toBeHidden();
    await expect(moreTrigger).toHaveAttribute("aria-expanded", "false");
    await expect(moreTrigger).toBeFocused();

    // Reopen & dismiss via outside click
    await moreTrigger.click();
    await expect(dropdown).toBeVisible();
    await page.mouse.click(20, 300);
    await expect(dropdown).toBeHidden();

    // Navigate to /zakat and verify active state on Lainnya trigger + active row
    await page.goto("/zakat", { waitUntil: "networkidle" });
    await expect(moreTrigger).toHaveAttribute("data-active", "true");

    await moreTrigger.click();
    await expect(dropdown).toBeVisible();
    const zakatLink = dropdown.getByRole("link", { name: /Kalkulator Zakat/i });
    await expect(zakatLink).toHaveAttribute("aria-current", "page");

    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_desktop_dropdown_open.png"),
    });
  });

  test("AC-05: Mobile drawer navigation, 44px touch targets, SVG ThemeSwitcher, and Escape dismissal", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto("/", { waitUntil: "networkidle" });

    const burgerBtn = page.getByRole("button", { name: "Buka Menu" });
    await expect(burgerBtn).toBeVisible();
    await expect(burgerBtn).toHaveAttribute("aria-expanded", "false");
    await expect(burgerBtn).toHaveAttribute(
      "aria-controls",
      "mobile-nav-drawer"
    );

    const burgerBox = await burgerBtn.boundingBox();
    expect(burgerBox).not.toBeNull();
    if (burgerBox) {
      expect(burgerBox.width).toBeGreaterThanOrEqual(44);
      expect(burgerBox.height).toBeGreaterThanOrEqual(44);
    }

    await burgerBtn.click();
    await expect(
      page.getByRole("button", { name: "Tutup Menu" })
    ).toHaveAttribute("aria-expanded", "true");

    const drawer = page.locator("#mobile-nav-drawer");
    await expect(drawer).toBeVisible();

    // Verify all 8 navigation items exist in drawer
    const expectedLinks = [
      "Beranda",
      "Jadwal Sholat",
      "Al-Qur'an",
      "Arah Kiblat",
      "Doa & Dzikir",
      "Asmaul Husna",
      "Kalkulator Zakat",
      "Kalender Hijriah",
    ];
    for (const label of expectedLinks) {
      const link = drawer.getByRole("link", { name: new RegExp(label, "i") });
      await expect(link).toBeVisible();
      const box = await link.boundingBox();
      expect(box).not.toBeNull();
      if (box) {
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
    }

    // Verify mobile ThemeSwitcher buttons >= 44px with SVG icons and zero emojis
    const mobileThemeGroup = drawer.getByRole("group", { name: "Pilih Tema" });
    await expect(mobileThemeGroup).toBeVisible();
    for (const label of ["Terang", "Gelap", "Sistem"]) {
      const btn = mobileThemeGroup.getByRole("button", { name: label });
      await expect(btn).toBeVisible();
      await expect(btn.locator("svg")).toHaveCount(1);
      const box = await btn.boundingBox();
      expect(box).not.toBeNull();
      if (box) {
        expect(box.height).toBeGreaterThanOrEqual(44);
      }
    }

    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_mobile_375_drawer.png"),
    });

    // Escape closes drawer and restores focus to burger button
    await page.keyboard.press("Escape");
    await expect(drawer).toBeHidden();
    await expect(burgerBtn).toHaveAttribute("aria-expanded", "false");
    await expect(burgerBtn).toBeFocused();
  });
});
