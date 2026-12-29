# What the client still needs to supply

## Before launch

1. **Enquiry email.** Create a [Resend](https://resend.com) account, verify the sending domain, and set
   `RESEND_API_KEY`, `ENQUIRY_TO` and `ENQUIRY_FROM` (see `.env.example`). Until then the form says plainly that
   it is not connected and offers the email addresses and phone number instead. It never shows a false success.
2. **Site address.** Set `NEXT_PUBLIC_SITE_URL` to the live domain.
3. **Confirm the facts** listed under "Company statements" in `RESEARCH.md`, and that both partner email
   addresses and the phone number are current.
4. **Check stone names** against current stock and remove anything no longer supplied (`src/content/stones.ts`).

## Soon after

5. **New photography.** This is the single biggest improvement available. Every image on the site is a small
   file from 2004. High-resolution photographs of slabs, the warehouse, masons at work and finished floors would
   let the project pages and the stone library show the work at full size. The layout takes larger files with
   no code changes: replace the files in `assets-source`, update the sizes in `src/content/projects.ts`, and run
   `node scripts/build-assets.mjs`.
6. **Logo.** The mark in the header, menu and browser tab was redrawn as a vector from a 113-pixel JPEG, the
   only copy that survives. It follows the original's shapes as closely as that file allows, but it is a redraw.
   Please compare it with the real artwork and send the original vector if you have it
   (`src/components/logo-mark.tsx`, `src/app/icon.svg`).
7. **Project detail.** Scope, stone used, area, architect and year for each project, if the clients permit.
8. **Permission** from the hotels to publish their names and interiors, if not already held.
9. **Analytics and a privacy notice**, if wanted. Neither is installed.

## Hosting

Any Node host that runs Next.js 16 (`npm run build`, `npm start`). That is the full site: the enquiry form
sends mail from the server and old URLs redirect.

A static copy can also be exported for GitHub Pages:

```
node scripts/build-pages.mjs <repository name>
```

The result is in `out/`. Pages cannot run server code, so in that copy the enquiry form opens the visitor's own
email app instead of sending, there are no redirects from the old URLs, and no sitemap is produced.
