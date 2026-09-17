import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPortfolioItem, portfolio } from "@/lib/catalog";
import CatalogDetail from "@/components/CatalogDetail";

export function generateStaticParams() {
  return portfolio.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata(
  props: PageProps<"/portfolio/[slug]">
): Promise<Metadata> {
  const { slug } = await props.params;
  const item = getPortfolioItem(slug);
  if (!item) return {};
  return {
    title: `${item.name} — Rylai Technologies`,
    description: item.summary,
  };
}

export default async function PortfolioItemPage(
  props: PageProps<"/portfolio/[slug]">
) {
  const { slug } = await props.params;
  const item = getPortfolioItem(slug);
  if (!item) notFound();

  return (
    <CatalogDetail item={item} backHref="/portfolio" backLabel="All portfolio work" />
  );
}
