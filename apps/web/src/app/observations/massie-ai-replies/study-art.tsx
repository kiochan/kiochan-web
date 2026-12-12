// Decorative circuit traces and the two sides of a conversation.
export function StudyArt() {
  return (
    <svg
      viewBox="0 0 440 260"
      aria-hidden="true"
      className="h-full w-full text-brand"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="220" cy="130" r="118" strokeDasharray="1 9" opacity=".45" />
      <circle cx="220" cy="130" r="98" strokeWidth="26" opacity=".055" />
      <circle cx="220" cy="130" r="77" strokeDasharray="3 7" opacity=".5" />
      {[0, 180].map((rotation) => (
        <g key={rotation} transform={`rotate(${rotation} 220 130)`}>
          <g opacity=".65">
            <path d="M170 114H134L106 86H26m144 44H74m96 16H126l-38 38H14m156-22H148l-48 48H68M184 84V60l-22-22h-17M202 84V23M220 84V52L244 28h20M238 84V63l11-11h29" />
            <g fill="currentColor">
              <circle cx="26" cy="86" r="3" />
              <circle cx="74" cy="130" r="3" />
              <circle cx="68" cy="210" r="3" />
              <circle cx="145" cy="38" r="3" />
              <circle cx="202" cy="23" r="3" />
              <circle cx="264" cy="28" r="3" />
              <circle cx="278" cy="52" r="3" />
            </g>
          </g>
          <g stroke="var(--kio-chart-sea)" strokeWidth="2.5">
            <path d="M193 75v20m18-20v20m18-20v20m18-20v20M164 103h20m-20 18h20m-20 18h20m-20 18h20" />
          </g>
        </g>
      ))}
      <rect
        x="174"
        y="84"
        width="92"
        height="92"
        rx="14"
        fill="var(--kio-color-surface)"
        strokeWidth="2"
      />
      <rect
        x="181"
        y="91"
        width="78"
        height="78"
        rx="9"
        fill="currentColor"
        fillOpacity=".13"
      />
      <path
        d="m197 145 12-30 12 30m-20-10h16m12-20h12m-6 0v30m-6 0h12"
        strokeWidth="4"
      />
      <g
        transform="translate(60 50) rotate(-8 35 25)"
        stroke="var(--kio-chart-sea)"
      >
        <path
          d="M0 10Q0 0 10 0H63Q73 0 73 10V38Q73 48 63 48H53V61L38 48H10Q0 48 0 38Z"
          fill="var(--kio-color-surface)"
          strokeWidth="2.5"
        />
        <path d="M16 19h41M16 30h25" strokeWidth="4" />
      </g>
      <g
        transform="translate(306 143) rotate(9 35 25)"
        stroke="var(--kio-chart-sun)"
      >
        <path
          d="M0 10Q0 0 10 0H59Q69 0 69 10V38Q69 48 59 48H33L18 61V48H10Q0 48 0 38Z"
          fill="var(--kio-color-surface)"
          strokeWidth="2.5"
        />
        <path d="M19 24h.1M34 24h.1M49 24h.1" strokeWidth="7" />
      </g>
      <path
        d="M358 45v18m-9-9h18M52 157v14m-7-7h14M385 71v8m-4-4h8"
        strokeWidth="2.5"
      />
    </svg>
  );
}
