export const textureWorkspace = {
  path: "/lab/texture-array/app",
  name: "Texture Array Workspace",
  title: "Texture Array Workspace · Seamless Texture Builder",
  description:
    "Open the full Texture Array editor to arrange local images, build seamless square textures, and adjust texture layers.",
} as const;

export const experiments = [
  {
    slug: "meow-ride",
    name: "Meow Ride",
    searchTitle: "Meow Ride · Interactive SVG Bicycle Animation",
    category: "Animation",
    tags: ["SVG"],
    description:
      "Ride through spring fields with a catgirl and her kitten. Change the pace, play music or ring the bell.",
    stack: "SVG · Web Audio",
    packageName: "lab-meow-ride",
    original: null,
  },
  {
    slug: "image-palette",
    name: "Image Palette",
    searchTitle: "Image Palette · Extract HEX Colors from Images",
    category: "Creative tools",
    tags: ["Color design"],
    description:
      "Extract several color palettes from one image and copy the HEX codes.",
    stack: "React · Canvas",
    packageName: "lab-image-palette",
    original: null,
  },
  {
    slug: "photo-waterfall",
    name: "Photo Waterfall",
    searchTitle: "Photo Waterfall · Column Photo Collage Maker",
    category: "Creative tools",
    tags: ["Photo collages"],
    description:
      "Arrange full photos in balanced columns and export the collage as PNG, WebP, or JPG.",
    stack: "React · Canvas",
    packageName: "lab-photo-waterfall",
    original: null,
  },
  {
    slug: "photo-mosaic",
    name: "Photo Mosaic",
    searchTitle: "Photo Mosaic · Editable Photo Collage Maker",
    category: "Creative tools",
    tags: ["Photo collages"],
    description:
      "Drop in local photos, move and resize tiles, and shuffle the layout around locked photos.",
    stack: "React · Canvas",
    packageName: "lab-photo-mosaic",
    original: null,
  },
  {
    slug: "texture-array",
    name: "Texture Array",
    searchTitle: "Texture Array · Seamless Texture Builder",
    category: "Creative tools",
    tags: ["Pattern design"],
    description:
      "Build seamless square textures from local images with GPU arrays, a movable canvas, and editable project history.",
    stack: "React · WebGL2",
    packageName: "lab-texture-array",
    original: null,
  },
  {
    slug: "liquid",
    name: "Liquid Playground",
    searchTitle: "Liquid Playground · Browser Particle Simulation",
    category: "Simulation",
    tags: ["Physics"],
    description:
      "Pour particles, change gravity, and play with a lightweight fluid-like simulation.",
    stack: "React · Canvas",
    packageName: "lab-liquid",
    original: "https://github.com/kiochan/liquid-playground",
  },
  {
    slug: "lattice",
    name: "Lattice Generator",
    searchTitle: "Lattice Generator · Plaid Pattern Maker",
    category: "Creative tools",
    tags: ["Pattern design"],
    description:
      "Design a repeating plaid, adjust its rhythm and colors, and export SVG or PNG.",
    stack: "React · SVG",
    packageName: "lab-lattice",
    original: "https://github.com/kiochan/lattice-generator",
  },
  {
    slug: "cubism",
    name: "Cubism Workbench",
    searchTitle: "Cubism Workbench · Live2D Model Manifest Inspector",
    category: "Live2D",
    tags: ["Model inspection"],
    description:
      "Inspect a local Cubism model manifest and explore the resource-free viewer integration.",
    stack: "React · Local files",
    packageName: "lab-cubism",
    original: "https://github.com/kiochan/react-cubism",
  },
  {
    slug: "breakout",
    name: "Breakout",
    searchTitle: "Breakout · Browser Brick-Breaking Game",
    category: "Games",
    tags: ["Arcade"],
    description:
      "A small brick-breaking game rebuilt for the browser, with readable TypeScript source.",
    stack: "React · Canvas",
    packageName: "lab-breakout",
    original: "https://github.com/kiochan/breakout",
  },
  {
    slug: "snake",
    name: "Quick Snake",
    searchTitle: "Quick Snake · Browser Snake Game",
    category: "Games",
    tags: ["Arcade"],
    description:
      "A keyboard and touch-friendly Snake game with food, collision handling, and source to explore.",
    stack: "React · Canvas",
    packageName: "lab-snake",
    original: "https://github.com/kiochan/quick-snake",
  },
] as const;
