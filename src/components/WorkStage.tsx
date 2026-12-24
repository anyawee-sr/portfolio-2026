"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { WORK_PRESET_DEVICES, type IWorkProject } from "@/data/work";
import { cn } from "@/lib/cn";

import { DeviceFrame } from "@/components/ui/DeviceFrame";

/** Must match `@custom-variant pinned` in globals.css — change both together. */
const PINNED_QUERY = "(min-width: 64rem) and (min-height: 47.5rem)";

/** Scroll distance per project while pinned, as a fraction of the viewport — the 70vh step in Work.css's `.work` height. */
const STEP = 0.7;

/** Rows of handwriting behind the devices — enough to fill the slide at any width. */
const BG_ROWS = 8;

/** Every other background row, between the project's own `bgText` rows. */
const BG_FILLER = "Directory";

const STAR_SIZE = { width: 204, height: 194 };

function subscribeToPinned(onChange: () => void) {
  const query = window.matchMedia(PINNED_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getPinnedSnapshot() {
  return window.matchMedia(PINNED_QUERY).matches;
}

/** Server and first client render assume the carousel — the mobile-first default. */
function getPinnedServerSnapshot() {
  return false;
}

export interface IWorkStageProps {
  projects: IWorkProject[];
}

/**
 * The Work section's right column. Two layouts from one markup:
 *
 * - carousel (default): a horizontal scroll-snap strip. The strip itself is
 *   the tab stop, so keyboard users can scroll it with the arrow keys.
 * - `pinned:` the section's panel sticks while the page scrolls past, and
 *   every `STEP` of scroll swaps in the next project. Only then does this
 *   component listen to scroll at all.
 *
 * Every slide is aria-hidden in both layouts — the projects are described
 * once, in text, by the sr-only list in Work.tsx.
 */
export function WorkStage({ projects }: IWorkStageProps) {
  const stageRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const isPinned = useSyncExternalStore(
    subscribeToPinned,
    getPinnedSnapshot,
    getPinnedServerSnapshot,
  );

  useEffect(() => {
    const section = stageRef.current?.closest("section");

    if (!isPinned || !section) {
      return;
    }

    let frame = 0;

    function update() {
      frame = 0;
      const step = window.innerHeight * STEP;
      const scrolled = -section!.getBoundingClientRect().top;
      // the 0.35 lead swaps a project a little before its full step has
      // scrolled by, so the change lands while the reader is still moving
      const index = Math.floor((scrolled + step * 0.35) / step);
      setActive(Math.max(0, Math.min(projects.length - 1, index)));
    }

    function onScroll() {
      if (!frame) {
        frame = requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [isPinned, projects.length]);

  return (
    <div
      ref={stageRef}
      tabIndex={isPinned ? undefined : 0}
      aria-label={isPinned ? undefined : "Project screens"}
      // negative margin = Work.tsx's padding at each breakpoint, so the strip
      // runs to the screen edges instead of stopping at the text column
      className="work-stage -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pt-2 pb-4 focus-visible:-outline-offset-2 lg:-mx-11 lg:px-11 pinned:relative pinned:m-0 pinned:block pinned:h-full pinned:overflow-visible pinned:p-0"
    >
      {projects.map((project, i) => (
        <div
          key={project.id}
          aria-hidden="true"
          data-active={i === active || undefined}
          className={cn(
            "work-slide @container relative aspect-3/4 max-w-105 shrink-0 basis-5/6 snap-center",
            "pinned:absolute pinned:inset-0 pinned:aspect-auto pinned:max-w-none",
            `work-slide--${project.preset}`,
            // every other project mirrors its layout, so consecutive
            // projects don't lean the same way
            i % 2 === 1 && "work-slide--flip",
          )}
        >
          <div className="work-slide__bg type-backdrop font-handwriting uppercase text-white/90">
            {Array.from({ length: BG_ROWS }, (_, row) => (
              <span key={row} className="block">
                {row % 2 ? BG_FILLER : project.bgText}
              </span>
            ))}
          </div>

          <div className="work-slide__devices">
            {WORK_PRESET_DEVICES[project.preset].map((device) => (
              <DeviceFrame
                key={device}
                device={device}
                src={project.screens[device]}
                className="work-slide__device"
              />
            ))}
          </div>

          {[1, 2].map((n) => (
            <Image
              key={n}
              src="/images/work/frames/star.svg"
              alt=""
              width={STAR_SIZE.width}
              height={STAR_SIZE.height}
              className={`work-slide__star work-slide__star--${n}`}
            />
          ))}

          <p className="work-slide__caption type-h4 uppercase text-text-primary">
            {project.name} — {project.venueType}
          </p>
        </div>
      ))}
    </div>
  );
}
