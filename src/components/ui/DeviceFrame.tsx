import Image from "next/image";

import type { TDevice } from "@/data/work";
import { cn } from "@/lib/cn";

/** Native size of each frame SVG — keeps next/image's width/height honest. */
const FRAME_SIZE: Record<TDevice, { width: number; height: number }> = {
  mobile: { width: 467, height: 920 },
  desktop: { width: 640, height: 560 },
  "kiosk-v": { width: 300, height: 615 },
  "kiosk-h": { width: 560, height: 560 },
};

/**
 * Size each screenshot is exported at — export at exactly this to avoid a
 * blurry or cropped screen. Each is ~2× the largest screen box a 1080p
 * pinned slide draws, so retina stays sharp without shipping the raw capture.
 */
const SCREEN_SIZE: Record<TDevice, { width: number; height: number }> = {
  mobile: { width: 426, height: 922 },
  desktop: { width: 864, height: 540 },
  "kiosk-v": { width: 576, height: 1024 },
  "kiosk-h": { width: 1072, height: 603 },
};

export interface IDeviceFrameProps {
  device: TDevice;
  /** Screenshot for the screen area — omit to show the pale placeholder screen. */
  src?: string;
  className?: string;
}

/**
 * Illustrated device with a screenshot laid into its screen. Purely
 * decorative: frame and screenshot are both `alt=""`, so the caller must
 * describe the project in text elsewhere (Work.tsx's sr-only list).
 * Screen-area geometry per device is in Work.css (`.device-frame--<device>`).
 */
export function DeviceFrame({ device, src, className }: IDeviceFrameProps) {
  return (
    <div className={cn("device-frame", `device-frame--${device}`, className)}>
      <Image
        src={`/images/work/frames/${device}.svg`}
        alt=""
        {...FRAME_SIZE[device]}
        className="absolute inset-0 size-full"
      />
      <div className="device-frame__screen bg-device-screen">
        {src ? (
          <Image
            src={src}
            alt=""
            {...SCREEN_SIZE[device]}
            loading="lazy"
            className={cn(
              "device-frame__shot",
              // the horizontal kiosk's shot is warped in perspective to fit its
              // tilted screen (Work.css), so it fills rather than crops
              device === "kiosk-h" ? "object-fill" : "object-cover object-top",
            )}
          />
        ) : null}
      </div>
    </div>
  );
}
