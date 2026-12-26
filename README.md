# Dream Trillions website

The new website for Dream Trillions (Pvt) Ltd, built with [Next.js](https://nextjs.org).

## Run it on your computer

You need [Node.js](https://nodejs.org) 22 or newer.

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

## Where things are

| Folder | What is in it |
| --- | --- |
| `content/` | The text, services, menu, phone number and email. Change wording here. |
| `app/` | One folder per page. `app/page.tsx` is the home page. |
| `components/` | Parts shared by every page, such as the header and footer. |
| `public/images/` | Logo and photos. Smaller copies are made by themselves each time you run or build the website. |
| `app/globals.css` | Brand colours, buttons and basic text styles. |
| `.github/workflows/deploy.yml` | Puts the website online, and holds its settings. |

### Common changes

- **Phone, email or menu:** `content/site.ts`
- **Services:** `content/services.ts`. The menu, the service cards and the footer all update from this one list.
- **Page text:** `content/home.ts`, `content/about.ts`, `content/careers.ts` and `content/contact.ts`
- **Case studies:** `content/case-studies.ts`. Use only real, measured results.
- **Team:** `content/team.ts`. The Team page and its links appear once the first person is added.
- **Open jobs:** the `jobs` list in `content/careers.ts`
- **A new page:** add its folder in `app/`, then add its address to `app/sitemap.ts`.

## Forms

The contact, booking and job forms send their answers to the company's forms service, which is a separate project and emails them to the company mailbox. The website needs one setting for this, listed in `.env.example`:

- `NEXT_PUBLIC_API_URL`: the address of the forms service, for example `https://forms.example.com`

On your computer, copy `.env.example` to `.env.local` and fill it in. For the live website, fill it in at the top of `.github/workflows/deploy.yml`. Without it, the forms can only tell visitors to email or call, so the website is not published.

## Google and visitor statistics

Both are off until their setting is filled in at the top of `.github/workflows/deploy.yml`:

- `GOOGLE_SITE_VERIFICATION`: proves to [Google Search Console](https://search.google.com/search-console) that the site is yours. Then submit `/sitemap.xml` there.
- `NEXT_PUBLIC_CLOUDFLARE_ANALYTICS_TOKEN`: turns on [Cloudflare Web Analytics](https://www.cloudflare.com/web-analytics/), which is free and uses no cookies.

## Publishing

`npm run build` writes the finished website to the `out` folder as plain files. To look at that version on your computer, run `npx serve out`.

The website is hosted on GitHub Pages, from the repository `KirushnanKithurshika/DTW`. Every change to its `main` branch goes online by itself after a few minutes, through `.github/workflows/deploy.yml`. In any other repository, that file does nothing.

To undo a change, revert it on `main`. The domain is set in that repository under Settings, Pages.

## Before publishing a change

```bash
npm run lint
npm run typecheck
npm run build
```
