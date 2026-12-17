import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import AppBuilder from "@/components/AppBuilder";
import { builderText } from "@/lib/builderCatalog";
import { guideLanguages, type GuideLang } from "@/lib/posGuide";

const arabic = Noto_Sans_Arabic({ subsets: ["arabic"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return guideLanguages.map((lang) => ({ lang }));
}

function isLang(lang: string): lang is GuideLang {
  return guideLanguages.includes(lang as GuideLang);
}

export async function generateMetadata(
  props: PageProps<"/products/rylai-pos/builder/[lang]">
): Promise<Metadata> {
  const { lang } = await props.params;
  if (!isLang(lang)) return {};
  return {
    title: `${builderText[lang].title} — Rylai POS`,
    description: builderText[lang].lead,
  };
}

export default async function BuilderPage(
  props: PageProps<"/products/rylai-pos/builder/[lang]">
) {
  const { lang } = await props.params;
  if (!isLang(lang)) notFound();

  return (
    <div className={lang === "ar" ? arabic.className : undefined}>
      <AppBuilder lang={lang} />
    </div>
  );
}
