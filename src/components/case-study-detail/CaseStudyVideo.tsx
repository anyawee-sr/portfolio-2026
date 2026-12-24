import { trackAttrs } from "@/lib/analytics";
import { cn } from "@/lib/cn";

export interface ICaseStudyVideoProps {
  src: string;
  /** Still shown before playback — iOS Safari shows nothing without one. */
  poster: string;
  /** Accessible name for the video — describe what it shows, not a generic label. */
  label: string;
  width: number;
  height: number;
  caption?: string;
  className?: string;
  /** Case-study slug, reported with the `video_play` event. */
  slug: string;
}

/**
 * Self-hosted sibling of CaseStudyEmbed — same untilted paper-card shell, for short
 * silent clips. Plays only on request, so there's no autoplay motion to guard
 * for prefers-reduced-motion.
 */
export function CaseStudyVideo({
  src,
  poster,
  label,
  width,
  height,
  caption,
  className,
  slug,
}: ICaseStudyVideoProps) {
  return (
    <figure className={cn("rounded-lg bg-white p-4 shadow-2xl", className)}>
      <video
        src={src}
        poster={poster}
        aria-label={label}
        width={width}
        height={height}
        controls
        playsInline
        preload="metadata"
        className="w-full rounded-sm"
        {...trackAttrs("video_play", { slug })}
      />
      {caption ? (
        <figcaption className="type-caption mt-2 px-1 pb-1 text-text-secondary">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}
