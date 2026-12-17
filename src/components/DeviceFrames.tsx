import Image from "next/image";

/** A desktop window: three dots and a title or address, around a screenshot. */
export function BrowserFrame({
  src,
  alt,
  label,
  sizes = "(min-width: 1024px) 560px, 100vw",
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  label?: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-border bg-surface shadow-2xl shadow-black/25 ${className}`}
    >
      <div className="flex items-center gap-2 border-b border-border bg-foreground/[0.04] px-3 py-2">
        <span className="flex gap-1.5" aria-hidden>
          <i className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
          <i className="h-2.5 w-2.5 rounded-full bg-foreground/20" />
        </span>
        {label && (
          <span className="mx-auto max-w-[60%] truncate rounded-md bg-foreground/[0.06] px-3 py-0.5 font-mono text-[10px] text-muted">
            {label}
          </span>
        )}
      </div>
      <div className="relative aspect-video w-full bg-background">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}

/** A phone: a dark bezel around a portrait screenshot, cropped to the top. */
export function PhoneFrame({
  src,
  alt,
  sizes = "240px",
  className = "",
}: {
  src: string;
  alt: string;
  sizes?: string;
  className?: string;
}) {
  return (
    <div
      className={`overflow-hidden rounded-[1.5rem] border-[5px] border-zinc-800 bg-zinc-800 shadow-2xl shadow-black/40 ring-1 ring-white/10 ${className}`}
    >
      <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[1.1rem] bg-background">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover object-top"
        />
      </div>
    </div>
  );
}
