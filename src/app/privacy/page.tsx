import type { Metadata } from "next";

import { privacy } from "@/data/privacy";

import { PrivacyArticle } from "@/components/prose/PrivacyArticle";

// root layout's title.template appends "— Anyawee Sr." automatically
export const metadata: Metadata = {
  title: privacy.title,
  description: privacy.description,
};

/**
 * `/privacy/` — notice for the GA4 setup (no consent banner; see
 * docs/plans/ga4-analytics.md). Linked from the footer's NAVIGATION.
 */
export default function PrivacyPage() {
  return <PrivacyArticle content={privacy} />;
}
