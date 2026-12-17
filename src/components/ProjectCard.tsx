import Image from "next/image";
import Link from "next/link";
import { accentGlow, accentText } from "@/lib/accent";
import type { CatalogItem } from "@/lib/catalog";
import LogoBadge from "./LogoBadge";
import StatusPill from "./StatusPill";

export default function ProjectCard({ project }: { project: CatalogItem }) {
  const href = `/${project.kind === "product" ? "products" : "portfolio"}/${project.slug}`;
  return (
    <Link
      href={href}
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition-all hover:-translate-y-1 hover:border-foreground/30 hover:shadow-xl hover:shadow-black/10"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-border bg-background">
        {project.cover ? (
          <Image
            src={project.cover}
            alt={`${project.name} screenshot`}
            fill
            sizes="(min-width: 768px) 33vw, 100vw"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="flex h-full w-full items-center justify-center"
            style={{
              background: `linear-gradient(135deg, ${accentGlow(project.accent, 30)}, transparent)`,
            }}
          >
            <span
              className="px-6 text-center text-xl font-semibold tracking-tight"
              style={{ color: accentText(project.accent) }}
            >
              {project.name}
            </span>
          </div>
        )}
        {project.logo && (
          <span className="absolute left-3 top-3">
            <LogoBadge src={project.logo} name={project.name} size={44} />
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-widest"
              style={{ color: accentText(project.accent) }}
            >
              {project.category}
            </p>
            <h3 className="mt-1 text-lg font-semibold tracking-tight">
              {project.name}
            </h3>
          </div>
          <StatusPill status={project.status} label={project.statusLabel} />
        </div>

        <p className="text-sm leading-relaxed text-muted">{project.tagline}</p>

        <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
          {project.tech.slice(0, 4).map((t) => (
            <span
              key={t}
              className="rounded-md border border-border px-2 py-0.5 font-mono text-[11px] text-muted"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
