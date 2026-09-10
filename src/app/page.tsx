import Link from "next/link";
import { projects } from "@/lib/projects";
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

export default function Home() {
  return (
    <>
      <section className="mx-auto max-w-5xl px-6 pt-20 pb-16 sm:pt-28 sm:pb-24">
        <p className="font-mono text-sm uppercase tracking-widest text-accent">
          Software engineer — Algeria
        </p>
        <h1 className="mt-4 max-w-2xl text-4xl font-semibold tracking-tight sm:text-5xl">
          I build the parts of software that have to be right.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
          Checkout, stock counts, money. Offline-first point-of-sale systems,
          e-commerce and internal tools, built for shops that run on
          unreliable power and cash, not always on fast internet and card
          payments.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            href="/projects"
            className="rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            View projects
          </Link>
          <a
            href="mailto:khairou.cher@gmail.com"
            className="rounded-full border border-border px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
          >
            Get in touch
          </a>
        </div>
      </section>

      <section className="border-y border-border bg-surface">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-xl font-semibold tracking-tight">
              Featured work
            </h2>
            <Link
              href="/projects"
              className="font-mono text-xs uppercase tracking-widest text-muted hover:text-foreground"
            >
              All projects →
            </Link>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-5xl px-6 py-20">
        <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <h2 className="text-xl font-semibold tracking-tight">About</h2>
            <div className="mt-4 space-y-4 text-muted leading-relaxed">
              <p>
                I&apos;m a freelance software engineer based in Algeria,
                working mostly on systems small businesses actually run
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
                I work across the stack — from WinUI desktop terminals
                and Android companions down to the storefronts and
                internal tools that support them.
              </p>
            </div>
          </div>
          <div>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted">
              Stack
            </h3>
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
      </section>
    </>
  );
}
