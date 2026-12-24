/** Screen types a project can ship on — each has its own frame under public/images/work/frames/. */
export type TDevice = "mobile" | "desktop" | "kiosk-v" | "kiosk-h";

/**
 * Which devices a slide shows, left to right. Geometry (size, tilt,
 * overlap, stars) per preset lives in Work.css under `.work-slide--<preset>`.
 */
export type TWorkPreset = "kiosk-h-mobile" | "kiosk-v-mobile" | "web-kiosk-v";

export const WORK_PRESET_DEVICES: Record<TWorkPreset, readonly TDevice[]> = {
  "kiosk-h-mobile": ["kiosk-h", "mobile"],
  "kiosk-v-mobile": ["kiosk-v", "mobile"],
  "web-kiosk-v": ["desktop", "kiosk-v", "mobile"],
};

export interface IWorkProject {
  /** Kebab-case — React key, and the folder name under public/images/work/<id>/. */
  id: string;
  name: string;
  venueType: "mall" | "school";
  /**
   * Repeated in the slide's decorative handwriting background — can be shorter
   * than `name`. Keep it to 14 characters or fewer (spaces count): `type-backdrop`
   * is sized so 14 fits the slide, and anything longer gets cut off at the edge.
   */
  bgText: string;
  preset: TWorkPreset;
  /** Screenshot per device, e.g. `/images/work/<id>/mobile.webp` — omit to keep the placeholder screen. */
  screens: Partial<Record<TDevice, string>>;
}

export const workIntro = {
  title: "Work",
  product: "An indoor map application",
  description:
    "Visitors explore a 3D map across floors and buildings, search for a place to see its details, and get directions from right where they stand. A QR code hands the route from the kiosk to their phone, and the web app supports multiple languages. Behind it all, a CMS lets the venue team keep the content up to date.",
  roleTitle: "My role",
  role: [
    "As a software engineer on the team, I built the UI from Figma designs and worked closely with the designer and PM to adapt the product to each client's requests.",
    "I fixed bugs and handled feedback through launch, then kept supporting each venue after go-live.",
  ],
} as const;

export const workProjects: IWorkProject[] = [
  {
    id: "iconsiam",
    name: "ICONSIAM",
    venueType: "mall",
    bgText: "Iconsiam",
    preset: "kiosk-h-mobile",
    screens: {
      "kiosk-h": "/images/work/iconsiam/kiosk-h.webp",
      mobile: "/images/work/iconsiam/mobile.webp",
    },
  },
  {
    id: "one-bkk",
    name: "One Bangkok",
    venueType: "mall",
    bgText: "One Bangkok",
    preset: "kiosk-v-mobile",
    screens: {
      "kiosk-v": "/images/work/one-bkk/kiosk-v.webp",
      mobile: "/images/work/one-bkk/mobile.webp",
    },
  },
  {
    id: "fashion-island",
    name: "Fashion Island",
    venueType: "mall",
    bgText: "Fashion Island",
    preset: "web-kiosk-v",
    screens: {
      desktop: "/images/work/fashion-island/desktop.webp",
      "kiosk-v": "/images/work/fashion-island/kiosk-v.webp",
      mobile: "/images/work/fashion-island/mobile.webp",
    },
  },
  {
    id: "emdistrict",
    name: "EM District",
    venueType: "mall",
    bgText: "EM District",
    preset: "kiosk-h-mobile",
    screens: {
      "kiosk-h": "/images/work/emdistrict/kiosk-h.webp",
      mobile: "/images/work/emdistrict/mobile.webp",
    },
  },
  {
    id: "happitat",
    name: "Happitat",
    venueType: "mall",
    bgText: "Happitat",
    preset: "kiosk-v-mobile",
    screens: {
      "kiosk-v": "/images/work/happitat/kiosk-v.webp",
      mobile: "/images/work/happitat/mobile.webp",
    },
  },
  {
    id: "the-mall",
    name: "The Mall Lifestore Ngamwongwan",
    venueType: "mall",
    bgText: "The Mall M6",
    preset: "kiosk-h-mobile",
    screens: {
      "kiosk-h": "/images/work/the-mall/kiosk-h.webp",
      mobile: "/images/work/the-mall/mobile.webp",
    },
  },
  {
    id: "satit",
    name: "Satit Chula",
    venueType: "school",
    bgText: "Satit Chula",
    preset: "kiosk-v-mobile",
    screens: {
      "kiosk-v": "/images/work/satit/kiosk-v.webp",
      mobile: "/images/work/satit/mobile.webp",
    },
  },
];
