import type { IPrivacyContent } from "@/data/privacy";
import type { Link } from "@/data/types";

import { ProseLink } from "@/components/prose/ProseLink";
import { ProseList } from "@/components/prose/ProseList";
import { ProseSection } from "@/components/prose/ProseSection";
import { ProseText } from "@/components/prose/ProseText";

/** Only external and email links appear in privacy content. */
function PrivacyLink({ link }: { link: Link }) {
  if (link.type === "email") {
    return <ProseLink href={`mailto:${link.email}`}>{link.label}</ProseLink>;
  }

  if (link.type === "external") {
    return <ProseLink href={link.href}>{link.label}</ProseLink>;
  }

  return null;
}

/**
 * Shared body for every privacy page — the site's own `/privacy/` and the
 * per-project ones (e.g. `/work/loop-parts/privacy/`). Content lives in
 * `src/data/*Privacy*.tsx`, this only lays it out.
 */
export function PrivacyArticle({ content }: { content: IPrivacyContent }) {
  return (
    <main className="flex-1 bg-surface-base surface-dotted overflow-x-hidden py-10 md:py-16">
      <article>
        <header className="mx-auto flex max-w-180 flex-col gap-4 px-4 pb-6 md:px-0">
          <h1 className="type-h1 text-brand">{content.heading}</h1>
          <p className="type-body-m text-text-secondary">{content.updated}</p>
          <p className="type-body-l text-text-primary">{content.intro}</p>
        </header>

        {content.sections.map((section) => (
          <ProseSection key={section.id} heading={section.heading}>
            <ProseText paragraphs={section.paragraphs} />
            {section.list ? <ProseList items={section.list} /> : null}
            {section.links ? (
              <ul className="type-body-l flex flex-col gap-2">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <PrivacyLink link={link} />
                  </li>
                ))}
              </ul>
            ) : null}
          </ProseSection>
        ))}
      </article>
    </main>
  );
}
