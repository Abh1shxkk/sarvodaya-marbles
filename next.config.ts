import type { NextConfig } from "next";

/**
 * Two ways to build this site.
 *
 * Normal (any Node host): server-rendered, with the enquiry form's server action
 * and permanent redirects from the 2004 site's URLs.
 *
 * GitHub Pages (node scripts/build-pages.mjs <repository name>): a static export served from a sub-folder. Pages
 * cannot run server code, so the enquiry form is swapped for one that opens the
 * visitor's email app, and the redirects are left out.
 */
const pages = process.env.GITHUB_PAGES === "1";
// The repository name, which is the sub-folder Pages serves from. Given as a bare
// name (PAGES_REPO=sarvodaya-marbles) because a leading slash is rewritten by
// some Windows shells.
const basePath = pages && process.env.PAGES_REPO ? `/${process.env.PAGES_REPO}` : "";

/** Every URL of the 2004 site, mapped to its nearest equivalent. */
const legacy: [string, string][] = [
  ["/index.html", "/"],
  ["/sm.html", "/materials"],
  ["/se.html", "/projects"],
  ["/pages/aboutus.html", "/about"],
  ["/pages/ourteam.html", "/about"],
  ["/pages/work.html", "/craft"],
  ["/se/aboutus.html", "/about"],
  ["/se/ourteam.html", "/about"],
  ["/se/work.html", "/craft"],
  ["/se/slideshow.html", "/projects"],
  ["/se/amarvilas.html", "/projects/oberoi-amarvilas-agra"],
  ["/se/imperial.html", "/projects/the-imperial-new-delhi"],
  ["/se/tridentGurgoan.html", "/projects/trident-gurgaon"],
  ["/se/gdgoenka.html", "/projects/gd-goenka-world-school"],
  ["/se/gdgoenka1.html", "/projects/gd-goenka-world-school"],
  ["/sm/whatwedo.html", "/materials"],
  ["/sm/contactus.html", "/contact"],
  ["/sm/granite.html", "/materials/granite"],
  ["/sm/marble.html", "/materials/marble"],
  ["/sm/sandstone.html", "/materials/sandstone"],
  ["/sm/limestone.html", "/materials/limestone"],
  ["/sm/slate.html", "/materials/slate"],
  ["/sm/quartzite.html", "/materials/quartzite"],
  ["/sm/inlay.html", "/craft#inlay"],
  ["/sm/mosaic.html", "/craft#mosaic"],
  ["/sm/tumble.html", "/craft#tumbled"],
];

const nextConfig: NextConfig = {
  // Static export does not support these two yet, so they are off for the Pages build.
  cacheComponents: !pages,
  // Read by src/lib/asset.ts, in server and browser code alike.
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
  partialPrefetching: !pages,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
    ...(pages
      ? {
          resolveAlias: {
            "@/components/enquiry-form":
              "./src/components/enquiry-form.static.tsx",
          },
        }
      : {}),
  },
  ...(pages
    ? {
        output: "export" as const,
        basePath,
        trailingSlash: true,
        images: { unoptimized: true },
      }
    : {
        async redirects() {
          return legacy.map(([source, destination]) => ({
            source,
            destination,
            permanent: true,
          }));
        },
      }),
};

export default nextConfig;
