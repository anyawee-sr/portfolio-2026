const DURATION_MS = 800;

/** easeInOutCubic — slower start/end than the browser's native smooth
 * scroll, which reads as abrupt on long jumps (e.g. header nav to footer). */
function easeInOutCubic(t: number): number {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

interface ICollapsedPin {
  section: HTMLElement;
  /** Document Y of the section's top — unchanged by collapsing it. */
  top: number;
  /** Height taken out: the pinned run, i.e. full height minus one viewport. */
  delta: number;
}

/** A `[data-scroll-pin]` section only has a pinned run while its first
 * child (the panel) really is sticky — Work below `pinned:` is a plain
 * block, taller than the screen but never pinned. */
function isPinned(section: HTMLElement) {
  return (
    section.firstElementChild !== null &&
    getComputedStyle(section.firstElementChild).position === "sticky"
  );
}

/**
 * Animating through a pinned run looks frozen: the page scrolls, but the
 * sticky panel holds still on screen for several viewports. So before a
 * programmatic scroll crosses one, shrink that section to a single
 * viewport — it then scrolls past like any other section. If the section
 * sits above the viewport, the content on screen would shift up by the
 * removed height, so the scroll position moves up with it in the same
 * frame and nothing on screen changes.
 */
function collapsePinnedRuns(fromY: number, toY: number): ICollapsedPin[] {
  const low = Math.min(fromY, toY);
  const high = Math.max(fromY, toY);
  const viewport = window.innerHeight;
  const collapsed: ICollapsedPin[] = [];

  for (const section of document.querySelectorAll<HTMLElement>(
    "[data-scroll-pin]",
  )) {
    const top = section.getBoundingClientRect().top + window.scrollY;
    const delta = section.offsetHeight - viewport;

    // no run, or the path doesn't cross it
    if (!isPinned(section) || delta <= 0 || top + delta <= low || top >= high) {
      continue;
    }

    const y = window.scrollY;
    section.style.height = `${viewport}px`;
    // above the section: nothing moves; inside its run: the panel sat at the
    // viewport's top, which is the section's top once collapsed; below it:
    // everything shifted up by exactly `delta`
    window.scrollTo({ top: y - Math.min(delta, Math.max(0, y - top)) });
    collapsed.push({ section, top, delta });
  }

  return collapsed;
}

/** Undo `collapsePinnedRuns`. Restoring height under the viewport's top
 * pushes the content on screen down by `delta`, so scroll down by the same
 * amount in the same frame. Landing on the section's own top (the Work nav
 * link) counts as "not under" it — scroll positions come back fractional,
 * so a 1px tolerance keeps that case at the start of the pinned run instead
 * of jumping to its end. */
function restorePinnedRuns(collapsed: ICollapsedPin[]) {
  for (const { section, top, delta } of [...collapsed].reverse()) {
    const y = window.scrollY;
    section.style.removeProperty("height");

    if (y > top + 1) {
      window.scrollTo({ top: y + delta });
    }
  }
}

/** rAF-driven scroll to an absolute Y with a custom easing curve. Falls
 * back to an instant jump under prefers-reduced-motion. `getTargetY` is a
 * function, not a number, because collapsing a pinned run moves everything
 * below it — the target is re-measured afterwards. `onComplete` fires
 * once the scroll settles (immediately in the reduced-motion branch), so
 * callers can know when it's safe to resume anything that was suspended
 * for the duration of the scroll. Shared by both `smoothScrollTo`
 * (element target) and `smoothScrollToTop` below.
 *
 * Known gap: a second call while one is still animating (spam-clicking the
 * nav) isn't handled — both runs overlap, and the first one restoring its
 * collapsed section mid-way lands the second ~one pinned run off target.
 * Left as is on purpose; see docs/backlog.md. */
function scrollToY(getTargetY: () => number, onComplete?: () => void) {
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;

  if (prefersReducedMotion) {
    window.scrollTo({ top: getTargetY() });
    onComplete?.();
    return;
  }

  const collapsed = collapsePinnedRuns(window.scrollY, getTargetY());
  const startY = window.scrollY;
  const distance = getTargetY() - startY;
  let startTime: number | null = null;

  function step(timestamp: number) {
    if (startTime === null) {
      startTime = timestamp;
    }

    const progress = Math.min((timestamp - startTime) / DURATION_MS, 1);

    window.scrollTo({ top: startY + distance * easeInOutCubic(progress) });

    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      // same frame as the last scroll step, so the swap is never painted
      restorePinnedRuns(collapsed);
      onComplete?.();
    }
  }

  requestAnimationFrame(step);
}

/** Honors the target's scroll-margin-top (e.g. `scroll-mt-20`) the same
 * way native scrollIntoView does. */
export function smoothScrollTo(target: HTMLElement, onComplete?: () => void) {
  scrollToY(() => {
    const scrollMarginTop = parseFloat(
      getComputedStyle(target).scrollMarginTop || "0",
    );
    return (
      target.getBoundingClientRect().top + window.scrollY - scrollMarginTop
    );
  }, onComplete);
}

/** Scrolls to the very top of the page (used by the back-to-top bubble). */
export function smoothScrollToTop(onComplete?: () => void) {
  scrollToY(() => 0, onComplete);
}
