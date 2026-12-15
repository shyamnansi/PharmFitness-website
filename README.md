# Pharm Fitness website

The source code for pharmfitness.co.uk. This is a static website built with Next.js (App Router), TypeScript and CSS Modules, and hosted on Netlify.

## What's in this folder

| Path | What it is |
| --- | --- |
| `lib/content.ts` | All of the site's words: hero, results, goals, steps, programmes and prices, FAQs and Instagram posts. Most text changes happen here. |
| `lib/legal.json` | Privacy policy and terms text. |
| `app/` | One folder per page: home (`page.tsx`), `about`, `testimonials`, `apply`, `privacy`, `terms`. Also `layout.tsx` (header, footer, fonts, site title), `sitemap.ts` and `robots.ts`. |
| `components/` | One component and CSS module per section (Hero, MeetShyam, Results, Pricing and so on). |
| `public/images/` | Every photo on the site. To swap a photo, replace the file and keep its name. |
| `public/_redirects` | Sends old addresses (`/contact.html` and so on) to the new pages. |
| `public/_headers` | Cache settings for images and scripts. |
| `public/__forms.html` | Registers the "application" form with Netlify Forms. Don't delete it, or applications stop arriving. |
| `netlify.toml` | Netlify build settings. |

## Run it on your computer

You need Node.js 22 (the LTS version from nodejs.org).

```
npm install
npm run dev        # http://localhost:4180
```

On a Mac you can also double-click **Start preview.command** instead.

The apply form can't send from your own computer. It shows a "Local preview: nothing was sent" note instead.

## Build

```
npm run build
```

This writes the finished site to `out/`. That folder is all Netlify needs.

## Deploying on Netlify

**Option A: Git (recommended).** Put this folder in a GitHub repository, then in Netlify choose Project configuration → Build & deploy → Link repository. `netlify.toml` already sets:

- Build command: `npm run build`
- Publish directory: `out`
- Node version: 22

From then on, every change pushed to the main branch goes live by itself in about a minute.

To create the repository from this folder:

```
git init
git add .
git commit -m "Pharm Fitness website"
git branch -M main
git remote add origin https://github.com/<account>/pharm-fitness.git
git push -u origin main
```

**Option B: Drag and drop.** Run `npm run build`, open the project's Deploys page in Netlify, and drop the `out` folder onto it.

**Roll back.** On the Deploys page, click an earlier deploy and choose "Publish deploy".

## Forms

The apply form is a Netlify Form called `application`. Submissions appear in Netlify under Forms. Email alerts are set under Project configuration → Notifications → Emails and webhooks → Form submission notifications.

After any change to the form, send one test application from the live site.

If you add or rename a form field, make the same change in `public/__forms.html` as well as in `components/ApplyForm.tsx`. Netlify only records the fields it finds in that file.

## Common edits

- **Change text or prices:** edit `lib/content.ts`.
- **Add a client result:** add the before and after photos to `public/images/results/` as `<name>-before.jpg` and `<name>-after.jpg` (800×1000). Then add an entry to `results` (home carousel) and to `transformations` (Testimonials page) in `lib/content.ts`.
- **Update the Instagram strip:** the posts are a saved snapshot from 9 Nov 2026. They're listed in `lib/content.ts`, with images in `public/images/instagram/`. To make the strip update itself, connect the Instagram Graph API or a feed service such as Behold.
- **Add a page:** create `app/<name>/page.tsx`, then add the page to `app/sitemap.ts` and to the navigation in `components/Header.tsx`.

## Design rules

These keep the site consistent:

- All-black background. The only typeface is Hanken Grotesk; Anton is used for the logo alone.
- Headings in sentence case.
- No em dashes in the copy.
- Square white buttons. Rounded "pill" buttons appear only on the pricing cards.
- Real photos of Shyam and real clients only. No stock images or AI-generated people.

## Copy to confirm

Lines marked `// DRAFT` in `lib/content.ts` were written during the redesign and still need sign-off.
