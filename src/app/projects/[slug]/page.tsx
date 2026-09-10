import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProject, projects } from "@/lib/projects";
import StatusPill from "@/components/StatusPill";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/projects/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.name} — Khairou Cher`,
    description: project.summary,
  };
}

export default async function ProjectPage(
  props: PageProps<"/projects/[slug]">
) {
  const { slug } = await props.params;
  const project = getProject(slug);
  if (!project) notFound();

  return (
    <article>
      <header className="border-b border-border">
        <div className="mx-auto max-w-5xl px-6 py-14">
          <Link
            href="/projects"
            className="font-mono text-xs uppercase tracking-widest text-muted hover:text-foreground"
          >
            ← All projects
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <p
              className="font-mono text-sm uppercase tracking-widest"
              style={{ color: project.accent }}
            >
              {project.category}
            </p>
            <StatusPill status={project.status} label={project.statusLabel} />
          </div>

          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            {project.name}
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-muted leading-relaxed">
            {project.tagline}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {project.tech.map((t) => (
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

      {project.cover && (
        <div className="border-b border-border bg-surface">
          <div className="mx-auto max-w-5xl px-6 py-10">
            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-border">
              <Image
                src={project.cover}
                alt={`${project.name} cover`}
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
            {project.description.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          <div>
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Highlights
            </h2>
            <ul className="mt-4 space-y-5">
              {project.features.map((f) => (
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

        {project.gallery.length > 0 && (
          <div className="mt-20">
            <h2 className="font-mono text-xs uppercase tracking-widest text-muted">
              Screens
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              {project.gallery.map((shot) => (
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

        {project.links.length > 0 && (
          <div className="mt-16 flex flex-wrap gap-4">
            {project.links.map((link) => (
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
