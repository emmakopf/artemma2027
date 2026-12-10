# Artemis & Emma · 2027

Wedding website, built with [Astro](https://astro.build) as a static site.

## Commands

| Command         | What it does                                                 |
| --------------- | ------------------------------------------------------------ |
| `npm install`   | Install dependencies                                         |
| `npm run dev`   | Start the dev server at `http://localhost:4321/artemma2027/` |
| `npm run check` | Type-check, including that both languages match              |
| `npm run build` | Build the static site into `dist/`                           |

## Publishing

The site is published with GitHub Pages at <https://emmakopf.github.io/artemma2027/>. Every push to `main` builds and deploys it through `.github/workflows/deploy.yml`.

The site is served under `/artemma2027/`, which is the `base` in `astro.config.mjs`. Build links with `localizePath` (pages) or `withBase` (other files, such as those in `public/`), both of which add that prefix, instead of writing paths that start with `/`.

## Text and translations

All visible text except our names lives in [`src/i18n/translations.json`](src/i18n/translations.json), as two trees with the same shape: `en` and `cn` (Simplified Chinese). The `cn` tree is currently a copy of the English and is waiting for translations.

- English pages are served at `/`, `/schedule/`, and so on. Chinese pages are served at `/cn/`, `/cn/schedule/`, and so on. The EN / 中文 switch in the navbar links between the two versions of the same page.
- Every key must exist in both trees. `npm run check` fails if a key is missing from either one.

Our names, page URLs, photos, and contact details are in [`src/site.ts`](src/site.ts).

## Pages

Each page is one file in `src/pages/[...lang]/` and builds in both languages. Every page except the home and contact pages currently shows the "coming soon" placeholder from `src/components/BlankPage.astro`.

The contact page lists our phone numbers, WeChat IDs, and emails, plus our joint wedding email, from `CONTACTS` in `src/site.ts`.

### Save the date

`/save-the-date/` (and `/cn/save-the-date/`) is a standalone page to send out before the invitations, so it is not in the navbar. An envelope opens when the page loads, and tapping a card takes it out: a photo, the save-the-date card, and a diner-style guest check with the location.

- The date is `WEDDING_DATE` in `src/site.ts`. It only needs changing in one place:
  - The save-the-date card is a page from a Chinese wall calendar, in English and Chinese. Its lunar date and its year, month and day pillars (干支) are worked out from the date in `src/components/save-the-date/almanac.ts`.
  - The guest check uses the date as its check number (MMDDYY).
- The photo is `PHOTOS.saveTheDate` in `src/site.ts`. It sits in an olive die-cut frame and is cropped to fill the frame's window, so a portrait photo with the faces near the middle works best. The frame's outline (`photo-frame.svg`) and felt texture (`photo-frame-texture.webp`) are in `src/assets/save-the-date/`.
- The text, including the venue and address on the guest check, is under `saveTheDate` in `translations.json`.
- The envelope and cards are in `src/components/save-the-date/`.
- The plum blossom painting and the 囍 paper-cut tucked behind the cards are decorative inserts in `src/assets/save-the-date/`. Both are cut-out PNGs with transparent backgrounds. The paper-cut is a white silhouette that the envelope uses as a mask, so its colour is set in CSS (`--burgundy`).
