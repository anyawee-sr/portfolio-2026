export interface ICaseStudy {
  /** Kebab-case identifier — doubles as the React list key and the /case-studies/[slug] detail link. */
  slug: string;
  /**
   * Discipline chip shown on the card:
   * 'frontend' → solid "FRONTEND" chip,
   * 'editor' → outline "EDITOR" chip.
   */
  type: "frontend" | "editor";
  title: string;
  subTitle: string;
  imageId: string;
  /** Card cover under public/images/case-studies/<slug>/ — omit to keep the placeholder box. */
  imageSrc?: string;
  imageAlt: string;
}

export const caseStudies = [
  {
    slug: "buildings-refuse-to-come-back",
    type: "frontend",
    title: "When Buildings Refuse to Come Back",
    subTitle:
      "A 3D building model was supposed to fade on zoom, revealing the floor plan inside — but zooming back out left it stuck see-through.",
    imageId: "case-03",
    imageSrc: "/images/case-studies/buildings-refuse-to-come-back/cover.webp",
    imageAlt:
      "Isometric 3D model of a city block's high-rise towers, rendered solid over a pale street map.",
  },
  {
    slug: "data-layer-new-entity",
    type: "frontend",
    title: "Designing the Data Layer for a New Entity",
    subTitle: "A new point-of-interest type didn't fit any existing schema.",
    imageId: "case-01",
    imageSrc: "/images/case-studies/data-layer-new-entity/cover.webp",
    imageAlt:
      "Blue database cylinder beside a browser window showing a data table with one highlighted row, over a peach dotted backdrop with yellow starbursts.",
  },
  {
    slug: "new-member-on-the-map",
    type: "frontend",
    title: "Section: A New Member on the Map",
    subTitle:
      "This new entity needed a real life on the map — hidden until its moment, surfacing on highlight, clickable only when the venue allowed.",
    imageId: "case-02",
    imageSrc: "/images/case-studies/new-member-on-the-map/cover.webp",
    imageAlt:
      "Isometric parking lot with one section outlined in red and a blue parking pin hovering above it.",
  },
  {
    slug: "new-kid-at-school",
    type: "frontend",
    title: "New Kid at School",
    subTitle:
      "My first project of my own at a new job: a directory template built for malls, handed to a school.",
    imageId: "case-05",
    imageSrc: "/images/case-studies/new-kid-at-school/cover.webp",
    imageAlt:
      "Hand holding a phone showing a school campus map, a red route running from a pin by the football field to a pink building marked with a blue science-flask pin.",
  },
  {
    slug: "thats-a-wrap-on-my-editing-era",
    type: "editor",
    title: "That's a Wrap on My Editing Era",
    subTitle:
      "Three years of YouTube vlogs. I\u00A0lived the dream, then went to explore code.",
    imageId: "case-04",
    imageSrc: "/images/case-studies/thats-a-wrap-on-my-editing-era/cover.webp",
    imageAlt:
      "Red scissors snipping a blue film strip in two, over a pale grid with pink starbursts.",
  },
] as const satisfies readonly ICaseStudy[];

/**
 * Union of every valid case study slug, derived from `caseStudies` itself —
 * never hand-maintained. Used by the `/case-studies/[slug]` body registry
 * (`Record<TCaseStudySlug, ComponentType>`, see docs/adr/0001) so adding a
 * case study without writing its body component fails at compile time.
 */
export type TCaseStudySlug = (typeof caseStudies)[number]["slug"];
