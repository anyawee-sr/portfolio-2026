import type { Metadata } from "next";

import { loopPartsPrivacy } from "@/data/loopPartsPrivacy";

import { PrivacyArticle } from "@/components/prose/PrivacyArticle";

// root layout's title.template appends "— Anyawee Sr." automatically
export const metadata: Metadata = {
  title: loopPartsPrivacy.title,
  description: loopPartsPrivacy.description,
};

/**
 * `/work/loop-parts/privacy/` — privacy policy for the Loop Parts Chrome
 * extension, linked from its Chrome Web Store listing. A static folder, so it
 * wins over `work/[slug]` and works before Loop Parts has a case study.
 * `/work/loop-parts/` itself stays 404 until that project page exists.
 */
export default function LoopPartsPrivacyPage() {
  return <PrivacyArticle content={loopPartsPrivacy} />;
}
