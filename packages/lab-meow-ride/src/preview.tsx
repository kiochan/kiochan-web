import styles from "@kiochan/lab-ui/preview.module.css";
import type { ReactNode } from "react";
export function MeowRidePreview(_props: {
  renderLabel?: (label: string) => ReactNode;
}) {
  return (
    <svg className={styles.scene} viewBox="0 0 360 200" aria-hidden="true">
      <image
        className={[styles.motion, styles.bob].join(" ")}
        href="/social/meow-ride-gallery.jpg"
        x="-6"
        y="-5"
        width="372"
        height="210"
        preserveAspectRatio="xMidYMid slice"
      />
    </svg>
  );
}
