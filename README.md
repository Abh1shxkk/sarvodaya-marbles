# Sarvodaya — The Stone Company

A rebuild of [sarvodayamarbles.com](https://www.sarvodayamarbles.com/) in Next.js 16 (App Router), TypeScript and Tailwind CSS 4.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
```

| Path | What it is |
| --- | --- |
| `src/app` | Pages: home, `/materials` and six rock pages, `/craft`, `/projects` and six project pages, `/about`, `/contact` |
| `src/content` | All copy-adjacent data: stones, catalogue pieces, projects. Edit here, not in pages |
| `src/lib/site.ts` | Address, phone, emails, navigation. Verified facts only |
| `src/components` | Shared pieces: specimen floor, library explorer, joint drawing, enquiry form |
| `assets-source` | Images recovered from the 2004 site, untouched |
| `scripts/build-assets.mjs` | Regenerates `public/` imagery from `assets-source` |
| `docs/RESEARCH.md` | What is verified, what is not, and where each fact came from |
| `docs/DESIGN.md` | Creative direction, design system and the skills applied |
| `docs/CONFIGURATION.md` | What the client still needs to supply or set |
