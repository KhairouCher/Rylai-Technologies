"use client";

// Static hosts have no image optimizer; this only prefixes the sub-path
// (e.g. /Rylai-Technologies on GitHub Pages) and keeps srcset entries distinct.
export default function imageLoader({
  src,
  width,
}: {
  src: string;
  width: number;
}) {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${src}?w=${width}`;
}
