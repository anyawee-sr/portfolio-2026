import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { caseStudies } from "@/data/caseStudies";

import { PaperTear } from "@/components/ui/PaperTear";
import { caseStudyBodies } from "@/components/case-study-detail/bodies";
import { CaseStudyDetailHero } from "@/components/case-study-detail/CaseStudyDetailHero";
import { CaseStudyDetailNav } from "@/components/case-study-detail/CaseStudyDetailNav";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/case-studies/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((item) => item.slug === slug);

  if (!study) {
    return {};
  }

  return {
    // เปล่าเฉยๆ พอ — root layout มี title.template ต่อ "— Anyawee Sr." ให้
    title: study.title,
    description: study.subTitle,
    // openGraph ต้องเขียนซ้ำที่นี่ ไม่งั้น Next รับก้อน openGraph ของ root
    // มาทั้งดุ้น (title/description ของหน้าแรก) แทนที่จะเป็นของ case study นี้
    openGraph: {
      type: "article",
      title: `${study.title} — Anyawee Sr.`,
      description: study.subTitle,
    },
  };
}

export default async function CaseStudyDetailPage({
  params,
}: PageProps<"/case-studies/[slug]">) {
  const { slug } = await params;
  const index = caseStudies.findIndex((item) => item.slug === slug);

  if (index === -1) {
    notFound();
  }

  const study = caseStudies[index];

  const prev = index > 0 ? caseStudies[index - 1] : undefined;
  const next =
    index < caseStudies.length - 1 ? caseStudies[index + 1] : undefined;

  const Body = caseStudyBodies[study.slug];

  return (
    <main className="flex-1">
      <CaseStudyDetailHero study={study} />
      <PaperTear variant="header-detail" />
      <div className="bg-surface-base surface-dotted overflow-x-hidden">
        <Body />
        <CaseStudyDetailNav prev={prev} next={next} />
      </div>
    </main>
  );
}
