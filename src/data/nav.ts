import type { Link } from "@/data/types";

/** Top nav — also mirrored by footer navigation. */
export const nav: Link[] = [
  { type: "internal", label: "Work", to: "work" },
  { type: "internal", label: "Case Studies", to: "caseStudies" },
  { type: "internal", label: "About Me", to: "aboutMe" },
];
