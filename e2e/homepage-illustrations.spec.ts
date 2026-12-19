import fs from "node:fs";
import path from "node:path";
import { test, expect, type Page } from "@playwright/test";

const PROOF_DIR = path.resolve(
  process.cwd(),
  "workflow/TASK-005-homepage-illustrations-animations/proof"
);

test.beforeAll(() => {
  fs.mkdirSync(PROOF_DIR, { recursive: true });
});

async function waitForHomeEnterSettled(page: Page): Promise<void> {
  await expect
    .poll(
      async () => {
        return page.evaluate(() => {
          const els = Array.from(document.querySelectorAll<HTMLElement>(".animate-home-enter"));
          if (els.length === 0) return false;
          return els.every((el) => parseFloat(getComputedStyle(el).opacity) >= 0.99);
        });
      },
      { timeout: 3000 }
    )
    .toBe(true);
}

async function setDesktopTheme(page: Page, mode: "light" | "dark"): Promise<void> {
  const header = page.locator("header").first();
  const themeGroup = header.getByRole("group", { name: "Pilih Tema" });
  const targetLabel = mode === "dark" ? "Gelap" : "Terang";
  const btn = themeGroup.getByRole("button", { name: targetLabel });
  await expect(btn).toBeVisible();
  await btn.click();
  if (mode === "dark") {
    await expect(page.locator("html")).toHaveClass(/dark/);
  } else {
    await expect(page.locator("html")).not.toHaveClass(/dark/);
  }
}

test.describe("TASK-005: Homepage Supportive Illustrations & Calm Animations E2E", () => {
  test("AC-01: Regular homepage renders all bespoke SVG illustrations with a11y attributes, zero inline styles, and Light/Dark visual proof", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
    await page.goto("/", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForHomeEnterSettled(page);

    // Assert every required illustration is rendered with expected counts
    await expect(page.locator('[data-illustration="hero-ambient-halo"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="mosque-skyline-backdrop"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="celestial-star-accent"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-header-accent"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(7);
    await expect(
      page.locator('svg[data-illustration="verse-ornament-illustration"]')
    ).toHaveCount(2);
    await expect(page.locator('svg[data-illustration="verse-divider-rule"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="prayer-progress-arc"]')).toHaveCount(1);

    // Verify accessibility & zero-inline-style contract across all [data-illustration] nodes
    const illustrationAudit = await page.evaluate(() => {
      const nodes = Array.from(document.querySelectorAll<Element>("[data-illustration]"));
      return nodes.map((el) => ({
        tag: el.tagName.toLowerCase(),
        name: el.getAttribute("data-illustration"),
        ariaHidden: el.getAttribute("aria-hidden"),
        focusable: el.getAttribute("focusable"),
        hasInlineStyle: el.hasAttribute("style"),
        hasDescendantInlineStyle: el.querySelector("[style]") !== null,
        className: el.getAttribute("class") ?? "",
      }));
    });

    expect(illustrationAudit.length).toBe(16);
    for (const item of illustrationAudit) {
      expect(item.ariaHidden).toBe("true");
      expect(item.hasInlineStyle).toBe(false);
      expect(item.hasDescendantInlineStyle).toBe(false);
      expect(item.className).toContain("pointer-events-none");
      expect(item.className).toContain("select-none");
      if (item.tag === "svg") {
        expect(item.focusable).toBe("false");
      }
    }

    // Capture Light mode full-page proof
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_ac01_desktop_light_regular.png"),
      fullPage: true,
    });

    // Switch to Dark mode and capture full-page proof
    await setDesktopTheme(page, "dark");
    await page.waitForTimeout(250);
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_ac01_desktop_dark_regular.png"),
      fullPage: true,
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("AC-02: PrayerProgressArc dynamically advances step classes (0..5), animates calmly, and persists in localStorage", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
    await page.goto("/", { waitUntil: "networkidle" });

    // Reset localStorage for deterministic initial 0/5 state
    await page.evaluate(() => {
      for (const key of Object.keys(localStorage)) {
        if (key.startsWith("prayer_tracker_")) localStorage.removeItem(key);
      }
    });
    await page.reload({ waitUntil: "networkidle" });
    await waitForHomeEnterSettled(page);

    // Verify ambient animations are active under no-preference
    const ambientStates = await page.evaluate(() => {
      const celestial = document.querySelector<HTMLElement>(
        '[data-illustration="celestial-star-accent"]'
      );
      const halo = document.querySelector<HTMLElement>('[data-illustration="hero-ambient-halo"]');
      return {
        celestialAnim: celestial ? getComputedStyle(celestial).animationName : "missing",
        haloAnim: halo ? getComputedStyle(halo).animationName : "missing",
      };
    });
    expect(ambientStates.celestialAnim).toBe("celestial-drift");
    expect(ambientStates.haloAnim).toBe("gentle-breathe");

    const arc = page.locator('svg[data-illustration="prayer-progress-arc"]');
    const arcProgressPath = arc.locator("path.prayer-arc-progress");
    const checkboxes = page.locator("button[role='checkbox']");
    await expect(checkboxes).toHaveCount(5);

    // Initial state: step 0
    await expect(arc).toHaveAttribute("data-completed-steps", "0");
    await expect(arcProgressPath).toHaveClass(/prayer-arc-step-0/);
    await expect(page.getByText("0/5 Selesai")).toBeVisible();

    // Toggle all 5 prayers sequentially and verify step 1..5
    for (let step = 1; step <= 5; step++) {
      const cb = checkboxes.nth(step - 1);
      await cb.click();
      await expect(cb).toHaveAttribute("aria-checked", "true");
      await expect(arc).toHaveAttribute("data-completed-steps", String(step));
      await expect(arcProgressPath).toHaveClass(new RegExp(`prayer-arc-step-${step}`));
      await expect(page.getByText(`${step}/5 Selesai`)).toBeVisible();
    }

    // Verify localStorage persistence across reload
    const storedEntry = await page.evaluate(() => {
      const key = Object.keys(localStorage).find((k) => k.startsWith("prayer_tracker_"));
      return key ? localStorage.getItem(key) : null;
    });
    expect(storedEntry).not.toBeNull();
    const parsed = JSON.parse(storedEntry ?? "{}") as Record<string, boolean>;
    expect(parsed).toEqual({
      Subuh: true,
      Dzuhur: true,
      Ashar: true,
      Maghrib: true,
      Isya: true,
    });

    await page.reload({ waitUntil: "networkidle" });
    await expect(arc).toHaveAttribute("data-completed-steps", "5");
    await expect(arcProgressPath).toHaveClass(/prayer-arc-step-5/);
    await expect(page.getByText("5/5 Selesai")).toBeVisible();
  });

  test("AC-03: Reduced-motion disables entrance & ambient animations with immediate full visibility (Regular & Ramadhan)", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });

    for (const url of ["/", "/?ramadhan=true"]) {
      await page.goto(url, { waitUntil: "domcontentloaded" });
      await expect(page.getByText(/Hitung Mundur/i).first()).toBeVisible();

      const motionAudit = await page.evaluate(() => {
        const enterEls = Array.from(document.querySelectorAll<HTMLElement>(".animate-home-enter"));
        const enterResults = enterEls.map((el) => {
          const style = getComputedStyle(el);
          return {
            opacity: style.opacity,
            animationName: style.animationName,
            transform: style.transform,
          };
        });

        const ambientSelectors = [
          ".animate-celestial-drift",
          ".animate-gentle-breathe",
          ".animate-subtle-float",
          ".animate-pulse-glow",
        ];
        const ambientResults = ambientSelectors.flatMap((selector) =>
          Array.from(document.querySelectorAll<HTMLElement>(selector)).map((el) => ({
            selector,
            animationName: getComputedStyle(el).animationName,
          }))
        );

        const arcProgress = document.querySelector<SVGPathElement>(".prayer-arc-progress");
        const arcTransitionDuration = arcProgress
          ? getComputedStyle(arcProgress).transitionDuration
          : "missing";

        return { enterResults, ambientResults, arcTransitionDuration };
      });

      expect(motionAudit.enterResults.length).toBeGreaterThanOrEqual(3);
      for (const item of motionAudit.enterResults) {
        expect(item.opacity).toBe("1");
        expect(item.animationName).toBe("none");
      }

      for (const ambient of motionAudit.ambientResults) {
        expect(ambient.animationName).toBe("none");
      }

      expect(motionAudit.arcTransitionDuration).toBe("0s");
    }
  });

  test("AC-04: Regular vs Ramadhan visual mode separation, zero string leakage, and Ramadhan visual proof", async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });

    // 1. Regular mode: verify required regular strings & zero Ramadhan string leakage
    await page.goto("/", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForHomeEnterSettled(page);

    const regularText = (await page.locator("main").textContent()) ?? "";
    const requiredRegularStrings = [
      "Waktu Sholat Fardhu Berikutnya",
      "Jadwal Sholat & Ibadah Harian Presisi",
      "QS. An-Nisa: 103",
      "Menu Utama Ibadah",
      "7 Fitur Lengkap",
      "Ayat Hari Ini",
      "Pelacak Sholat Fardhu Hari Ini",
    ];
    for (const expectedStr of requiredRegularStrings) {
      expect(regularText).toContain(expectedStr);
    }

    const forbiddenInRegular = [
      "Marhaban Ya Ramadhan 1448 H",
      "Bulan Penuh Ampunan",
      "Fokus Menuju Imsak",
      "Fokus Buka Puasa",
      "Doa Pilihan Ramadhan",
      "Mutaba'ah Yaumiyah",
    ];
    for (const forbiddenStr of forbiddenInRegular) {
      expect(regularText).not.toContain(forbiddenStr);
    }

    // 2. Ramadhan mode (?ramadhan=true): Ramadhan ornaments rendered, Regular-only hero SVGs absent
    await page.goto("/?ramadhan=true", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForHomeEnterSettled(page);

    const ramadhanText = (await page.locator("main").textContent()) ?? "";
    expect(ramadhanText).toContain("Marhaban Ya Ramadhan 1448 H");
    expect(ramadhanText).toContain("Bulan Penuh Ampunan");
    expect(ramadhanText).toContain("Jadwal Imsakiyah & Waktu Sholat Presisi");
    expect(ramadhanText).toContain("Doa Pilihan Ramadhan");
    expect(ramadhanText).toContain("Mutaba'ah Yaumiyah");

    // Regular-only hero illustrations MUST NOT render in Ramadhan mode
    await expect(page.locator('[data-illustration="hero-ambient-halo"]')).toHaveCount(0);
    await expect(page.locator('svg[data-illustration="mosque-skyline-backdrop"]')).toHaveCount(0);
    await expect(page.locator('svg[data-illustration="celestial-star-accent"]')).toHaveCount(0);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(0);

    // Shared section illustrations MUST remain rendered
    await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(7);
    await expect(
      page.locator('svg[data-illustration="verse-ornament-illustration"]')
    ).toHaveCount(2);
    await expect(page.locator('svg[data-illustration="verse-divider-rule"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="prayer-progress-arc"]')).toHaveCount(1);

    // Capture Ramadhan desktop proof
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_ac04_desktop_ramadhan.png"),
      fullPage: true,
    });
  });

  test("AC-05: Zero horizontal overflow across 390/768/1280/1440, >=44px touch targets, zero console/page errors, and mobile visual proof", async ({
    page,
  }) => {
    const consoleErrors: string[] = [];
    const pageErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    page.on("pageerror", (err) => pageErrors.push(err.message));

    const viewports = [
      { width: 390, height: 844, name: "mobile-390" },
      { width: 768, height: 1024, name: "tablet-768" },
      { width: 1280, height: 900, name: "desktop-1280" },
      { width: 1440, height: 900, name: "desktop-1440" },
    ];

    const touchTargetViolations: string[] = [];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
      await page.goto("/", { waitUntil: "networkidle" });
      await waitForHomeEnterSettled(page);

      const overflow = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
        bodyScrollWidth: document.body.scrollWidth,
      }));
      expect(
        overflow.scrollWidth,
        `Horizontal overflow detected on ${vp.name}`
      ).toBeLessThanOrEqual(overflow.clientWidth);

      if (vp.width === 390) {
        // Capture Mobile 390px Light mode full-page proof before collecting touch target results
        await page.screenshot({
          path: path.join(PROOF_DIR, "proof_ac05_mobile_390px_regular.png"),
          fullPage: true,
        });

        // Verify touch targets >= 44px on mobile regular mode (collect all violations in one pass)
        const touchAudit = await page.evaluate(() => {
          const results: { label: string; width: number; height: number }[] = [];
          const citySelect = document.querySelector<HTMLSelectElement>(
            'select[aria-label="Pilih Kota untuk Jadwal Hisab"]'
          );
          if (citySelect) {
            const r = citySelect.getBoundingClientRect();
            results.push({ label: "city-select", width: r.width, height: r.height });
          }

          const adzanBtn = document.querySelector<HTMLButtonElement>(
            'button[aria-label^="Dengarkan Kumandang Adzan"]'
          );
          if (adzanBtn) {
            const r = adzanBtn.getBoundingClientRect();
            results.push({ label: "adzan-cta", width: r.width, height: r.height });
          }

          const audioBtn = Array.from(document.querySelectorAll<HTMLButtonElement>("button")).find(
            (b) => b.textContent?.includes("Dengarkan Ayat")
          );
          if (audioBtn) {
            const r = audioBtn.getBoundingClientRect();
            results.push({ label: "verse-audio-btn", width: r.width, height: r.height });
          }

          const quickLinks = Array.from(
            document.querySelectorAll<HTMLAnchorElement>(
              'main a[href="/jadwal-sholat"], main a[href="/quran"], main a[href="/kiblat"], main a[href="/doa-dzikir"], main a[href="/asmaul-husna"], main a[href="/zakat"], main a[href="/kalender-hijriah"]'
            )
          );
          for (const link of quickLinks) {
            const r = link.getBoundingClientRect();
            results.push({
              label: `link:${link.getAttribute("href")}`,
              width: r.width,
              height: r.height,
            });
          }

          const checkboxes = Array.from(
            document.querySelectorAll<HTMLButtonElement>('button[role="checkbox"]')
          );
          for (const cb of checkboxes) {
            const r = cb.getBoundingClientRect();
            results.push({
              label: cb.getAttribute("aria-label") ?? "checkbox",
              width: r.width,
              height: r.height,
            });
          }

          return results;
        });

        for (const item of touchAudit) {
          if (item.height < 44 || item.width < 44) {
            touchTargetViolations.push(
              `${item.label}: ${Math.round(item.width)}x${Math.round(item.height)}px (expected >=44x44px)`
            );
          }
        }
      }
    }

    expect(
      touchTargetViolations,
      `Touch target violations (<44px): ${touchTargetViolations.join("; ")}`
    ).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
