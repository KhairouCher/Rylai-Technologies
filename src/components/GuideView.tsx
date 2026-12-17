import Link from "next/link";
import { assetPath } from "@/lib/assetPath";
import {
  guideLanguages,
  guides,
  type BulletKind,
  type Guide,
} from "@/lib/posGuide";

const dot: Record<BulletKind, string> = {
  included: "bg-emerald-500",
  addon: "bg-rose-600",
  subscription: "bg-sky-500",
};

const pill: Record<Exclude<BulletKind, "included">, string> = {
  addon: "border-rose-600/30 bg-rose-600/10 text-rose-700 dark:text-rose-300",
  subscription: "border-sky-500/30 bg-sky-500/10 text-sky-700 dark:text-sky-300",
};

export default function GuideView({ guide }: { guide: Guide }) {
  const rtl = guide.dir === "rtl";
  // Letter-spacing pulls Arabic letters apart, which unjoins them.
  const kicker = `font-mono text-xs uppercase ${rtl ? "" : "tracking-widest"} text-muted`;
  const label = (kind: Exclude<BulletKind, "included">) =>
    kind === "addon" ? guide.ui.addon : guide.ui.sub;

  return (
    <article dir={guide.dir} lang={guide.code}>
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/products/rylai-pos"
              className={`${kicker} hover:text-foreground`}
              dir="ltr"
            >
              ← Rylai POS
            </Link>

            <nav aria-label="Language" className="flex gap-2" dir="ltr">
              {guideLanguages.map((code) => (
                <Link
                  key={code}
                  href={`/products/rylai-pos/guide/${code}`}
                  hrefLang={code}
                  aria-current={code === guide.code ? "page" : undefined}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    code === guide.code
                      ? "border-foreground bg-foreground text-background"
                      : "border-border text-muted hover:border-foreground hover:text-foreground"
                  }`}
                >
                  {guides[code].name}
                </Link>
              ))}
            </nav>
          </div>

          <p className={`mt-10 ${kicker} !text-rose-800 dark:!text-rose-400`}>
            {guide.overview.kicker}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {guide.overview.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            {guide.overview.lead}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={assetPath("/downloads/Rylai-POS-Guide.pdf")}
              download
              dir="ltr"
              className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
            >
              PDF · EN · FR · AR
            </a>
            <p className="text-sm text-muted">{guide.ui.legend}</p>
          </div>
        </div>
      </header>

      <section className="border-b border-border bg-surface">
        <div className="mx-auto grid max-w-5xl gap-px px-6 py-10 sm:grid-cols-2 lg:grid-cols-3">
          {guide.overview.cards.map((card) => (
            <div key={card.title} className="p-4">
              <h2 className="font-medium">{card.title}</h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">
                {card.text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-6 py-16">
        <nav aria-label={guide.ui.page} className="mb-12 flex flex-wrap gap-2">
          {guide.chapters.map((chapter, i) => (
            <a
              key={chapter.title}
              href={`#chapter-${i + 1}`}
              className="rounded-full border border-border px-3 py-1.5 text-sm text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              {i + 1}. {chapter.title}
            </a>
          ))}
        </nav>

        <div className="grid gap-6 md:grid-cols-2">
          {guide.chapters.map((chapter, i) => (
            <section
              key={chapter.title}
              id={`chapter-${i + 1}`}
              className="scroll-mt-6 rounded-xl border border-border bg-surface p-6"
            >
              <div className="flex items-center gap-3">
                <span
                  className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-sm text-white"
                  style={{ background: "#9d174d" }}
                  aria-hidden
                >
                  {i + 1}
                </span>
                <h2 className="text-lg font-semibold tracking-tight">
                  {chapter.title}
                </h2>
              </div>
              <p className="mt-2 text-sm text-muted">{chapter.blurb}</p>

              <ul className="mt-4 divide-y divide-border">
                {chapter.bullets.map((bullet) => (
                  <li
                    key={bullet.text}
                    className="relative py-2.5 ps-5 text-sm leading-relaxed"
                  >
                    <span
                      className={`absolute start-0 top-[1.05rem] h-2 w-2 rounded-full ${dot[bullet.kind]}`}
                      aria-hidden
                    />
                    {bullet.text}
                    {bullet.kind !== "included" && (
                      <span
                        className={`ms-2 inline-block rounded-full border px-2 py-0.5 text-[11px] font-medium ${pill[bullet.kind]}`}
                      >
                        {label(bullet.kind)}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <section className="mt-20">
          <h2 className="text-2xl font-semibold tracking-tight">
            {guide.summary.title}
          </h2>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className={kicker}>{guide.summary.free}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {guide.summary.free_list.map((item) => (
                  <li key={item} className="relative ps-5">
                    <span
                      className={`absolute start-0 top-[0.45rem] h-2 w-2 rounded-full ${dot.included}`}
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-border bg-surface p-6">
              <h3 className={kicker}>{guide.summary.paid}</h3>
              <ul className="mt-4 space-y-2 text-sm">
                {guide.summary.paid_list.map((item) => (
                  <li key={item} className="relative ps-5">
                    <span
                      className={`absolute start-0 top-[0.45rem] h-2 w-2 rounded-full ${dot.addon}`}
                      aria-hidden
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="mt-20 max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight">
            {guide.plans.title}
          </h2>
          <p className="mt-3 leading-relaxed text-muted">{guide.plans.intro}</p>
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-muted">
            {guide.plans.points.map((point) => (
              <li key={point} className="relative ps-5">
                <span
                  className="absolute start-0 top-[0.55rem] h-1.5 w-1.5 rounded-full bg-muted"
                  aria-hidden
                />
                {point}
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-20 rounded-xl border border-border bg-surface p-8">
          <h2 className="text-2xl font-semibold tracking-tight">
            {guide.contact.title}
          </h2>
          <p className="mt-2 max-w-2xl text-muted">{guide.contact.line}</p>
          <p className={`mt-6 ${kicker}`}>{guide.contact.email}</p>
          <a
            href={`mailto:${guide.contact.emailAddress}`}
            dir="ltr"
            className="mt-1 inline-block text-xl font-semibold tracking-tight hover:text-accent"
          >
            {guide.contact.emailAddress}
          </a>
        </section>
      </div>
    </article>
  );
}
