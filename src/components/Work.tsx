import type { CSSProperties } from "react";

import {
  WORK_PRESET_DEVICES,
  workIntro,
  workProjects,
  type IWorkProject,
  type TDevice,
} from "@/data/work";

import { WorkStage } from "@/components/WorkStage";

/** How each device reads in a sentence — the sr-only list's wording. */
const DEVICE_PHRASE: Record<TDevice, string> = {
  mobile: "a phone",
  desktop: "a desktop browser",
  "kiosk-v": "a vertical kiosk",
  "kiosk-h": "a horizontal kiosk",
};

const VENUE_LABEL: Record<IWorkProject["venueType"], string> = {
  mall: "Mall",
  school: "School",
};

function joinPhrases(phrases: string[]) {
  return phrases.length < 3
    ? phrases.join(" and ")
    : `${phrases.slice(0, -1).join(", ")} and ${phrases.at(-1)}`;
}

/** "Satit Chula — School, shown on a vertical kiosk and a phone" */
function describeProject(project: IWorkProject) {
  const devices = WORK_PRESET_DEVICES[project.preset].map(
    (device) => DEVICE_PHRASE[device],
  );
  return `${project.name} — ${VENUE_LABEL[project.venueType]}, shown on ${joinPhrases(devices)}`;
}

export function Work() {
  return (
    <section
      id="work"
      // smoothScrollTo collapses the pinned run while scrolling past it, so a
      // nav click never animates through a panel that holds still
      data-scroll-pin
      aria-labelledby="work-title"
      // pinned: land exactly where the panel starts to stick — the usual
      // header-height margin would leave 80px of plain scrolling before the
      // pin kicks in (the panel's own top padding already clears the header)
      className="work scroll-mt-20 overflow-x-clip bg-surface-accent pinned:scroll-mt-0"
      // Work.css sizes the pinned section's scroll length from this
      style={{ "--work-count": workProjects.length } as CSSProperties}
    >
      <div className="px-4 pt-24 pb-12 lg:px-11 pinned:sticky pinned:top-0 pinned:h-screen pinned:pt-30 pinned:pb-10">
        <div className="pinned:grid pinned:h-full pinned:grid-cols-2 pinned:gap-12">
          <div className="flex max-w-100 flex-col gap-5 sm:max-w-115 md:max-w-140 md:px-11 lg:px-0">
            <h2 id="work-title" className="type-tagline mb-2 text-text-primary">
              {workIntro.title}
            </h2>
            <h3 className="type-h3 uppercase text-brand">
              {workIntro.product}
            </h3>
            <p className="type-body-m text-text-primary">
              {workIntro.description}
            </p>
            <h4 className="type-h4 uppercase text-text-primary">
              {workIntro.roleTitle}
            </h4>
            {workIntro.role.map((paragraph) => (
              <p key={paragraph} className="type-body-m text-text-primary">
                {paragraph}
              </p>
            ))}

            {/* The stage beside this is decorative and aria-hidden — this is
                the same project list, in words. */}
            <ul className="sr-only" aria-label="Projects">
              {workProjects.map((project) => (
                <li key={project.id}>{describeProject(project)}</li>
              ))}
            </ul>
          </div>

          <WorkStage projects={workProjects} />
        </div>
      </div>
    </section>
  );
}
