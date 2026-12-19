# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: menu-illustrations.spec.ts >> TASK-006: All-Menu Supportive Illustrations & Calm Animations E2E >> AC-01 & AC-02 & AC-05: All 7 menu routes + Quran 1/2/9 render bespoke SVGs with a11y, zero inline styles, and Light/Dark visual proofs
- Location: e2e\menu-illustrations.spec.ts:99:3

# Error details

```
Error: expect(received).toEqual(expected) // deep equality

- Expected  - 1
+ Received  + 3

- Array []
+ Array [
+   "[http://localhost:3100/kiblat] Minified React error #418; visit https://react.dev/errors/418?args[]=HTML&args[]= for the full message or use the non-minified dev environment for full errors and additional helpful warnings.",
+ ]
```

# Page snapshot

```yaml
- generic [ref=f11e1]:
  - generic [ref=f11e2]:
    - banner [ref=f11e3]:
      - generic [ref=f11e4]:
        - link "Saku Muslim Islamic Companion" [ref=f11e6] [cursor=pointer]:
          - /url: /
          - generic [ref=f11e10]:
            - generic [ref=f11e11]: Saku Muslim
            - generic [ref=f11e12]: Islamic Companion
        - navigation "Navigasi Utama" [ref=f11e13]:
          - link "Beranda" [ref=f11e14] [cursor=pointer]:
            - /url: /
          - link "Jadwal Sholat" [ref=f11e15] [cursor=pointer]:
            - /url: /jadwal-sholat
          - link "Al-Qur'an" [ref=f11e16] [cursor=pointer]:
            - /url: /quran
          - link "Arah Kiblat" [ref=f11e17] [cursor=pointer]:
            - /url: /kiblat
          - link "Doa & Dzikir" [ref=f11e18] [cursor=pointer]:
            - /url: /doa-dzikir
          - button "Lainnya" [ref=f11e20] [cursor=pointer]
        - group "Pilih Tema" [ref=f11e26]:
          - button "Terang" [ref=f11e27] [cursor=pointer]
          - button "Gelap" [active] [pressed] [ref=f11e31] [cursor=pointer]
          - button "Sistem" [ref=f11e34] [cursor=pointer]
    - main [ref=f11e38]:
      - generic [ref=f11e40]:
        - generic [ref=f11e41]:
          - generic [ref=f11e42]:
            - generic [ref=f11e43]: Penanggalan Islam Ummul Qura
            - heading "Kalender Hijriah & Puasa Sunnah" [level=1] [ref=f11e44]
            - paragraph [ref=f11e45]: "Hari ini: Sabtu, 19 Desember 2026"
          - generic [ref=f11e46]:
            - generic [ref=f11e47]: Tanggal Hijriah Hari Ini
            - generic [ref=f11e48]: 10 Rajab 1448 H
            - generic [ref=f11e49]: Bulan Rajab
        - generic [ref=f11e50]:
          - generic [ref=f11e51]:
            - heading "Desember 2026" [level=3] [ref=f11e52]
            - generic [ref=f11e53]:
              - generic [ref=f11e54]: Hari Ini
              - generic [ref=f11e56]: Puasa Sunnah
          - generic [ref=f11e58]:
            - generic [ref=f11e59]: Min
            - generic [ref=f11e60]: Sen
            - generic [ref=f11e61]: Sel
            - generic [ref=f11e62]: Rab
            - generic [ref=f11e63]: Kam
            - generic [ref=f11e64]: Jum
            - generic [ref=f11e65]: Sab
          - generic [ref=f11e66]:
            - generic [ref=f11e70]:
              - generic [ref=f11e71]: "1"
              - generic [ref=f11e72]: 21H
            - generic [ref=f11e74]:
              - generic [ref=f11e75]: "2"
              - generic [ref=f11e76]: 22H
            - generic [ref=f11e77]:
              - generic [ref=f11e78]:
                - generic [ref=f11e79]: "3"
                - generic [ref=f11e80]: 23H
              - generic [ref=f11e81]: Puasa
            - generic [ref=f11e84]:
              - generic [ref=f11e85]: "4"
              - generic [ref=f11e86]: 24H
            - generic [ref=f11e88]:
              - generic [ref=f11e89]: "5"
              - generic [ref=f11e90]: 25H
            - generic [ref=f11e92]:
              - generic [ref=f11e93]: "6"
              - generic [ref=f11e94]: 26H
            - generic [ref=f11e95]:
              - generic [ref=f11e96]:
                - generic [ref=f11e97]: "7"
                - generic [ref=f11e98]: 27H
              - generic [ref=f11e99]: Puasa
            - generic [ref=f11e102]:
              - generic [ref=f11e103]: "8"
              - generic [ref=f11e104]: 28H
            - generic [ref=f11e106]:
              - generic [ref=f11e107]: "9"
              - generic [ref=f11e108]: 29H
            - generic [ref=f11e109]:
              - generic [ref=f11e110]:
                - generic [ref=f11e111]: "10"
                - generic [ref=f11e112]: 1H
              - generic [ref=f11e113]: Puasa
            - generic [ref=f11e116]:
              - generic [ref=f11e117]: "11"
              - generic [ref=f11e118]: 2H
            - generic [ref=f11e120]:
              - generic [ref=f11e121]: "12"
              - generic [ref=f11e122]: 3H
            - generic [ref=f11e124]:
              - generic [ref=f11e125]: "13"
              - generic [ref=f11e126]: 4H
            - generic [ref=f11e127]:
              - generic [ref=f11e128]:
                - generic [ref=f11e129]: "14"
                - generic [ref=f11e130]: 5H
              - generic [ref=f11e131]: Puasa
            - generic [ref=f11e134]:
              - generic [ref=f11e135]: "15"
              - generic [ref=f11e136]: 6H
            - generic [ref=f11e138]:
              - generic [ref=f11e139]: "16"
              - generic [ref=f11e140]: 7H
            - generic [ref=f11e141]:
              - generic [ref=f11e142]:
                - generic [ref=f11e143]: "17"
                - generic [ref=f11e144]: 8H
              - generic [ref=f11e145]: Puasa
            - generic [ref=f11e148]:
              - generic [ref=f11e149]: "18"
              - generic [ref=f11e150]: 9H
            - generic [ref=f11e152]:
              - generic [ref=f11e153]: "19"
              - generic [ref=f11e154]: 10H
            - generic [ref=f11e156]:
              - generic [ref=f11e157]: "20"
              - generic [ref=f11e158]: 11H
            - generic [ref=f11e159]:
              - generic [ref=f11e160]:
                - generic [ref=f11e161]: "21"
                - generic [ref=f11e162]: 12H
              - generic [ref=f11e163]: Puasa
            - generic [ref=f11e165]:
              - generic [ref=f11e166]:
                - generic [ref=f11e167]: "22"
                - generic [ref=f11e168]: 13H
              - generic [ref=f11e169]: Puasa
            - generic [ref=f11e172]:
              - generic [ref=f11e173]:
                - generic [ref=f11e174]: "23"
                - generic [ref=f11e175]: 14H
              - generic [ref=f11e176]: Puasa
            - generic [ref=f11e179]:
              - generic [ref=f11e180]:
                - generic [ref=f11e181]: "24"
                - generic [ref=f11e182]: 15H
              - generic [ref=f11e183]: Puasa
            - generic [ref=f11e187]:
              - generic [ref=f11e188]: "25"
              - generic [ref=f11e189]: 16H
            - generic [ref=f11e191]:
              - generic [ref=f11e192]: "26"
              - generic [ref=f11e193]: 17H
            - generic [ref=f11e195]:
              - generic [ref=f11e196]: "27"
              - generic [ref=f11e197]: 18H
            - generic [ref=f11e198]:
              - generic [ref=f11e199]:
                - generic [ref=f11e200]: "28"
                - generic [ref=f11e201]: 19H
              - generic [ref=f11e202]: Puasa
            - generic [ref=f11e205]:
              - generic [ref=f11e206]: "29"
              - generic [ref=f11e207]: 20H
            - generic [ref=f11e209]:
              - generic [ref=f11e210]: "30"
              - generic [ref=f11e211]: 21H
            - generic [ref=f11e212]:
              - generic [ref=f11e213]:
                - generic [ref=f11e214]: "31"
                - generic [ref=f11e215]: 22H
              - generic [ref=f11e216]: Puasa
        - generic [ref=f11e218]:
          - heading "Hari Besar & Momentum Penting Islam Sepanjang Tahun" [level=3] [ref=f11e220]
          - generic [ref=f11e221]:
            - generic [ref=f11e222]:
              - generic [ref=f11e223]:
                - generic [ref=f11e224]: "1"
                - generic [ref=f11e225]: Muh
              - generic [ref=f11e226]:
                - heading "Tahun Baru Islam (1 Muharram)" [level=4] [ref=f11e227]
                - paragraph [ref=f11e228]: Peringatan peristiwa hijrah Nabi Muhammad SAW dari Makkah ke Madinah.
            - generic [ref=f11e229]:
              - generic [ref=f11e230]:
                - generic [ref=f11e231]: "10"
                - generic [ref=f11e232]: Muh
              - generic [ref=f11e233]:
                - heading "Hari Asyura (10 Muharram)" [level=4] [ref=f11e234]
                - paragraph [ref=f11e235]: Disunnahkan berpuasa pada hari ke-9 (Tasu'a) dan ke-10 (Asyura) Muharram.
            - generic [ref=f11e236]:
              - generic [ref=f11e237]:
                - generic [ref=f11e238]: "12"
                - generic [ref=f11e239]: Rab
              - generic [ref=f11e240]:
                - heading "Maulid Nabi Muhammad SAW (12 Rabi'ul Awwal)" [level=4] [ref=f11e241]
                - paragraph [ref=f11e242]: Peringatan hari kelahiran Rasulullah Muhammad SAW, sang pembawa rahmat bagi semesta alam.
            - generic [ref=f11e243]:
              - generic [ref=f11e244]:
                - generic [ref=f11e245]: "27"
                - generic [ref=f11e246]: Raj
              - generic [ref=f11e247]:
                - heading "Isra Mi'raj (27 Rajab)" [level=4] [ref=f11e248]
                - paragraph [ref=f11e249]: Perjalanan agung malam hari Nabi Muhammad SAW dan diturunkannya perintah sholat lima waktu.
            - generic [ref=f11e250]:
              - generic [ref=f11e251]:
                - generic [ref=f11e252]: "15"
                - generic [ref=f11e253]: Sya
              - generic [ref=f11e254]:
                - heading "Malam Nisfu Sya'ban" [level=4] [ref=f11e255]
                - paragraph [ref=f11e256]: Malam penuh pengampunan dan persiapan menyambut bulan suci Ramadhan.
            - generic [ref=f11e257]:
              - generic [ref=f11e258]:
                - generic [ref=f11e259]: "1"
                - generic [ref=f11e260]: Ram
              - generic [ref=f11e261]:
                - heading "Awal Bulan Suci Ramadhan (1 Ramadhan)" [level=4] [ref=f11e262]
                - paragraph [ref=f11e263]: Awal dimulainya kewajiban ibadah puasa Ramadhan sebulan penuh bagi umat Islam.
            - generic [ref=f11e264]:
              - generic [ref=f11e265]:
                - generic [ref=f11e266]: "17"
                - generic [ref=f11e267]: Ram
              - generic [ref=f11e268]:
                - heading "Nuzulul Qur'an (17 Ramadhan)" [level=4] [ref=f11e269]
                - paragraph [ref=f11e270]: Peringatan malam pertama kali diturunkannya wahyu Al-Qur'an di Gua Hira.
            - generic [ref=f11e271]:
              - generic [ref=f11e272]:
                - generic [ref=f11e273]: "1"
                - generic [ref=f11e274]: Sya
              - generic [ref=f11e275]:
                - heading "Hari Raya Idul Fitri (1 Syawwal)" [level=4] [ref=f11e276]
                - paragraph [ref=f11e277]: Hari kemenangan setelah sebulan penuh berpuasa dan menunaikan zakat fitrah.
            - generic [ref=f11e278]:
              - generic [ref=f11e279]:
                - generic [ref=f11e280]: "9"
                - generic [ref=f11e281]: Dzu
              - generic [ref=f11e282]:
                - heading "Hari Arafah & Puasa Arafah (9 Dzulhijjah)" [level=4] [ref=f11e283]
                - paragraph [ref=f11e284]: Puncak ibadah haji (wukuf) dan disunnahkan berpuasa yang menghapus dosa dua tahun bagi yang tidak berhaji.
            - generic [ref=f11e285]:
              - generic [ref=f11e286]:
                - generic [ref=f11e287]: "10"
                - generic [ref=f11e288]: Dzu
              - generic [ref=f11e289]:
                - heading "Hari Raya Idul Adha (10 Dzulhijjah)" [level=4] [ref=f11e290]
                - paragraph [ref=f11e291]: Hari raya kurban untuk meneladani keikhlasan Nabi Ibrahim AS dan Nabi Ismail AS.
    - contentinfo [ref=f11e292]:
      - generic [ref=f11e293]:
        - generic [ref=f11e294]:
          - generic [ref=f11e295]:
            - generic [ref=f11e296]: Saku Muslim
            - paragraph [ref=f11e301]: Platform pendamping ibadah umat muslim untuk mempermudah pelaksanaan sholat tepat waktu, membaca dan menghafal Al-Qur'an, menemukan arah kiblat, serta menunaikan zakat.
          - generic [ref=f11e302]:
            - heading "Fitur Utama" [level=4] [ref=f11e303]
            - generic [ref=f11e304]:
              - link "Jadwal Sholat" [ref=f11e305] [cursor=pointer]:
                - /url: /jadwal-sholat
              - link "Al-Qur'an Digital" [ref=f11e306] [cursor=pointer]:
                - /url: /quran
              - link "Arah Kiblat" [ref=f11e307] [cursor=pointer]:
                - /url: /kiblat
              - link "Doa & Dzikir" [ref=f11e308] [cursor=pointer]:
                - /url: /doa-dzikir
              - link "99 Asmaul Husna" [ref=f11e309] [cursor=pointer]:
                - /url: /asmaul-husna
              - link "Kalkulator Zakat" [ref=f11e310] [cursor=pointer]:
                - /url: /zakat
              - link "Kalender Hijriah" [ref=f11e311] [cursor=pointer]:
                - /url: ""
          - generic [ref=f11e312]:
            - heading "Standar & Rujukan" [level=4] [ref=f11e313]
            - paragraph [ref=f11e314]: Perhitungan waktu sholat mengacu pada standar Kementerian Agama Republik Indonesia (Kemenag RI) dengan sudut Subuh -20° dan Isya -18°. Arah kiblat dihitung menggunakan formula trigonometri bola koordinat Ka'bah Makkah Al-Mukarramah.
        - generic [ref=f11e315]:
          - paragraph [ref=f11e316]: © 2026 Saku Muslim. Seluruh hak cipta dilindungi.
          - paragraph [ref=f11e317]: "\"Sesungguhnya sholat itu adalah fardhu yang ditentukan waktunya atas orang-orang yang beriman.\" (QS. An-Nisa: 103)"
  - alert [ref=f11e318]
```

# Test source

```ts
  187 |     await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(2);
  188 |     await expect(page.locator('svg[data-illustration="bismillah-frame-ornament"]')).toHaveCount(0);
  189 |     await auditIllustrations(page, "/quran/9");
  190 | 
  191 |     // 4. /kiblat
  192 |     await page.goto("/kiblat", { waitUntil: "networkidle" });
  193 |     await setDesktopTheme(page, "light");
  194 |     await waitForEnterSettled(page);
  195 |     await expect(page.locator('svg[data-illustration="kaaba-geometric-accent"]')).toHaveCount(1);
  196 |     await expect(page.locator('svg[data-illustration="qibla-alignment-halo"]')).toHaveCount(1);
  197 |     await expect(page.locator('svg[data-illustration="qibla-dial-ornament"]')).toHaveCount(1);
  198 |     await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(2);
  199 |     await auditIllustrations(page, "/kiblat");
  200 |     await page.screenshot({
  201 |       path: path.join(PROOF_DIR, "proof_kiblat_desktop_light.png"),
  202 |       fullPage: true,
  203 |     });
  204 | 
  205 |     // 5. /doa-dzikir (Doa tab + Tasbih tab)
  206 |     await page.goto("/doa-dzikir", { waitUntil: "networkidle" });
  207 |     await setDesktopTheme(page, "light");
  208 |     await waitForEnterSettled(page);
  209 |     await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
  210 |     await expect(page.locator('svg[data-illustration="dua-banner-ornament"]')).toHaveCount(1);
  211 |     expect(
  212 |       await page.locator('svg[data-illustration="verse-ornament-illustration"]').count()
  213 |     ).toBeGreaterThanOrEqual(1);
  214 |     await auditIllustrations(page, "/doa-dzikir?tab=doa");
  215 | 
  216 |     // Switch to Tasbih tab & seed 11 taps for clear mid-progress screenshot
  217 |     await page.evaluate(() => localStorage.setItem("tasbih_count", "11"));
  218 |     await page.reload({ waitUntil: "networkidle" });
  219 |     await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
  220 |     await expect(page.locator('svg[data-illustration="tasbih-progress-ring"]')).toHaveCount(1);
  221 |     await expect(page.locator('svg[data-illustration="tasbih-progress-ring"]')).toHaveAttribute(
  222 |       "data-count",
  223 |       "11"
  224 |     );
  225 |     await auditIllustrations(page, "/doa-dzikir?tab=tasbih");
  226 |     await page.waitForTimeout(300);
  227 |     await page.screenshot({
  228 |       path: path.join(PROOF_DIR, "proof_doa_tasbih_desktop_light.png"),
  229 |       fullPage: true,
  230 |     });
  231 | 
  232 |     // 6. /asmaul-husna (grid + detail modal)
  233 |     await page.goto("/asmaul-husna", { waitUntil: "networkidle" });
  234 |     await setDesktopTheme(page, "dark");
  235 |     await waitForEnterSettled(page);
  236 |     await expect(page.locator('svg[data-illustration="asmaul-rosette-backdrop"]')).toHaveCount(1);
  237 |     await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(99);
  238 |     await auditIllustrations(page, "/asmaul-husna");
  239 |     await page.getByRole("button", { name: /Ar-Rahman/i }).click();
  240 |     await expect(page.getByRole("dialog")).toBeVisible();
  241 |     await expect(
  242 |       page.locator('[role="dialog"] svg[data-illustration="modal-medallion-frame"]')
  243 |     ).toHaveCount(1);
  244 |     await expect(
  245 |       page.locator('[role="dialog"] svg[data-illustration="verse-divider-rule"]')
  246 |     ).toHaveCount(1);
  247 |     await auditIllustrations(page, "/asmaul-husna#modal");
  248 |     await page.screenshot({
  249 |       path: path.join(PROOF_DIR, "proof_asmaul_husna_modal_desktop_dark.png"),
  250 |       fullPage: false,
  251 |     });
  252 |     await page.getByRole("button", { name: "Tutup Dialog Detail Asmaul Husna" }).click();
  253 |     await expect(page.getByRole("dialog")).toHaveCount(0);
  254 | 
  255 |     // 7. /zakat
  256 |     await page.goto("/zakat", { waitUntil: "networkidle" });
  257 |     await setDesktopTheme(page, "light");
  258 |     await waitForEnterSettled(page);
  259 |     await expect(page.locator('svg[data-illustration="hero-geometric-grid"]')).toHaveCount(1);
  260 |     await expect(page.locator('svg[data-illustration="zakat-scales-backdrop"]')).toHaveCount(1);
  261 |     await expect(page.locator('svg[data-illustration="quick-menu-header-accent"]')).toHaveCount(1);
  262 |     await expect(page.locator('svg[data-illustration="quick-menu-corner-accent"]')).toHaveCount(1);
  263 |     await auditIllustrations(page, "/zakat");
  264 |     await page.screenshot({
  265 |       path: path.join(PROOF_DIR, "proof_zakat_desktop_light.png"),
  266 |       fullPage: true,
  267 |     });
  268 | 
  269 |     // 8. /kalender-hijriah
  270 |     await page.goto("/kalender-hijriah", { waitUntil: "networkidle" });
  271 |     await setDesktopTheme(page, "dark");
  272 |     await waitForEnterSettled(page);
  273 |     await expect(page.locator('svg[data-illustration="crescent-calendar-backdrop"]')).toHaveCount(1);
  274 |     await expect(page.locator('svg[data-illustration="celestial-star-accent"]')).toHaveCount(1);
  275 |     await expect(page.locator('svg[data-illustration="lunar-phases-strip"]')).toHaveCount(1);
  276 |     await expect(page.locator('svg[data-illustration="quick-menu-header-accent"]')).toHaveCount(1);
  277 |     expect(
  278 |       await page.locator('svg[data-illustration="quick-menu-corner-accent"]').count()
  279 |     ).toBeGreaterThanOrEqual(1);
  280 |     await auditIllustrations(page, "/kalender-hijriah");
  281 |     await page.screenshot({
  282 |       path: path.join(PROOF_DIR, "proof_kalender_desktop_dark.png"),
  283 |       fullPage: true,
  284 |     });
  285 | 
  286 |     expect(consoleErrors).toEqual([]);
> 287 |     expect(pageErrors).toEqual([]);
      |                        ^ Error: expect(received).toEqual(expected) // deep equality
  288 |   });
  289 | 
  290 |   test("AC-03: Reduced-motion disables all entrance, ambient, and progress transitions; zero animate-bounce or ungated animate-pulse", async ({
  291 |     page,
  292 |   }) => {
  293 |     const routes = [
  294 |       "/jadwal-sholat",
  295 |       "/quran",
  296 |       "/quran/1",
  297 |       "/kiblat",
  298 |       "/doa-dzikir",
  299 |       "/asmaul-husna",
  300 |       "/zakat",
  301 |       "/kalender-hijriah",
  302 |     ];
  303 | 
  304 |     await page.setViewportSize({ width: 1280, height: 900 });
  305 |     await page.emulateMedia({ reducedMotion: "reduce" });
  306 | 
  307 |     for (const route of routes) {
  308 |       await page.goto(route, { waitUntil: "domcontentloaded" });
  309 |       await expect(page.locator("main")).toBeVisible();
  310 | 
  311 |       if (route === "/doa-dzikir") {
  312 |         await page.getByRole("tab", { name: /Tasbih Digital/i }).click();
  313 |       }
  314 |       if (route === "/kiblat") {
  315 |         await page.getByRole("button", { name: "Arahkan ke Kiblat" }).click();
  316 |       }
  317 | 
  318 |       const audit = await page.evaluate(() => {
  319 |         const enterEls = Array.from(document.querySelectorAll<HTMLElement>(".animate-home-enter"));
  320 |         const enterStates = enterEls.map((el) => ({
  321 |           opacity: getComputedStyle(el).opacity,
  322 |           animationName: getComputedStyle(el).animationName,
  323 |         }));
  324 | 
  325 |         const motionSelectors = [
  326 |           ".animate-celestial-drift",
  327 |           ".animate-gentle-breathe",
  328 |           ".animate-qibla-settle",
  329 |           ".animate-gentle-tap",
  330 |           ".animate-check-pop",
  331 |           ".motion-safe\\:animate-pulse",
  332 |           ".motion-safe\\:animate-qibla-settle",
  333 |         ];
  334 |         const activeAnimations = motionSelectors.flatMap((sel) =>
  335 |           Array.from(document.querySelectorAll<Element>(sel))
  336 |             .map((el) => ({ sel, animationName: getComputedStyle(el).animationName }))
  337 |             .filter((item) => item.animationName !== "none")
  338 |         );
  339 | 
  340 |         const bounceCount = document.querySelectorAll(".animate-bounce").length;
  341 | 
  342 |         const arc = document.querySelector<SVGPathElement>(".prayer-arc-progress");
  343 |         const tasbih = document.querySelector<SVGCircleElement>(".tasbih-ring-progress");
  344 | 
  345 |         // Detect ungated animate-pulse (class token exactly "animate-pulse", not "motion-safe:animate-pulse")
  346 |         const ungatedPulse = Array.from(document.querySelectorAll("*")).filter((el) => {
  347 |           const cls = el.getAttribute("class") ?? "";
  348 |           return cls.split(/\s+/).includes("animate-pulse");
  349 |         }).length;
  350 | 
  351 |         return {
  352 |           enterStates,
  353 |           activeAnimations,
  354 |           bounceCount,
  355 |           ungatedPulse,
  356 |           arcTransition: arc ? getComputedStyle(arc).transitionDuration : null,
  357 |           tasbihTransition: tasbih ? getComputedStyle(tasbih).transitionDuration : null,
  358 |         };
  359 |       });
  360 | 
  361 |       for (const st of audit.enterStates) {
  362 |         expect(st.opacity, `${route} .animate-home-enter opacity under reduce`).toBe("1");
  363 |         expect(st.animationName, `${route} .animate-home-enter animationName under reduce`).toBe(
  364 |           "none"
  365 |         );
  366 |       }
  367 |       expect(audit.activeAnimations, `${route} active animations under reduce`).toEqual([]);
  368 |       expect(audit.bounceCount, `${route} .animate-bounce count`).toBe(0);
  369 |       expect(audit.ungatedPulse, `${route} ungated animate-pulse count`).toBe(0);
  370 |       if (audit.arcTransition !== null) {
  371 |         expect(audit.arcTransition, `${route} prayer-arc transitionDuration`).toBe("0s");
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
```