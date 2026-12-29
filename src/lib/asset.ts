/**
 * Prefixes a file in /public with the site's base path.
 * Empty in normal hosting. Set when the site is served from a sub-folder, as on
 * GitHub Pages (https://user.github.io/repo/), where image paths are not
 * rewritten for us.
 */
export const asset = (path: string) =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
