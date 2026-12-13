import path from "node:path";
import type { NextConfig } from "next";
import {
  meowRide,
  meowRideLegacyRedirects,
  micopi,
} from "./src/content/site.ts";

const workspaceRoot = path.resolve(import.meta.dirname, "../..");

const nextConfig: NextConfig = {
  // Keep runtime project metadata in the head for clients that only parse HTML.
  htmlLimitedBots: /.*/,
  output: "standalone",
  async headers() {
    return [
      {
        source: "/downloads/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex" }],
      },
      ...meowRide.models
        .filter(({ asset }) => !asset.includes("/"))
        .map(({ asset }) => ({
          source: `/${asset}.html`,
          headers: [{ key: "X-Robots-Tag", value: "noindex" }],
        })),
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
      ...meowRideLegacyRedirects,
      // Match the old pages exactly. Screenshot and download URLs stay local.
      {
        source: `/projects/${micopi.slug}`,
        destination: micopi.website,
        permanent: false,
      },
      {
        source: `/releases/${micopi.slug}`,
        destination: micopi.website,
        permanent: false,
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
