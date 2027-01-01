# Tax GO website

The Tax GO marketing site, built from the Figma file (section "01 Main pages"), with Next.js and Tailwind CSS.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

`npm run build` makes the version you put online, and `npm run start` runs it.

## Pages

| Page | Address | File |
| --- | --- | --- |
| Home | `/` | `app/(site)/page.tsx` |
| Pricing | `/pricing` | `app/(site)/pricing/page.tsx` |
| Features | `/features` | `app/(site)/features/page.tsx` |
| How it works | `/how` | `app/(site)/how/page.tsx` |
| Coming soon | `/coming-soon` | `app/coming-soon/page.tsx` (no footer) |

## Where to change things

| To change | Open |
| --- | --- |
| A link, or point one at a page you have just built | `lib/links.ts` |
| Prices, plans and the comparison table | `lib/pricing.ts` |
| The questions and answers | `lib/faqs.ts` |
| The 32 features | `lib/features.ts` |
| The nine apps on Home | `lib/products.ts` |
| "We are made for how you work" on Home | `lib/audiences.ts` |
| The menus | `lib/nav.ts` |
| Countries and languages | `lib/countries.ts` |
| Colours and text sizes | `app/globals.css` (they follow `../DESIGN.md`) |
| Pictures | `public/images` |

## Good to know

- Pages that are not designed yet open `/coming-soon`. Sign in and Get started open the app on https://taxgoglobal.com.
- This site has Nigerian prices only. Choosing another country opens `/coming-soon`.
- The newsletter form needs somewhere to send addresses. Set `NEXT_PUBLIC_NEWSLETTER_URL` in a file named `.env.local`. Until then, the form says that sign-up is not open yet.
- The dark theme button is switched off, because the dark theme has not been designed.
