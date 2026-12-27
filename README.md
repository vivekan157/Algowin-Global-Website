# Algowin website

The company website, built with Next.js (App Router, TypeScript). It is the approved design `final-mock.html`
(one folder up) rebuilt as real pages: every page has its own address, the two forms send email, and the text lives
in plain files.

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

| You want to change                                                                        | File                  |
| ----------------------------------------------------------------------------------------- | --------------------- |
| Text of the home page, the numbers, the six stages, social links, the two inbox addresses | `content/site.ts`     |
| Menu and footer links                                                                     | `content/nav.ts`      |
| A telecom service (text, facts, tools, pictures)                                          | `content/telecom.ts`  |
| GIS, BIM, AI Solutions                                                                    | `content/services.ts` |
| Job openings                                                                              | `content/jobs.ts`     |
| Words and panels of the home 3D story                                                     | `content/story.ts`    |
| A picture                                                                                 | `public/images/`      |
| Colours, text sizes, buttons, shared layout                                               | `app/styles/`         |
| The styles of one page or component                                                       | the `.css` file next to it |
| The font (Inter)                                                                          | `app/layout.tsx`      |

`app/` has one folder per page address. `components/` has the pieces the pages are built from; each file starts with
a comment that says what it is.

**Styles.** Each component has its styles beside it (`components/Nav.tsx` and `components/Nav.css`), and a page that has
styles of its own has them in its folder (`app/careers/careers.css`). What every page shares is in `app/styles/`.
`app/globals.css` is only the list that loads these files. Keep the order of that list: a later file wins over an earlier
one. A new style file must be added to the list, or it is not loaded. Class names are shared by the whole site, so give a
new class a name no other file uses.

### Common jobs

- **Change a text.** Edit the content file. In a headline, words between two stars are shown in yellow:
  `"Fiber design, from the street to the *doorstep.*"`
- **Replace a picture.** Save the new picture over the old one in `public/images/`, same name, JPG.
  `images/IMAGE-LIST.txt` (one folder up) says what each picture should show and its size.
- **Add a job.** Copy an entry in `content/jobs.ts`. Leave out `example: true` on a real opening.
  An empty list shows "There are no open roles right now."
- **Add a telecom service.** Add its entry in `content/telecom.ts`, then copy `app/telecom/das/page.tsx` into
  `app/telecom/<key>/page.tsx` and change the key inside. The test fails if the second step is forgotten.
- **Add any other page.** Make `app/<address>/page.tsx`, end it with `<SiteEffects />`, and add the address to
  `lib/pages.ts` (the sitemap and the tests read that list).
- **Change the font.** The site uses Inter everywhere. To change it, change the family in `app/layout.tsx`.
- **Change the colour version.** The five versions are in `app/styles/colours.css`, under "Colour versions 2 to 5".
  The site shows version 1, the colours above that line. Each other version is a block switched off by a line with `/*` above it and a line with `*/` below it: delete those
  two lines to use that version, put them back to switch it off. Only one block may be open at a time.

## House rules

1. Text sizes come only from the list at the top of `app/styles/text.css` (`--fs-...`). No new sizes.
2. Buttons are only `.btn` with `.btn-p` (yellow) or `.btn-g` (outline).
3. Plain text: no middle dots between words, no labels in capital letters.
4. Every page ends with `<SiteEffects />`. It makes the text and pictures appear while scrolling; without it they stay hidden.
5. A component looks things up inside itself (a `ref`), never with `document.getElementById`. Next keeps the pages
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

- Book a demo goes to `salesEmail`, a job application with its resume goes to `careersEmail`. Both are in `content/site.ts`.
- Settings (copy `.env.example` to `.env.local`; on the host, enter them in its settings, never in the code):
  `RESEND_API_KEY`, `MAIL_FROM`, `NEXT_PUBLIC_SITE_URL`.
- If sending fails, the visitor is told to write to the inbox directly, so no request is lost silently.
- A resume must be PDF or Word and at most 4 MB.
- Spam: a hidden field that people leave empty and robots fill. If spam reaches the inbox, add Cloudflare Turnstile.

## Tests

`npm test` runs:

- `lib/validate.test.ts`: good form input passes, each kind of bad input is refused.
- `tests/smoke.spec.ts`: every page opens, has one main headline, shows all its pictures, hides nothing, reports no error.
- `tests/forms.spec.ts`: the two forms in the browser. No test sends a real email.

The page tests use the Edge browser that comes with Windows. On another system change `channel` in `playwright.config.ts`.

**Compare with the design.** After a change to styles or page markup, check that every page still looks like the approved design:

```
# in the folder above web
python -m http.server 8765

# in web (PowerShell)
$env:MOCK_URL="http://localhost:8765/final-mock.html"; npx playwright test compare
```

It takes pictures of all pages at three screen widths in both and fails when more than 1% differs. The pictures are in `test-results/`.

## Before going live

1. Host: create the project from this repository (Vercel is the simplest for Next.js; Netlify also works) and enter the three settings.
2. Resend: add the domain and its DNS records, so the emails are not marked as spam. `MAIL_FROM` must use that domain.
3. Put the real inbox addresses in `content/site.ts`.
4. Point the domain to the host and check that https works.
5. Send one real demo request and one real application with a resume on the live address.
6. Add the site and `https://<domain>/sitemap.xml` to Google Search Console.

Still needed from the client: the colour version, real photos, project names, confirmed numbers, product text,
job openings, social links, the privacy policy text. The full list is in `IMPLEMENTATION-PLAN.md`, one folder up.
