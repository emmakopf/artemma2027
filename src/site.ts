import type { Dictionary } from './i18n';

export const COUPLE = { first: 'Artemis', second: 'Emma' } as const;

export type PageKey = keyof Dictionary['nav'];

export const PAGE_PATHS: Record<PageKey, string> = {
  home: '/',
  ourStory: '/our-story/',
  schedule: '/schedule/',
  travel: '/travel/',
  dressCode: '/dress-code/',
  faq: '/faq/',
  registry: '/registry/',
  rsvp: '/rsvp/',
  contact: '/contact/',
};

export const NAV = Object.keys(PAGE_PATHS) as PageKey[];

// Prefixes a root-relative path ('/schedule/') with the base the site is served under (see astro.config.mjs).
export const withBase = (path: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + path;

// Shown on the contact page. Phone numbers include the country code for guests calling from abroad.
export const CONTACTS = {
  people: [
    { name: 'Artemis Liu', phone: '+1 (929) 508-1123', wechat: 'Artemisfowl101', email: 'chunliu89@outlook.com' },
    { name: 'Emma Kopf', phone: '+1 (757) 761-2111', wechat: 'emmakopf', email: 'emmakopf@gmail.com' },
  ],
  joint: 'artemisemma2027@gmail.com',
};

// Standalone page for sending out ahead of the invitations, so it isn't in NAV.
export const SAVE_THE_DATE_PATH = '/save-the-date/';

// Expected date (YYYY-MM-DD). The save-the-date card formats it for each language,
// and the guest check uses it as the check number (MMDDYY).
export const WEDDING_DATE = '2027-09-25';

type ChapterKey = keyof Dictionary['home']['story']['chapters'];

// Placeholder photos — swap for real ones (e.g. files in src/assets) later.
export const PHOTOS: { hero: string; saveTheDate: string; chapters: Record<ChapterKey, string> } = {
  hero: 'https://picsum.photos/id/1011/1000/1000',
  saveTheDate: 'https://picsum.photos/id/1005/800/800',
  chapters: {
    howWeMet: 'https://picsum.photos/id/1060/600/800',
    lifeTogether: 'https://picsum.photos/id/342/600/800',
    proposal: 'https://picsum.photos/id/399/600/800',
  },
};
