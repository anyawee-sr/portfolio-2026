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

/** Size each screenshot is exported at — export at exactly this to avoid a blurry or cropped screen. */
const SCREEN_SIZE: Record<TDevice, { width: number; height: number }> = {
  mobile: { width: 780, height: 1688 },
  desktop: { width: 1280, height: 800 },
  "kiosk-v": { width: 720, height: 1280 },
  "kiosk-h": { width: 1280, height: 720 },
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
              "size-full",
              // the horizontal kiosk's screen is a squashed trapezoid, so the
              // 16:9 shot is stretched into it rather than cropped
              device === "kiosk-h" ? "object-fill" : "object-cover object-top",
            )}
          />
        ) : null}
      </div>
      {device === "mobile" ? (
        <span className="device-frame__notch bg-device-shade" />
      ) : null}
    </div>
  );
}
