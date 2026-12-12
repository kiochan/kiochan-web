export function MeowRideGenerator({
  asset,
  title,
}: {
  asset: string;
  title: string;
}) {
  return (
    <iframe
      title={title}
      src={`/${asset}.html`}
      sandbox="allow-scripts allow-downloads"
      allowFullScreen
      className="block w-full rounded-xl border border-edge"
      style={{ height: "clamp(22rem, 100svh - 14rem, 56rem)" }}
    />
  );
}
