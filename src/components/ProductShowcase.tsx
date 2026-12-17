import Link from "next/link";
import { accentGlow, accentText } from "@/lib/accent";
import type { CatalogItem } from "@/lib/catalog";
import { BrowserFrame, PhoneFrame } from "./DeviceFrames";
import ItemLink from "./ItemLink";
import LogoBadge from "./LogoBadge";
import StatusPill from "./StatusPill";

// The large panel used on the home page: logo, pitch and real screens side by side.
export default function ProductShowcase({
  item,
  reverse = false,
}: {
  item: CatalogItem;
  reverse?: boolean;
}) {
  const href = `/${item.kind === "product" ? "products" : "portfolio"}/${item.slug}`;
  const shot = item.showcase;
  const secondary = item.links[0];

  return (
    <article className="relative overflow-hidden rounded-3xl border border-border bg-surface">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(60% 90% at ${reverse ? "15%" : "85%"} 35%, ${accentGlow(item.accent, 24)}, transparent 70%)`,
        }}
      />
      <div
        className={`relative grid items-center gap-12 p-6 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div>
          <div className="flex items-center gap-4">
            {item.logo && (
              <LogoBadge src={item.logo} name={item.name} size={64} />
            )}
            <div>
              <p
                className="font-mono text-[11px] uppercase tracking-widest"
                style={{ color: accentText(item.accent) }}
              >
                {item.category}
              </p>
              <h3 className="mt-1 text-2xl font-semibold tracking-tight sm:text-3xl">
                {item.name}
              </h3>
            </div>
          </div>

          <div className="mt-4">
            <StatusPill status={item.status} label={item.statusLabel} />
          </div>

          <p className="mt-5 text-lg leading-relaxed">{item.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            {item.summary}
          </p>

          {item.stats && (
            <dl className="mt-6 grid grid-cols-2 gap-3">
              {item.stats.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border border-border bg-background/60 px-4 py-3"
                >
                  <dt className="text-sm font-semibold tracking-tight">
                    {s.value}
                  </dt>
                  <dd className="mt-0.5 text-xs text-muted">{s.label}</dd>
                </div>
              ))}
            </dl>
          )}

          <div className="mt-7 flex flex-wrap gap-3">
            <Link
              href={href}
              className="rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              See {item.name}
            </Link>
            {secondary && (
              <ItemLink
                href={secondary.href}
                className="rounded-full border border-border px-5 py-2.5 text-sm font-medium transition-colors hover:border-foreground"
              >
                {secondary.label}
              </ItemLink>
            )}
          </div>
        </div>

        {shot && (
          <div className="relative pb-6 sm:pb-8">
            <BrowserFrame
              src={shot.desktop}
              alt={`${item.name} on a computer`}
              label={shot.label}
            />
            {shot.phone && (
              <PhoneFrame
                src={shot.phone}
                alt={`${item.name} on a phone`}
                className={`absolute -bottom-2 w-[24%] min-w-[84px] ${
                  reverse ? "-left-2 sm:-left-5" : "-right-2 sm:-right-5"
                }`}
              />
            )}
          </div>
        )}
      </div>
    </article>
  );
}
