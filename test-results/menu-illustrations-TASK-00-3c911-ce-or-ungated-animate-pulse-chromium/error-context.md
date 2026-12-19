# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: menu-illustrations.spec.ts >> TASK-006: All-Menu Supportive Illustrations & Calm Animations E2E >> AC-03: Reduced-motion disables all entrance, ambient, and progress transitions; zero animate-bounce or ungated animate-pulse
- Location: e2e\menu-illustrations.spec.ts:290:3

# Error details

```
Error: /jadwal-sholat ungated animate-pulse count

expect(received).toBe(expected) // Object.is equality

Expected: 0
Received: 1
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - generic [ref=e2]:
    - banner [ref=e3]:
      - generic [ref=e4]:
        - link "Saku Muslim Islamic Companion" [ref=e6] [cursor=pointer]:
          - /url: /
          - generic [ref=e10]:
            - generic [ref=e11]: Saku Muslim
            - generic [ref=e12]: Islamic Companion
        - navigation "Navigasi Utama" [ref=e13]:
          - link "Beranda" [ref=e14] [cursor=pointer]:
            - /url: /
          - link "Jadwal Sholat" [ref=e15] [cursor=pointer]:
            - /url: ""
          - link "Al-Qur'an" [ref=e16] [cursor=pointer]:
            - /url: /quran
          - link "Arah Kiblat" [ref=e17] [cursor=pointer]:
            - /url: /kiblat
          - link "Doa & Dzikir" [ref=e18] [cursor=pointer]:
            - /url: /doa-dzikir
          - button "Lainnya" [ref=e20] [cursor=pointer]
        - group "Pilih Tema" [ref=e26]:
          - button "Terang" [ref=e27] [cursor=pointer]
          - button "Gelap" [ref=e31] [cursor=pointer]
          - button "Sistem" [pressed] [ref=e34] [cursor=pointer]
    - main [ref=e38]:
      - generic [ref=e40]:
        - generic [ref=e41]:
          - generic [ref=e42]:
            - generic [ref=e43]:
              - generic [ref=e44]: Standar Kemenag RI
              - generic [ref=e45]: •
              - generic [ref=e46]: 10 Rajab 1448 H
            - heading "Jadwal Sholat & Adzan" [level=1] [ref=e47]
            - paragraph [ref=e48]: Waktu sholat akurat untuk wilayah DKI Jakarta dan sekitarnya
          - generic [ref=e49]:
            - generic [ref=e50]: "Pilih Kota:"
            - combobox "Pilih Kota:" [ref=e51] [cursor=pointer]:
              - option "DKI Jakarta (DKI Jakarta)" [selected]
              - option "Surabaya (Jawa Timur)"
              - option "Bandung (Jawa Barat)"
              - option "Medan (Sumatera Utara)"
              - option "Semarang (Jawa Tengah)"
              - option "Makassar (Sulawesi Selatan)"
              - option "Palembang (Sumatera Selatan)"
              - option "Yogyakarta (DI Yogyakarta)"
              - option "Denpasar (Bali)"
              - option "Balikpapan (Kalimantan Timur)"
              - option "Banda Aceh (Aceh)"
              - option "Jayapura (Papua)"
        - generic [ref=e52]:
          - generic [ref=e53]:
            - generic [ref=e54]: Menuju Waktu Sholat
            - generic [ref=e55]:
              - heading "Subuh" [level=2] [ref=e56]
              - generic [ref=e57]: 04:12
            - paragraph [ref=e58]: "Waktu tersisa: 6 jam 20 mnt"
          - generic [ref=e59]:
            - button "Putar Adzan Makkah" [ref=e60] [cursor=pointer]
            - button "Adzan Madinah" [ref=e63] [cursor=pointer]
        - generic [ref=e64]:
          - generic [ref=e65]:
            - generic [ref=e66]: Imsak
            - generic [ref=e68]: 04:02
            - generic [ref=e69]: Batas akhir sahur
          - generic [ref=e70]:
            - generic [ref=e71]: Subuh
            - generic [ref=e74]: 04:12
            - generic [ref=e75]: Awal sholat fardhu fajar
          - generic [ref=e76]:
            - generic [ref=e77]: Terbit
            - generic [ref=e79]: 05:37
            - generic [ref=e80]: Matahari terbit (syuruq)
          - generic [ref=e81]:
            - generic [ref=e82]: Dzuhur
            - generic [ref=e84]: 11:52
            - generic [ref=e85]: Matahari tergelincir ke barat
          - generic [ref=e86]:
            - generic [ref=e87]: Ashar
            - generic [ref=e89]: 15:19
            - generic [ref=e90]: Bayangan sama panjang
          - generic [ref=e91]:
            - generic [ref=e92]: Maghrib
            - generic [ref=e94]: 18:08
            - generic [ref=e95]: Waktu berbuka puasa
          - generic [ref=e96]:
            - generic [ref=e97]: Isya
            - generic [ref=e99]: 19:23
            - generic [ref=e100]: Awal waktu sholat malam
        - generic [ref=e101]:
          - generic [ref=e102]:
            - heading "Catatan Disiplin Sholat 5 Waktu Hari Ini" [level=3] [ref=e104]
            - generic [ref=e105]: 0 dari 5 Dikerjakan
          - generic [ref=e106]:
            - button "✓ Subuh Belum dicatat" [ref=e107] [cursor=pointer]:
              - generic [ref=e108]: ✓
              - generic [ref=e109]:
                - generic [ref=e110]: Subuh
                - generic [ref=e111]: Belum dicatat
            - button "✓ Dzuhur Belum dicatat" [ref=e112] [cursor=pointer]:
              - generic [ref=e113]: ✓
              - generic [ref=e114]:
                - generic [ref=e115]: Dzuhur
                - generic [ref=e116]: Belum dicatat
            - button "✓ Ashar Belum dicatat" [ref=e117] [cursor=pointer]:
              - generic [ref=e118]: ✓
              - generic [ref=e119]:
                - generic [ref=e120]: Ashar
                - generic [ref=e121]: Belum dicatat
            - button "✓ Maghrib Belum dicatat" [ref=e122] [cursor=pointer]:
              - generic [ref=e123]: ✓
              - generic [ref=e124]:
                - generic [ref=e125]: Maghrib
                - generic [ref=e126]: Belum dicatat
            - button "✓ Isya Belum dicatat" [ref=e127] [cursor=pointer]:
              - generic [ref=e128]: ✓
              - generic [ref=e129]:
                - generic [ref=e130]: Isya
                - generic [ref=e131]: Belum dicatat
        - generic [ref=e132]:
          - generic [ref=e134]:
            - heading "Jadwal Sholat Bulanan — Desember 2026" [level=3] [ref=e136]
            - paragraph [ref=e137]: Wilayah DKI Jakarta (Koordinat -6.21°, 106.85°)
          - table [ref=e139]:
            - rowgroup [ref=e140]:
              - row [ref=e141]:
                - columnheader "Tanggal" [ref=e142]
                - columnheader "Hari" [ref=e143]
                - columnheader "Imsak" [ref=e144]
                - columnheader "Subuh" [ref=e145]
                - columnheader "Terbit" [ref=e146]
                - columnheader "Dzuhur" [ref=e147]
                - columnheader "Ashar" [ref=e148]
                - columnheader "Maghrib" [ref=e149]
                - columnheader "Isya" [ref=e150]
            - rowgroup [ref=e151]:
              - row [ref=e152]:
                - cell "1" [ref=e153]
                - cell "Sel" [ref=e154]
                - cell "03:56" [ref=e155]
                - cell "04:06" [ref=e156]
                - cell "05:30" [ref=e157]
                - cell "11:44" [ref=e158]
                - cell "15:10" [ref=e159]
                - cell "18:00" [ref=e160]
                - cell "19:13" [ref=e161]
              - row [ref=e162]:
                - cell "2" [ref=e163]
                - cell "Rab" [ref=e164]
                - cell "03:56" [ref=e165]
                - cell "04:06" [ref=e166]
                - cell "05:31" [ref=e167]
                - cell "11:44" [ref=e168]
                - cell "15:10" [ref=e169]
                - cell "18:00" [ref=e170]
                - cell "19:14" [ref=e171]
              - row [ref=e172]:
                - cell "3" [ref=e173]
                - cell "Kam" [ref=e174]
                - cell "03:56" [ref=e175]
                - cell "04:06" [ref=e176]
                - cell "05:31" [ref=e177]
                - cell "11:45" [ref=e178]
                - cell "15:11" [ref=e179]
                - cell "18:01" [ref=e180]
                - cell "19:14" [ref=e181]
              - row [ref=e182]:
                - cell "4" [ref=e183]
                - cell "Jum" [ref=e184]
                - cell "03:56" [ref=e185]
                - cell "04:06" [ref=e186]
                - cell "05:31" [ref=e187]
                - cell "11:45" [ref=e188]
                - cell "15:12" [ref=e189]
                - cell "18:01" [ref=e190]
                - cell "19:15" [ref=e191]
              - row [ref=e192]:
                - cell "5" [ref=e193]
                - cell "Sab" [ref=e194]
                - cell "03:57" [ref=e195]
                - cell "04:07" [ref=e196]
                - cell "05:32" [ref=e197]
                - cell "11:46" [ref=e198]
                - cell "15:12" [ref=e199]
                - cell "18:02" [ref=e200]
                - cell "19:15" [ref=e201]
              - row [ref=e202]:
                - cell "6" [ref=e203]
                - cell "Min" [ref=e204]
                - cell "03:57" [ref=e205]
                - cell "04:07" [ref=e206]
                - cell "05:32" [ref=e207]
                - cell "11:46" [ref=e208]
                - cell "15:13" [ref=e209]
                - cell "18:02" [ref=e210]
                - cell "19:16" [ref=e211]
              - row [ref=e212]:
                - cell "7" [ref=e213]
                - cell "Sen" [ref=e214]
                - cell "03:57" [ref=e215]
                - cell "04:07" [ref=e216]
                - cell "05:32" [ref=e217]
                - cell "11:46" [ref=e218]
                - cell "15:13" [ref=e219]
                - cell "18:03" [ref=e220]
                - cell "19:16" [ref=e221]
              - row [ref=e222]:
                - cell "8" [ref=e223]
                - cell "Sel" [ref=e224]
                - cell "03:58" [ref=e225]
                - cell "04:08" [ref=e226]
                - cell "05:33" [ref=e227]
                - cell "11:47" [ref=e228]
                - cell "15:14" [ref=e229]
                - cell "18:03" [ref=e230]
                - cell "19:17" [ref=e231]
              - row [ref=e232]:
                - cell "9" [ref=e233]
                - cell "Rab" [ref=e234]
                - cell "03:58" [ref=e235]
                - cell "04:08" [ref=e236]
                - cell "05:33" [ref=e237]
                - cell "11:47" [ref=e238]
                - cell "15:14" [ref=e239]
                - cell "18:03" [ref=e240]
                - cell "19:18" [ref=e241]
              - row [ref=e242]:
                - cell "10" [ref=e243]
                - cell "Kam" [ref=e244]
                - cell "03:58" [ref=e245]
                - cell "04:08" [ref=e246]
                - cell "05:33" [ref=e247]
                - cell "11:48" [ref=e248]
                - cell "15:15" [ref=e249]
                - cell "18:04" [ref=e250]
                - cell "19:18" [ref=e251]
              - row [ref=e252]:
                - cell "11" [ref=e253]
                - cell "Jum" [ref=e254]
                - cell "03:59" [ref=e255]
                - cell "04:09" [ref=e256]
                - cell "05:34" [ref=e257]
                - cell "11:48" [ref=e258]
                - cell "15:15" [ref=e259]
                - cell "18:04" [ref=e260]
                - cell "19:19" [ref=e261]
              - row [ref=e262]:
                - cell "12" [ref=e263]
                - cell "Sab" [ref=e264]
                - cell "03:59" [ref=e265]
                - cell "04:09" [ref=e266]
                - cell "05:34" [ref=e267]
                - cell "11:49" [ref=e268]
                - cell "15:16" [ref=e269]
                - cell "18:05" [ref=e270]
                - cell "19:19" [ref=e271]
              - row [ref=e272]:
                - cell "13" [ref=e273]
                - cell "Min" [ref=e274]
                - cell "03:59" [ref=e275]
                - cell "04:09" [ref=e276]
                - cell "05:35" [ref=e277]
                - cell "11:49" [ref=e278]
                - cell "15:16" [ref=e279]
                - cell "18:05" [ref=e280]
                - cell "19:20" [ref=e281]
              - row [ref=e282]:
                - cell "14" [ref=e283]
                - cell "Sen" [ref=e284]
                - cell "04:00" [ref=e285]
                - cell "04:10" [ref=e286]
                - cell "05:35" [ref=e287]
                - cell "11:49" [ref=e288]
                - cell "15:17" [ref=e289]
                - cell "18:06" [ref=e290]
                - cell "19:20" [ref=e291]
              - row [ref=e292]:
                - cell "15" [ref=e293]
                - cell "Sel" [ref=e294]
                - cell "04:00" [ref=e295]
                - cell "04:10" [ref=e296]
                - cell "05:36" [ref=e297]
                - cell "11:50" [ref=e298]
                - cell "15:17" [ref=e299]
                - cell "18:06" [ref=e300]
                - cell "19:21" [ref=e301]
              - row [ref=e302]:
                - cell "16" [ref=e303]
                - cell "Rab" [ref=e304]
                - cell "04:01" [ref=e305]
                - cell "04:11" [ref=e306]
                - cell "05:36" [ref=e307]
                - cell "11:50" [ref=e308]
                - cell "15:18" [ref=e309]
                - cell "18:07" [ref=e310]
                - cell "19:21" [ref=e311]
              - row [ref=e312]:
                - cell "17" [ref=e313]
                - cell "Kam" [ref=e314]
                - cell "04:01" [ref=e315]
                - cell "04:11" [ref=e316]
                - cell "05:36" [ref=e317]
                - cell "11:51" [ref=e318]
                - cell "15:18" [ref=e319]
                - cell "18:07" [ref=e320]
                - cell "19:22" [ref=e321]
              - row [ref=e322]:
                - cell "18" [ref=e323]
                - cell "Jum" [ref=e324]
                - cell "04:01" [ref=e325]
                - cell "04:11" [ref=e326]
                - cell "05:37" [ref=e327]
                - cell "11:51" [ref=e328]
                - cell "15:19" [ref=e329]
                - cell "18:08" [ref=e330]
                - cell "19:22" [ref=e331]
              - row [ref=e332]:
                - cell "19 (Hari ini)" [ref=e333]
                - cell "Sab" [ref=e334]
                - cell "04:02" [ref=e335]
                - cell "04:12" [ref=e336]
                - cell "05:37" [ref=e337]
                - cell "11:52" [ref=e338]
                - cell "15:19" [ref=e339]
                - cell "18:08" [ref=e340]
                - cell "19:23" [ref=e341]
              - row [ref=e342]:
                - cell "20" [ref=e343]
                - cell "Min" [ref=e344]
                - cell "04:02" [ref=e345]
                - cell "04:12" [ref=e346]
                - cell "05:38" [ref=e347]
                - cell "11:52" [ref=e348]
                - cell "15:20" [ref=e349]
                - cell "18:09" [ref=e350]
                - cell "19:23" [ref=e351]
              - row [ref=e352]:
                - cell "21" [ref=e353]
                - cell "Sen" [ref=e354]
                - cell "04:03" [ref=e355]
                - cell "04:13" [ref=e356]
                - cell "05:38" [ref=e357]
                - cell "11:53" [ref=e358]
                - cell "15:20" [ref=e359]
                - cell "18:09" [ref=e360]
                - cell "19:24" [ref=e361]
              - row [ref=e362]:
                - cell "22" [ref=e363]
                - cell "Sel" [ref=e364]
                - cell "04:03" [ref=e365]
                - cell "04:13" [ref=e366]
                - cell "05:39" [ref=e367]
                - cell "11:53" [ref=e368]
                - cell "15:21" [ref=e369]
                - cell "18:10" [ref=e370]
                - cell "19:24" [ref=e371]
              - row [ref=e372]:
                - cell "23" [ref=e373]
                - cell "Rab" [ref=e374]
                - cell "04:04" [ref=e375]
                - cell "04:14" [ref=e376]
                - cell "05:39" [ref=e377]
                - cell "11:54" [ref=e378]
                - cell "15:21" [ref=e379]
                - cell "18:10" [ref=e380]
                - cell "19:24" [ref=e381]
              - row [ref=e382]:
                - cell "24" [ref=e383]
                - cell "Kam" [ref=e384]
                - cell "04:04" [ref=e385]
                - cell "04:14" [ref=e386]
                - cell "05:40" [ref=e387]
                - cell "11:54" [ref=e388]
                - cell "15:21" [ref=e389]
                - cell "18:11" [ref=e390]
                - cell "19:25" [ref=e391]
              - row [ref=e392]:
                - cell "25" [ref=e393]
                - cell "Jum" [ref=e394]
                - cell "04:05" [ref=e395]
                - cell "04:15" [ref=e396]
                - cell "05:40" [ref=e397]
                - cell "11:55" [ref=e398]
                - cell "15:22" [ref=e399]
                - cell "18:11" [ref=e400]
                - cell "19:25" [ref=e401]
              - row [ref=e402]:
                - cell "26" [ref=e403]
                - cell "Sab" [ref=e404]
                - cell "04:05" [ref=e405]
                - cell "04:15" [ref=e406]
                - cell "05:41" [ref=e407]
                - cell "11:55" [ref=e408]
                - cell "15:22" [ref=e409]
                - cell "18:12" [ref=e410]
                - cell "19:26" [ref=e411]
              - row [ref=e412]:
                - cell "27" [ref=e413]
                - cell "Min" [ref=e414]
                - cell "04:06" [ref=e415]
                - cell "04:16" [ref=e416]
                - cell "05:41" [ref=e417]
                - cell "11:56" [ref=e418]
                - cell "15:23" [ref=e419]
                - cell "18:12" [ref=e420]
                - cell "19:26" [ref=e421]
              - row [ref=e422]:
                - cell "28" [ref=e423]
                - cell "Sen" [ref=e424]
                - cell "04:06" [ref=e425]
                - cell "04:16" [ref=e426]
                - cell "05:42" [ref=e427]
                - cell "11:56" [ref=e428]
                - cell "15:23" [ref=e429]
                - cell "18:12" [ref=e430]
                - cell "19:27" [ref=e431]
              - row [ref=e432]:
                - cell "29" [ref=e433]
                - cell "Sel" [ref=e434]
                - cell "04:07" [ref=e435]
                - cell "04:17" [ref=e436]
                - cell "05:42" [ref=e437]
                - cell "11:56" [ref=e438]
                - cell "15:24" [ref=e439]
                - cell "18:13" [ref=e440]
                - cell "19:27" [ref=e441]
              - row [ref=e442]:
                - cell "30" [ref=e443]
                - cell "Rab" [ref=e444]
                - cell "04:07" [ref=e445]
                - cell "04:17" [ref=e446]
                - cell "05:43" [ref=e447]
                - cell "11:57" [ref=e448]
                - cell "15:24" [ref=e449]
                - cell "18:13" [ref=e450]
                - cell "19:27" [ref=e451]
              - row [ref=e452]:
                - cell "31" [ref=e453]
                - cell "Kam" [ref=e454]
                - cell "04:08" [ref=e455]
                - cell "04:18" [ref=e456]
                - cell "05:43" [ref=e457]
                - cell "11:57" [ref=e458]
                - cell "15:24" [ref=e459]
                - cell "18:14" [ref=e460]
                - cell "19:28" [ref=e461]
    - contentinfo [ref=e462]:
      - generic [ref=e463]:
        - generic [ref=e464]:
          - generic [ref=e465]:
            - generic [ref=e466]: Saku Muslim
            - paragraph [ref=e471]: Platform pendamping ibadah umat muslim untuk mempermudah pelaksanaan sholat tepat waktu, membaca dan menghafal Al-Qur'an, menemukan arah kiblat, serta menunaikan zakat.
          - generic [ref=e472]:
            - heading "Fitur Utama" [level=4] [ref=e473]
            - generic [ref=e474]:
              - link "Jadwal Sholat" [ref=e475] [cursor=pointer]:
                - /url: ""
              - link "Al-Qur'an Digital" [ref=e476] [cursor=pointer]:
                - /url: /quran
              - link "Arah Kiblat" [ref=e477] [cursor=pointer]:
                - /url: /kiblat
              - link "Doa & Dzikir" [ref=e478] [cursor=pointer]:
                - /url: /doa-dzikir
              - link "99 Asmaul Husna" [ref=e479] [cursor=pointer]:
                - /url: /asmaul-husna
              - link "Kalkulator Zakat" [ref=e480] [cursor=pointer]:
                - /url: /zakat
              - link "Kalender Hijriah" [ref=e481] [cursor=pointer]:
                - /url: /kalender-hijriah
          - generic [ref=e482]:
            - heading "Standar & Rujukan" [level=4] [ref=e483]
            - paragraph [ref=e484]: Perhitungan waktu sholat mengacu pada standar Kementerian Agama Republik Indonesia (Kemenag RI) dengan sudut Subuh -20° dan Isya -18°. Arah kiblat dihitung menggunakan formula trigonometri bola koordinat Ka'bah Makkah Al-Mukarramah.
        - generic [ref=e485]:
          - paragraph [ref=e486]: © 2026 Saku Muslim. Seluruh hak cipta dilindungi.
          - paragraph [ref=e487]: "\"Sesungguhnya sholat itu adalah fardhu yang ditentukan waktunya atas orang-orang yang beriman.\" (QS. An-Nisa: 103)"
  - alert [ref=e488]
```

# Test source

```ts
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
  287 |     expect(pageErrors).toEqual([]);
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
> 369 |       expect(audit.ungatedPulse, `${route} ungated animate-pulse count`).toBe(0);
      |                                                                          ^ Error: /jadwal-sholat ungated animate-pulse count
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
```