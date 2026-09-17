import type { Metadata } from "next";
import { portfolio } from "@/lib/catalog";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Portfolio — Rylai Technologies",
  description: "Private client work built by Rylai Technologies.",
};

export default function PortfolioPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-accent">
        Case studies
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Portfolio
      </h1>
      <p className="mt-4 max-w-xl text-muted leading-relaxed">
        Private client work — not for sale, shown here as proof of what
        Rylai Technologies builds for other businesses.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {portfolio.map((item) => (
          <ProjectCard key={item.slug} project={item} />
        ))}
      </div>
    </section>
  );
}
