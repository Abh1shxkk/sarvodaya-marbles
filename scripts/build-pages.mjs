// Builds a static copy of the site for GitHub Pages into ./out.
// Run: node scripts/build-pages.mjs <repository name> [site url]
//
// Pages serves from https://<user>.github.io/<repository name>/ and cannot run
// server code, so this build swaps in the mail-app enquiry form (see
// next.config.ts) and sets aside the two files that static export cannot
// produce here, the sitemap and robots routes. A robots.txt that asks search
// engines not to index the copy is written instead, so a preview on
// github.io never competes with the company's real domain.
import { spawnSync } from "node:child_process";
import fs from "node:fs";

const repo = process.argv[2];
if (!repo) {
  console.error("Usage: node scripts/build-pages.mjs <repository name> [site url]");
  process.exit(1);
}
const routes = ["src/app/sitemap.ts", "src/app/robots.ts"];
const aside = (f) => `${f}.off`;

for (const f of routes) if (fs.existsSync(f)) fs.renameSync(f, aside(f));
let status = 1;
try {
  fs.rmSync("out", { recursive: true, force: true });
  const run = spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    shell: true,
    env: {
      ...process.env,
      GITHUB_PAGES: "1",
      PAGES_REPO: repo,
      ...(process.argv[3] ? { NEXT_PUBLIC_SITE_URL: process.argv[3] } : {}),
    },
  });
  status = run.status ?? 1;
  if (status === 0) {
    fs.writeFileSync("out/robots.txt", "User-agent: *\nDisallow: /\n");
    // Tells Pages to serve the _next folder as it is.
    fs.writeFileSync("out/.nojekyll", "");
  }
} finally {
  for (const f of routes) if (fs.existsSync(aside(f))) fs.renameSync(aside(f), f);
}
process.exit(status);
