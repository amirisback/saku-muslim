# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: menu-illustrations.spec.ts >> TASK-006: All-Menu Supportive Illustrations & Calm Animations E2E >> AC-04: Interactive visualizers sync state cleanly (PrayerProgressArc, TasbihProgressRing, QiblaAlignmentHalo + Dark aligned proof)
- Location: e2e\menu-illustrations.spec.ts:379:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 4

- Array []
+ Array [
+   "[http://localhost:3100/jadwal-sholat] Minified React error #418; visit https://react.dev/errors/418?args[]=text&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+   "[http://localhost:3100/kiblat] Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f6e1]:
  - generic [ref=f6e2]:
    - banner [ref=f6e3]:
      - generic [ref=f6e4]:
        - link "Saku Muslim Islamic Companion" [ref=f6e6] [cursor=pointer]:
          - /url: /
          - generic [ref=f6e10]:
            - generic [ref=f6e11]: Saku Muslim
            - generic [ref=f6e12]: Islamic Companion
        - navigation "Navigasi Utama" [ref=f6e13]:
          - link "Beranda" [ref=f6e14] [cursor=pointer]:
            - /url: /
          - link "Jadwal Sholat" [ref=f6e15] [cursor=pointer]:
            - /url: /jadwal-sholat
          - link "Al-Qur'an" [ref=f6e16] [cursor=pointer]:
            - /url: /quran
          - link "Arah Kiblat" [ref=f6e17] [cursor=pointer]:
            - /url: ""
          - link "Doa & Dzikir" [ref=f6e18] [cursor=pointer]:
            - /url: /doa-dzikir
          - button "Lainnya" [ref=f6e20] [cursor=pointer]
        - group "Pilih Tema" [ref=f6e26]:
          - button "Terang" [ref=f6e27] [cursor=pointer]
          - button "Gelap" [pressed] [ref=f6e31] [cursor=pointer]
          - button "Sistem" [ref=f6e34] [cursor=pointer]
    - main [ref=f6e38]:
      - generic [ref=f6e40]:
        - generic [ref=f6e41]:
          - generic [ref=f6e42]:
            - generic [ref=f6e43]:
              - generic [ref=f6e44]: Arah Ka'bah Makkah
              - generic [ref=f6e45]: •
              - generic [ref=f6e46]: 21.42° N, 39.83° E
            - heading "Kompas Arah Kiblat" [level=1] [ref=f6e47]
            - paragraph [ref=f6e48]: Menentukan sudut kiblat presisi dari posisi Anda menuju Baitullah Ka'bah
          - generic [ref=f6e49]:
            - combobox "Pilih Kota untuk Kiblat" [ref=f6e50] [cursor=pointer]:
              - option "DKI Jakarta" [selected]
              - option "Surabaya"
              - option "Bandung"
              - option "Medan"
              - option "Semarang"
              - option "Makassar"
              - option "Palembang"
              - option "Yogyakarta"
              - option "Denpasar"
              - option "Balikpapan"
              - option "Banda Aceh"
              - option "Jayapura"
            - button "Deteksi GPS" [ref=f6e51] [cursor=pointer]
        - generic [ref=f6e55]:
          - generic [ref=f6e56]:
            - generic [ref=f6e57]: 🧭
            - generic [ref=f6e58]: Perangkat iOS membutuhkan izin akses sensor gerak/kompas.
          - button "Aktifkan Sensor Kompas" [ref=f6e59] [cursor=pointer]
        - generic [ref=f6e60]:
          - generic [ref=f6e62]:
            - generic [ref=f6e63]: 🕋
            - generic [ref=f6e64]: Anda Tepat Menghadap Kiblat!
          - generic [ref=f6e65]:
            - generic [ref=f6e66]:
              - generic [ref=f6e67]: U
              - generic [ref=f6e68]: 45°
              - generic [ref=f6e69]: T
              - generic [ref=f6e70]: 135°
              - generic [ref=f6e71]: S
              - generic [ref=f6e72]: 225°
              - generic [ref=f6e73]: B
              - generic [ref=f6e74]: 315°
            - generic [ref=f6e75]: 🕋
            - generic [ref=f6e82]:
              - generic [ref=f6e83]: 295.2°
              - generic [ref=f6e84]: KIBLAT
          - generic [ref=f6e85]:
            - generic [ref=f6e86]:
              - generic [ref=f6e87]: Sudut Derajat Kiblat
              - generic [ref=f6e88]: 295.2°
              - generic [ref=f6e89]: dari arah Utara jarum jam
            - generic [ref=f6e90]:
              - generic [ref=f6e91]: Jarak ke Baitullah Ka'bah
              - generic [ref=f6e92]: "7.920"
              - generic [ref=f6e93]: kilometer
          - generic [ref=f6e94]:
            - generic [ref=f6e95]:
              - generic [ref=f6e96]: "Orientasi Perangkat Manual (Rotasi: 295°):"
              - button "Arahkan ke Kiblat" [active] [ref=f6e97] [cursor=pointer]
            - slider [ref=f6e98] [cursor=pointer]: "295"
        - generic [ref=f6e99]:
          - generic [ref=f6e101]:
            - heading "🧭 Cara Kalibrasi Kompas" [level=4] [ref=f6e102]:
              - generic [ref=f6e103]: 🧭
              - generic [ref=f6e104]: Cara Kalibrasi Kompas
            - paragraph [ref=f6e105]: Pegang ponsel secara mendatar dan gerakkan dalam pola angka delapan (8) di udara beberapa kali untuk mengkalibrasi sensor magnetometer perangkat Anda.
          - generic [ref=f6e107]:
            - heading "🕋 Rujukan Hisab Kiblat" [level=4] [ref=f6e108]:
              - generic [ref=f6e109]: 🕋
              - generic [ref=f6e110]: Rujukan Hisab Kiblat
            - paragraph [ref=f6e111]: Perhitungan arah kiblat menggunakan rumus Great Circle (lingkaran besar bola bumi) dengan titik koordinat Ka'bah 21.422487° LU dan 39.826206° BT.
    - contentinfo [ref=f6e112]:
      - generic [ref=f6e113]:
        - generic [ref=f6e114]:
          - generic [ref=f6e115]:
            - generic [ref=f6e116]: Saku Muslim
            - paragraph [ref=f6e121]: Platform pendamping ibadah umat muslim untuk mempermudah pelaksanaan sholat tepat waktu, membaca dan menghafal Al-Qur'an, menemukan arah kiblat, serta menunaikan zakat.
          - generic [ref=f6e122]:
            - heading "Fitur Utama" [level=4] [ref=f6e123]
            - generic [ref=f6e124]:
              - link "Jadwal Sholat" [ref=f6e125] [cursor=pointer]:
                - /url: /jadwal-sholat
              - link "Al-Qur'an Digital" [ref=f6e126] [cursor=pointer]:
                - /url: /quran
              - link "Arah Kiblat" [ref=f6e127] [cursor=pointer]:
                - /url: ""
              - link "Doa & Dzikir" [ref=f6e128] [cursor=pointer]:
                - /url: /doa-dzikir
              - link "99 Asmaul Husna" [ref=f6e129] [cursor=pointer]:
                - /url: /asmaul-husna
              - link "Kalkulator Zakat" [ref=f6e130] [cursor=pointer]:
                - /url: /zakat
              - link "Kalender Hijriah" [ref=f6e131] [cursor=pointer]:
                - /url: /kalender-hijriah
          - generic [ref=f6e132]:
            - heading "Standar & Rujukan" [level=4] [ref=f6e133]
            - paragraph [ref=f6e134]: Perhitungan waktu sholat mengacu pada standar Kementerian Agama Republik Indonesia (Kemenag RI) dengan sudut Subuh -20° dan Isya -18°. Arah kiblat dihitung menggunakan formula trigonometri bola koordinat Ka'bah Makkah Al-Mukarramah.
        - generic [ref=f6e135]:
          - paragraph [ref=f6e136]: © 2026 Saku Muslim. Seluruh hak cipta dilindungi.
          - paragraph [ref=f6e137]: "\"Sesungguhnya sholat itu adalah fardhu yang ditentukan waktunya atas orang-orang yang beriman.\" (QS. An-Nisa: 103)"
  - alert [ref=f6e138]
```

# Test source

```ts
  372 |       }
  373 |       if (audit.tasbihTransition !== null) {
  374 |         expect(audit.tasbihTransition, `${route} tasbih-ring transitionDuration`).toBe("0s");
  375 |       }
  376 |     }
  377 |   });
  378 | 
  379 |   test("AC-04: Interactive visualizers sync state cleanly (PrayerProgressArc, TasbihProgressRing, QiblaAlignmentHalo + Dark aligned proof)", async ({
  380 |     page,
  381 |   }) => {
  382 |     const { consoleErrors, pageErrors } = trackErrors(page);
  383 |     await page.setViewportSize({ width: 1280, height: 900 });
  384 |     await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  385 | 
  386 |     // 1. PrayerProgressArc on /jadwal-sholat
  387 |     await page.goto("/jadwal-sholat", { waitUntil: "networkidle" });
  388 |     await page.evaluate(() => {
  389 |       for (const k of Object.keys(localStorage)) {
  390 |         if (k.startsWith("prayer_tracker_")) localStorage.removeItem(k);
  391 |       }
  392 |     });
  393 |     await page.reload({ waitUntil: "networkidle" });
  394 | 
  395 |     const arc = page.locator('svg[data-illustration="prayer-progress-arc"]');
  396 |     const arcPath = arc.locator("path.prayer-arc-progress");
  397 |     await expect(arc).toHaveAttribute("data-completed-steps", "0");
  398 |     await expect(arcPath).toHaveClass(/prayer-arc-step-0/);
  399 | 
  400 |     const prayers = ["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"];
  401 |     for (let i = 0; i < prayers.length; i++) {
  402 |       await page.getByRole("button", { name: new RegExp(prayers[i], "i") }).click();
  403 |       await expect(arc).toHaveAttribute("data-completed-steps", String(i + 1));
  404 |       await expect(arcPath).toHaveClass(new RegExp(`prayer-arc-step-${i + 1}`));
  405 |     }
  406 |     await page.reload({ waitUntil: "networkidle" });
  407 |     await expect(arc).toHaveAttribute("data-completed-steps", "5");
  408 |     await expect(arcPath).toHaveClass(/prayer-arc-step-5/);
  409 | 
  410 |     // 2. TasbihProgressRing on /doa-dzikir
  411 |     await page.goto("/doa-dzikir", { waitUntil: "networkidle" });
  412 |     await page.evaluate(() => localStorage.removeItem("tasbih_count"));
  413 |     await page.reload({ waitUntil: "networkidle" });
  414 |     await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
  415 | 
  416 |     const ring = page.locator('svg[data-illustration="tasbih-progress-ring"]');
  417 |     const tapCircle = page.getByRole("button", { name: /SENTUH UNTUK HITUNG/i });
  418 | 
  419 |     await expect(ring).toHaveAttribute("data-count", "0");
  420 |     await expect(ring).toHaveAttribute("data-target", "33");
  421 |     await expect(ring).toHaveAttribute("data-mode", "bounded");
  422 |     await expect(ring).toHaveAttribute("data-progress-pct", "0");
  423 | 
  424 |     for (let t = 1; t <= 3; t++) {
  425 |       await tapCircle.click();
  426 |     }
  427 |     await expect(ring).toHaveAttribute("data-count", "3");
  428 |     await expect(ring).toHaveAttribute("data-progress-pct", "9");
  429 | 
  430 |     // Switch to Free mode (Bebas / target=0)
  431 |     await page.getByRole("button", { name: "Bebas", exact: true }).click();
  432 |     await expect(ring).toHaveAttribute("data-target", "0");
  433 |     await expect(ring).toHaveAttribute("data-mode", "free");
  434 |     await expect(ring).toHaveAttribute("data-progress-pct", "0");
  435 |     const ringHtml = await ring.evaluate((el) => el.outerHTML);
  436 |     expect(ringHtml).not.toContain("NaN");
  437 |     expect(ringHtml).not.toContain("Infinity");
  438 | 
  439 |     // Test wrap-around at 33 (seed 32, reload, click 1x)
  440 |     await page.evaluate(() => localStorage.setItem("tasbih_count", "32"));
  441 |     await page.reload({ waitUntil: "networkidle" });
  442 |     await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
  443 |     await expect(ring).toHaveAttribute("data-count", "32");
  444 |     await tapCircle.click();
  445 |     await expect(ring).toHaveAttribute("data-count", "0");
  446 |     await expect(page.getByText(/Putaran Selesai: 1x putaran/i)).toBeVisible();
  447 | 
  448 |     await page.getByRole("button", { name: "Reset Hitungan" }).click();
  449 |     await expect(ring).toHaveAttribute("data-count", "0");
  450 | 
  451 |     // 3. QiblaAlignmentHalo on /kiblat + Dark aligned proof
  452 |     await page.goto("/kiblat", { waitUntil: "networkidle" });
  453 |     await setDesktopTheme(page, "dark");
  454 |     const halo = page.locator('svg[data-illustration="qibla-alignment-halo"]');
  455 |     const alignedContainers = page.locator("[data-qibla-aligned]");
  456 |     await expect(halo).toHaveAttribute("data-aligned", "false");
  457 |     await expect(alignedContainers.first()).toHaveAttribute("data-qibla-aligned", "false");
  458 | 
  459 |     await page.getByRole("button", { name: "Arahkan ke Kiblat" }).click();
  460 |     await expect(page.getByText("Anda Tepat Menghadap Kiblat!")).toBeVisible();
  461 |     await expect(halo).toHaveAttribute("data-aligned", "true");
  462 |     await expect(alignedContainers.first()).toHaveAttribute("data-qibla-aligned", "true");
  463 |     await expect(page.locator(".animate-bounce")).toHaveCount(0);
  464 |     await waitForEnterSettled(page);
  465 |     await page.waitForTimeout(350);
  466 |     await page.screenshot({
  467 |       path: path.join(PROOF_DIR, "proof_kiblat_aligned_desktop_dark.png"),
  468 |       fullPage: true,
  469 |     });
  470 | 
  471 |     expect(consoleErrors).toEqual([]);
> 472 |     expect(pageErrors).toEqual([]);
      |                        ^ Error: expect(received).toEqual(expected) // deep equality
  473 |   });
  474 | 
  475 |   test("AC-06: Zero horizontal overflow (390/768/1280/1440), >=44px touch targets on 390px, zero console/page errors, and mobile visual proofs", async ({
  476 |     page,
  477 |   }) => {
  478 |     test.setTimeout(120000);
  479 |     const { consoleErrors, pageErrors } = trackErrors(page);
  480 | 
  481 |     const routes = [
  482 |       "/jadwal-sholat",
  483 |       "/quran",
  484 |       "/quran/2",
  485 |       "/kiblat",
  486 |       "/doa-dzikir",
  487 |       "/asmaul-husna",
  488 |       "/zakat",
  489 |       "/kalender-hijriah",
  490 |     ];
  491 |     const viewports = [
  492 |       { width: 390, height: 844, name: "mobile-390" },
  493 |       { width: 768, height: 1024, name: "tablet-768" },
  494 |       { width: 1280, height: 900, name: "desktop-1280" },
  495 |       { width: 1440, height: 900, name: "desktop-1440" },
  496 |     ];
  497 | 
  498 |     const touchViolations: string[] = [];
  499 | 
  500 |     for (const vp of viewports) {
  501 |       await page.setViewportSize({ width: vp.width, height: vp.height });
  502 |       await page.emulateMedia({ colorScheme: "light", reducedMotion: "no-preference" });
  503 | 
  504 |       for (const route of routes) {
  505 |         await page.goto(route, { waitUntil: "networkidle" });
  506 |         await waitForEnterSettled(page);
  507 | 
  508 |         if (route === "/doa-dzikir") {
  509 |           await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
  510 |           await page.waitForTimeout(100);
  511 |         }
  512 | 
  513 |         const overflow = await page.evaluate(() => ({
  514 |           scrollWidth: document.documentElement.scrollWidth,
  515 |           clientWidth: document.documentElement.clientWidth,
  516 |         }));
  517 |         expect(
  518 |           overflow.scrollWidth,
  519 |           `Horizontal overflow on ${route} @ ${vp.name} (${overflow.scrollWidth} > ${overflow.clientWidth})`
  520 |         ).toBeLessThanOrEqual(overflow.clientWidth);
  521 | 
  522 |         if (vp.width === 390) {
  523 |           if (route === "/jadwal-sholat") {
  524 |             await page.screenshot({
  525 |               path: path.join(PROOF_DIR, "proof_mobile_390_jadwal_sholat.png"),
  526 |               fullPage: false,
  527 |             });
  528 |           } else if (route === "/kiblat") {
  529 |             await page.screenshot({
  530 |               path: path.join(PROOF_DIR, "proof_mobile_390_kiblat.png"),
  531 |               fullPage: true,
  532 |             });
  533 |           } else if (route === "/doa-dzikir") {
  534 |             await page.screenshot({
  535 |               path: path.join(PROOF_DIR, "proof_mobile_390_doa_tasbih.png"),
  536 |               fullPage: true,
  537 |             });
  538 |           }
  539 | 
  540 |           // Collect >=44px touch targets for touched controls on this route
  541 |           const targets = await page.evaluate((currentRoute) => {
  542 |             const list: { label: string; width: number; height: number }[] = [];
  543 |             const push = (label: string, el: Element | null) => {
  544 |               if (!el) return;
  545 |               const r = el.getBoundingClientRect();
  546 |               if (r.width === 0 && r.height === 0) return;
  547 |               list.push({ label: `${currentRoute}:${label}`, width: r.width, height: r.height });
  548 |             };
  549 | 
  550 |             if (currentRoute === "/jadwal-sholat") {
  551 |               push("city-select", document.querySelector("#city-select"));
  552 |               for (const b of document.querySelectorAll("main button")) {
  553 |                 if (
  554 |                   /Adzan|Subuh|Dzuhur|Ashar|Maghrib|Isya/i.test(b.textContent ?? "")
  555 |                 ) {
  556 |                   push(`btn:${(b.textContent ?? "").trim().slice(0, 18)}`, b);
  557 |                 }
  558 |               }
  559 |             } else if (currentRoute === "/quran") {
  560 |               for (const tab of document.querySelectorAll('main button[role="tab"]')) {
  561 |                 push(`tab:${(tab.textContent ?? "").trim()}`, tab);
  562 |               }
  563 |             } else if (currentRoute === "/kiblat") {
  564 |               push(
  565 |                 "city-select",
  566 |                 document.querySelector('select[aria-label="Pilih Kota untuk Kiblat"]')
  567 |               );
  568 |               for (const b of document.querySelectorAll("main button")) {
  569 |                 if (/Deteksi GPS|Arahkan ke Kiblat/i.test(b.textContent ?? "")) {
  570 |                   push(`btn:${(b.textContent ?? "").trim()}`, b);
  571 |                 }
  572 |               }
```