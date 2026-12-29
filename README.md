# سعراتي · Kalori

حساب السعرات والبروتين حسب وجبات يوم الجيم: الصباح، قبل الجيم، بعد الجيم، الغداء، العشاء. عربي وإنجليزي، يعمل بدون إنترنت، وكل البيانات تبقى على الجوال.

A calorie and protein tracker built around a training day. Arabic and English, offline, no accounts, no server.

- Plain HTML, CSS and JavaScript, no build step.
- `core.js` holds the foods, the plan and the sums. `app.js` is the interface. `sw.js` keeps the app on the phone.
- After changing any file, raise `VERSION` in `sw.js` so phones pick up the new files.

`npm start` serves it at http://localhost:8090/Kalori/. `npm test` checks the numbers, `npm run e2e` drives the app at iPhone size (needs Playwright).

Food values are approximate, from USDA tables. Fonts: Changa and IBM Plex Sans Arabic, SIL Open Font License (see `fonts/`).
