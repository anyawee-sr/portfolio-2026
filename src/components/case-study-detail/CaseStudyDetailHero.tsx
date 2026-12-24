import NextLink from "next/link";

import type { ICaseStudy } from "@/data/caseStudies";
import { routes } from "@/data/routes";

import { ArrowLeftIcon } from "@/components/ui/ArrowLeftIcon";
import { CaseStudyChip } from "@/components/ui/CaseStudyChip";
import { Eye } from "@/components/ui/Eye";

export interface ICaseStudyDetailHeroProps {
  study: ICaseStudy;
}

export function CaseStudyDetailHero({ study }: ICaseStudyDetailHeroProps) {
  return (
    <section
      aria-labelledby="case-study-detail-title"
      className="surface-graph relative overflow-x-hidden px-4 pt-3 pb-4 md:px-11 md:pb-10"
    >
      <div className="relative flex flex-col mx-auto max-w-290">
        <Eye size="md" className="absolute right-8 top-10 md:top-4" />
        <Eye
          size="md"
          className="absolute right-24 top-4 sm:right-30 md:-top-2 md:right-36"
        />

        <NextLink
          href={routes.caseStudies}
          className="type-label -ml-2 inline-flex min-h-11 items-center gap-2 rounded-sm px-2 uppercase text-text-primary transition-colors hover:text-brand"
        >
          <ArrowLeftIcon /> Case Studies
        </NextLink>

        <CaseStudyChip variant={study.type} />

        <h1
          id="case-study-detail-title"
          className="type-h1 text-brand line-clamp-3 sm:line-clamp-2 lg:max-w-4/5"
        >
          {study.title}
        </h1>
        <p className="type-body-l mt-4 max-w-160 text-text-primary line-clamp-5 md:line-clamp-2">
          {study.subTitle}
        </p>
      </div>
    </section>
  );
}
