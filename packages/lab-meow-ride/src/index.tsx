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
      className="block h-[clamp(420px,66svh,850px)] w-full rounded-xl border border-edge"
    />
  );
}
