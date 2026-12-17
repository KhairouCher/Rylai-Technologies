"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  CORE_PRICE,
  builderGroups,
  builderText,
} from "@/lib/builderCatalog";
import { guideLanguages, guides, type GuideLang } from "@/lib/posGuide";

const email = "khairou.cher@gmail.com";

// 12 500 — a thin no-break space between thousands, the same in every language.
function money(amount: number, currency: string) {
  const grouped = String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  return `${grouped} ${currency}`;
}

// A feature priced 0 is optional and free: say so instead of "0 DA".
function priceLabel(price: number, t: { free: string; currency: string }) {
  return price === 0 ? t.free : money(price, t.currency);
}

export default function AppBuilder({ lang }: { lang: GuideLang }) {
  const t = builderText[lang];
  const guide = guides[lang];
  const rtl = guide.dir === "rtl";
  const kicker = `font-mono text-xs uppercase ${rtl ? "" : "tracking-widest"} text-muted`;

  const [picked, setPicked] = useState<ReadonlySet<string>>(new Set());

  const all = useMemo(() => builderGroups.flatMap((g) => g.features), []);
  const chosen = all.filter((f) => picked.has(f.key));
  const once = CORE_PRICE + chosen.filter((f) => !f.yearly).reduce((s, f) => s + f.price, 0);
  const yearly = chosen.filter((f) => f.yearly).reduce((s, f) => s + f.price, 0);

  const toggle = (key: string) =>
    setPicked((prev) => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });

  const quoteHref = useMemo(() => {
    const lines = [
      t.quoteIntro,
      "",
      `- ${t.core} (${money(CORE_PRICE, t.currency)})`,
      ...chosen.map(
        (f) =>
          `- ${f.name[lang]} (${priceLabel(f.price, t)}${f.yearly && f.price > 0 ? ` ${t.yearlyTag}` : ""})`
      ),
      "",
      `${t.oncePaid}: ${money(once, t.currency)}`,
      ...(yearly > 0 ? [`${t.perYear}: ${money(yearly, t.currency)}`] : []),
    ];
    return `mailto:${email}?subject=${encodeURIComponent(t.quoteSubject)}&body=${encodeURIComponent(lines.join("\n"))}`;
  }, [chosen, lang, once, yearly, t]);

  const summary = (
    <div className="space-y-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-muted">{t.oncePaid}</span>
        <span className="text-2xl font-semibold tracking-tight" dir="ltr">
          {money(once, t.currency)}
        </span>
      </div>
      {yearly > 0 && (
        <div className="flex items-baseline justify-between gap-4">
          <span className="text-sm text-muted">{t.perYear}</span>
          <span className="text-lg font-semibold" dir="ltr">
            {money(yearly, t.currency)}
          </span>
        </div>
      )}
      <a
        href={quoteHref}
        className="block rounded-full bg-foreground px-6 py-3 text-center text-sm font-medium text-background transition-opacity hover:opacity-90"
      >
        {t.request}
      </a>
    </div>
  );

  return (
    <article dir={guide.dir} lang={lang}>
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <Link
              href="/products/rylai-pos"
              className={`${kicker} hover:text-foreground`}
              dir="ltr"
            >
              ← {t.back}
            </Link>

            <nav aria-label="Language" className="flex gap-2" dir="ltr">
              {guideLanguages.map((code) => (
                <Link
                  key={code}
                  href={`/products/rylai-pos/builder/${code}`}
                  hrefLang={code}
                  aria-current={code === lang ? "page" : undefined}
                  className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                    code === lang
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
            {t.kicker}
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {t.title}
          </h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-muted">
            {t.lead}
          </p>
        </div>
      </header>

      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-12 pb-40 lg:grid-cols-[1fr_320px] lg:pb-12">
        <div className="space-y-10">
          <section className="rounded-xl border border-border bg-surface p-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-semibold">{t.core}</h2>
              <span className="font-medium" dir="ltr">
                {money(CORE_PRICE, t.currency)}
              </span>
            </div>
            <p className="mt-1 text-xs text-emerald-700 dark:text-emerald-400">
              {t.coreNote}
            </p>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              {t.coreIncludes}
            </p>
          </section>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <button
              type="button"
              onClick={() => setPicked(new Set(all.map((f) => f.key)))}
              className="rounded-full border border-border px-4 py-1.5 text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              {t.selectAll}
            </button>
            <button
              type="button"
              onClick={() => setPicked(new Set())}
              className="rounded-full border border-border px-4 py-1.5 text-muted transition-colors hover:border-foreground hover:text-foreground"
            >
              {t.clear}
            </button>
            <span className="text-muted" aria-live="polite">
              {t.selected(chosen.length)}
            </span>
          </div>

          {builderGroups.map((group) => (
            <section key={group.id}>
              <h2 className={kicker}>{group.title[lang]}</h2>
              <ul className="mt-3 divide-y divide-border rounded-xl border border-border bg-surface">
                {group.features.map((f) => {
                  const on = picked.has(f.key);
                  return (
                    <li key={f.key}>
                      <label
                        className={`flex cursor-pointer items-center gap-4 px-5 py-3.5 transition-colors ${
                          on ? "bg-rose-600/5" : "hover:bg-foreground/[0.03]"
                        }`}
                      >
                        <input
                          type="checkbox"
                          checked={on}
                          onChange={() => toggle(f.key)}
                          className="h-5 w-5 shrink-0 accent-rose-700"
                        />
                        <span className="flex-1 text-sm font-medium">
                          {f.name[lang]}
                        </span>
                        <span className="text-sm text-muted" dir="ltr">
                          {priceLabel(f.price, t)}
                          {f.yearly && f.price > 0 && (
                            <span className="ms-1 text-[11px] text-sky-700 dark:text-sky-300">
                              / {t.yearlyTag}
                            </span>
                          )}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}

          <p className="text-sm text-muted">
            {t.note}{" "}
            <Link
              href={`/products/rylai-pos/guide/${lang}`}
              className="underline underline-offset-4 hover:text-foreground"
            >
              {t.guide}
            </Link>
          </p>
        </div>

        <aside className="hidden lg:block">
          <div className="sticky top-6 rounded-xl border border-border bg-surface p-6">
            <h2 className={kicker}>{t.total}</h2>
            <div className="mt-4">{summary}</div>
          </div>
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-border bg-background/95 px-6 py-4 backdrop-blur lg:hidden">
        <div className="mx-auto max-w-5xl">{summary}</div>
      </div>
    </article>
  );
}
