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
| Global tax coverage | `/tax-coverage` | `app/(site)/tax-coverage/page.tsx` |
| Help Center | `/help` | `app/(site)/help/page.tsx` |
| Accountants and tax experts | `/accountants` | `app/(site)/accountants/page.tsx` |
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
| Tax rates by country | `lib/tax-countries.ts` (a new country also needs its flag in `public/flags.svg`) |
| US sales tax by state | `lib/us-states.ts` |
| Help Center topics, guides and search | `lib/help.ts` (its questions are in `lib/faqs.ts`) |
| Accountant services, and who does what | `lib/accountants.ts` |
| The menus | `lib/nav.ts` |
| Countries and languages | `lib/countries.ts` |
| Colours and text sizes | `app/globals.css` (they follow `../DESIGN.md`) |
| Pictures | `public/images` (`lines` has the line patterns on the accountants page, `faces` the people, `logos` the product logos) |

## The chat

Preston answers questions in the corner of every page, from what this website says. A search finds the passages that fit the question (`lib/assistant/search.ts`), and Claude writes the answer from those passages only, with links to the pages it used.

Without a Claude account connected, the chat still answers simple questions, in the website's own words, and says so when it does not know. It does the same when Claude cannot be reached.

To connect it, sign in on your own computer, or set a key where the website is hosted:

```bash
ant auth login   # or set ANTHROPIC_API_KEY, ant CLI: https://platform.claude.com/docs/en/cli-sdks-libraries/cli/quickstart
```

Each answer costs a little, so set a spending limit for the key as well.

| To change | Open |
| --- | --- |
| What it knows about prices, questions, apps, features and tax | nothing extra: it reads the files in `lib` (see `lib/assistant/facts.ts`) |
| What it knows from other words on the pages | run `npm run knowledge` after you change them, while the site is running. Give the address if it is not on port 3100: `npm run knowledge -- http://localhost:3000` |
| How it behaves and writes | `SYSTEM` in `lib/assistant/answer.ts` |
| Words that mean the same, such as "bookkeeper" and "accountant" | `SAME` in `lib/assistant/search.ts` |
| The window, the button and the invitation after a minute | `components/chat` |
| How many messages one visitor can send | `lib/assistant/guard.ts` |

`npm run test:assistant` asks it over 80 questions and checks that it finds the right answers. Run it after changing any of these. It does not call Claude.

"Talk to a person" sends the chat, name and email to the address in `CHAT_INBOX_URL`, such as a help desk or Zapier. Until that is set, the chat gives the phone number.

## Motion

Sections ease in once on computers. On phones each section only fades in, as one piece. People who ask for less motion see everything in place. Cards never lift or cast a shadow: under the pointer only their border, background or picture changes.

| To change | Open |
| --- | --- |
| How sections ease in (`Reveal`, `RevealItem`) | `components/motion/reveal.tsx` (Motion, the new name of Framer Motion) |
| The fade on phones (`SectionFade`) | `components/motion/section-fade.tsx`. Each page has it as its last line, so add it to new pages too |
| The highlight that slides between options | `components/motion/glide.tsx` |
| Prices whose digits roll | `components/motion/rolling-number.tsx` (NumberFlow) |
| The moving step icons on How it works | files in `public/lottie`, played by `components/motion/lottie-icon.tsx` |
| Page titles, button text, arrows, link underlines, the large name in the footer | the "Motion" part at the end of `app/globals.css` |
| The pictures that act out what they show | `lib/scenes.ts` |

## Good to know

- Pages that are not designed yet open `/coming-soon`. Sign in and Get started open the app on https://taxgoglobal.com.
- A link can open any country or state on the tax page, such as `/tax-coverage#kenya` or `/tax-coverage#us-texas`.
- The guides and topics on the Help Center have no pages yet, so they open `/coming-soon`. When they do, give them addresses at `guide` and `helpTopic` in `lib/links.ts`.
- The Help Center search looks through the guides, topics, questions and tax rates in `lib/help.ts`. It needs no server.
- The people, amounts and places in the pictures on the accountants page are examples. Request an introduction opens `/coming-soon` until the contact page is built.
- The tax calculator has the exact rate for Houston only. Other US ZIP codes get the average rate in their state, and it says so.
- This site has Nigerian prices only. Choosing another country opens `/coming-soon`.
- The newsletter form needs somewhere to send addresses. Set `NEXT_PUBLIC_NEWSLETTER_URL` in a file named `.env.local`. Until then, the form says that sign-up is not open yet.
- The dark theme button is switched off, because the dark theme has not been designed.
