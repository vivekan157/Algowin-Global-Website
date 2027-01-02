# Algowin website

The company website, built with Next.js (App Router, TypeScript). Every page has its own address, the two forms send
email, and the text lives in plain files.

## Run it

```
npm install
npm run dev
```

Open http://localhost:3000. Without email settings the forms still work on your machine: each email is printed in the
terminal instead of being sent.

| Command         | What it does                                                         |
| --------------- | -------------------------------------------------------------------- |
| `npm run dev`   | The site on your machine, reloading as you edit                      |
| `npm run build` | The production build. Every page must be listed as static (a circle) |
| `npm test`      | The form checks, then every page in a real browser (see Tests)       |
| `npm run lint`  | Code style check                                                     |

## Where things are

| You want to change                                 | File                       |
| -------------------------------------------------- | -------------------------- |
| Text of the home page, the products, social links  | `content/site.ts`          |
| Menu and footer links                              | `content/nav.ts`           |
| A telecom service (text, pictures)                 | `content/telecom.ts`       |
| GIS, BIM, AI Solutions                             | `content/services.ts`      |
| Job openings                                       | `content/jobs.ts`          |
| Words and panels of the home 3D story              | `content/story.ts`         |
| A picture (one folder per page)                    | `public/images/`           |
| The colour versions in the switch on the home page | `content/themes.ts`        |
| The logo files to send to others                   | `brand/`                   |
| Colours, text sizes, buttons, shared layout        | `app/styles/`              |
| The styles of one page or component                | the `.css` file next to it |
| The fonts (Manrope and Inter)                      | `app/layout.tsx`           |

`app/` has one folder per page address. `components/` has the pieces the pages are built from.

**Styles.** Each component has its styles beside it (`components/Nav.tsx` and `components/Nav.css`), and a page that has
styles of its own has them in its folder (`app/careers/careers.css`). What every page shares is in `app/styles/`.
`app/globals.css` is only the list that loads these files. Keep the order of that list: a later file wins over an earlier
one. A new style file must be added to the list, or it is not loaded. Class names are shared by the whole site, so give a
new class a name no other file uses.

### Common jobs

- **Change a text.** Edit the content file. In the headline at the top of a page, words between two stars start on a new line:
  `"Fiber design, from the street to the *doorstep.*"`
- **Replace a picture.** Save the new picture over the old one, same name, as WebP (quality 85 is enough). Each page has its own folder in `public/images/`:
  `top.webp` is the wide picture at the top of the page, 1920 pixels wide or more, and a service picture has the name of its key, as in the address:
  `/telecom#das` shows `telecom/das.webp`. The text beside each picture in the content files says what it shows.
  Service pictures are 3:2 or 5:4 and 1100 pixels wide or more. Keep words and important things a little away from the edges: the frame cuts a thin strip there.
  `images/share.jpg` (1200 x 630) is the picture people see when they share a link to the site. That one stays a JPG.
- **Add a job.** Copy an entry in `content/jobs.ts`. Leave out `example: true` on a real opening.
  An empty list shows "There are no open roles right now."
- **Add a telecom service.** Add its entry to one of the two blocks in `content/telecom.ts` and save its picture as `public/images/telecom/<key>.webp`.
  Correct the count in words there too ("eight services", "four wireless services"). The menu and the footer follow by themselves.
- **Add any other page.** Make `app/<address>/page.tsx`, end it with `<SiteEffects />`, and add the address to
  `lib/pages.ts` (the sitemap and the tests read that list).
- **Change the font.** Headlines and names use Manrope, everything else uses Inter. To change one, change the family in `app/layout.tsx`.
  The home story uses Inter for its large words too (`.story` in `components/Story.css`).
- **Change the colour version.** There are four: Mixed (what a new visitor sees), Original, Version 1 and Version 2. Their colours are in
  `app/styles/colours.css`, the 3D story's in `LOOK` in `public/story/story3d.js`. The first one in
  `content/themes.ts` is what a new visitor sees. To show only one, leave only its line there and remove `<ThemeSwitch />` from `app/page.tsx`.

## House rules

1. Text sizes come only from the list at the top of `app/styles/text.css` (`--fs-...`). No new sizes.
2. Buttons are only `.btn` with `.btn-p` (yellow) or `.btn-g` (outline).
3. Plain text: no middle dots between words, no labels in capital letters.
4. Every page ends with `<SiteEffects />`. It makes the text and pictures appear while scrolling; without it they stay hidden.
   The shared motion (scroll reveals, layers that slide over each other, page change) is in `components/SiteEffects.css`. A new folder that
   holds several pages needs a `template.tsx` with `export { default } from "../template";` for the page change.
   Put the text of an `h1` or `h2` in `<Em text="..." />`, so its words rise one after another.
5. Every section starts with `<SectionHead />` (label, headline, sentence) and sits in the page's `<div className="hb">`.
   The order is: blue top, light section, blue band (`.lite` or `<FactBand />`), light section, demo block. Never two blue parts in a row.
6. A component looks things up inside itself (a `ref`), never with `document.getElementById`. Next keeps the pages
   you visited before in the document, hidden, so the same id can exist twice.

## The home 3D story

The picture is drawn by plain scripts in `public/story/` (three.js), not by React. `components/Story.tsx` holds the
words and panels, `components/StoryEngine.tsx` loads the scripts and connects the two. The positions in
`content/story.ts` (`stops`, `turns`, `from`, `to`) belong to the camera path inside `public/story/story3d.js`:
change them only together with that file. Add `?nogl` to the address to see the simple version used on devices
without WebGL 2.

## Forms and email

Both forms post to `app/api/`, which checks the fields (`lib/validate.ts`) and sends one email through
[Resend](https://resend.com) (`lib/mail.ts`).

- A demo request and a job application with its resume both go to the inbox in `MAIL_TO`.
- Settings (copy `.env.example` to `.env.local`; on the host, enter them in its settings, never in the code):
  `RESEND_API_KEY`, `MAIL_FROM`, `MAIL_TO`, `NEXT_PUBLIC_SITE_URL`.
- If sending fails, the visitor is told to write to the inbox directly, so no request is lost silently.
- A resume must be PDF or Word and at most 4 MB.
- Spam: a hidden field that people leave empty and robots fill. If spam reaches the inbox, add Cloudflare Turnstile.

## Tests

`npm test` runs:

- `lib/validate.test.ts`: good form input passes, each kind of bad input is refused.
- `tests/smoke.spec.ts`: every page opens, has one main headline, shows all its pictures, hides nothing, reports no error.
- `tests/forms.spec.ts`: the two forms in the browser. No test sends a real email.

The page tests use the Edge browser that comes with Windows. On another system change `channel` in `playwright.config.ts`.

## Before going live

1. Host: create the project from this repository (Vercel is the simplest for Next.js; Netlify also works) and enter the settings from `.env.example`.
2. Resend: add the domain and its DNS records, so the emails are not marked as spam. `MAIL_FROM` must use that domain.
3. Point the domain to the host and check that https works.
4. Send one real demo request and one real application with a resume on the live address.
5. Add the site and `https://<domain>/sitemap.xml` to Google Search Console.

Still needed from the client: the colour version, real photos, project names, confirmed numbers, product text,
job openings, social links, approval of the privacy policy and the terms (both are drafts).
