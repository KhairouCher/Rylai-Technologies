import type { Metadata } from "next";
import { Noto_Sans_Arabic } from "next/font/google";
import { notFound } from "next/navigation";
import GuideView from "@/components/GuideView";
import { guideLanguages, guides, type GuideLang } from "@/lib/posGuide";

const arabic = Noto_Sans_Arabic({ subsets: ["arabic"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return guideLanguages.map((lang) => ({ lang }));
}

function pick(lang: string) {
  return guideLanguages.includes(lang as GuideLang)
    ? guides[lang as GuideLang]
    : undefined;
}

export async function generateMetadata(
  props: PageProps<"/products/rylai-pos/guide/[lang]">
): Promise<Metadata> {
  const { lang } = await props.params;
  const guide = pick(lang);
  if (!guide) return {};
  return {
    title: `${guide.ui.page} — Rylai Technologies`,
    description: guide.overview.lead,
  };
}

export default async function GuidePage(
  props: PageProps<"/products/rylai-pos/guide/[lang]">
) {
  const { lang } = await props.params;
  const guide = pick(lang);
  if (!guide) notFound();

  return (
    <div className={guide.code === "ar" ? arabic.className : undefined}>
      <GuideView guide={guide} />
    </div>
  );
}
