export function PixelCompanion() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      className="pixel-companion"
      shapeRendering="crispEdges"
    >
      <path
        className="pixel-companion-body"
        d="M16 40V16h16v8h32v-8h16v48h-8v16H24V64H16V56H8v16h8v8H8v-8H0V48h8v-8h8Z"
      />
      <path className="pixel-companion-ear" d="M24 24h8v8h-8zm40 0h8v8h-8Z" />
      <path
        className="pixel-companion-face"
        d="M28 44h8v8h-8zm32 0h8v8h-8ZM40 60h16v4H40Z"
      />
      <path
        className="pixel-companion-cheeks"
        d="M24 56h12v4H24zm36 0h12v4H60Z"
      />
    </svg>
  );
}
