import type { Metadata } from "next";
import { products } from "@/lib/catalog";
import ProjectCard from "@/components/ProjectCard";

export const metadata: Metadata = {
  title: "Products — Rylai Technologies",
  description:
    "Point-of-sale and e-commerce products built by Rylai Technologies.",
};

export default function ProductsPage() {
  return (
    <section className="mx-auto max-w-5xl px-6 py-16">
      <p className="font-mono text-sm uppercase tracking-widest text-accent">
        Store
      </p>
      <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
        Products
      </h1>
      <p className="mt-4 max-w-xl text-muted leading-relaxed">
        Software Rylai Technologies builds and licenses, not one-off client
        work. Both are still under active development — get in touch if
        you'd want either running at your shop.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((product) => (
          <ProjectCard key={product.slug} project={product} />
        ))}
      </div>
    </section>
  );
}
