import Image from "next/image";
import Link from "next/link";
import { products, portfolio } from "@/lib/catalog";
import { email } from "@/lib/contact";
import LogoBadge from "@/components/LogoBadge";
import ProductShowcase from "@/components/ProductShowcase";
import ProjectCard from "@/components/ProjectCard";

const stack = [
  "C# / .NET 8",
  "WinUI 3",
  ".NET MAUI",
  "TypeScript",
  "React / Next.js",
  "EF Core",
  "SQLite",
  "Python",
];

const eyebrow = "font-mono text-xs uppercase tracking-widest text-muted";

export default function Home() {
  const [featuredWork, ...moreWork] = portfolio;
  const showcased = [...products, featuredWork];

  return (
    <>
      <section className="relative overflow-hidden border-b border-border">
        <div aria-hidden className="bg-grid absolute inset-0" />
        <div
          aria-hidden
          className="pointer-events-none absolute -right-32 -top-32 h-[30rem] w-[30rem] rounded-full blur-3xl"
          style={{
            background:
              "radial-gradient(closest-side, color-mix(in srgb, var(--accent) 38%, transparent), transparent)",
          }}
        />
        <div className="relative mx-auto grid max-w-5xl items-center gap-12 px-6 pb-20 pt-20 sm:pb-28 sm:pt-28 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <p className="font-mono text-sm uppercase tracking-widest text-accent">
              Rylai Technologies — Algeria
            </p>
            <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-6xl">
              We build the parts of software that have to be right.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              Checkout, stock counts, money. Offline-first point-of-sale
              systems and e-commerce tools, built for shops that run on
              unreliable power and cash — plus private client work, shown here
              as portfolio.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/products"
                className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
              >
                View products
              </Link>
              <a
                href={`mailto:${email}`}
                className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
              >
                Get in touch
              </a>
            </div>

            <ul className="mt-10 flex flex-wrap gap-3">
              {showcased.map((item) => (
                <li key={item.slug}>
                  <Link
                    href={`/${item.kind === "product" ? "products" : "portfolio"}/${item.slug}`}
                    className="flex items-center gap-3 rounded-full border border-border bg-surface/70 py-1.5 pl-1.5 pr-4 text-sm font-medium backdrop-blur transition-colors hover:border-foreground"
                  >
                    {item.logo && (
                      <LogoBadge src={item.logo} name={item.name} size={32} />
                    )}
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="hidden justify-self-center lg:block">
            <Image
              src="/images/brand/rylai-mark.png"
              alt="Rylai Technologies mark"
              width={520}
              height={520}
              className="h-auto w-64 drop-shadow-2xl"
              priority
            />
          </div>
        </div>
      </section>

      <section id="products">
        <div className="mx-auto max-w-5xl px-6 pt-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className={eyebrow}>Our product</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Made, licensed and supported by Rylai
              </h2>
            </div>
            <Link
              href="/products"
              className={`${eyebrow} hidden hover:text-foreground sm:block`}
            >
              All products →
            </Link>
          </div>
          <div className="space-y-8">
            {products.map((product) => (
              <ProductShowcase key={product.slug} item={product} />
            ))}
          </div>
        </div>
      </section>

      <section id="portfolio">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="mb-8 flex items-end justify-between">
            <div>
              <p className={eyebrow}>Portfolio</p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Built for clients
              </h2>
            </div>
            <Link
              href="/portfolio"
              className={`${eyebrow} hidden hover:text-foreground sm:block`}
            >
              All portfolio work →
            </Link>
          </div>
          <div className="space-y-8">
            <ProductShowcase item={featuredWork} reverse />
            <div className="grid gap-6 sm:grid-cols-2">
              {moreWork.map((item) => (
                <ProjectCard key={item.slug} project={item} />
              ))}
              <a
                href={`mailto:${email}?subject=${encodeURIComponent("A project for Rylai Technologies")}`}
                className="flex flex-col justify-center gap-3 rounded-2xl border border-dashed border-border bg-surface/50 p-8 transition-colors hover:border-foreground"
              >
                <p className={eyebrow}>Your project</p>
                <h3 className="text-xl font-semibold tracking-tight">
                  Have something that has to be right?
                </h3>
                <p className="text-sm leading-relaxed text-muted">
                  Tell us what you need built. Private client work is shown
                  here as portfolio.
                </p>
                <span className="mt-2 text-sm font-medium">{email} →</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="border-t border-border">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-xl font-semibold tracking-tight">About</h2>
              <div className="mt-4 space-y-4 leading-relaxed text-muted">
                <p>
                  Rylai Technologies is a small, founder-led studio based in
                  Algeria, building systems small businesses actually run
                  their day on — a till that can&apos;t go down mid-sale, a
                  stock count that has to match between a phone and a
                  register, an online store that has to work when the
                  customer is paying cash on delivery.
                </p>
                <p>
                  That usually means designing for constraints most
                  tutorials skip: patchy power, offline stretches, no card
                  processing, and interfaces that need to work in French
                  and Arabic, right to left, for the person actually
                  standing at the counter.
                </p>
                <p>
                  Alongside its own products, Rylai Technologies takes on
                  private client work — shown here as portfolio rather than
                  for sale.
                </p>
              </div>
            </div>
            <div>
              <h3 className={eyebrow}>Stack</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-border bg-surface px-3 py-1.5 text-sm"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
