import Image from "next/image";
import Link from "next/link";
import { accentGlow, accentText } from "@/lib/accent";
import { email, phone, phoneHref } from "@/lib/contact";
import type { CatalogItem } from "@/lib/catalog";
import { BrowserFrame, PhoneFrame } from "./DeviceFrames";
import ItemLink from "./ItemLink";
import LogoBadge from "./LogoBadge";
import StatusPill from "./StatusPill";

const eyebrow = "font-mono text-xs uppercase tracking-widest text-muted";

export default function CatalogDetail({
  item,
  backHref,
  backLabel,
}: {
  item: CatalogItem;
  backHref: string;
  backLabel: string;
}) {
  const desktopShots = item.gallery.filter((shot) => shot.wide);
  const phoneShots = item.gallery.filter((shot) => !shot.wide);
  const shot = item.showcase;

  return (
    <article>
      <header className="relative overflow-hidden border-b border-border">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background: `radial-gradient(55% 80% at 85% 25%, ${accentGlow(item.accent, 24)}, transparent 70%)`,
          }}
        />
        <div className="relative mx-auto max-w-5xl px-6 pb-14 pt-12">
          <Link
            href={backHref}
            className={`${eyebrow} hover:text-foreground`}
          >
            ← {backLabel}
          </Link>

          <div className="mt-8 grid items-center gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <div className="flex items-center gap-4">
                {item.logo && (
                  <LogoBadge src={item.logo} name={item.name} size={72} />
                )}
                <div className="flex flex-col items-start gap-2">
                  <p
                    className="font-mono text-sm uppercase tracking-widest"
                    style={{ color: accentText(item.accent) }}
                  >
                    {item.category}
                  </p>
                  <StatusPill status={item.status} label={item.statusLabel} />
                </div>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                {item.name}
              </h1>
              <p className="mt-4 text-lg leading-relaxed text-muted">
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

            {shot ? (
              <div className="relative pb-6 sm:pb-8">
                <BrowserFrame
                  src={shot.desktop}
                  alt={`${item.name} on a computer`}
                  label={shot.label}
                  priority
                />
                {shot.phone && (
                  <PhoneFrame
                    src={shot.phone}
                    alt={`${item.name} on a phone`}
                    className="absolute -bottom-2 -right-2 w-[24%] min-w-[84px] sm:-right-5"
                  />
                )}
              </div>
            ) : (
              item.cover && (
                <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
                  <Image
                    src={item.cover}
                    alt={`${item.name} cover`}
                    fill
                    sizes="(min-width: 1024px) 560px, 100vw"
                    className="object-cover"
                    priority
                  />
                </div>
              )
            )}
          </div>

          {item.stats && (
            <dl className="mt-12 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {item.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-2xl border border-border bg-surface/70 px-5 py-4 backdrop-blur"
                >
                  <dt className="font-semibold tracking-tight">{s.value}</dt>
                  <dd className="mt-1 text-xs text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <div className="max-w-3xl space-y-5 leading-relaxed text-muted">
          {item.description.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>

        <h2 className={`${eyebrow} mt-16`}>Highlights</h2>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {item.features.map((f) => (
            <li
              key={f.title}
              className="relative overflow-hidden rounded-2xl border border-border bg-surface p-5"
            >
              <span
                aria-hidden
                className="absolute inset-x-0 top-0 h-0.5"
                style={{ background: item.accent }}
              />
              <p className="font-medium">{f.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {f.detail}
              </p>
            </li>
          ))}
        </ul>

        {desktopShots.length > 0 && (
          <div className="mt-20">
            <h2 className={eyebrow}>Screens</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {desktopShots.map((s) => (
                <figure
                  key={s.src}
                  className="overflow-hidden rounded-xl border border-border bg-surface shadow-lg shadow-black/10"
                >
                  <div className="relative aspect-video w-full bg-background">
                    <Image
                      src={s.src}
                      alt={s.caption}
                      fill
                      sizes="(min-width: 1024px) 480px, (min-width: 640px) 50vw, 100vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-border px-4 py-3 text-sm text-muted">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {phoneShots.length > 0 && (
          <div className="mt-20">
            <h2 className={eyebrow}>On a phone</h2>
            <div className="mt-6 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {phoneShots.map((s) => (
                <figure key={s.src}>
                  <PhoneFrame src={s.src} alt={s.caption} />
                  <figcaption className="mt-3 text-sm leading-relaxed text-muted">
                    {s.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}

        {item.links.length > 0 && (
          <div className="mt-16 flex flex-wrap gap-3">
            {item.links.map((link) => (
              <ItemLink
                key={link.href}
                href={link.href}
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                {link.label}
              </ItemLink>
            ))}
          </div>
        )}

        <section className="relative mt-20 overflow-hidden rounded-3xl border border-border bg-surface p-8 sm:p-10">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0"
            style={{
              background: `radial-gradient(50% 120% at 100% 0%, ${accentGlow(item.accent, 22)}, transparent 70%)`,
            }}
          />
          <div className="relative">
            <h2 className="text-2xl font-semibold tracking-tight">
              {item.kind === "product"
                ? `Want ${item.name} at your counter?`
                : "Need something like this built?"}
            </h2>
            <p className="mt-2 max-w-xl text-muted">
              Send a message or call, and Rylai Technologies will get back to
              you.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={`mailto:${email}?subject=${encodeURIComponent(item.name)}`}
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                {email}
              </a>
              <a
                href={phoneHref}
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                {phone}
              </a>
            </div>
          </div>
        </section>
      </div>
    </article>
  );
}
