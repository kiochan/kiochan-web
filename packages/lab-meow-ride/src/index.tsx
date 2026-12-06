export function MeowRideGenerator() {
  return (
    <iframe
      title="Meow Ride"
      src="/meow-ride.html"
      allowFullScreen
      style={{
        width: "100%",
        height: "clamp(420px, 66svh, 850px)",
        border: 0,
        display: "block",
      }}
    />
  );
}
