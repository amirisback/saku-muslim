import fs from "node:fs";
import path from "node:path";
import { test, expect, type Page } from "@playwright/test";

const PROOF_DIR = path.resolve(
  process.cwd(),
  "workflow/TASK-006-all-menu-illustrations-animations/proof"
);

test.beforeAll(() => {
  fs.mkdirSync(PROOF_DIR, { recursive: true });
});

async function waitForEnterSettled(page: Page): Promise<void> {
  await expect
    .poll(
      async () => {
        return page.evaluate(() => {
          const els = Array.from(document.querySelectorAll<HTMLElement>(".animate-home-enter"));
          if (els.length === 0) return true;
          return els.every((el) => parseFloat(getComputedStyle(el).opacity) >= 0.99);
        });
      },
      { timeout: 4000 }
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
  await page.waitForTimeout(150);
}

interface IllustrationAuditItem {
  tag: string;
  name: string | null;
  ariaHidden: string | null;
  focusable: string | null;
  hasInlineStyle: boolean;
  hasDescendantInlineStyle: boolean;
  className: string;
}

async function auditIllustrations(page: Page, routeLabel: string): Promise<IllustrationAuditItem[]> {
  const items = await page.evaluate(() => {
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

  expect(items.length, `Expected at least 1 [data-illustration] on ${routeLabel}`).toBeGreaterThanOrEqual(1);
  for (const item of items) {
    expect(item.name, `Missing data-illustration value on ${routeLabel}`).toMatch(/^[a-z0-9-]+$/);
    expect(item.ariaHidden, `${routeLabel} -> ${item.name} aria-hidden`).toBe("true");
    expect(item.hasInlineStyle, `${routeLabel} -> ${item.name} inline style`).toBe(false);
    expect(
      item.hasDescendantInlineStyle,
      `${routeLabel} -> ${item.name} descendant inline style`
    ).toBe(false);
    expect(item.className, `${routeLabel} -> ${item.name} pointer-events-none`).toContain(
      "pointer-events-none"
    );
    expect(item.className, `${routeLabel} -> ${item.name} select-none`).toContain("select-none");
    if (item.tag === "svg") {
      expect(item.focusable, `${routeLabel} -> ${item.name} focusable`).toBe("false");
    }
  }
  return items;
}

function trackErrors(page: Page): { consoleErrors: string[]; pageErrors: string[] } {
  const consoleErrors: string[] = [];
  const pageErrors: string[] = [];
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(`[${page.url()}] ${msg.text()}`);
  });
  page.on("pageerror", (err) => pageErrors.push(`[${page.url()}] ${err.message}`));
  return { consoleErrors, pageErrors };
}

test.describe("TASK-006: All-Menu Supportive Illustrations & Calm Animations E2E", () => {
  test("AC-01 & AC-02 & AC-05: All 7 menu routes + Quran 1/2/9 render bespoke SVGs with a11y, zero inline styles, and Light/Dark visual proofs", async ({
    page,
  }) => {
    test.setTimeout(90000);
    const { consoleErrors, pageErrors } = trackErrors(page);

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });

    // 1. /jadwal-sholat
    await page.goto("/jadwal-sholat", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith("prayer_tracker_")) localStorage.removeItem(k);
      }
    });
    await page.reload({ waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="mosque-skyline-backdrop"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="celestial-star-accent"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="prayer-progress-arc"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-header-accent"]')).toHaveCount(2);
    await auditIllustrations(page, "/jadwal-sholat");
    // Toggle 3 prayers for realistic progress arc screenshot
    await page.getByRole("button", { name: /Subuh/i }).click();
    await page.getByRole("button", { name: /Dzuhur/i }).click();
    await page.getByRole("button", { name: /Ashar/i }).click();
    await expect(page.locator('svg[data-illustration="prayer-progress-arc"]')).toHaveAttribute(
      "data-completed-steps",
      "3"
    );
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_jadwal_sholat_desktop_light.png"),
      fullPage: false,
    });
    await setDesktopTheme(page, "dark");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_jadwal_sholat_desktop_dark.png"),
      fullPage: false,
    });

    // 2. /quran
    await page.goto("/quran", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="mushaf-banner-illustration"]')).toHaveCount(1);
    expect(
      await page.locator('svg[data-illustration="quick-menu-corner-accent"]').count()
    ).toBeGreaterThanOrEqual(114);
    await auditIllustrations(page, "/quran");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_quran_desktop_light.png"),
      fullPage: false,
    });

    // 3. /quran/1 (Al-Fatihah — no separate Bismillah block)
    await page.goto("/quran/1", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "dark");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(2);
    await expect(page.locator('svg[data-illustration="bismillah-frame-ornament"]')).toHaveCount(0);
    expect(
      await page.locator('svg[data-illustration="verse-divider-rule"]').count()
    ).toBeGreaterThanOrEqual(7);
    await auditIllustrations(page, "/quran/1");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_quran_reader_desktop_dark.png"),
      fullPage: false,
    });

    // 3b. /quran/2 (Al-Baqarah — framed Bismillah ornament block)
    await page.goto("/quran/2", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="bismillah-frame-ornament"]')).toHaveCount(2);
    await auditIllustrations(page, "/quran/2");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_quran_reader_desktop_light.png"),
      fullPage: false,
    });

    // 3c. /quran/9 (At-Taubah — NO Bismillah ornament block)
    await page.goto("/quran/9", { waitUntil: "networkidle" });
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(2);
    await expect(page.locator('svg[data-illustration="bismillah-frame-ornament"]')).toHaveCount(0);
    await auditIllustrations(page, "/quran/9");

    // 4. /kiblat
    await page.goto("/kiblat", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="kaaba-geometric-accent"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="qibla-alignment-halo"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="qibla-dial-ornament"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(2);
    await auditIllustrations(page, "/kiblat");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_kiblat_desktop_light.png"),
      fullPage: true,
    });

    // 5. /doa-dzikir (Doa tab + Tasbih tab)
    await page.goto("/doa-dzikir", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="dua-banner-ornament"]')).toHaveCount(1);
    expect(
      await page.locator('svg[data-illustration="verse-ornament-illustration"]').count()
    ).toBeGreaterThanOrEqual(1);
    await auditIllustrations(page, "/doa-dzikir?tab=doa");

    // Switch to Tasbih tab & seed 11 taps for clear mid-progress screenshot
    await page.evaluate(() => localStorage.setItem("tasbih_count", "11"));
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
    await expect(page.locator('svg[data-illustration="tasbih-progress-ring"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="tasbih-progress-ring"]')).toHaveAttribute(
      "data-count",
      "11"
    );
    await auditIllustrations(page, "/doa-dzikir?tab=tasbih");
    await page.waitForTimeout(300);
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_doa_tasbih_desktop_light.png"),
      fullPage: true,
    });

    // 6. /asmaul-husna (grid + detail modal)
    await page.goto("/asmaul-husna", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "dark");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="asmaul-rosette-backdrop"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(99);
    await auditIllustrations(page, "/asmaul-husna");
    await page.getByRole("button", { name: /Ar-Rahman/i }).click();
    await expect(page.getByRole("dialog")).toBeVisible();
    await expect(
      page.locator('[role="dialog"] svg[data-illustration="modal-medallion-frame"]')
    ).toHaveCount(1);
    await expect(
      page.locator('[role="dialog"] svg[data-illustration="verse-divider-rule"]')
    ).toHaveCount(1);
    await auditIllustrations(page, "/asmaul-husna#modal");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_asmaul_husna_modal_desktop_dark.png"),
      fullPage: false,
    });
    await page.getByRole("button", { name: "Tutup Dialog Detail Asmaul Husna" }).click();
    await expect(page.getByRole("dialog")).toHaveCount(0);

    // 7. /zakat
    await page.goto("/zakat", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "light");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="zakat-scales-backdrop"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-header-accent"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(1);
    await auditIllustrations(page, "/zakat");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_zakat_desktop_light.png"),
      fullPage: true,
    });

    // 8. /kalender-hijriah
    await page.goto("/kalender-hijriah", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "dark");
    await waitForEnterSettled(page);
    await expect(page.locator('svg[data-illustration="crescent-calendar-backdrop"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="celestial-star-accent"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="lunar-phases-strip"]')).toHaveCount(1);
    await expect(page.locator('svg[data-illustration="quick-menu-header-accent"]')).toHaveCount(1);
    expect(
      await page.locator('svg[data-illustration="quick-menu-corner-accent"]').count()
    ).toBeGreaterThanOrEqual(1);
    await auditIllustrations(page, "/kalender-hijriah");
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_kalender_desktop_dark.png"),
      fullPage: true,
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("AC-03: Reduced-motion disables all entrance, ambient, and progress transitions; zero animate-bounce or ungated animate-pulse", async ({
    page,
  }) => {
    const routes = [
      "/jadwal-sholat",
      "/quran",
      "/quran/1",
      "/kiblat",
      "/doa-dzikir",
      "/asmaul-husna",
      "/zakat",
      "/kalender-hijriah",
    ];

    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ reducedMotion: "reduce" });

    for (const route of routes) {
      await page.goto(route, { waitUntil: "domcontentloaded" });
      await expect(page.locator("main")).toBeVisible();

      if (route === "/doa-dzikir") {
        await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
      }
      if (route === "/kiblat") {
        await page.getByRole("button", { name: "Arahkan ke Kiblat" }).click();
      }

      const audit = await page.evaluate(() => {
        const enterEls = Array.from(document.querySelectorAll<HTMLElement>(".animate-home-enter"));
        const enterStates = enterEls.map((el) => ({
          opacity: getComputedStyle(el).opacity,
          animationName: getComputedStyle(el).animationName,
        }));

        const motionSelectors = [
          ".animate-celestial-drift",
          ".animate-gentle-breathe",
          ".animate-qibla-settle",
          ".animate-gentle-tap",
          ".animate-check-pop",
          ".motion-safe\\:animate-pulse",
          ".motion-safe\\:animate-qibla-settle",
        ];
        const activeAnimations = motionSelectors.flatMap((sel) =>
          Array.from(document.querySelectorAll<Element>(sel))
            .map((el) => ({ sel, animationName: getComputedStyle(el).animationName }))
            .filter((item) => item.animationName !== "none")
        );

        const bounceCount = document.querySelectorAll(".animate-bounce").length;

        const arc = document.querySelector<SVGPathElement>(".prayer-arc-progress");
        const tasbih = document.querySelector<SVGCircleElement>(".tasbih-ring-progress");

        // Detect ungated animate-pulse (class token exactly "animate-pulse", not "motion-safe:animate-pulse")
        const ungatedPulse = Array.from(document.querySelectorAll("*")).filter((el) => {
          const cls = el.getAttribute("class") ?? "";
          return cls.split(/\s+/).includes("animate-pulse");
        }).length;

        return {
          enterStates,
          activeAnimations,
          bounceCount,
          ungatedPulse,
          arcTransition: arc ? getComputedStyle(arc).transitionDuration : null,
          tasbihTransition: tasbih ? getComputedStyle(tasbih).transitionDuration : null,
        };
      });

      for (const st of audit.enterStates) {
        expect(st.opacity, `${route} .animate-home-enter opacity under reduce`).toBe("1");
        expect(st.animationName, `${route} .animate-home-enter animationName under reduce`).toBe(
          "none"
        );
      }
      expect(audit.activeAnimations, `${route} active animations under reduce`).toEqual([]);
      expect(audit.bounceCount, `${route} .animate-bounce count`).toBe(0);
      expect(audit.ungatedPulse, `${route} ungated animate-pulse count`).toBe(0);
      if (audit.arcTransition !== null) {
        expect(audit.arcTransition, `${route} prayer-arc transitionDuration`).toBe("0s");
      }
      if (audit.tasbihTransition !== null) {
        expect(audit.tasbihTransition, `${route} tasbih-ring transitionDuration`).toBe("0s");
      }
    }
  });

  test("AC-04: Interactive visualizers sync state cleanly (PrayerProgressArc, TasbihProgressRing, QiblaAlignmentHalo + Dark aligned proof)", async ({
    page,
  }) => {
    const { consoleErrors, pageErrors } = trackErrors(page);
    await page.setViewportSize({ width: 1280, height: 900 });
    await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });

    // 1. PrayerProgressArc on /jadwal-sholat
    await page.goto("/jadwal-sholat", { waitUntil: "networkidle" });
    await page.evaluate(() => {
      for (const k of Object.keys(localStorage)) {
        if (k.startsWith("prayer_tracker_")) localStorage.removeItem(k);
      }
    });
    await page.reload({ waitUntil: "networkidle" });

    const arc = page.locator('svg[data-illustration="prayer-progress-arc"]');
    const arcPath = arc.locator("path.prayer-arc-progress");
    await expect(arc).toHaveAttribute("data-completed-steps", "0");
    await expect(arcPath).toHaveClass(/prayer-arc-step-0/);

    const prayers = ["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"];
    for (let i = 0; i < prayers.length; i++) {
      await page.getByRole("button", { name: new RegExp(prayers[i], "i") }).click();
      await expect(arc).toHaveAttribute("data-completed-steps", String(i + 1));
      await expect(arcPath).toHaveClass(new RegExp(`prayer-arc-step-${i + 1}`));
    }
    await page.reload({ waitUntil: "networkidle" });
    await expect(arc).toHaveAttribute("data-completed-steps", "5");
    await expect(arcPath).toHaveClass(/prayer-arc-step-5/);

    // 2. TasbihProgressRing on /doa-dzikir
    await page.goto("/doa-dzikir", { waitUntil: "networkidle" });
    await page.evaluate(() => localStorage.removeItem("tasbih_count"));
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("tab", { name: /Tasbih Digital/i }).click();

    const ring = page.locator('svg[data-illustration="tasbih-progress-ring"]');
    const tapCircle = page.getByRole("button", { name: /SENTUH UNTUK HITUNG/i });

    await expect(ring).toHaveAttribute("data-count", "0");
    await expect(ring).toHaveAttribute("data-target", "33");
    await expect(ring).toHaveAttribute("data-mode", "bounded");
    await expect(ring).toHaveAttribute("data-progress-pct", "0");

    for (let t = 1; t <= 3; t++) {
      await tapCircle.click();
    }
    await expect(ring).toHaveAttribute("data-count", "3");
    await expect(ring).toHaveAttribute("data-progress-pct", "9");

    // Switch to Free mode (Bebas / target=0)
    await page.getByRole("button", { name: "Bebas", exact: true }).click();
    await expect(ring).toHaveAttribute("data-target", "0");
    await expect(ring).toHaveAttribute("data-mode", "free");
    await expect(ring).toHaveAttribute("data-progress-pct", "0");
    const ringHtml = await ring.evaluate((el) => el.outerHTML);
    expect(ringHtml).not.toContain("NaN");
    expect(ringHtml).not.toContain("Infinity");

    // Test wrap-around at 33 (seed 32, reload, click 1x)
    await page.evaluate(() => localStorage.setItem("tasbih_count", "32"));
    await page.reload({ waitUntil: "networkidle" });
    await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
    await expect(ring).toHaveAttribute("data-count", "32");
    await tapCircle.click();
    await expect(ring).toHaveAttribute("data-count", "0");
    await expect(page.getByText(/Putaran Selesai: 1x putaran/i)).toBeVisible();

    await page.getByRole("button", { name: "Reset Hitungan" }).click();
    await expect(ring).toHaveAttribute("data-count", "0");

    // 3. QiblaAlignmentHalo on /kiblat + Dark aligned proof
    await page.goto("/kiblat", { waitUntil: "networkidle" });
    await setDesktopTheme(page, "dark");
    const halo = page.locator('svg[data-illustration="qibla-alignment-halo"]');
    const alignedContainers = page.locator("[data-qibla-aligned]");
    await expect(halo).toHaveAttribute("data-aligned", "false");
    await expect(alignedContainers.first()).toHaveAttribute("data-qibla-aligned", "false");

    await page.getByRole("button", { name: "Arahkan ke Kiblat" }).click();
    await expect(page.getByText("Anda Tepat Menghadap Kiblat!")).toBeVisible();
    await expect(halo).toHaveAttribute("data-aligned", "true");
    await expect(alignedContainers.first()).toHaveAttribute("data-qibla-aligned", "true");
    await expect(page.locator(".animate-bounce")).toHaveCount(0);
    await waitForEnterSettled(page);
    await page.waitForTimeout(350);
    await page.screenshot({
      path: path.join(PROOF_DIR, "proof_kiblat_aligned_desktop_dark.png"),
      fullPage: true,
    });

    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });

  test("AC-06: Zero horizontal overflow (390/768/1280/1440), >=44px touch targets on 390px, zero console/page errors, and mobile visual proofs", async ({
    page,
  }) => {
    test.setTimeout(120000);
    const { consoleErrors, pageErrors } = trackErrors(page);

    const routes = [
      "/jadwal-sholat",
      "/quran",
      "/quran/2",
      "/kiblat",
      "/doa-dzikir",
      "/asmaul-husna",
      "/zakat",
      "/kalender-hijriah",
    ];
    const viewports = [
      { width: 390, height: 844, name: "mobile-390" },
      { width: 768, height: 1024, name: "tablet-768" },
      { width: 1280, height: 900, name: "desktop-1280" },
      { width: 1440, height: 900, name: "desktop-1440" },
    ];

    const touchViolations: string[] = [];

    for (const vp of viewports) {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });

      for (const route of routes) {
        await page.goto(route, { waitUntil: "networkidle" });
        await waitForEnterSettled(page);

        if (route === "/doa-dzikir") {
          await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
          await page.waitForTimeout(100);
        }

        const overflow = await page.evaluate(() => ({
          scrollWidth: document.documentElement.scrollWidth,
          clientWidth: document.documentElement.clientWidth,
        }));
        expect(
          overflow.scrollWidth,
          `Horizontal overflow on ${route} @ ${vp.name} (${overflow.scrollWidth} > ${overflow.clientWidth})`
        ).toBeLessThanOrEqual(overflow.clientWidth);

        if (vp.width === 390) {
          if (route === "/jadwal-sholat") {
            await page.screenshot({
              path: path.join(PROOF_DIR, "proof_mobile_390_jadwal_sholat.png"),
              fullPage: false,
            });
          } else if (route === "/kiblat") {
            await page.screenshot({
              path: path.join(PROOF_DIR, "proof_mobile_390_kiblat.png"),
              fullPage: true,
            });
          } else if (route === "/doa-dzikir") {
            await page.screenshot({
              path: path.join(PROOF_DIR, "proof_mobile_390_doa_tasbih.png"),
              fullPage: true,
            });
          }

          // Collect >=44px touch targets for touched controls on this route
          const targets = await page.evaluate((currentRoute) => {
            const list: { label: string; width: number; height: number }[] = [];
            const push = (label: string, el: Element | null) => {
              if (!el) return;
              const r = el.getBoundingClientRect();
              if (r.width === 0 && r.height === 0) return;
              list.push({ label: `${currentRoute}:${label}`, width: r.width, height: r.height });
            };

            if (currentRoute === "/jadwal-sholat") {
              push("city-select", document.querySelector("#city-select"));
              for (const b of document.querySelectorAll("main button")) {
                if (
                  /Adzan|Subuh|Dzuhur|Ashar|Maghrib|Isya/i.test(b.textContent ?? "")
                ) {
                  push(`btn:${(b.textContent ?? "").trim().slice(0, 18)}`, b);
                }
              }
            } else if (currentRoute === "/quran") {
              for (const tab of document.querySelectorAll('main button[role="tab"]')) {
                push(`tab:${(tab.textContent ?? "").trim()}`, tab);
              }
            } else if (currentRoute === "/kiblat") {
              push(
                "city-select",
                document.querySelector('select[aria-label="Pilih Kota untuk Kiblat"]')
              );
              for (const b of document.querySelectorAll("main button")) {
                if (/Deteksi GPS|Arahkan ke Kiblat/i.test(b.textContent ?? "")) {
                  push(`btn:${(b.textContent ?? "").trim()}`, b);
                }
              }
            } else if (currentRoute === "/doa-dzikir") {
              for (const tab of document.querySelectorAll('main button[role="tab"]')) {
                push(`tab:${(tab.textContent ?? "").trim()}`, tab);
              }
              for (const b of document.querySelectorAll("main button")) {
                if (/33x|99x|100x|Bebas|Suara|Getar|Reset Hitungan/i.test(b.textContent ?? "")) {
                  push(`btn:${(b.textContent ?? "").trim().slice(0, 18)}`, b);
                }
              }
            } else if (currentRoute === "/asmaul-husna") {
              for (const b of document.querySelectorAll("main button")) {
                if (/Putar Lantunan/i.test(b.textContent ?? "")) {
                  push("audio-btn", b);
                }
              }
            } else if (currentRoute === "/zakat") {
              for (const b of document.querySelectorAll("main button")) {
                if (/Zakat Penghasilan|Zakat Maal|Zakat Fitrah/i.test(b.textContent ?? "")) {
                  push(`tab:${(b.textContent ?? "").trim().slice(0, 18)}`, b);
                }
              }
            }
            return list;
          }, route);

          for (const item of targets) {
            if (item.height < 44 || item.width < 44) {
              touchViolations.push(
                `${item.label}: ${Math.round(item.width)}x${Math.round(item.height)}px`
              );
            }
          }
        }
      }
    }

    expect(
      touchViolations,
      `Touch target violations (<44px): ${touchViolations.join("; ")}`
    ).toEqual([]);
    expect(consoleErrors).toEqual([]);
    expect(pageErrors).toEqual([]);
  });
});
