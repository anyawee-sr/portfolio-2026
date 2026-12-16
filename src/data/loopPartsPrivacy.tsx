import { email } from "@/data/links";
import type { IPrivacyContent } from "@/data/privacy";

/**
 * Content for `src/app/work/loop-parts/privacy/page.tsx` — the privacy
 * policy linked from the Loop Parts Chrome Web Store listing. Every claim
 * mirrors the extension's real behaviour (manifest permissions,
 * `chrome.storage.local`, content script on youtube.com only), so change
 * this file whenever the extension starts storing or sending anything new.
 */
export const loopPartsPrivacy: IPrivacyContent = {
  title: "Loop Parts Privacy",
  description:
    "Loop Parts, a Chrome extension for YouTube, keeps your marked parts in your own browser and collects no personal data.",
  heading: "Loop Parts Privacy",
  updated: "Last updated: December 16, 2026",
  intro:
    "Loop Parts is a Chrome extension that plays only the parts of a YouTube video you mark. It does not collect, sell, or share any personal data.",
  sections: [
    {
      id: "stored",
      heading: "What it stores",
      paragraphs: [
        <>
          The parts you mark (start time, end time, and name) and your settings
          (on/off and play mode) are saved with{" "}
          <code>chrome.storage.local</code>. That keeps them in your own browser
          on your own computer. They are never sent to me or anyone else.
        </>,
      ],
    },
    {
      id: "backup",
      heading: "Backup files",
      paragraphs: [
        "Export creates a file on your computer, and the file stays wherever you save it. Import reads a file you choose and saves its parts in your browser.",
      ],
    },
    {
      id: "youtube",
      heading: "What it does on YouTube",
      paragraphs: [
        <>
          Loop Parts runs only on <code>www.youtube.com</code>. It reads the
          video player&apos;s current time and moves the playback position to
          the start of the next part.
        </>,
        "It does not read your YouTube account, watch history, comments, or anything else on the page.",
      ],
    },
    {
      id: "not-collect",
      heading: "What it doesn't do",
      paragraphs: [
        "There is nothing running in the background that reports back:",
      ],
      list: [
        "No analytics or tracking",
        "No ads",
        "No accounts or sign-in",
        "No code loaded from other servers",
      ],
    },
    {
      id: "remove",
      heading: "Removing your data",
      paragraphs: [
        "Use Clear all in the side panel, or uninstall the extension. Chrome deletes the stored data when the extension is removed.",
      ],
    },
    {
      id: "contact",
      heading: "Contact",
      paragraphs: ["Questions about Loop Parts? Send me an email."],
      links: [{ ...email, label: email.email }],
    },
  ],
};
