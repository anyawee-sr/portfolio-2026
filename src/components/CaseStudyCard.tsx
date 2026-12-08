import NextLink from "next/link";

import type { ICaseStudy } from "@/data/caseStudies";
import { workDetailPath } from "@/data/routes";
import { cn } from "@/lib/cn";

import { ArrowRightIcon } from "@/components/ui/ArrowRightIcon";
import { CaseStudyChip } from "@/components/ui/CaseStudyChip";
import { ImagePlaceholder } from "@/components/ui/ImagePlaceholder";
import { trackAttrs } from "@/lib/analytics";

export interface ICaseStudyCardProps {
  study: ICaseStudy;
  className?: string;
}

export function CaseStudyCard({ study, className }: ICaseStudyCardProps) {
  return (
    <article
      className={cn(
        "group relative flex max-h-112.5 w-64 flex-col rounded-lg border border-text-secondary/40 bg-surface-card p-5 shadow-xl transition-transform duration-200 hover:-translate-y-2 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-brand",
        className,
      )}
    >
      <CaseStudyChip variant={study.type} />
      <h3 className="type-h3 line-clamp-4 text-center text-brand">
        <NextLink
          href={workDetailPath(study.slug)}
          {...trackAttrs("case_study_open", {
            slug: study.slug,
            location: "work_grid",
          })}
          className="after:absolute after:inset-0 focus-visible:outline-none"
        >
          {study.title}
        </NextLink>
      </h3>
      <p className="type-body-s line-clamp-3 mt-3 text-center uppercase text-text-secondary">
        {study.subTitle}
      </p>
      {/* Visual "this card opens" cue only — the title link above already
          stretches over the whole card, so a second <a> here would double
          the Tab stops and add a vague "read more" link for screen readers.
          Sits under the description, not at the card's foot: on mobile the
          next card in Work's stack covers the bottom of this one. */}
      <span
        aria-hidden="true"
        className="type-body-s mt-2 mb-3 inline-flex items-center justify-center gap-1 uppercase italic text-text-secondary transition-colors duration-200 group-hover:text-brand"
      >
        Read more
        <ArrowRightIcon className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
      </span>
      <ImagePlaceholder
        src={study.imageSrc}
        alt={study.imageAlt}
        width={216}
        height={151}
        label={`illustration ${study.slug}`}
        className="mt-auto w-full rounded-sm border border-dashed border-text-secondary/40"
      />
    </article>
  );
}
