import Image from "next/image";

// Logos are drawn for a light background (ElecMarket's charcoal arc vanishes on
// dark), so every logo sits on the same white tile, like an app icon.
export default function LogoBadge({
  src,
  name,
  size = 56,
}: {
  src: string;
  name: string;
  size?: number;
}) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-2xl bg-white shadow-sm ring-1 ring-black/10"
      style={{ width: size, height: size, padding: Math.round(size * 0.12) }}
    >
      <Image
        src={src}
        alt={`${name} logo`}
        width={size * 2}
        height={size * 2}
        className="h-full w-full object-contain"
      />
    </span>
  );
}
