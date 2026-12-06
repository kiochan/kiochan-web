export function StructuredData({ nodes }: { nodes: object[] }) {
  return (
    <script type="application/ld+json">
      {JSON.stringify({
        "@context": "https://schema.org",
        "@graph": nodes,
      }).replaceAll("<", "\\u003c")}
    </script>
  );
}
