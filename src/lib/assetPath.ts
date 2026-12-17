// Plain <a href> and <img src> do not get the site's sub-path (e.g.
// /Rylai-Technologies on GitHub Pages) the way next/link does, so files under
// public/ go through this. Empty when the site is served from the domain root.
const base = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

export function assetPath(path: string): string {
  return path.startsWith("/") ? `${base}${path}` : path;
}
