import path from "node:path";
import type { NextConfig } from "next";

const workspaceRoot = path.resolve(import.meta.dirname, "../..");

const nextConfig: NextConfig = {
  // Keep runtime project metadata in the head for clients that only parse HTML.
  htmlLimitedBots: /.*/,
  output: "standalone",
  async headers() {
    return [
      {
        source: "/meow-ride-originals/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      {
        source: "/meow-ride-originals/sol-6-1/neko-bicycle.svg",
        headers: [
          {
            key: "Content-Disposition",
            value: 'attachment; filename="neko-bicycle.svg"',
          },
        ],
      },
    ];
  },
  async redirects() {
    return [
      {
        source: "/meow-ride-originals/:model",
        destination: "/meow-ride-originals/:model/index.html",
        permanent: false,
      },
      {
        source: "/lab/meow-ride-sol",
        destination: "/lab/meow-ride/sol-ultra",
        permanent: true,
      },
      {
        source: "/lab/kitty-cycle",
        destination: "/lab/meow-ride/opus",
        permanent: true,
      },
      {
        source: "/lab/meow-ride-carbon",
        destination: "/lab/meow-ride/carbon",
        permanent: true,
      },
      {
        source: "/lab/meow-ride-sonnet",
        destination: "/lab/meow-ride/sonnet",
        permanent: true,
      },
      {
        source: "/lab/meow-ride-haiku",
        destination: "/lab/meow-ride/haiku",
        permanent: true,
      },
      { source: "/releases", destination: "/projects", permanent: false },
      {
        source: "/releases/:slug",
        destination: "/projects/:slug",
        permanent: false,
      },
    ];
  },
  outputFileTracingExcludes: {
    "/*": ["./.releases/**/*", "../../.releases/**/*"],
  },
  outputFileTracingRoot: workspaceRoot,
  turbopack: { root: workspaceRoot },
  transpilePackages: [
    "@kiochan/lab-image-palette",
    "@kiochan/lab-texture-array",
    "@kiochan/lab-photo-mosaic",
    "@kiochan/lab-photo-waterfall",
    "@kiochan/database",
    "@kiochan/lab-ui",
    "@kiochan/lab-liquid",
    "@kiochan/lab-meow-ride",
    "@kiochan/lab-lattice",
    "@kiochan/lab-cubism",
    "@kiochan/lab-breakout",
    "@kiochan/lab-snake",
  ],
  poweredByHeader: false,
};

export default nextConfig;
