import Image from "next/image";
import Link from "next/link";
import type { CatalogItem } from "@/lib/catalog";
import StatusPill from "./StatusPill";

export default function CatalogDetail({
  item,
  backHref,
  backLabel,
}: {
  item: CatalogItem;
  backHref: string;
  backLabel: string;
}) {
  return (
    <article>
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <Link
            href={backHref}
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-foreground"
          >
            ← {backLabel}
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p
              className="font-mono text-sm uppercase tracking-widest"
              style={{ color: item.accent }}
            >
              {item.category}
            </p>
            <StatusPill status={item.status} label={item.statusLabel} />
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {item.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted leading-relaxed">
            {item.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {item.tech.map((t) => (
              <span
                key={t}
                className="rounded-md border border-border bg-surface px-3 py-1.5 font-mono text-xs text-muted"
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </header>

      {item.cover && (
        <div className="border-b border-border bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-10">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
              <Image
                src={item.cover}
                alt={`${item.name} cover`}
                fill
                sizes="(min-width: 1024px) 1024px, 100vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </div>
      )}

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="grid gap-16 lg:grid-cols-[1.3fr_1fr]">
          <div className="space-y-5 text-muted leading-relaxed">
            {item.description.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Highlights
            </h2>
            <ul className="mt-4 space-y-5">
              {item.features.map((f) => (
                <li key={f.title}>
                  <p className="font-medium">{f.title}</p>
                  <p className="mt-1 text-sm text-muted leading-relaxed">
                    {f.detail}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {item.gallery.length > 0 && (
          <div className="mt-20">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Screens
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {item.gallery.map((shot) => (
                <figure
                  key={shot.src}
                  className="overflow-hidden rounded-xl border border-border bg-surface"
                >
                  <div className="relative aspect-[9/16] w-full max-h-[520px]">
                    <Image
                      src={shot.src}
                      alt={shot.caption}
                      fill
                      sizes="(min-width: 640px) 480px, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-border px-4 py-3 text-sm text-muted">
                    {shot.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {item.links.length > 0 && (
          <div className="mt-16 flex flex-wrap gap-4">
            {item.links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
}
