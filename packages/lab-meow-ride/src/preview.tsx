import styles from "@kiochan/lab-ui/preview.module.css";
import type { ReactNode } from "react";
import ride from "./preview.module.css";

function Wheel({ x }: { x: number }) {
  return (
    <g transform={`translate(${x} 144)`} stroke="currentColor">
      <circle r="27" strokeWidth="4" />
      <circle r="21" opacity=".23" />
      <path
        className={`${styles.motion} ${ride.spokes}`}
        d="M-21 0h42M0-21v42M-15-15l30 30m0-30-30 30"
        opacity=".55"
        strokeWidth="1.5"
      />
      <circle r="3.5" fill="currentColor" stroke="none" />
    </g>
  );
}

export function MeowRidePreview(_props: {
  renderLabel?: (label: string) => ReactNode;
}) {
  return (
    <svg
      className={styles.scene}
      viewBox="0 0 360 200"
      fill="none"
      aria-hidden="true"
    >
      <path d="M0 0h360v200H0z" className={styles.base} />
      <circle cx="286" cy="50" r="27" className={ride.sun} />
      <g
        className={`${styles.motion} ${styles.wave} ${ride.clouds}`}
        strokeLinecap="round"
        strokeWidth="2"
      >
        <path d="M36 58h52m-38 8h26m219 3h31m-24 8h34" />
      </g>
      <path
        d="M0 137q43-43 92-26t78 10q41-20 78-14t112 13v80H0z"
        className={styles.surface}
      />
      <path d="M0 167q110-7 191-1t169-2v36H0z" className={styles.base} />
      <path
        d="M28 181h304"
        className={styles.line}
        strokeDasharray="13 10"
        strokeLinecap="round"
        strokeWidth="2"
      />
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="2.5"
        opacity=".45"
      >
        <path d="M49 105h31m-41 10h26" />
        <path d="M298 104v12m-6-6h12m11 10v8m-4-4h8" />
      </g>

      <Wheel x={108} />
      <Wheel x={246} />
      <g
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="4"
      >
        <path d="m108 144 41-40 23 40zm41-40h74l-51 40m51-40 23 40m-23-40-7-25h17M141 103h17" />
        <path d="m172 144 11-2h10" strokeWidth="2.5" />
      </g>
      <path
        d="M234 91h28l-5 15h-18zm5 6h20m-14-6 2 15m7-15-2 15"
        className={ride.basket}
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2.3"
      />
      <path d="m242 90-3-7 6 4m8 3 2-8 3 5" className={ride.flowers} />

      <g strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M150 103c-16 7-26 1-30-10-4-9-13-10-16-3"
          className={ride.hair}
          fill="none"
          strokeWidth="5"
        />
        <path
          d="M151 99l-5 14 17 10-10 14"
          className={ride.outline}
          strokeWidth="7"
        />
        <path
          d="M151 102l26 15-6 19m-1 0 12 1"
          className={ride.outline}
          strokeWidth="7"
        />
        <path
          d="M176 76c-12-5-21 3-28 15l-7 15c12 5 25 6 37 2l-8-12 9-12z"
          className={ride.jersey}
          strokeWidth="3"
        />
        <path d="m176 84 19 9 23-11" className={ride.outline} strokeWidth="6" />
        <path
          d="M159 72c-12-8-23-3-31 6 13-1 23 0 35-5"
          className={ride.jersey}
          strokeWidth="2.5"
        />
        <path
          d="M152 44l-5-17 16 8m14 0 14-9-3 17"
          className={ride.jersey}
          strokeWidth="3"
        />
        <path
          d="M150 58c-4-15 6-24 18-25 16-2 26 9 25 23-1 13-11 20-23 20-10 0-17-7-20-18z"
          className={ride.face}
          strokeWidth="3"
        />
        <path
          d="M150 60c-6-13 3-25 14-28 13-4 23 1 27 9-10-4-16 3-22 8-7 5-11 4-13 13z"
          className={ride.fringe}
          strokeWidth="2.5"
        />
        <path
          d="M173 57h.1m11-2h.1m-6 8q3 2 5-1"
          className={ride.outline}
          strokeWidth="3"
        />
      </g>
    </svg>
  );
}
