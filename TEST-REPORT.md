# Test Report — Calendar site, 23 Dec 2026
Method: Node unit tests on assets/common.js + headless Chromium (CDP) driving every page/control at 1280px desktop and 375px mobile, served via python http.server (all 7 files HTTP 200) and file://.

## Unit tests: 16 pass / 0 fail
- 2027 holiday list exact match, 17 days in order — PASS
- 2026 国民の休日 9/22, 振替休日 5/6 — PASS
- 六曜 13 sample dates 2027 vs benri.com — PASS (list in README)

## Browser tests: 36 pass / 0 fail, console errors 0
Index: title, 12 month cards, holiday names in cells, 六曜 shown, date click detail (元日/仏滅), copy button, month view, next month, Monday-start, 六曜 hide/show, year nav 2028, today button, dark toggle, mobile no h-overflow — all PASS
Rokuyo: monthly counts, 6 meaning cards, 大安 filter dims others, next month, mobile no h-overflow — PASS
Holidays: 17 rows, 合計17日, next-holiday countdown, 連休 shown, 2028 switch, mobile no h-overflow — PASS
Monthly: memo lines, memo/六曜 toggles, Monday-start + next month, mobile no h-overflow — PASS
Age: 101 rows, 1990 -> 37歳/平成2年 highlight, mobile no h-overflow — PASS
Print: @media print + @page A4 present in style.css — PASS (physical print not tested)

## Screenshots (screenshots/)
index-desktop.png, index-mobile.png, index-desktop-dark.png, rokuyo-desktop/mobile.png, holidays-desktop/mobile.png, monthly-desktop/mobile.png, age-desktop/mobile.png (11 files)
Visually checked index desktop + mobile: clean, nothing cut, no overlap.

## Not verified
Real Safari/phone, physical A4 print, clipboard permission on file://, 2028 equinox independent source check.

## Gap-complete phase tests (23 Dec 2026)
Unit: 28 pass / 0 fail — holidays 17 regression, sekki 24 + 立春2/4・夏至6/21・冬至12/22 (NAO), 天赦日 exact 6 dates, 一粒万倍日 60 + Jan list exact, 寅の日 1/11・1/23 + 30/year, dayKanshi anchor 庚辰, 年間休日2027=120 (104+16), 有給1日 GW7連休・2日 max9連休, age before/after birthday, 還暦1967, era boundaries 2019-04-30/05-01・1989-01-07, 干支2027=未, moon range, CSV 366 lines, XLS table, ICS validity + rokuyo ICS 365 events, rokuyo regression.
Browser (Playwright Chromium, desktop1280 + mobile375): 80 pass / 0 fail, console/page errors 0 (one duplicate-script error on era.html found and fixed, rerun clean). Every new control clicked: moon/kichi toggles, school-year, detail panel (天赦日・寅の日・guide・moon), year XLS/HTML downloads, dark, rokuyo explainer + 天赦日 filter + weekend-大安 list + rokuyo/sekki ICS downloads, holidays stats/paid-leave/sekki24/instructions/combined ICS/XLS, monthly big-memo/mini/BW/simple/landscape/moon/SVG/XLS, age kanreki/before-after/DOB calc/school table/XLS, era conversions + eto table. Mobile overflow 0 on all 6 pages. Fresh screenshots incl. era-desktop/mobile (13 files).
### Gap checklist (gap -> source -> implemented -> proof)
1. Direct Excel/PDF downloads (competitors happylilac/motenashio, 知恵袋 Excel demand) -> XLS/CSV year+month+holidays+age, printable HTML annual, SVG, honest print-to-PDF + A4縦横/BW -> download events + content unit tests PASS.
2. 年齢早見表 depth (知恵袋 Excel age, nenrei-hayami) -> before/after, 還暦 highlight, DOB calc, school table, Excel -> unit + browser PASS.
3. Rokuyo decision help (Reddit wedding/funeral, AskAJapanese confusion) -> weekend-大安 list, per-type guidance, explainer -> browser PASS; no 大安 page created.
4. iCal subscribable (Reddit r/japanlife, 知恵袋 Google Calendar) -> holidays/rokuyo/sekki/combined .ics + import steps; subscription pending domain -> ICS unit + download PASS.
5. Holiday planning numbers (competitor 連休/有給 content) -> 年間休日120日, 連休, 有給 examples -> unit + browser PASS.
6. 月齢/満月 (満月カレンダー demand in sheet) -> approx moon age + markers labelled 概算 -> unit + browser PASS.
7. 吉日 stacking (arachne/damaha competitors) -> 寅の日・天赦日・一粒万倍日 all implemented + verified vs sources -> unit exact-match PASS.
8. Print variants (note memo demand, happylilac variants) -> 大枠メモ/mini/A4横/BW/simple/4月始まり -> browser PASS.
9. Era conversion confusion (Quora) -> era.html converter + 干支早見表 -> unit boundaries + browser PASS.
10. 二十四節気 (知恵袋 iCal demand) -> detail + holidays list + ICS, NAO 2027 table -> unit + browser PASS.

## Colour identity + deploy phase (23 Dec 2026)
- Deep indigo "Indigo Night" palette applied, dark default, light toggle; see COLOR-PLAN.md.
- Headless Chromium: 6 pages x desktop1280/mobile375 dark-default -> light -> dark toggle, overflow 0, console errors 0: 12/12 PASS. Unit re-check: 2027 holidays 17 + 3/22 substitute + 5 rokuyo samples: PASS (total 13/13).
- Screenshots refreshed: screenshots/index-desktop-dark.png, index-mobile-dark.png.

## Fix batch tests (23 Dec 2026)
Unit/static: 49 pass / 0 fail — holidays17, rokuyo sample, kyureki label, moonEvents 24–26 both types, businessDays Jan2027=19, 天赦日=6, share LINE/X hrefs, all new files exist, sitemap 10 URLs, robots Sitemap line, 10 pages canonical+OG+JSON-LD+skip-link+nav10, no .html nav links, no 大安 title.
Browser (Playwright Chromium, local clean-URL server): 37 pass / 0 fail — 10 pages desktop1280 + mobile375 overflow 0 all, screenshots refreshed (20 files), 吉日 default visible, 旧暦 toggle, detail share x2, nav tap height 44px measured, monthly A3 landscape+2ヶ月+large-font+B5 @page verified, countdown/moon(>=24 rows)/kichijitsu stack/days(364日・+100日)/age 厄年・七五三, custom 404 status+heading, SW activated + offline reload home PASS, console/page errors 0 (excluding intentional 404 resource fetch in test).
Found+fixed during sweep: age.html missing </script> before 厄年 script; holidays mobile overflow from long subscription URL (code word-break).

## Unique features tests (23 Dec 2026)
Unit (node, common.js + qrcode lib): 20 pass / 0 fail — parseDateList (formats+invalid reject), scoreDate 大安祝日 high / 仏滅 low, finder top10 sorted + blackout excluded + trade-offs + reasons, contract 寅の日 bonus > moving, myHolidaysCalc default total 120 = offStats, company +2 = 122, お盆 break, Sunday-only fewer, bridge1/2 leave-day counts, parseICS (VALUE=DATE + datetime + escaped comma), parseCSVEvents, qrSvg renders 870 rects, shareConfigHtml, holidays17 regression.
Browser (Playwright Chromium, local clean-URL server): 48 pass / 0 fail — 14 pages desktop1280 + mobile375 all 200, overflow 0, nav 14, console/page errors 0; finder 10 cards + QR + URL params + moving rerun + config-from-URL restore; myholidays default 120, company input 122 + bridges, QR, CSV download; overlay memo/sticker/colour save + localStorage persist after reload + .ics import stored; family rows + cell edit persist; 404 status + nav14; SW active (koyomi-v2) + offline /finder from cache. Screenshots: finder/myholidays/overlay/family desktop+mobile (8 new).

## Live bug: finder/myholidays blank in owner Chrome (23 Dec 2026)
Root cause: stale cached assets/common.js. _headers gave /assets/* max-age=604800 (7 days) with unversioned URLs, so owner browser kept fix-batch common.js (no parseDateList/findDates/myHolidaysCalc) while loading new finder/myholidays HTML -> ReferenceError in run() -> empty results. Overlay/family used older functions, so they appeared fine. Live files verified byte-identical to local (md5 SAME finder/myholidays/common.js/sw.js).
Reproduced headless: fresh common.js = finder 10 cards (top 2027-04-29, 95点), myholidays 年間休日数 120日; old common.js (git HEAD~1) injected = 0 cards, "parseDateList is not defined" both pages — exact owner symptom.
Fix: asset URLs versioned ?v=3 in all 15 HTML (common.js/style.css/qrcode.min.js), SW cache koyomi-v3 + versioned precache + fetch cache:"no-cache" revalidate, _headers assets max-age 86400 must-revalidate, stale-JS guard message+reload button on finder/myholidays. RULE: bump ?v=N + SW cache name on every JS/CSS change.
Retest: stale-cache simulation (old URL cached, ?v=3 fetched fresh) = finder 10 cards + myholidays 120日, errors 0. Sweep 14 pages x 1280/375 = 28/28 pass, overflow 0, pageerrors 0, SW koyomi-v3 cache created. Not verified: owner Chrome after redeploy (parent to verify live), QR phone scan.

## Redesign v4 sweep (23 Dec 2026)
- Playwright Chromium desktop1280 + mobile375: 14 pages x2 = 28/28 PASS, overflow 0, console/page errors 0, H1 present.
- Interactions: 14 tool cards, date click detail, mobile hamburger opens nav, theme toggle dark->light, finder 10 rank cards.
- Screenshots visually inspected: index-desktop, index-mobile, index-desktop-light, finder-desktop, tools-desktop (hero illustration, gradient, cards render; monthNav hidden bug fixed with [hidden] rule).
- Not verified: real phone/Safari, physical print.
