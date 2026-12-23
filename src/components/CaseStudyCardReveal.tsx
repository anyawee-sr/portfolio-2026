"use client";

import { useEffect, useRef, useState } from "react";

import { cn } from "@/lib/cn";

export interface ICaseStudyCardRevealProps {
  children: React.ReactNode;
}

const REVEAL_THRESHOLD = 0.3;

type RevealState = "shown" | "waiting" | "revealing" | "settling";

/** The `<li>` around each card in <CaseStudies>: plays the shared `rise-in`
 * bounce once, the first time the card scrolls into view, so the
 * otherwise-static fan reads as something you can pick up and click.
 *
 * Nothing is hidden in the server markup (same stance as BackToTop) —
 * the card is real, clickable markup before JS hydrates. Only once the
 * observer's first report confirms the card is off screen does it go
 * `opacity-0` ("waiting"), so it never visibly disappears; it then
 * rises in at REVEAL_THRESHOLD. Without that pre-hide the card would
 * already be showing on its way to the threshold, and rise-in's
 * `opacity: 0` start frame would make it blink out and back in. A card
 * already on screen at the first report (tall viewport, refresh
 * mid-page, `/#case-studies`) can't rise in for the same reason, so it plays
 * `settle` instead — the same bounce in place, with no fade.
 *
 * The animation lives on this `<li>`, never on <CaseStudyCard>: rise-in
 * writes `translate`/`scale`, the same properties the card's fan layout
 * (`lg:translate-y-*`) and hover lift use, so putting it on the card
 * would pin them to rise-in's final `translate: 0 0`. Side effect: once
 * animated, each `<li>` is its own stacking context, so the cards'
 * `z-*` values only order them within their own `<li>` — overlap then
 * follows DOM order, which already matches CARD_LAYOUTS' ascending
 * z-index. Keep it that way if the layouts change.
 *
 * Desktop stagger delay lives in CaseStudies.css (`:nth-child`). */
export function CaseStudyCardReveal({ children }: ICaseStudyCardRevealProps) {
  const itemRef = useRef<HTMLLIElement>(null);
  const [revealState, setRevealState] = useState<RevealState>("shown");

  useEffect(() => {
    const item = itemRef.current;

    if (!item) {
      return;
    }

    let isFirstReport = true;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (isFirstReport) {
          isFirstReport = false;

          if (entry.isIntersecting) {
            setRevealState("settling");
            observer.disconnect();
          } else {
            setRevealState("waiting");
          }

          return;
        }

        if (entry.intersectionRatio >= REVEAL_THRESHOLD) {
          setRevealState("revealing");
          observer.disconnect();
        }
      },
      { threshold: REVEAL_THRESHOLD },
    );

    observer.observe(item);

    return () => observer.disconnect();
  }, []);

  return (
    <li
      ref={itemRef}
      className={cn(
        "case-study-card-reveal",
        revealState === "waiting" && "opacity-0",
        revealState === "revealing" && "animate-rise-in",
        revealState === "settling" && "animate-settle",
      )}
    >
      {children}
    </li>
  );
}
