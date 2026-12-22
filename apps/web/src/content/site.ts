const meowRideAnnouncements = {
  gpt63Astra: {
    date: "2026-12-11",
    url: "https://openai.com/index/introducing-gpt-6-3-astra/",
  },
  gpt62: {
    date: "2026-11-17",
    url: "https://openai.com/index/introducing-gpt-6-2-astra-sol/",
  },
  gpt61Terra: {
    date: "2026-10-26",
    url: "https://help.openai.com/en/articles/9624314-model-release-notes#:~:text=October%2026%2C%202026",
  },
  gpt61Sol: {
    date: "2026-09-29",
    url: "https://deploymentsafety.openai.com/gpt-6-1-sol",
  },
  gpt6Astra: {
    date: "2026-09-03",
    url: "https://openai.com/index/gpt-6-astra/",
  },
  gpt6SolLuna: {
    date: "2026-09-22",
    url: "https://openai.com/index/introducing-gpt-6-sol-and-luna/",
  },
  gpt56: {
    date: "2026-07-09",
    url: "https://openai.com/index/gpt-5-6/",
  },
  geminiHelium: {
    date: "2026-12-18",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-helium/",
  },
  gemini4Neon: {
    date: "2026-11-18",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-neon/",
  },
  gemini4Hydrogen: {
    date: "2026-11-12",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-hydrogen/",
  },
  gemini4Carbon: {
    date: "2026-10-28",
    url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-carbon/",
  },
  claudeFable52: {
    date: "2026-11-09",
    url: "https://www.anthropic.com/claude-fable-and-mythos-5-2",
  },
  claude56: {
    date: "2026-12-21",
    url: "https://www.anthropic.com/claude-opus-5-6-and-sonnet-5-6",
  },
  claude55Haiku: {
    date: "2026-10-07",
    url: "https://www.anthropic.com/claude-haiku-5-5",
  },
  claude55Sonnet: {
    date: "2026-09-28",
    url: "https://www.anthropic.com/claude-sonnet-5-5",
  },
  claude55Opus: {
    date: "2026-09-22",
    url: "https://www.anthropic.com/claude-opus-5-5",
  },
} as const;

export const meowRide = {
  path: "/lab/meow-ride",
  title: "Meow Ride · Compare AI-Generated SVG Scenes",
  description:
    "Compare SVG takes on the same catgirl cycling prompt. Filter by provider or interaction and open any ride.",
  prompt:
    "Make me a cute webpage using SVG that shows a catgirl riding a bicycle.",
  providers: ["OpenAI", "Google", "Anthropic"],
  tiers: ["Flagship", "Balanced", "Lightweight"],
  efforts: ["Unconfirmed", "Medium", "Extra High", "Max", "Ultra"],
  interactions: [
    "Pause",
    "Speed control",
    "Sound",
    "Scene themes",
    "SVG export",
  ],
  models: [
    {
      slug: "claude-opus-5-6-max",
      family: "claude-opus-5-6",
      legacySlug: "opus-5-6-max",
      name: "Claude Opus 5.6 Max",
      tier: "Flagship",
      effort: "Max",
      announcement: meowRideAnnouncements.claude56,
      provider: "Anthropic",
      tool: "Claude",
      asset: "meow-ride-originals/opus-5-6-max/index",
      description:
        "Marmalade carries a fish in her basket along a seaside road while a gull follows her.",
      imageAlt:
        "Ginger catgirl on a red bicycle with a fish in the basket and a gull close behind",
      highlights: "Ring the bell to startle the gull",
      controls: {
        Pause: true,
        "Speed control": "Stroll to zoomies slider",
        Sound: "Bell",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "claude-opus-5-6-mikan",
      family: "claude-opus-5-6",
      legacySlug: "opus-5-6-mikan",
      name: "Claude Opus 5.6 · Mikan",
      tier: "Flagship",
      effort: "Unconfirmed",
      announcement: meowRideAnnouncements.claude56,
      provider: "Anthropic",
      tool: "Claude",
      asset: "meow-ride-originals/opus-5-6-mikan/index",
      description:
        "Mikan pedals a coral bicycle by the sea with a black kitten in her front basket.",
      imageAlt:
        "Calico catgirl in a striped sweater on a coral bicycle with a black kitten in the basket",
      highlights: "Ring the bell for an animated chime",
      controls: {
        Pause: false,
        "Speed control": "0–3×",
        Sound: "Bell",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "claude-sonnet-5-6-max",
      family: "claude-sonnet-5-6",
      legacySlug: "sonnet-5-6-max",
      name: "Claude Sonnet 5.6 Max",
      tier: "Balanced",
      effort: "Max",
      announcement: meowRideAnnouncements.claude56,
      provider: "Anthropic",
      tool: "Claude",
      asset: "meow-ride-originals/sonnet-5-6-max/index",
      description:
        "Mochi rides a mint bicycle past rolling hills with a kitten in the basket.",
      imageAlt:
        "Ginger-haired catgirl in a red scarf on a mint bicycle with a kitten in the basket",
      highlights: "Tap Mochi or the kitten to say hi",
      controls: {
        Pause: false,
        "Speed control": "0–2.5×",
        Sound: "Bell",
        "Scene themes": "Day, sunset, night",
        "SVG export": null,
      },
    },
    {
      slug: "claude-sonnet-5-6-nya-ice",
      family: "claude-sonnet-5-6",
      legacySlug: "sonnet-5-6-nya-ice",
      name: "Claude Sonnet 5.6 · Nya-ice Day",
      tier: "Balanced",
      effort: "Unconfirmed",
      announcement: meowRideAnnouncements.claude56,
      provider: "Anthropic",
      tool: "Claude",
      asset: "meow-ride-originals/sonnet-5-6-nya-ice/index",
      description:
        "A pink-haired catgirl pedals a pink bicycle through pastel countryside.",
      imageAlt: "Pink-haired catgirl on a pink bicycle passing green hills",
      highlights: "Switch to sunset as the catgirl rides",
      controls: {
        Pause: true,
        "Speed control": "0.5 / 1 / 2.2×",
        Sound: null,
        "Scene themes": "Day, sunset",
        "SVG export": null,
      },
    },
    {
      slug: "gemini-helium-extra-high",
      family: "gemini-helium",
      legacySlug: "gemini-helium",
      name: "Gemini Helium Extra High",
      tier: "Lightweight",
      effort: "Extra High",
      announcement: meowRideAnnouncements.geminiHelium,
      provider: "Google",
      tool: "Google Antigravity",
      asset: "meow-ride-originals/gemini-helium/index",
      sourceArchive: "meow-ride-originals/gemini-helium/catgirl-bicycle.zip",
      description:
        "A chestnut-haired catgirl rides a mint bicycle through a layered landscape with a kitten peeking out of her basket.",
      imageAlt:
        "Chestnut-haired catgirl in a coral scarf riding a mint bicycle with a kitten in the basket",
      highlights: "Ring the bell from the handlebars or tap the rider",
      controls: {
        Pause: true,
        "Speed control": "0.4–2.4× slider",
        Sound: "Bell",
        "Scene themes": "Spring, sunset, starlight",
        "SVG export": null,
      },
    },
    {
      slug: "gemini-helium-medium",
      family: "gemini-helium",
      legacySlug: "helium-medium",
      name: "Gemini Helium Medium",
      tier: "Lightweight",
      effort: "Medium",
      announcement: meowRideAnnouncements.geminiHelium,
      provider: "Google",
      tool: "Google Antigravity",
      asset: "meow-ride-originals/gemini-helium-medium/index",
      description:
        "Neko-chan’s Sunday Ride follows a scarf-wearing catgirl on a mint bicycle along a flower-lined path.",
      imageAlt:
        "Brown-haired catgirl in a pink scarf riding a mint bicycle beside wildflowers",
      highlights: "Ring the handlebar bell for a speech bubble",
      controls: {
        Pause: true,
        "Speed control": "0.6 / 1 / 1.85×",
        Sound: "Bell",
        "Scene themes": "Day, sunset, night",
        "SVG export": null,
      },
    },
    {
      slug: "gemini-neon-extra-high",
      family: "gemini-neon",
      legacySlug: "gemini4-neon-extra-high",
      name: "Gemini Neon Extra High",
      tier: "Balanced",
      effort: "Extra High",
      announcement: meowRideAnnouncements.gemini4Neon,
      provider: "Google",
      tool: "Google Antigravity",
      asset: "meow-ride-originals/gemini4-neon-extra-high/index",
      description:
        "Sakura Breeze follows a catgirl on a mint bicycle past cherry blossoms with a kitten in the basket.",
      imageAlt:
        "Catgirl riding a mint bicycle with a kitten in the front basket beneath cherry blossoms",
      highlights: "Pet the rider or the kitten for hearts and chimes",
      controls: {
        Pause: true,
        "Speed control": "1 / 2.15×",
        Sound: "Bell and chimes",
        "Scene themes": "Morning, sunset, twilight",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-3-astra-ultra",
      family: "gpt-6-3-astra",
      legacySlug: "astra-63-ultra",
      name: "GPT-6.3 Astra Ultra",
      tier: "Flagship",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt63Astra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/astra-63-ultra/index",
      sourceArchive: "meow-ride-originals/astra-63-ultra/mimis-ride.zip",
      description:
        "Mimi rides a coral bicycle through flower fields, her red scarf flying behind her and daisies filling the basket.",
      imageAlt:
        "Smiling catgirl in a yellow jacket and red scarf riding a coral bicycle with a basket of daisies",
      highlights: "Full screen, Space to pause, B for bell",
      controls: {
        Pause: true,
        "Speed control": "0.5 / 1 / 1.5 / 2×",
        Sound: "Bell and music",
        "Scene themes": "Day, sunset, night",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-3-astra-max",
      family: "gpt-6-3-astra",
      legacySlug: "astra-63-max",
      name: "GPT-6.3 Astra Max",
      tier: "Flagship",
      effort: "Max",
      announcement: meowRideAnnouncements.gpt63Astra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/astra-63-max/index",
      sourceArchive: "meow-ride-originals/astra-63-max/mimis-ride.zip",
      description:
        "Mimi cycles past a windmill and sunny flower fields with a kitten in her bicycle basket.",
      imageAlt:
        "Catgirl in a mint dress and red scarf on a pink bicycle with a kitten in the basket",
      highlights: "Tap the kitten to ring the bell and see it smile",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Bell and music",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-3-astra-medium",
      family: "gpt-6-3-astra",
      legacySlug: "astra-63-medium",
      name: "GPT-6.3 Astra Medium",
      tier: "Flagship",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt63Astra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/astra-63-medium/index",
      description:
        "Mimi’s Ride follows a scarf-wearing catgirl on a pink bicycle with a kitten in the basket.",
      imageAlt:
        "Catgirl on a pink bicycle with a kitten in the basket, riding through a flower meadow",
      highlights: "Switch the sky in either direction",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Music",
        "Scene themes": "Day, sunset, night",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-sol-ultra",
      family: "gpt-6-sol",
      legacySlug: "sol-6-ultra",
      name: "GPT-6 Sol Ultra",
      tier: "Balanced",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt6SolLuna,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/sol-6-ultra/index",
      sourceArchive: "meow-ride-originals/sol-6-ultra/little-wheely-day.zip",
      description:
        "Little Wheely Day shows a yellow-clad rider on a mint bicycle in a sunny pastel scene.",
      imageAlt:
        "Catgirl in a yellow blouse and lavender skirt on a mint bicycle",
      highlights: "Silent bell with greetings, hearts and flowers",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-1-sol-ultra",
      family: "gpt-6-1-sol",
      legacySlug: "sol-61-ultra",
      name: "GPT-6.1 Sol Ultra",
      tier: "Balanced",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt61Sol,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/sol-61-ultra/index",
      description:
        "Petal & Pedal follows a chestnut-haired rider on a coral bicycle through a flower meadow.",
      imageAlt:
        "Chestnut-haired catgirl in a pink scarf on a coral bicycle among wildflowers",
      highlights: "Bell releases notes and petals",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Bell",
        "Scene themes": "Spring and golden hour",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-1-terra-ultra",
      family: "gpt-6-1-terra",
      legacySlug: "terra-61-ultra",
      name: "GPT-6.1 Terra Ultra",
      tier: "Balanced",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt61Terra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/terra-61-ultra/index",
      description:
        "A Little Joyride shows a smiling catgirl riding a mint bicycle with a basket of flowers.",
      imageAlt:
        "Smiling catgirl on a mint bicycle with a flower basket in a sunny landscape",
      highlights: "Breeze button pauses the scene",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-astra-ultra",
      family: "gpt-6-astra",
      legacySlug: "astra-62-ultra-pedal-purr",
      name: "GPT-6 Astra Ultra",
      tier: "Flagship",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt6Astra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/astra-62-ultra-pedal-purr/index",
      description:
        "Pedal & Purr features lavender-haired Miko cycling through a pastel meadow with a flower basket.",
      imageAlt: "Lavender-haired catgirl on a mint bicycle in a pastel meadow",
      highlights: "A “Ding!” appears with the chime",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Bell",
        "Scene themes": "Afternoon and sunset",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-2-astra-ultra",
      legacySlug: "astra-ultra",
      name: "GPT-6.2 Astra Ultra",
      tier: "Flagship",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt62,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride",
      description:
        "A storybook countryside with layered scenery, a windmill and a kitten riding in the basket.",
      imageAlt:
        "Pink-haired catgirl on a mint bicycle with a kitten in the basket and a windmill in the distance",
      highlights: "Tap the kitten to hear it meow",
      controls: {
        Pause: true,
        "Speed control": "0.5 / 1 / 1.5 / 2×",
        Sound: "Bell, music and meow",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gemini-4-carbon-medium",
      legacySlug: "carbon",
      legacyPath: "/lab/meow-ride-carbon",
      name: "Gemini 4 Carbon Medium",
      tier: "Flagship",
      effort: "Medium",
      announcement: meowRideAnnouncements.gemini4Carbon,
      provider: "Google",
      tool: "Google Antigravity",
      asset: "meow-ride-carbon",
      description:
        "A cherry-blossom scene with a mint bicycle, four landscapes and swappable rider colors.",
      imageAlt:
        "Long-haired catgirl on a mint bicycle under a pink sky with floating petals",
      highlights: "Fish boost and four rider palettes",
      controls: {
        Pause: true,
        "Speed control": "0.2–2.8×",
        Sound: "Bell",
        "Scene themes": "Blossoms, meadow, sunset, night",
        "SVG export": null,
      },
    },
    {
      slug: "claude-fable-5-2-medium",
      legacySlug: "fable-5-2",
      name: "Claude Fable 5.2 Medium",
      tier: "Flagship",
      effort: "Medium",
      announcement: meowRideAnnouncements.claudeFable52,
      provider: "Anthropic",
      tool: "Claude",
      asset: "meow-ride-originals/fable-5-2/index",
      description:
        "Mochi rides a mint bicycle past pastel hills and wildflowers on her way to the bakery.",
      imageAlt:
        "Pink-haired catgirl on a mint bicycle riding past pastel hills and roadside flowers",
      highlights: "Silent bell releases hearts, stars and musical notes",
      controls: {
        Pause: false,
        "Speed control": "1 / 2 / 3.5×",
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "claude-opus-5-5-medium",
      legacySlug: "opus",
      legacyPath: "/lab/kitty-cycle",
      name: "Claude Opus 5.5 Medium",
      tier: "Flagship",
      effort: "Medium",
      announcement: meowRideAnnouncements.claude55Opus,
      provider: "Anthropic",
      tool: "Anthropic Claude Code",
      asset: "kitty-cycle",
      description:
        "A bright picture-book road with rounded green hills, a blue bicycle and a yellow scarf.",
      imageAlt:
        "Pink-haired rider in blue cycling past rounded hills under a bright blue sky",
      highlights: "Tap for hearts and changing messages",
      controls: {
        Pause: false,
        "Speed control": "0–3×",
        Sound: "Bell and meow",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "claude-sonnet-5-5-medium",
      legacySlug: "sonnet",
      legacyPath: "/lab/meow-ride-sonnet",
      name: "Claude Sonnet 5.5 Medium",
      tier: "Balanced",
      effort: "Medium",
      announcement: meowRideAnnouncements.claude55Sonnet,
      provider: "Anthropic",
      tool: "Anthropic Claude Code",
      asset: "meow-ride-sonnet",
      description:
        "A pastel spring road with a pink bicycle and looping petals, hearts and pedaling.",
      imageAlt:
        "Pink-haired rider on a pink bicycle with a flower basket and a scarf trailing behind",
      highlights: "Looping pedals, petals and hearts",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "claude-haiku-5-5-medium",
      legacySlug: "haiku",
      legacyPath: "/lab/meow-ride-haiku",
      name: "Claude Haiku 5.5 Medium",
      tier: "Lightweight",
      effort: "Medium",
      announcement: meowRideAnnouncements.claude55Haiku,
      provider: "Anthropic",
      tool: "Claude Code",
      asset: "meow-ride-haiku",
      description:
        "A mint bicycle and dark-haired rider drawn in simple shapes against a lavender sky.",
      imageAlt:
        "Dark-haired catgirl on a mint bicycle against pastel hills and clouds",
      highlights: "Tap the scene to pause or resume",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-2-sol-ultra",
      family: "gpt-6-2-sol",
      legacySlug: "sol-ultra",
      legacyPath: "/lab/meow-ride-sol",
      name: "GPT-6.2 Sol Ultra",
      tier: "Balanced",
      effort: "Ultra",
      announcement: meowRideAnnouncements.gpt62,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/sol-ultra/index",
      description:
        "A purple-haired rider on a pink bicycle with a flower-filled basket and lavender hills.",
      imageAlt: "Purple-haired catgirl on a pink bicycle with a flower basket",
      highlights: "The SVG keeps your chosen colors",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Bell",
        "Scene themes": "Berry, mint, wisteria",
        "SVG export": "Selected palette",
      },
    },
    {
      slug: "gpt-6-2-sol-max",
      family: "gpt-6-2-sol",
      legacySlug: "sol-max",
      name: "GPT-6.2 Sol Max",
      tier: "Balanced",
      effort: "Max",
      announcement: meowRideAnnouncements.gpt62,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/sol-max/index",
      description:
        "Petal & Pedal follows Poppy on a pink bicycle with a basket of daisies in a pastel meadow.",
      imageAlt:
        "Russet-haired catgirl on a pink bicycle with a basket of daisies beside a blossoming tree",
      highlights: "Single steps with reduced motion",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Bell",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-1-terra-medium",
      family: "gpt-6-1-terra",
      legacySlug: "terra",
      name: "GPT-6.1 Terra Medium",
      tier: "Balanced",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt61Terra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/terra/index",
      description:
        "A soft beige and rose-pink scene with a sleepy rider, a blush bicycle and small floating hearts.",
      imageAlt: "Sleepy catgirl on a pink bicycle in a beige landscape",
      highlights: "Spinning wheels and drifting clouds",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-1-sol-medium",
      family: "gpt-6-1-sol",
      legacySlug: "sol-6-1",
      name: "GPT-6.1 Sol Medium",
      tier: "Balanced",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt61Sol,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/sol-6-1/index",
      description:
        "A softly outlined catgirl with a mint bicycle, a woven basket and a kitten peeking over the rim.",
      imageAlt: "Catgirl riding a mint bicycle with a kitten in a woven basket",
      highlights: "Background color changes only on the page",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: "Bell",
        "Scene themes": "Mint, pink, sky blue",
        "SVG export": "Original illustration",
      },
    },
    {
      slug: "gpt-6-astra-medium",
      family: "gpt-6-astra",
      legacySlug: "gpt6-astra",
      name: "GPT-6 Astra Medium",
      tier: "Flagship",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt6Astra,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/gpt6-astra/index",
      description:
        "A mint-green picnic scene with a flower basket, a pink bow and lettering drawn into the SVG.",
      imageAlt:
        "Catgirl on a mint bicycle in a picnic scene with lettering in the sky",
      highlights: "Still illustration with two lighting modes",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: null,
        "Scene themes": "Sunshine and dusk",
        "SVG export": "Current scene",
      },
    },
    {
      slug: "gpt-6-sol-medium",
      family: "gpt-6-sol",
      legacySlug: "sol-6-medium",
      name: "GPT-6 Sol Medium",
      tier: "Balanced",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt6SolLuna,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/sol-6-medium/index",
      description:
        "A smiling rider on a mint bicycle in a pink picture-frame scene with drifting petals.",
      imageAlt: "Smiling catgirl on a mint bicycle in a pink frame",
      highlights: "Ring for a flower greeting",
      controls: {
        Pause: true,
        "Speed control": null,
        Sound: "Bell",
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-6-luna-medium",
      legacySlug: "luna-6-medium",
      name: "GPT-6 Luna Medium",
      tier: "Lightweight",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt6SolLuna,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/luna-6-medium/index",
      description:
        "A dark-haired rider on a red bicycle with green wheels, set in a spring cycling-club page.",
      imageAlt:
        "Dark-haired catgirl with a flower in her hair on a red bicycle",
      highlights: "Route and cycling club sections",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gpt-5-6-terra-medium",
      legacySlug: "terra-5-6",
      name: "GPT-5.6 Terra Medium",
      tier: "Balanced",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt56,
      provider: "OpenAI",
      tool: "OpenAI",
      asset: "meow-ride-originals/terra-5-6/index",
      description:
        "A pink cat in a mint dress rides a pink bicycle with a yellow basket across green hills.",
      imageAlt:
        "Pink cat in a mint dress riding a pink bicycle with a yellow basket against green hills",
      highlights: "Meow shows text and a heart, silently",
      controls: {
        Pause: false,
        "Speed control": "Bob cycle 0.45–2 s",
        Sound: null,
        "Scene themes": "Sunshine and dusk",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-5-6-sol-medium",
      legacySlug: "sol-5-6",
      name: "GPT-5.6 Sol Medium",
      tier: "Flagship",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt56,
      provider: "OpenAI",
      tool: "OpenAI",
      asset: "meow-ride-originals/sol-5-6/index",
      description:
        "A short-haired catgirl on a pink bicycle with a flower basket rides through rolling green hills.",
      imageAlt:
        "Dark-haired catgirl on a pink bicycle with a basket of flowers under a sunny sky",
      highlights: "Bell makes the stars sparkle",
      controls: {
        Pause: false,
        "Speed control": "Three speeds",
        Sound: "Bell",
        "Scene themes": "Day and night",
        "SVG export": null,
      },
    },
    {
      slug: "gpt-5-6-luna-medium",
      legacySlug: "gpt5",
      name: "GPT-5.6 Luna Medium",
      tier: "Lightweight",
      effort: "Medium",
      announcement: meowRideAnnouncements.gpt56,
      provider: "OpenAI",
      tool: "OpenAI Codex",
      asset: "meow-ride-originals/gpt5/index",
      description:
        "A cat mascot and a pink bicycle in a peach-colored illustration, with a matching spring route section.",
      imageAlt:
        "White cat mascot next to a pink bicycle in a peach-colored scene",
      highlights: "Cheer and save show messages only",
      controls: {
        Pause: false,
        "Speed control": null,
        Sound: null,
        "Scene themes": null,
        "SVG export": null,
      },
    },
    {
      slug: "gemini-4-hydrogen-medium",
      legacySlug: "gemini4-hydrogen",
      name: "Gemini 4 Hydrogen Medium",
      tier: "Lightweight",
      effort: "Medium",
      announcement: meowRideAnnouncements.gemini4Hydrogen,
      provider: "Google",
      tool: "Google Antigravity",
      asset: "meow-ride-originals/gemini4-hydrogen/index",
      description:
        "A pink-haired rider on a pink bicycle against green hills under a bright blue sky.",
      imageAlt:
        "Pink-haired catgirl on a pink bicycle under a blue sky with green hills",
      highlights: "Pet the rider or toggle falling blossoms",
      controls: {
        Pause: false,
        "Speed control": "0.6 / 1 / 1.75×",
        Sound: "Bell",
        "Scene themes": "Day, sunset, night",
        "SVG export": null,
      },
    },
    {
      slug: "gemini-4-neon-medium",
      family: "gemini-neon",
      legacySlug: "gemini4-neon",
      name: "Gemini 4 Neon Medium",
      tier: "Balanced",
      effort: "Medium",
      announcement: meowRideAnnouncements.gemini4Neon,
      provider: "Google",
      tool: "Google Antigravity",
      asset: "meow-ride-originals/gemini4-neon/index",
      description:
        "A pink-haired cyclist rides past little houses and cherry trees in a pastel village.",
      imageAlt:
        "Pink-haired catgirl on a pink bicycle passing cherry trees and small houses",
      highlights: "Pet the rider for hearts and an ear twitch",
      controls: {
        Pause: false,
        "Speed control": "0.55 / 1 / 1.85×",
        Sound: "Bell",
        "Scene themes": "Blossoms, peach sunset, stars",
        "SVG export": "Current scene",
      },
    },
  ],
} as const;

export const meowRideModelsByAnnouncement = meowRide.models.toSorted(
  (first, second) =>
    second.announcement.date.localeCompare(first.announcement.date),
);

export const meowRideModelsByTier = meowRideModelsByAnnouncement.toSorted(
  (first, second) =>
    meowRide.tiers.indexOf(first.tier) - meowRide.tiers.indexOf(second.tier),
);

export const meowRidePath = (slug: string) => `${meowRide.path}/${slug}`;

export const meowRideLegacyRedirects = meowRide.models.flatMap((model) =>
  [
    meowRidePath(model.legacySlug),
    ...("legacyPath" in model ? [model.legacyPath] : []),
  ].map((source) => ({
    source,
    destination: meowRidePath(model.slug),
    permanent: true,
  })),
);
export const profile = {
  name: "Kiochan",
  github: "https://github.com/kiochan",
  source: "https://github.com/kiochan/kiochan-web",
  linkedin: "https://www.linkedin.com/in/xingchen-sun-275b6211b/",
  description:
    "Browse Kiochan’s software projects and downloads, try browser tools for images and textures, and explore studies of online discussions with interactive charts.",
};

export const home = {
  title: "Code, tools & little experiments.",
  label: "A small corner of the internet",
  introduction:
    "Practical tools, interactive experiments, and the source behind them. Start with Panel Tools or explore the lab.",
  greeting: "Hello, world.",
  labHeading: "For the fun of it.",
  labIntroduction:
    "A few small things you can open and play with. No installation needed.",
  aboutTitle: "Hi, I’m Kiochan.",
  aboutIntroduction:
    "I build web interfaces, interactive graphics, and Windows tools. I enjoy connecting ideas to something you can open, use, and explore.",
} as const;

export const terminalCommands = [
  { command: "projects", href: "/projects", label: "Projects" },
  { command: "lab", href: "/lab", label: "Lab" },
  {
    command: "observations",
    href: "/observations",
    label: "Observations",
  },
  { command: "about", href: "/about", label: "About" },
  { command: "contact", href: "/contact", label: "Contact" },
] as const;

export const publicSections = {
  projects: {
    path: "/projects",
    name: "Projects",
    title: "Software Projects & Windows Downloads",
    description:
      "Explore MiCoPi, Photoshop extensions, public source code, and the latest published downloads and release notes.",
  },
  lab: {
    path: "/lab",
    name: "Lab",
    title: "Lab · Browser Tools, Graphics & Games",
    description:
      "Try browser-based tools for color, photo layouts and textures, explore interactive graphics, or play small games with readable source.",
  },
  observations: {
    path: "/observations",
    name: "Social Observations",
    title: "Social Observations",
    description:
      "Case studies of online public discourse with documented sources, sentiment analysis, and explicit observation windows.",
  },
  about: {
    path: "/about",
    name: "About",
    title: "About",
    description:
      "Meet Kiochan and explore the public code behind the web interfaces, interactive graphics, and Windows tools featured on this site.",
  },
  contact: {
    path: "/contact",
    name: "Contact",
    title: "Contact",
    description:
      "Find Kiochan on GitHub or LinkedIn, or start a conversation about a project.",
  },
} as const;

export const massieObservation = {
  path: "/observations/massie-ai-replies",
  name: "Who should control AI?",
  title: "Who Should Control AI? · Thomas Massie’s X Replies",
  description:
    "An analysis of what Thomas Massie’s X replies reveal about public access to AI, chip export controls, corporate power and the credibility of tech debates.",
  articleLabel: "Overview article",
  lead: "In a TMZ interview, Thomas Massie dismissed the alarm over Nvidia chips reaching China and argued that restricting powerful AI could leave people dependent on corporate servers. Respondents took up that idea in several ways. Some talked about running models at home. Others focused on export enforcement, the risks of AI, or whether the reporter could credibly question an engineer.",
  dashboard: {
    path: "/observations/massie-ai-replies/dashboard",
    name: "Interactive charts",
    title: "Thomas Massie’s X Replies · Interactive Charts",
    description:
      "Compare the sampled X replies by date, argument, stance and tone. Select a chart segment to read the matching replies and open their sources on X.",
  },
  source: "https://x.com/RepThomasMassie/status/2128264430538621403",
  sourceLabel: "Watch Massie’s original X post",
  overview: [
    {
      topic: "access",
      title: "What does it mean to have access to AI?",
      paragraphs: [
        "Several respondents were asking for the ability to run and modify a model themselves. @MassSkeptic described setting up a personal computing environment and experimenting without relying on a hosted service. @mosesbbc1 framed public access as a priority while explicitly expressing hostility to the Chinese Communist Party. Both replies focus on who gets to use the technology, with different reasons for bringing up China.",
        "The corporate-power argument goes a step further. Eric Burlison called it regulatory capture, suggesting that regulation can entrench the firms it governs. @Chimpnouts made a narrower commercial argument: access to open models reduces users’ dependence on paid platforms. The replies move between an institutional question about who sets the rules and a practical one about whether people can leave a provider.",
      ],
      links: [
        { id: "2128279799483297969", label: "Running AI locally" },
        { id: "2129724536329314709", label: "Public access and China" },
        { id: "2128471982614188498", label: "Regulatory capture" },
        { id: "2128567738365014373", label: "Incentives for closed platforms" },
      ],
    },
    {
      topic: "accountability",
      title: "Can controls buy time, and should the rules be enforced?",
      paragraphs: [
        "@ProjectBurpees expected China to catch up in chip manufacturing. @jungle788 accepted the prospect of China gaining advanced AI and still argued that a temporary US lead and possible export violations deserved attention. The disagreement turns on the value of a delay and on the obligation to follow rules already in force.",
        "The hardware distinction mattered to @PatrickOScheen, who challenged the comparison between restricted chips and retail products. @MahoganyIntel agreed with Massie’s warning about corporate consolidation while objecting to how he downplayed the allegations around Nvidia’s leadership. A single position on the interview would lose the point of both replies.",
      ],
      links: [
        { id: "2128277434097373358", label: "China’s manufacturing capacity" },
        { id: "2130625636561822144", label: "Why a temporary lead matters" },
        { id: "2129793673680278005", label: "The restricted-chip distinction" },
        {
          id: "2128266952900808923",
          label: "Agreement on power, disagreement on accountability",
        },
      ],
    },
    {
      topic: "safety",
      title: "Which harms are people worried about?",
      paragraphs: [
        "The interview brought up the possibility of human extinction. The replies offered other ways to think about harm. @DTrower314 said the interview changed their perspective and still worried about misuse. @jchodagam pointed to delivery robots in San Jose and asked what happens to jobs held by young workers.",
        "@EnergiEngine saw public oversight and conditional transparency as ways to protect national security. That puts a different emphasis on public control than the replies calling for local AI: one asks what institutions should oversee, while the other asks what individuals can operate for themselves.",
      ],
      links: [
        { id: "2129623965152809398", label: "Concern about misuse" },
        { id: "2129631887828340910", label: "Concern about jobs" },
        { id: "2130646055146369285", label: "Oversight and transparency" },
      ],
    },
    {
      topic: "media",
      title: "How the interview became a test of credibility",
      paragraphs: [
        "@JamieDuffDevOPs contrasted Massie’s engineering experience with the reporter’s work in celebrity media. Other replies mocked the questions or called for Massie to run for office. In those reactions, credibility and political admiration often came through more clearly than a position on chip policy.",
        "@shaunmmaguire said he often disagrees with Massie and endorsed this exchange. That kind of reply makes room for agreement on this issue without inferring broader political allegiance. It also helps explain why the same clip could circulate as an argument about AI and as a display of trust in a particular politician.",
      ],
      links: [
        { id: "2128515408227705075", label: "Technical credentials" },
        { id: "2128266544639844385", label: "A call for Massie to run" },
        { id: "2128576362596503888", label: "Agreement on this issue" },
      ],
    },
  ],
  method:
    "Public posts were captured directly from the X conversation in an in-app browser using Relevant and Recent sorting. Duplicate post IDs, visible ads, unrelated quoted cards, and automated caption notices were excluded. The conversation can surface replies at more than one depth. The sample reflects what X loaded during collection and cannot estimate views across all replies.",
  countNote:
    "Stance describes the reply’s position on the interview as a whole. A reply can be mixed when it explicitly agrees with one point and challenges another. Tone describes the dominant wording. Replies without usable text appear in the date chart and the archive.",
  excerptNote:
    "The archive shows brief original-language excerpts or labelled summaries and links to the full posts on X. Folded text was coded from the visible portion. The study records what participants wrote and does not verify their claims.",
  filters: {
    topic: {
      title: "Arguments",
      labels: {
        access: "Open access and local AI",
        power: "Regulation and market power",
        china: "China and the value of chip controls",
        accountability: "Nvidia and export accountability",
        safety: "AI harms and oversight",
        media: "Media and technical credibility",
        politics: "Political support and identity",
        reaction: "Other or general reaction",
      },
    },
    stance: {
      title: "Stance on the interview",
      labels: {
        support: "Supportive",
        mixed: "Mixed or qualified",
        oppose: "Disagrees",
        unclear: "No clear position",
      },
    },
    tone: {
      title: "Tone",
      labels: {
        approving: "Approving",
        reasoned: "Explanatory",
        concerned: "Concerned",
        mocking: "Mocking",
        hostile: "Hostile",
        "matter-of-fact": "Matter-of-fact",
      },
    },
  },
} as const;

export const cosplayObservation = {
  path: "/observations/tokyo-cosplay",
  name: "Cosplay on a Tokyo train",
  title: "Cosplay on a Tokyo Train · An X Case Study",
  cover: {
    src: "/social/vesna-train-anime.webp",
    width: 840,
    height: 1120,
    caption:
      "AI-generated illustration in anime style. The costume and pose are based on @miquyo’s first photo.",
    alt: "The cosplayer stands in front of the train doors dressed as Vesna, wearing a silver tiara, blond curls and a teal costume, with both white-gloved thumbs raised.",
  },
  description:
    "A study of 665 X posts about cosplay on a Tokyo train, comparing Japanese fan etiquette, event rules and transit guidance with practices elsewhere.",
  openedAt: "2026-12-01T17:00:05.125Z",
  cutoff: "2026-12-08T09:00:00Z",
  cutoffLabel: "8 December 2026, 18:00 JST",
  dashboard: {
    path: "/observations/tokyo-cosplay/dashboard",
    name: "Cosplay discussion dashboard",
    title: "Cosplay Discussion Dashboard · Tokyo Train Case Study",
    description:
      "Compare invitations, exclusion, stance and tone across the languages of 665 captured X posts. Explore the wording and source links behind each result.",
  },
  status: "Original-language review",
  questionCaption:
    "Each percentage uses the readable posts discussing that question, including posts that mention it without taking a clear position. A post may contribute to several questions. In the language view each percentage uses the posts in that language discussing the same question.",
  questionExample: {
    id: "2128451315038630351",
    label:
      "A writer objects to wearing cosplay in public and criticizes the way other commenters reacted.",
  },
  data: {
    path: "/observations/tokyo-cosplay/data",
    name: "Cosplay discussion archive",
    title: "Cosplay Post Archive · Tokyo Train Case Study",
    description:
      "Search the 665 third-party X posts in the Tokyo cosplay study by language, stance, tone and post type. Read the captured wording, analysis and original links.",
  },
  purpose:
    "This study looks only at public X posts from the observation period. We record when people posted and describe the topics, viewpoints and tone of their posts. We make no judgment about the participants’ conduct.",
  lead: "A Genshin Impact cosplay photo prompted a dispute over train photography, fan etiquette, and who gets to set the rules for shared space. The most visible reactions often criticized the conduct. The discussion also included support, criticism of the backlash, and identity-based hostility in several directions.",
  coverage: [
    { value: "671", label: "Unique posts" },
    { value: "398", label: "Distinct public handles" },
    { value: "665", label: "Third-party posts assessed" },
  ],
  collection:
    "The 671 archived records were checked against their captured permalink, capture provenance, posting cutoff, type and threading metadata. They contain 200 direct quotes, 124 confirmed direct replies, two confirmed nested replies, and 345 replies with unresolved immediate parents. Six posts by the participant provide context outside the 665 third-party records.",
  participantContext: [
    {
      id: "2128848539174473985",
      label: "Expresses affection for Korea in a nested reply",
    },
    {
      id: "2128158700124901830",
      label:
        "Says negative reactions were online and describes friendly encounters in person",
    },
    {
      id: "2128164311235448993",
      label: "Says the train was quiet and the shoot occupied little space",
    },
    {
      id: "2128160985190125572",
      label:
        "Compares the reactions to cosplay with her experience of harassment",
    },
    {
      id: "2128157517578641570",
      label:
        "Describes friendly encounters and questions restrictions on dressing up",
    },
    {
      id: "2128105894915559479",
      label: "Dismisses criticism from people online",
    },
  ],
  coverageNote:
    "The mirror displayed 418 quotes and 148 replies. Relative to those displayed counters, 200 captured direct quotes equal about 48% and 124 parent-confirmed direct replies equal about 84%. These comparison ratios use platform display counts with uncertain scope. The true coverage is unknown.",
  languages:
    "The second reading identified Japanese (412), English (145), Chinese (43), Russian (12), Spanish (11), Indonesian (6), Italian (4), Thai (3), Portuguese (3), Korean (2), German (1), French (1). Language describes the wording of a post. It cannot establish the writer’s nationality. The 22 remaining records have no language assignment.",
  wording:
    "We rechecked all 665 IDs on X in the in-app browser, using timelines and individual posts. We confirmed 114 in X’s original-language view and matched 529 more against the public mirror. Across the 643 readable posts, 630 matched the mirror exactly and 13 differed in how links appeared. X restricted access to two posts and reported one page missing. Nineteen more contained only links, mentions, emoji or punctuation. The archive retains all 665 links. The language, tone and stance comparisons use the 643 readable posts.",
  revision:
    "The most-liked third-party post was a Spanish summary. One Korean writer described a backlash against street cosplay and accepted it at locations associated with the work. Among the readable posts, 110 stance labels and 44 tone labels changed after review.",
  tone: [
    { label: "Concern or disapproval", count: 234 },
    { label: "Hostility or contempt", count: 227 },
    { label: "Matter-of-fact", count: 76 },
    { label: "Sarcasm", count: 62 },
    { label: "Appreciation or warmth", count: 26 },
    { label: "Playfulness", count: 15 },
    { label: "Unclear", count: 3 },
  ],
  stances: [
    { key: "critical", count: 273 },
    { key: "unclear", count: 125 },
    { key: "opposes", count: 106 },
    { key: "neutral", count: 56 },
    { key: "mixed", count: 29 },
    { key: "defends", count: 28 },
    { key: "praise", count: 16 },
    { key: "joke", count: 10 },
    { key: "criticalOpposes", count: 0 },
  ],
  stance:
    "The original coding assigned one overall response to each post. Of 643 readable posts, 273 (42.5%) criticized the conduct or the cosplayer. Another 28 (4.4%) defended wearing the costume or taking photos on the train. In 106 (16.5%), writers objected to the backlash or restrictions without clearly endorsing the shoot. The dashboard now separates the six questions. For example, a writer can object to public cosplay while also criticizing the backlash. Tone was coded independently. Of the 28 defenses, 7 used hostile or contemptuous language.",
  comparison:
    "Of 412 Japanese-language posts, 15 defended the conduct (3.6%). Of 28 posts defending it, 15 were in Japanese (53.6%). These figures describe the original overall response categories. The interactive chart uses a separate position for each question.",
  engagement:
    "Criticism accounted for 9 of the top 10, 21 of the top 25 and 37 of the top 50 captured third-party posts by likes. The leading Spanish-language summary had 17,687 likes. The 273 critical posts came from 195 distinct handles and had 25,247 recorded likes. Likes measure interactions. View counts were available for 126 of 671 posts.",
  methods:
    "The initial collection used the signed-in X quote feed, original thread, searches, selected reply branches and paginated mirror replies. The posting cutoff and ID list stayed fixed during the second reading. We matched the timestamp link to each ID, separated the writer’s words from quoted posts and recorded the source language. When available, we checked the original-language view on X. We compared visible text on X with the same post ID on the public mirror. This checks wording at review time. It cannot rule out earlier edits or prove that an account holder wrote in their first language. We kept the 15 earlier truncation flags as cautions. The interactive comparison assigns overlapping topics from review notes and checks of selected originals for all 643 readable posts. Its six stance questions are coded independently. Lack of a clear judgment on a question is recorded separately. Repeated authors, visibility limits and a single analyst limit generalization.",
  cultureReview: {
    title: "Cultural acceptance and exclusion",
    question: "Who invites the cosplayer to their own country or region?",
    findings: [
      "We looked for invitations to the writer’s own country or region across all languages and destinations. Three direct replies offered a friendly invitation. One writer used 我们 (“we”) to describe local attitudes, suggesting a personal connection to the place (1 of 43 Chinese-language posts, 2.3%). The other two recommended a visit without saying whether they were local (2 of 43, 4.7%). All three named China. The destination alone cannot establish where a writer lives or what citizenship they hold.",
      "Five Japanese-language posts (5 of 412, 1.2%) used an invitation or farewell as a dismissal. Two paired apparent courtesy with instructions to leave or never return. Three asked someone else to extend an invitation or take visitors elsewhere. Four of the five have an unverified immediate reply parent, so the five cannot all be attributed to direct exchanges with the cosplayer. Two Chinese-language posts separately told Japanese people to leave Earth or move to Mars.",
      "A further 20 posts directly told someone to leave or stay away, all in Japanese. Another 18 made departure or avoidance conditional (16 Japanese, one English, one Chinese). The Chinese reply turned the argument back on a commenter. Sixteen posts moved the activity to another country without a clear offer to host anyone. These categories describe distinct primary readings. The earlier main-argument count of 43 uses a different question and overlaps this review.",
      "Of 665 records, 42 defended the activity or saw no harm, and 18 expressed conditional acceptance. Another 91 objected to the activity in that setting or restricted where it belonged. A venue restriction alone does not establish a wish to exclude a visitor. One Korean post concerned mistaken identity. A second accepted cosplay at locations associated with the work.",
    ],
    method:
      "One analyst reread all 665 records against the captured text, retaining one primary reading per post. 22 lacked assessable wording and 29 had an uncertain cultural reading. The 15 initial truncation flags are retained separately. The comparison uses all records in each text language, including unclear cases. Explicit invitations and exclusion take precedence over general statements of rules. Irony requires contextual support, such as a quoted mock offer surrounded by insults. A travel reference, a compliment or a tourism quotation alone does not qualify as a personal invitation. These interpretations cannot establish private intent, citizenship or population attitudes.",
    sources: [
      { label: "A local “we” in the invitation", id: "2129454692698816904" },
      {
        label: "Genshin invitation · local connection unclear",
        id: "2129402303480275051",
      },
      {
        label: "Metro reassurance · local connection unclear",
        id: "2129122772937027883",
      },
      {
        label: "A polite send-off followed by a ban on returning",
        id: "2129395641256439917",
      },
      {
        label: "A farewell paired with an order to leave",
        id: "2128587647891468778",
      },
      {
        label: "A demand that someone else issue an invitation",
        id: "2128523673321845154",
      },
      {
        label: "Mocking suggestion that China take the tourists",
        id: "2128520921166344236",
      },
      {
        label: "An invitation scripted for another commenter",
        id: "2128516634403107033",
      },
      { label: "Quoted Nagoya tourism message", id: "2128710312882802897" },
      {
        label: "A figurative dismissal aimed at Japanese people",
        id: "2128495167086919996",
      },
    ],
  },
  argumentAnalysis: [
    {
      label: "Disputes over etiquette, its authority and its consequences",
      text: "Across 665 reviewed third-party records, 51 mainly argued that visitors should follow local or fan etiquette, 32 favored designated cosplay venues, and 44 challenged unwritten rules or the authority of those enforcing them. Fourteen asked how visitors can find the rules, while 42 focused on consequences such as reputational damage or tighter rules. Each record has one primary reading, including separate categories for jokes, praise, unclear or side remarks, and unavailable text.",
      links: [
        {
          label: "Argues that an unwritten custom still matters",
          id: "2128794355565744131",
        },
        {
          label: "Asks which authority can enforce a fandom rule",
          id: "2129096307826720908",
        },
        {
          label: "Warns that cosplay opportunities may shrink",
          id: "2128422728260792445",
        },
      ],
    },
    {
      label: "Copyright infringement and respect are distinct claims",
      text: "In an earlier close reading of six posts tagged for copyright or creator respect, one writer claimed copyright infringement, two said the cosplayer showed disrespect for the character, and one of those two also explicitly said she disrespected the creator. Three warned of harm to the work’s reputation or consequences for its creators. None of the six explicitly said copyright was irrelevant. Silence on copyright gives no basis for assigning that view.",
      links: [
        { label: "Infringement claim", id: "2128434484592927229" },
        {
          label: "Respect for the character and creator",
          id: "2128310039819784221",
        },
        {
          label: "Reputational or regulatory concern",
          id: "2128479554436313089",
        },
      ],
    },
    {
      label:
        "Wearing a costume, filming and publishing raise different questions",
      text: "In the earlier close reading of 19 posts on copyright, creator respect, public order or privacy, five writers flagged a passenger appearing in the photo or called for blurring. Another objected to both filming inside the train and posting the result online. Two writers called location or train photography disruptive, and two accepted riding in cosplay if others were undisturbed. These posts document the reasons people gave. Establishing harm or a rule violation would require evidence about the conduct, passengers, and the rule that applied.",
      links: [
        { label: "Request to blur a passenger", id: "2128157304726159602" },
        {
          label: "Objection to filming and publishing",
          id: "2128434243512770728",
        },
        { label: "Acceptance of riding in costume", id: "2128164741403361431" },
      ],
    },
    {
      label: "Hostility can be directed at the cosplayer or at her critics",
      text: "Of 227 posts coded as hostile or contemptuous, 86 targeted the cosplayer and 89 targeted other participants. In 11, the target was unclear. The expanded view adds 9 sarcastic posts with directed contempt. Targets can overlap. A privacy concern and an insult can appear in the same post.",
      links: [
        {
          label: "Privacy claim paired with an insult toward the cosplayer",
          id: "2128412369789628805",
        },
        {
          label: "Hostile wording aimed at commenters",
          id: "2128454483680076003",
        },
      ],
    },
    {
      label: "The target differed across captured text languages",
      text: "The cosplayer was a target in 82 of 157 hostile Japanese-language posts. In Chinese, 18 of 26 targeted Japan, Japanese people or Japanese culture. In English, 15 of 28 targeted other participants. These figures describe hostile posts within each language group. They cannot establish the authors’ nationalities.",
      links: [
        {
          label: "Chinese-language comment about Japanese people",
          id: "2130007940790677603",
        },
        {
          label: "English example addressing other participants",
          id: "2128454483680076003",
        },
      ],
    },
  ],
  findings: [
    {
      label: "H1 · Language and criticism",
      result: "Partially supported",
      text: "In the original overall response coding, 238 of 412 Japanese-language posts were critical, compared with 35 of 231 readable posts in other languages. Repeated authors and selective visibility limit inference beyond this discussion.",
    },
    {
      label: "H2 · Critics’ community affiliations",
      result: "Insufficient evidence",
      text: "An eight-profile check found one account with evidence of active cosplay. The small, purposive check cannot estimate the prevalence of cosplay or fan-creation roles among critics. Knowledge of an etiquette rule, language, and profile artwork cannot establish membership.",
    },
    {
      label: "H3 · Etiquette and actual harm",
      result: "Partially supported",
      text: "In the initial 81-post argument review, etiquette and fan norms appeared in 53 and public order or privacy appeared in 14. Themes can overlap. A request to blur passengers documents a privacy concern. Actual disruption or a passenger complaint requires separate evidence.",
    },
    {
      label: "H4 · Venue and copyright restrictions",
      result: "Partially supported",
      text: "Reviewed posts predicted reputational damage, legal restriction, or rights-holder intervention. The sources checked yielded no case-specific confirmation of a new restriction.",
    },
    {
      label: "H5 · Reach of exclusionary language",
      result: "Supported in the sample",
      text: "The review includes an explicit demand that the cosplayer leave and never return, paired with a generalization about foreigners. That reply had 63 likes in the snapshot. Other exclusionary comments appeared among higher-liked posts, and the review also found language disparaging Japanese people.",
    },
    {
      label: "H6 · China and the origin of the game",
      result: "Partially supported",
      text: "Chinese-language replies explicitly invited the cosplayer to China. One tied the invitation to the Genshin Impact character, and another Chinese-language reply invoked the game’s Chinese origin while criticizing the conduct. These examples establish the themes in the corpus, with uncertain prevalence.",
    },
    {
      label: "H7 · Effects of a pile-on",
      result: "Insufficient evidence",
      text: "A backlash could discourage participation. Establishing that it actually reduced access would require later changes in permissions or participation, plus evidence linking those changes to the backlash.",
    },
  ],
  evidence: [
    {
      label: "The original post and the participant’s account",
      text: "On 1 December UTC, miquyo posted photos described as Vesna cosplay in the Tokyo metro. In a follow-up, the cosplayer said the negative reaction was online and reported friendly encounters in person. Those details are the participant’s account. The specific train operator remains unverified.",
      links: [
        { label: "Original post on X", source: "original" },
        { label: "Participant’s follow-up", source: "response" },
      ],
    },
    {
      label: "Transit photography",
      text: "Tokyo Metro’s hobby-photography guidance asks riders to avoid photographing passengers or staff without permission and sets safety conditions. No express costume ban appears in that document. Toei separately publishes restrictions for organized location shoots on its network. Applying any operator’s guidance to the event requires identifying the train, the conduct, and the applicable rule.",
      links: [
        { label: "Tokyo Metro photography guidance", source: "metro" },
        { label: "Toei facility filming guidance", source: "toei" },
      ],
    },
    {
      label: "Convention rules and fan-content policy",
      text: "Comic Market requires participants to change on site and bars arriving or leaving in costume. Its policy documents a specific convention’s requirements. HoYoverse’s help page discusses fan creation and directs readers to usage guidance. The cited material provides no evidence of an incident-specific statement or a general demand to keep all cosplay out of public view.",
      links: [
        { label: "Comic Market cosplay rules", source: "comiket" },
        { label: "HoYoverse fan-content guidance", source: "publisher" },
      ],
    },
    {
      label: "What remains unverified",
      text: "The sources checked did not establish a passenger complaint, venue or operator warning, HoYoverse objection, or case-linked loss of permission. They also did not establish a causal link between years of fan self-regulation and expanded access to venues.",
      links: [],
    },
  ],
  sources: {
    original: "https://x.com/miquyo/status/2127809973451366744",
    quotes: "https://x.com/miquyo/status/2127809973451366744/quotes",
    mirror: "https://teapawt.org/i/status/2127809973451366744",
    response: "https://x.com/miquyo/status/2128158700124901830",
    metro:
      "https://ssl.tokyometro.jp/support/faq_answer?faqno=OpenFAQ-000249&lang=ja",
    toei: "https://www.kotsu.metro.tokyo.jp/other/shooting/",
    comiket: "https://www.comiket.co.jp/info-a/TAFO/C108TAFO/cosplay.html",
    publisher:
      "https://support.hoyoverse.com/hc/en-us/articles/51005649400729-What-are-the-guidelines-for-creating-and-selling-fan-made-content",
    search: "https://docs.x.com/x-api/posts/search/integrate/operators",
  },
} as const;

export const metroSourceForms = {
  notice: [
    "Operator notice",
    "运营方公告",
    "事業者の公告",
    "Betreiberbekanntmachung",
    "운영사 공지",
  ],
  release: [
    "Operator press release",
    "运营方新闻稿",
    "事業者の報道発表",
    "Pressemitteilung des Betreibers",
    "운영사 보도자료",
  ],
  reportedReply: [
    "Operator reply reported by the press",
    "媒体引述运营方答复",
    "報道が伝えた事業者の回答",
    "Betreiberauskunft laut Pressebericht",
    "언론이 인용한 운영사 답변",
  ],
  caseReply: [
    "Customer service reply on one case, reported by the press",
    "媒体转述客服对个案的答复",
    "個別事例への窓口回答を報道が紹介",
    "Einzelfallauskunft des Kundendienstes laut Pressebericht",
    "언론이 전한 개별 사례에 대한 고객센터 답변",
  ],
  reportedPost: [
    "Official social post quoted by the press",
    "媒体引述运营方官方社交账号",
    "公式SNS投稿を報道が引用",
    "Offizieller Social-Media-Beitrag laut Pressebericht",
    "언론이 인용한 공식 SNS 게시물",
  ],
  publicGuide: [
    "Public authority guidance",
    "主管部门出行指引",
    "行政機関の利用案内",
    "Behördlicher Fahrgasthinweis",
    "교통 당국 이용 안내",
  ],
  travelGuide: [
    "Operator travel guide",
    "运营方乘车指引",
    "事業者の利用案内",
    "Fahrgasthinweis des Betreibers",
    "운영사 이용 안내",
  ],
  blog: [
    "Operator blog",
    "运营方博客文章",
    "事業者のブログ記事",
    "Blogbeitrag des Betreibers",
    "운영사 블로그 글",
  ],
  social: [
    "Operator social post",
    "运营方社交账号原帖",
    "事業者の公式SNS投稿",
    "Offizieller Social-Media-Beitrag",
    "운영사 공식 SNS 게시물",
  ],
  reportedGuide: [
    "Operator guidance reported by the press",
    "媒体转述运营方乘车指引",
    "事業者の利用案内を報道が紹介",
    "Fahrgasthinweis laut Pressebericht",
    "언론이 전한 운영사 이용 안내",
  ],
} as const;

export const practiceSources = {
  atlantaBoarding: {
    provenance: { issuer: "MARTA", year: 2026, form: "travelGuide" },
    originalTitle: true,
    label: "MARTA · Labor Day weekend service",
    href: "https://itsmarta.com/laborday.aspx",
  },
  montrealCostume: {
    provenance: { issuer: "STM", year: 2026, form: "social" },
    originalTitle: true,
    label: "STM (@stminfo) · 29 octobre 2026",
    href: "https://x.com/stminfo/status/2115821080413696407",
    archivedHref: "https://www.teapawt.org/stminfo/status/2115821080413696407",
  },
  saoPauloCarnival: {
    provenance: {
      issuer: "Secretaria dos Transportes Metropolitanos",
      year: 2025,
      form: "publicGuide",
    },
    originalTitle: true,
    label: "Governo de São Paulo · Carnaval 2025",
    href: "https://www.bibliotecajuridica.sp.gov.br/vai-de-transporte-publico-veja-10-praticas-para-ter-um-carnaval-com-seguranca/",
  },
  hangzhouFestivalRide: {
    provenance: { issuer: "杭州地铁集团", year: 2018, form: "reportedGuide" },
    originalTitle: true,
    label: "浙江在线 · 杭州地铁五一、动漫节乘车指引",
    href: "https://zjnews.zjol.com.cn/zjnews/hznews/201804/t20180426_7125583.shtml",
  },
  guangzhouCostume: {
    provenance: { issuer: "广州地铁", year: 2023, form: "reportedPost" },
    originalTitle: true,
    label: "南方都市报 · 广州地铁官微回应（中国宁波网转载）",
    href: "https://news.cnnb.com.cn/system/2023/10/19/030533736.shtml",
  },
  shenzhenCostume: {
    provenance: { issuer: "深圳地鐵", year: 2024, form: "caseReply" },
    originalTitle: true,
    label: "香港01 · 深圳地鐵客服回應乘客裝扮個案",
    href: "https://www.hk01.com/article/1038551",
  },
  taipeiDressNotice: {
    provenance: { issuer: "臺北捷運", year: 2025, form: "notice" },
    originalTitle: true,
    label: "臺北捷運公司旅客進站裝扮應行注意事項",
    href: "https://www-ws.gov.taipei/001/Upload/405/relfile/18288/7637/4b3161f8-d868-43e1-9d4a-e36b83de6777.pdf#page=1",
  },
  fukuokaDress: {
    originalTitle: true,
    label: "福岡市地下鉄 · 乗車を断られることはあるの？",
    href: "https://subway.city.fukuoka.lg.jp/utility/qa.php?lan=ja",
  },
  delhiDress: {
    originalTitle: true,
    label: "The Indian Express · DMRC statement on clothing",
    href: "https://indianexpress.com/article/cities/delhi/expect-users-to-follow-etiquette-but-clothing-is-personal-delhi-metro-8536294/",
  },
  losAngelesGeneral: {
    label: "Metro · Customer Code of Conduct",
    href: "https://www.metro.net/riding/customer-code-of-conduct/",
    originalTitle: true,
  },
  losAngelesEntry: {
    label: "Anime Expo · Legal",
    href: "https://www.anime-expo.org/legal/",
    originalTitle: true,
  },
  atlantaGeneral: {
    label: "MARTA · Ride with Respect",
    href: "https://itsmarta.com/marta-ride-with-respect.aspx",
    originalTitle: true,
  },
  atlantaEntry: {
    label: "Dragon Con Policies",
    href: "https://www.dragoncon.org/about/dragon-con-policies/",
    originalTitle: true,
  },
  torontoGeneral: {
    label: "TTC By-law No. 1 · §3.11(a)",
    href: "https://www.ttc.ca/by-law-no-1",
    originalTitle: true,
  },
  torontoEntry: {
    label: "TTC · Toronto’s spookiest train",
    href: "https://www.ttc.ca/news/2024/October/Torontos-spookiest-train-is-on-its-way-for-a-hauntingly-fun-weekend",
    originalTitle: true,
  },
  mexicoCityGeneral: {
    label: "Reglamento de la Ley de Movilidad · art. 229",
    href: "https://prontuario.cdmx.gob.mx/pdf/7d8c_REGLAMENTO%20DE%20LA%20LEY%20DE%20MOVILIDAD%20DE%20LA%20CIUDAD%20DE%20M%C3%89XICO%2015112024.pdf#page=86",
    originalTitle: true,
  },
  mexicoCityEntry: {
    label: "La Mole · Políticas de seguridad",
    href: "https://lamole.com.mx/politicas-de-seguridad/",
    originalTitle: true,
  },
  rioDeJaneiroAttire: {
    label: "MetrôRio · Guia do Cliente",
    href: "https://www.metrorio.com.br/GuiaDoCliente/SuaViagem?p_interna=4",
    originalTitle: true,
  },
  buenosAiresGeneral: {
    label: "Emova · Guía del usuario 2026",
    href: "https://emova.com.ar/wp-content/uploads/2026/04/Guia-del-usuario-2026-a.pdf#page=13",
    originalTitle: true,
  },
  buenosAiresPublish: {
    label: "Argentina Comic Con · Reglamento de cosplay",
    href: "https://comic-con.com.ar/reglamentodecosplay/",
    originalTitle: true,
  },
  capeTownNetwork: {
    label: "City of Cape Town · Metrorail",
    href: "https://www.capetown.gov.za/explore-and-enjoy/transport-and-vehicles/public-transport-services/metrorail/",
    originalTitle: true,
  },
  capeTownPhoto: {
    label: "Comic Con Cape Town · FAQs",
    href: "https://www.comicconafrica.co.za/en-gb/faqs.html",
    originalTitle: true,
  },
  cairoGeneral: {
    label: "مترو القاهرة · سلوكيات حضارية",
    href: "https://www.cairometro.gov.eg/ar/passengers/1",
    originalTitle: true,
  },
  dubaiGeneral: {
    label: "RTA · About Dubai Metro",
    href: "https://www.rta.ae/wps/portal/rta/ae/public-transport/metro/about-metro",
    originalTitle: true,
  },
  delhiGeneral: {
    label: "The Metro Railways (Carriage and Ticket) Rules · Baggage",
    href: "https://backend.delhimetrorail.com/documents/1073/The_Metro_RailwaysCarriage_and_Ticket__Rules2014-2021_1.pdf#page=1",
    originalTitle: true,
  },
  delhiPhoto: {
    label: "Comic Con India · FAQs 2026",
    href: "https://www.comicconindia.com/faqs-2026",
    originalTitle: true,
  },
  kualaLumpurGeneral: {
    label: "Rapid KL · Safety Booklet",
    href: "https://myrapid.com.my/wp-content/uploads/2023/08/SAFETY_BOOKLET_HSE_2023-_Updated.pdf#page=8",
    originalTitle: true,
  },
  kualaLumpurEntry: {
    label: "Comic Fiesta · Terms & Conditions",
    href: "https://comicfiesta.org/kbase/tnc",
    originalTitle: true,
  },
  madridGeneral: {
    label: "Reglamento de Viajeros · art. 2(b)",
    href: "https://www.boe.es/eli/es-md/d/1987/05/08/49",
    originalTitle: true,
  },
  madridEntry: {
    label: "Japan Weekend Madrid · Preguntas frecuentes",
    href: "https://www.japanweekend.com/madrid/faq/",
    originalTitle: true,
  },
  rioDeJaneiroArchive: {
    label:
      "ANPTrilhos · Operadores metroferroviários realizam ações durante o carnaval",
    href: "https://anptrilhos.org.br/operadores-metroferroviarios-realizam-acoes-durante-o-carnaval/",
    originalTitle: true,
  },
  berlinGeneral: {
    label: "VBB-Tarif 2026 · Teil A, § 4 Abs. 2 Nr. 6",
    href: "https://www.bvg.de/dam/jcr%3A2de8d060-e4e6-4886-a06c-bd64ae91e13a/vbb-tarifbroschuere-01-01-2026.pdf#page=12",
    originalTitle: true,
  },
  hamburgGeneral: {
    label: "hvv-Gemeinschaftstarif · Teil A, § 11 Abs. 6",
    href: "https://www.hvv.de/resource/blob/83262/1d792d218b6fdd7b227c9bde81b2ef1c/hvv_tarif_bekanntmachung.pdf#page=15",
    originalTitle: true,
  },
  munichGeneral: {
    label: "MVG · Beförderungsbedingungen",
    href: "https://www.mvg.de/dam/jcr%3A817fac4d-1c5e-4f3b-8df7-5cdcd48e587b/Bef%25C3%25B6rderungsbedingungen_dt-eng-Web.pdf#page=1",
    originalTitle: true,
  },
  viennaGeneral: {
    label: "Beförderungsbedingungen · H.1 Handgepäck",
    href: "https://tramwm.wienerlinien.at/web/guest/befoerderungsbedingungen",
    originalTitle: true,
  },
  copenhagenGeneral: {
    label: "Fælles landsdækkende rejseregler · Bagage",
    href: "https://www.rejsekortrejseplan.dk/media/swrbj1nr/faelles-landsdaekkende-rejseregler.pdf#page=17",
    originalTitle: true,
  },
  newYorkGeneral: {
    label: "NYCTA Rules of Conduct · § 1050.6(a)",
    href: "https://www.mta.info/document/54241#page=4",
    originalTitle: true,
  },
  shenzhenAttire: {
    label: "极目新闻 · 地铁客服就万圣节妆扮的答复（2023）",
    href: "https://www.ctdsb.net/c1476_202310/1926863.html",
    originalTitle: true,
  },
  beijingAttire: {
    label: "极目新闻 · 地铁客服就惊悚妆容的答复（2023）",
    href: "https://www.ctdsb.net/c1476_202310/1926863.html",
    originalTitle: true,
  },
  hangzhouGeneral: {
    label: "杭州市地铁乘车规则 · 第十三条",
    href: "https://zfgb.hangzhou.gov.cn/upload/default/bigfile/2025/06/05/20250605_5182e244b99fe4603fdaad5efa94c693.pdf#page=11",
    originalTitle: true,
  },
  hangzhouArchive: {
    label: "钱江晚报 · 第十一届中国国际动漫节报道（ASIFA 转载，2015）",
    href: "https://asifa.cn/detail-7-789-c.html",
    originalTitle: true,
  },
  hongKongGeneral: {
    label: "日日安全搭港鐵 · 乘客安全指南",
    href: "https://www.mtr.com.hk/archive/corporate/ch/publications/images/MTR-TravelSafely-Booklet-tc.pdf",
    originalTitle: true,
  },
  tokyoGeneral: {
    label: "旅客営業規程 · 第172条、第1号",
    href: "https://www.tokyometro.jp/ticket/terms/pdf/ryokyaku_eigyo_260614.pdf#page=40",
    originalTitle: true,
  },
  fukuokaGeneral: {
    label: "お客さまへのお願い · 乗車マナー",
    href: "https://subway.city.fukuoka.lg.jp/subway/barrier/manner/attention.php",
    originalTitle: true,
  },
  londonCostume: {
    provenance: { issuer: "Transport for London", year: 2022, form: "blog" },
    label: "Fancy dress in London, set the trend and be the trend",
    href: "https://londonblog.tfl.gov.uk/2022/11/25/fancy-dress/",
    originalTitle: true,
  },
  goyangGeneral: {
    label: "광역철도 여객운송 약관 · 제31조 및 제32조",
    href: "https://info.korail.com/crosseditor_u/binary/files/000001/%EA%B4%91%EC%97%AD%EC%B2%A0%EB%8F%84_%EC%97%AC%EA%B0%9D%EC%9A%B4%EC%86%A1_%EC%95%BD%EA%B4%80%28%ED%99%88%ED%8E%98%EC%9D%B4%EC%A7%80%EC%9A%A9%29.pdf#page=29",
    originalTitle: true,
  },
  singaporeGeneral: {
    label: "Rapid Transit Systems Regulations · regulation 7(1)(a)",
    href: "https://sso.agc.gov.sg/SL/RTSA1995-RG1?DocDate=20190131&ProvIds=P1III-",
    originalTitle: true,
  },
  montrealGeneral: {
    label: "Règlement R-036 · Sécurité et comportement",
    href: "https://www.stm.info/a-propos/documents-donnees/reglements-politiques/r-036",
    originalTitle: true,
  },
  sydneyGeneral: {
    label: "Safety when travelling by metro and train",
    href: "https://transportnsw.info/travel-info/safety-security/safety-when-travelling-by-metro-train",
    originalTitle: true,
  },
  saoPauloGeneral: {
    label: "Guia do Passageiro · Proibições e Delitos no Metrô",
    href: "https://www.metro.sp.gov.br/wp-content/uploads/2026/11/guia_do_passageiro_online.html",
    originalTitle: true,
  },
  leipzigNetwork: {
    label: "LVB · Fahrpläne und Netzpläne",
    href: "https://www.l.de/verkehrsbetriebe/fahren/",
    originalTitle: true,
  },
  sanDiegoNetwork: {
    label: "MTS · Trolley",
    href: "https://www.sdmts.com/transit-services/trolley",
    originalTitle: true,
  },
  villepinteNetwork: {
    label: "Grand Paris Express · calendrier de la ligne 17",
    href: "https://www.grandparisexpress.fr/ligne-17",
    originalTitle: true,
  },
  toyakoNetwork: {
    label: "洞爺湖温泉へのアクセス",
    href: "https://www.laketoya.com/access/",
    originalTitle: true,
  },
  chigasakiNetwork: {
    label: "茅ヶ崎市 · 交通・アクセス",
    href: "https://www.city.chigasaki.kanagawa.jp/_res/projects/default_project/_page_/001/061/545/R6_4_bujkai_1-2betten.pdf#page=21",
    originalTitle: true,
  },
  izumisanoNetwork: {
    label: "泉佐野市地域公共交通計画 · 市内の鉄道",
    href: "https://www.city.izumisano.lg.jp/material/files/group/41/keikakugaiyouban.pdf#page=1",
    originalTitle: true,
  },
  berlinEntry: {
    label: "MMC Berlin · Cosplay- und Cosplay-Waffen-Regeln",
    href: "https://www.mmc-berlin.com/cosplay-und-cosplay-waffen-regeln/",
    originalTitle: true,
  },
  hamburgEntry: {
    label: "POLARIS 2026 · Regeln für Cosplays, Waffen und Requisiten",
    href: "https://polaris-con.de/wp-content/uploads/2026/01/POLARIS-Cosplayregeln-08.01.2026.pdf#page=1",
    originalTitle: true,
  },
  munichEntry: {
    label: "CCC Munich Cosplay Championship · Teilnahmebedingungen",
    href: "https://ccc-munich.com/championship-regeln/",
    originalTitle: true,
  },
  viennaJourney: {
    label: "VIECC · Verhaltensrichtlinien, Kostümierung / Kleidung",
    href: "https://viecc.com/behavioral-guidelines/",
    originalTitle: true,
  },
  leipzigNetworkDetail: {
    label: "City-Tunnel Leipzig",
    href: "https://www.leipzig.travel/poi/city-tunnel-leipzig/",
    originalTitle: true,
  },
  chengdu: {
    provenance: { issuer: "成都地铁", year: 2024, form: "reportedReply" },
    label: "Shangyou News via The Paper (2024)",
    href: "https://www.thepaper.cn/newsDetail_forward_28555856",
  },
  xian: {
    provenance: { issuer: "西安地铁", year: 2024, form: "reportedReply" },
    label: "Huashang Daily interview (2024)",
    href: "https://news.cqnews.net/1/detail/1194948646028201984/web/content_1194948646028201984.html",
  },
  guangzhou: {
    label: "Guangzhou Transport Bureau · Passenger code",
    href: "https://jtj.gz.gov.cn/gkmlpt/content/9/9724/mpost_9724662.html",
  },
  shenzhen: {
    label: "Shenzhen Transport Bureau · Two operators’ replies (2023)",
    href: "https://www.sz.gov.cn/hdjlpt/detail?pid=2557152",
  },
  hangzhou: {
    label: "Festival entry notice via Hangzhou.com (2026)",
    href: "https://hznews.hangzhou.com.cn/wenti/content/2026-06/12/content_9240199.htm",
  },
  beijing: {
    label: "Universal Beijing Resort · Cosplay FAQ",
    href: "https://www.universalbeijingresort.com/zh_CN/contact/faq",
  },
  hongkong: {
    label: "ACGHK · 2025 cosplayer pass (PDF)",
    href: "https://cdn.ani-com.hk/wp-content/uploads/2025/07/ACGHK2025_%E9%96%80%E7%A5%A8-1.pdf#page=5",
  },
  toyako: {
    label: "TOYAKO festival · Cosplay and photography",
    href: "https://tmaf.toyako-prj.net/cosplay/240.html",
  },
  osaka: {
    label: "Japan Cosplay Committee · Osaka event rules",
    href: "https://jpcc.or.jp/event/yonayona/",
  },
  hakata: {
    label: "JR Hakata City · 2025 event terms (PDF)",
    href: "https://www.jrhakatacity.com/contents/cosplaycity_hakata2025/pdf/caution.pdf",
  },
  sanDiego: {
    label: "San Diego MTS · Comic-Con travel guide",
    href: "https://www.sdmts.com/rider-info/events/comic-con",
  },
  paris: {
    label: "Japan Expo Paris · Security and changing rooms",
    href: "https://paris.japan-expo.com/en/dispositif-de-securite",
  },
  london: {
    label: "London Anime & Gaming Con · Photography FAQ",
    href: "https://winter.londonanimecon.com/faq",
  },
  leipzig: {
    label: "Leipziger Messe · Visitor FAQ",
    href: "https://www.manga-comic-con.de/de/besuchen/faq-besuchen/",
  },
  comicWorld: {
    label: "Comic World · Photography FAQ",
    href: "https://m.comicw.net/faq",
  },
  singapore: {
    label: "Singapore Comic Con · Costume policy",
    href: "https://www.singaporecomiccon.com/faq-policy",
  },
  montreal: {
    label: "Otakuthon 2026 · Meetup rules",
    href: "https://www.otakuthon.com/2026/en/cosplay-meetups-rules",
  },
  australia: {
    label: "Supanova · Photography FAQ",
    href: "https://www.supanova.com.au/contact-us/faqs/",
  },
  brazil: {
    label: "CCXP 2026 · Cosplay facilities",
    href: "https://ccxp.com.br/a-ccxp/",
  },
  machi: {
    label: "Kikuchi & Shizuka · Miyashiro study, p. 25 (PDF, JA)",
    href: "https://www.jstage.jst.go.jp/article/contentstourism/4/0/4_24/_pdf/-char/en#page=2",
  },
  comic: {
    label: "Comic Market 108 · Changing and photography",
    href: cosplayObservation.sources.comiket,
  },
  ike: {
    label: "Ikebukuro Halloween 2026 · Participation rules",
    href: "https://ikebukurocosplay.jp/en/rule/?id=faq",
  },
  city: {
    provenance: { issuer: "名古屋市", year: 2025, form: "publicGuide" },
    label: "City of Nagoya · Public transport (JA)",
    href: "https://cosplay-hosttown.nagoya/news/271/",
  },
  park: {
    label: "acosta! Tsuruma Park · Arrival by car (JA)",
    href: "https://acosta.jp/rule/tsuruma/",
  },
  metro: {
    label: "Tokyo Metro · Photography FAQ (JA)",
    href: cosplayObservation.sources.metro,
  },
  meicos: {
    label: "Meicos · Travel and publication rules (JA)",
    href: "https://worldcosplaysummit.jp/meicos/program/rules/",
  },
  jr: {
    label: "JR East · Chigasaki event, §1(5) (PDF, JA)",
    href: "https://www.jreast.co.jp/press/2025/yokohama/20251226_y01.pdf",
  },
  denmark: {
    label: "Comic Con Denmark · Cosplay changing area",
    href: "https://www.comiccondenmark.com/faq/",
  },
  sh: {
    provenance: { issuer: "上海地铁", year: 2024, form: "reportedReply" },
    label: "Knews · Shanghai Metro response, 12 Jan 2024 (ZH)",
    href: "https://m.kankanews.com/detail/ebyjZ7Oqpy3",
  },
  taipei: {
    provenance: { issuer: "臺北捷運", year: 2025, form: "release" },
    label: "Taipei Metro · Passenger dress guidance (ZH)",
    href: "https://www.gov.taipei/News_Content.aspx?n=F0DDAF49B89E9413&s=8DB65AD38053C356",
  },
  ny: {
    label: "New York Comic Con · Cosplay Central",
    href: "https://www.newyorkcomiccon.com/en-us/activities-and-interests/cosplay-central.html",
  },
  jpcc: {
    label: "Japan Cosplay Committee · Posting photos (JA)",
    href: "https://jpcc.or.jp/important-note/",
  },
} as const;

type PracticeText = readonly [string, string, string, string, string];
export const comparisonTopics = [
  "metro",
  "transit",
  "entry",
  "photo",
  "publish",
  "space",
] as const;
export type ComparisonTopic = (typeof comparisonTopics)[number];
export const metroEvidenceKinds = [
  "costume",
  "attire",
  "general",
  "network",
] as const;
export type MetroEvidenceKind = (typeof metroEvidenceKinds)[number];
export type MetroScope = "ordinary" | "occasion";
export const metroVerdicts = ["allow", "limit", "bar"] as const;
export type MetroVerdict = (typeof metroVerdicts)[number];
export type MetroReview = {
  language: string;
  terms: string;
  source: keyof typeof practiceSources;
  extra?: readonly [
    string,
    string,
    "observed" | "venueEvidence" | "attire" | "general",
  ];
};
export type PracticeRule = {
  metroScope?: MetroScope;
  metroEvidence?: MetroEvidenceKind | "archive";
  source: keyof typeof practiceSources;
  actor: string;
  authority: "operator" | "event";
  topics: readonly ComparisonTopic[];
  status: "allow" | "limit" | "bar" | "guide";
  language: string;
  quote: string;
  summary: PracticeText;
};
export const observationViews = {
  shortLinks: {
    article: ["Article", "研究文章", "記事", "Studie", "연구 기사"],
    dashboard: ["Charts", "互动数据", "グラフ", "Diagramme", "차트"],
    cities: ["Cities", "城市规定", "都市別", "Städte", "도시 규정"],
    archive: ["Posts", "原帖档案", "投稿一覧", "Archiv", "원문"],
  },
  study: [
    cosplayObservation.name,
    "东京列车上的 Cosplay",
    "東京の電車でのコスプレ",
    "Cosplay in einem Zug in Tokio",
    "도쿄 전철 안의 코스프레",
  ],
  cities: [
    "City rules",
    "城市规定",
    "都市別の規則",
    "Regeln nach Stadt",
    "도시별 규정",
  ],
  cityTitle: [
    "Cosplay on public transport and at events",
    "穿角色服乘车与参加活动的城市规定",
    "コスプレでの乗車とイベント参加の規則",
    "Cosplay im Nahverkehr und bei Veranstaltungen",
    "코스프레 차림의 대중교통 이용과 행사 참가 규정",
  ],
  cityDescription: [
    "Compare what transport operators and event organizers say about cosplay in 42 locations. Select a city to read the original wording, scope and source.",
    "对照 42 个地点的交通方和活动主办方怎样规定 Cosplay。选择城市，可查阅原文、适用范围和出处。",
    "42地点の交通機関と主催者によるコスプレの案内を比較。都市を選ぶと原文、適用範囲、出典を確認できる。",
    "Für 42 Orte lassen sich die Auskünfte von Verkehrsbetrieben und Veranstaltern zu Cosplay vergleichen. Zu jeder Stadt sind Wortlaut, Geltungsbereich und Quellen abrufbar.",
    "42곳의 교통 기관과 행사 주최 측이 코스프레를 어떻게 안내하는지 비교한다. 도시를 선택하면 원문, 적용 범위와 출처를 확인할 수 있다.",
  ],
  cityFinding: [
    "Everyday travel in costume was directly addressed in 8 of the 42 places reviewed. London’s transport authority encourages it. Taipei Metro accepts it and explains when staff may intervene over safety. Four other cities gave advice limited to a particular festival. São Paulo, for example, asked carnival passengers to leave others room to move. A general passenger code alone leaves the costume question open.",
    "在核查的 42 个地点中，8 个有交通方直接谈到日常穿角色服乘车。伦敦交通局公开鼓励这样出行，台北捷运则说明，穿角色服可以乘车，出现特定安全疑虑时站方可介入。另有 4 城的答复限于特定节庆。例如，圣保罗提醒狂欢节乘客，服装大小要给他人留出通行空间。只有一般乘客守则的地方，能否穿角色服乘车仍缺少明确答案。",
    "調査した42地点のうち、日常のコスプレ乗車に交通側が直接言及したのは8地点だった。ロンドン交通局は仮装での利用を歓迎し、台北メトロは認めたうえで安全上の懸念に係員が対応する条件を示す。ほかの4都市の案内は特定の催しに限られる。サンパウロはカーニバルの乗客に、衣装で他の人の通行を妨げないよう呼びかけた。一般的な乗車規則だけでは、コスプレ乗車の扱いは判断できない。",
    "An 8 der 42 untersuchten Orte äußerte sich die zuständige Stelle ausdrücklich zu Alltagsfahrten im Kostüm. Transport for London ermuntert dazu. Die Metro Taipeh erlaubt solche Fahrten und nennt Sicherheitsbedenken, bei denen das Personal eingreifen kann. Vier weitere Städte gaben Hinweise für bestimmte Feste. São Paulo bat die Fahrgäste zum Karneval, mit ihren Kostümen anderen Platz zu lassen. Allgemeine Beförderungsbedingungen allein lassen die Kostümfrage offen.",
    "조사한 42곳 중 8곳에서 교통 기관이 평소 코스프레 차림으로 탑승하는 일을 직접 언급했다. 런던 교통 당국은 이를 장려하고, 타이베이 메트로는 허용하면서 안전 우려가 있을 때 직원이 개입할 수 있는 조건을 밝혔다. 다른 네 도시는 특정 축제에 한정해 안내했다. 상파울루는 카니발 승객에게 의상이 다른 사람의 통행을 막지 않도록 당부했다. 일반 여객 규정만으로는 코스프레 탑승에 대한 답을 알 수 없다.",
  ],
  sample: [
    "Sample and overall responses",
    "样本与整体回应",
    "標本と全体の反応",
    "Stichprobe und Gesamtreaktionen",
    "표본과 전체 반응",
  ],
  languages: [
    "Languages of readable posts",
    "可读帖子的原文语言",
    "判読できた投稿の言語",
    "Sprachen der lesbaren Beiträge",
    "판독 가능한 게시물의 원문 언어",
  ],
  overall: [
    "Overall stance",
    "整体立场",
    "投稿全体の立場",
    "Gesamthaltung",
    "전체 입장",
  ],
  stanceFinding: [
    "Of the 151 readable posts discussing cosplay in public, 60 opposed it, 25 accepted it and 10 accepted it under conditions such as leaving others undisturbed. The other 56 mentioned the issue without taking a clear position.",
    "151 条可读帖子谈到公共场所穿角色服。其中 60 条反对，25 条认可，10 条在不打扰他人等条件下接受。另有 56 条提到了这个问题，立场并不明确。",
    "公共の場でのコスプレに触れた判読可能な151件のうち、60件は反対、25件は賛成、10件は他人の迷惑にならないことなどを条件に容認した。残る56件は立場を明示しなかった。",
    "Von 151 lesbaren Beiträgen zu Cosplay im öffentlichen Raum lehnten 60 es ab, 25 befürworteten es und 10 akzeptierten es unter Bedingungen wie der Rücksicht auf andere. Die übrigen 56 erwähnten das Thema ohne eindeutige Haltung.",
    "공공장소에서의 코스프레를 언급한 판독 가능한 게시물 151건 중 60건은 반대했고 25건은 찬성했으며 10건은 다른 사람에게 방해가 되지 않는 등의 조건으로 수용했다. 나머지 56건의 입장은 분명하지 않았다.",
  ],
} as const;

export const comparisonLabels = {
  ordinary: [
    "Everyday travel",
    "日常乘车",
    "通常の乗車",
    "Reguläre Fahrten",
    "일상 탑승",
  ],
  occasion: [
    "Dated festival travel advice",
    "节庆期间的乘车指引",
    "開催時限定の乗車案内",
    "Fahrhinweise zu einzelnen Festen",
    "특정 행사 기간 탑승 안내",
  ],
  unresolved: [
    "No explicit answer found",
    "未查到明确说法",
    "明示的な回答を確認できず",
    "Keine ausdrückliche Auskunft gefunden",
    "명확한 답변을 찾지 못함",
  ],
  archiveList: [
    "Review notes and other locations",
    "复核记录及其他地点",
    "調査記録とその他の地点",
    "Recherche und weitere Orte",
    "재확인 기록과 그 밖의 지역",
  ],
  review25: [
    "Local-language follow-up · 9 December 2026",
    "当地语言复核 · 2026 年 12 月 9 日",
    "現地語での再調査 · 2026年12月9日",
    "Recherche in den Ortssprachen · 9. Dezember 2026",
    "현지어 재조사 · 2026년 12월 9일",
  ],
  reviewTerms: ["Search terms", "检索用语", "検索語", "Suchbegriffe", "검색어"],
  reviewNotes: [
    "We searched public operator statements and local reporting that identifies the operator’s reply. Expand a location to read what the source actually covers.",
    "复核范围包括交通方公开答复，以及注明答复方的当地报道。展开城市可查阅原文及其适用范围。",
    "交通機関の公開回答と、回答元を明記した現地報道を調べた。都市を開くと出典と適用範囲が読める。",
    "Geprüft wurden öffentliche Auskünfte der Verkehrsbetriebe und lokale Berichte, die den antwortenden Betrieb benennen. Unter jeder Stadt stehen Wortlaut und Geltungsbereich.",
    "교통 기관의 공개 답변과 답변 주체가 명시된 현지 보도를 확인했다. 도시를 펼치면 원문과 적용 범위를 볼 수 있다.",
  ],
  venueEvidence: [
    "Event or venue only",
    "仅涉及活动或会场",
    "特定の催し・会場のみ",
    "Nur Veranstaltung oder Veranstaltungsort",
    "특정 행사 또는 행사장에 한정",
  ],
  observed: [
    "Reported journey",
    "乘车见闻",
    "乗車の記録",
    "Beobachtete Fahrt",
    "탑승 사례",
  ],
  sourceArchive: [
    "Archived post",
    "帖文存档",
    "投稿のアーカイブ",
    "Archivierter Beitrag",
    "게시물 아카이브",
  ],
  rulingMethod: [
    "Only transport sources addressing travel in costume get a pin. Green means the operator welcomes or permits it, amber marks a stated condition, and red marks an explicit ban. The festival view covers only the named occasions.",
    "地球仪只标出交通方明确谈及穿装乘车的地点。绿色表示允许或明确欢迎，琥珀色表示有具体条件，红色表示明文禁止。节庆指引仅适用于注明的活动期间。",
    "交通側が仮装での乗車を明示した地点だけを表示。緑は許可・歓迎、黄は条件付き、赤は禁止。開催時の案内は記載の催しに限る。",
    "Nur Orte mit einer Verkehrsauskunft zur Fahrt im Kostüm erhalten einen Punkt. Grün bedeutet erlaubt oder ausdrücklich willkommen, Gelb nennt Auflagen und Rot ein ausdrückliches Verbot. Festhinweise gelten für den genannten Anlass.",
    "교통 당국이 분장 탑승을 직접 언급한 곳만 표시한다. 초록은 허용·환영, 노랑은 명시된 조건, 빨강은 명시적 금지를 뜻한다. 축제 안내는 표기된 행사에 한정된다.",
  ],
  globeTitle: [
    "Explore cities",
    "用地球仪看各地规定",
    "地球儀で各地の案内を見る",
    "Städte auf dem Globus erkunden",
    "지구본으로 도시별 안내 보기",
  ],
  globeHelp: [
    "Drag to rotate. Select a dot or choose a city to read its sources.",
    "拖动地球仪可旋转。点击圆点或选择城市，即可阅读原文。",
    "ドラッグで回転。点を押すか都市を選ぶと原文が読めます。",
    "Zum Drehen ziehen. Einen Punkt oder eine Stadt auswählen, um die Quellen zu lesen.",
    "드래그하여 회전하고 점을 누르거나 도시를 선택해 원문을 읽으세요.",
  ],
  globeCity: [
    "Choose a city",
    "选择城市",
    "都市を選ぶ",
    "Stadt auswählen",
    "도시 선택",
  ],
  globeNotes: [
    "Dots mark approximate city centres. Select a city to see who issued the guidance.",
    "圆点标示城市的大致中心。点选城市可查看答复机构和原文。",
    "点は都市のおおよその中心です。都市を選ぶと回答元と原文が読めます。",
    "Die Punkte markieren ungefähre Stadtzentren. Wählen Sie eine Stadt, um Auskunft und Quelle zu lesen.",
    "점은 대략적인 도심 위치입니다. 도시를 선택하면 답변 기관과 원문을 볼 수 있습니다.",
  ],
  globeEast: [
    "Rotate east",
    "向东旋转",
    "東に回す",
    "Nach Osten drehen",
    "동쪽으로 회전",
  ],
  globeWest: [
    "Rotate west",
    "向西旋转",
    "西に回す",
    "Nach Westen drehen",
    "서쪽으로 회전",
  ],
  globeIn: ["Zoom in", "放大", "拡大", "Vergrößern", "확대"],
  globeOut: ["Zoom out", "缩小", "縮小", "Verkleinern", "축소"],
  globeReset: [
    "Reset view",
    "重置视图",
    "初期表示に戻す",
    "Ansicht zurücksetzen",
    "보기 초기화",
  ],
  globeTable: [
    "View city in comparison table",
    "在对照表中查看该城市",
    "この都市を比較表で見る",
    "Stadt in der Vergleichstabelle ansehen",
    "비교표에서 이 도시 보기",
  ],
  globeOnMap: [
    "Locate on globe",
    "在地球仪上定位",
    "地球儀で表示",
    "Auf dem Globus anzeigen",
    "지구본에서 보기",
  ],
  globeCoverage: [
    "Locations in this view",
    "本次筛选的地点",
    "表示対象の地点",
    "Orte in dieser Auswahl",
    "선택 범위의 지역",
  ],
  globeDocumented: [
    "Sources on this activity",
    "有此项资料",
    "この行動の資料あり",
    "Quellen zur Handlung",
    "해당 행동에 관한 자료 있음",
  ],
  globeNoMatch: [
    "No city matches this filter.",
    "该筛选条件下没有城市。",
    "条件に一致する都市はありません。",
    "Keine Stadt entspricht dieser Auswahl.",
    "조건에 맞는 도시가 없습니다.",
  ],
  allCities: [
    "All locations",
    "全部地点",
    "すべての地点",
    "Alle Orte",
    "전체 지역",
  ],
  costume: [
    "Operator mentions costumes",
    "交通方谈及角色服",
    "交通側が仮装・衣装に言及",
    "Verkehrsbetrieb erwähnt Kostüme",
    "교통 측이 코스프레·의상을 언급",
  ],
  attire: [
    "Other dress, masks or makeup",
    "交通方谈及其他着装、面具或妆容",
    "交通側がその他の服装・仮面・メイクに言及",
    "Andere Kleidung, Masken oder Schminke",
    "그 밖의 옷차림·가면·분장 규정",
  ],
  general: [
    "General passenger rules",
    "一般乘客守则",
    "一般の乗車規則",
    "Allgemeine Fahrgastregeln",
    "일반 승객 규정",
  ],
  network: [
    "No local metro service",
    "当地无地铁服务",
    "現地に地下鉄なし",
    "Kein örtlicher U-Bahn-Betrieb",
    "현지 지하철 없음",
  ],
  archive: [
    "Past festival only",
    "仅适用于当届的历史记录",
    "過去の開催回のみ",
    "Nur für eine frühere Ausgabe",
    "과거 해당 행사에 한정",
  ],
  metroScope: [
    "Filter by transport evidence",
    "按交通方资料筛选",
    "交通資料の種類で絞り込む",
    "Nach Verkehrsquelle filtern",
    "교통 자료 유형으로 보기",
  ],
  metroMethod: [
    "Each location counts once. General rules cover conduct or belongings and give no costume-specific ruling. Event instructions and historical festival reports are shown separately.",
    "每个地点只计一次。「一般乘客守则」说明随身物品或乘车行为，所引条款没有对角色服作出专门规定。活动方要求和往届记录另列。",
    "各地点は1回のみ集計。一般規則は携帯品・乗車マナーの条文で、衣装そのものの可否は示していません。主催者の指示と過去の開催記録は別に示します。",
    "Jeder Ort zählt einmal. Allgemeine Fahrgastregeln betreffen Gepäck oder Verhalten. Die zitierten Klauseln regeln Kostüme nicht eigens. Veranstalterhinweise und frühere Festivalauskünfte sind gesondert gekennzeichnet.",
    "한 지역은 한 번만 집계한다. 일반 승객 규정은 소지품이나 행동에 관한 조항으로 복장 자체를 별도로 규정하지 않는다. 행사 지침과 과거 행사 기록은 별도로 표시한다.",
  ],
  entryOnly: [
    "At the venue",
    "仅限到场或入场",
    "会場への到着・入場のみ",
    "Nur Ankunft oder Einlass",
    "행사장 도착·입장에 한정",
  ],
  results: [
    "Locations shown",
    "当前显示地点",
    "表示中の地点",
    "Angezeigte Orte",
    "표시된 지역",
  ],
  choose: [
    "Compare an activity",
    "选择要比较的行为",
    "比べたい行動",
    "Handlung auswählen",
    "비교할 행동",
  ],
  metro: [
    "Ride the metro in costume",
    "穿角色服坐地铁",
    "コスプレで地下鉄に乗る",
    "Im Kostüm U-Bahn fahren",
    "코스프레 복장으로 지하철 타기",
  ],
  transit: [
    "Ride a bus or light rail in costume",
    "穿角色服坐公交或轻轨",
    "コスプレでバス・ライトレールに乗る",
    "Im Kostüm Bus oder Stadtbahn fahren",
    "코스프레 복장으로 버스·경전철 타기",
  ],
  entry: [
    "Arrive or change at the venue",
    "穿角色服入场或在会场换装",
    "会場への来場・着替え",
    "Im Kostüm anreisen oder sich vor Ort umziehen",
    "행사장 입장·환복",
  ],
  photo: [
    "Take photographs",
    "拍摄照片",
    "写真を撮る",
    "Fotos aufnehmen",
    "사진 촬영",
  ],
  publish: [
    "Publish a portrait",
    "发布人物照片",
    "人物写真を公開する",
    "Porträts veröffentlichen",
    "인물 사진 게시",
  ],
  space: [
    "Use shared space",
    "使用公共空间",
    "共用スペースを使う",
    "Gemeinschaftsflächen nutzen",
    "공용 공간 이용",
  ],
  city: ["City", "城市", "都市", "Stadt", "도시"],
  operator: [
    "Transport operator or authority",
    "交通运营方或主管部门",
    "交通事業者・交通当局",
    "Verkehrsbetrieb oder Behörde",
    "교통 운영사·당국",
  ],
  event: [
    "Event organizer or venue",
    "活动主办方或场馆",
    "主催者・会場",
    "Veranstalter oder Veranstaltungsort",
    "주최 측·행사장",
  ],
  known: [
    "Only cities with guidance on this activity",
    "仅看有此项说明的城市",
    "この行動の案内がある都市のみ",
    "Nur Städte mit Angaben zu dieser Handlung",
    "이 행동에 관한 안내가 있는 도시만",
  ],
  coverage: [
    "Cities with guidance",
    "有此项说明的城市",
    "案内がある都市",
    "Städte mit Angaben",
    "해당 안내가 있는 도시",
  ],
  missing: [
    "Cited sources do not address this.",
    "所引资料未说明",
    "引用資料に記載なし",
    "Keine Angabe in den zitierten Quellen.",
    "인용 자료에 언급 없음",
  ],
  evidence: [
    "Original text and sources",
    "原文与出处",
    "原文と出典",
    "Wortlaut und Quellen",
    "원문과 출처",
  ],
  venue: [
    "Official venue listing",
    "主办方或场馆公布的举办地",
    "開催地の公式案内",
    "Offizielle Ortsangabe",
    "공식 개최지 안내",
  ],
  allow: ["Permitted", "允许", "可", "Erlaubt", "허용"],
  limit: ["Conditions apply", "有条件", "条件あり", "Unter Auflagen", "조건부"],
  bar: ["Prohibited", "禁止", "禁止", "Untersagt", "금지"],
  guide: ["Guidance", "建议或安排", "案内", "Hinweis", "안내"],
  other: [
    "Other sources for this city",
    "该城市的其他资料",
    "この都市のその他の資料",
    "Weitere Quellen zu dieser Stadt",
    "이 도시의 다른 자료",
  ],
  context: [
    "Case context",
    "案例背景",
    "事例の背景",
    "Hintergrund zum Fall",
    "사례 배경",
  ],
} satisfies Record<string, PracticeText>;

export const cityPractices = {
  "los-angeles": {
    center: [-118.24, 34.05],
    names: [
      "Los Angeles",
      "洛杉矶",
      "ロサンゼルス",
      "Los Angeles",
      "로스앤젤레스",
    ],
    metroReview: {
      language: "en",
      terms: "Metro · riding in costume · cosplay on the subway · Halloween",
      source: "losAngelesGeneral",
      extra: [
        "A Hollywood Halloween, car-free of course · LA Metro",
        "https://thesourcearchives.metro.net/2009/11/03/a-hollywood-halloween/",
        "observed",
      ],
    },
    rules: [
      {
        source: "losAngelesGeneral",
        actor: "Metro",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote: "Don’t block aisles, doors, or exits.",
        summary: [
          "Metro asks riders to keep aisles, doors and exits clear.",
          "Metro 要求乘客保持走道、车门和出口畅通。",
          "通路、ドア、出口をふさがないよう乗客に求めている。",
          "Metro verlangt, Gänge, Türen und Ausgänge freizuhalten.",
          "통로와 문, 출구를 가로막지 말아야 한다.",
        ],
      },
      {
        source: "losAngelesEntry",
        actor: "Anime Expo",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "en",
        quote:
          "Please follow local laws, rules, and regulations when selecting your costume.",
        summary: [
          "Anime Expo asks visitors to consider local laws and regulations when choosing a costume for the convention.",
          "Anime Expo 提醒观众，选择参展服装时须遵守当地法规。",
          "Anime Expo は会場で着る衣装を選ぶ際、現地の法令を守るよう求めている。",
          "Die Anime Expo verlangt bei der Kostümwahl die Einhaltung der örtlichen Vorschriften.",
          "Anime Expo는 행사 의상을 고를 때 현지 법규를 따르도록 안내한다.",
        ],
      },
    ],
  },
  atlanta: {
    center: [-84.39, 33.75],
    names: ["Atlanta", "亚特兰大", "アトランタ", "Atlanta", "애틀랜타"],
    metroReview: {
      language: "en",
      terms: "MARTA · Dragon Con costumes · boarding trains",
      source: "atlantaBoarding",
    },
    rules: [
      {
        source: "atlantaBoarding",
        actor: "MARTA · Dragon Con 2026",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "archive",
        metroScope: "occasion",
        status: "limit",
        language: "en",
        quote:
          "Be mindful of Dragon Con costumes when boarding trains. Please do not block the train doors from closing.",
        summary: [
          "MARTA told Dragon Con riders to keep costumes clear of closing train doors during the 2026 Labor Day weekend.",
          "MARTA 在 2026 年劳动节周末提醒 Dragon Con 乘客，穿角色服上车时要让车门能正常关闭。",
          "MARTA は2026年のレイバーデーの週末、Dragon Con の参加者に衣装で列車のドアの閉まりを妨げないよう案内した。",
          "Zum Dragon Con am Labor-Day-Wochenende 2026 bat MARTA Fahrgäste, mit ihren Kostümen die schließenden Zugtüren freizuhalten.",
          "MARTA는 2026년 노동절 연휴 Dragon Con 관람객에게 의상이 열차 문의 닫힘을 방해하지 않도록 안내했다.",
        ],
      },
      {
        source: "atlantaGeneral",
        actor: "MARTA",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote: "Place luggage on the floor or in a designated area.",
        summary: [
          "MARTA asks riders to put luggage on the floor or in a designated area.",
          "MARTA 要求乘客把行李放在地上或指定区域。",
          "MARTA は荷物を床か指定場所に置くよう案内している。",
          "MARTA bittet Fahrgäste, Gepäck auf dem Boden oder in einem vorgesehenen Bereich abzustellen.",
          "MARTA는 짐을 바닥이나 지정된 공간에 두도록 안내한다.",
        ],
      },
      {
        source: "atlantaEntry",
        actor: "Dragon Con",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "en",
        quote: "All weapons must be non-working and peace bonded.",
        summary: [
          "Dragon Con requires weapon props to be inoperable and secured at the convention.",
          "Dragon Con 要求武器类道具不能使用，并须按大会规定固定。",
          "Dragon Con の会場では武器類は作動しないものに限り、固定処置が必要。",
          "Auf der Dragon Con müssen Waffen funktionsunfähig und gesichert sein.",
          "Dragon Con 행사장에서는 무기류 소품이 작동하지 않아야 하며 고정 조치를 해야 한다.",
        ],
      },
    ],
  },
  toronto: {
    center: [-79.38, 43.65],
    names: ["Toronto", "多伦多", "トロント", "Toronto", "토론토"],
    metroReview: {
      language: "en",
      terms: "TTC · costume on the subway · Halloween · rider rules",
      source: "torontoGeneral",
      extra: [
        "TTC · Halloween Fest 2024",
        "https://www.ttc.ca/news/2024/October/Torontos-spookiest-train-is-on-its-way-for-a-hauntingly-fun-weekend",
        "venueEvidence",
      ],
    },
    rules: [
      {
        source: "torontoGeneral",
        actor: "TTC",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote:
          "other large object which may inconvenience other passengers or jeopardize the safety of other passengers or TTC employees",
        summary: [
          "At peak hours or in an emergency, TTC requires authorization for bulky items that could inconvenience riders or endanger riders or staff.",
          "高峰时段或紧急情况下，携带可能妨碍乘客或危及乘客、员工安全的大件物品须获 TTC 许可。",
          "混雑時間帯や緊急時、乗客の迷惑になる大型の物や乗客・職員に危険を及ぼす大型の物の持ち込みには TTC の許可が要る。",
          "Zu Stoßzeiten oder im Notfall ist für sperrige Gegenstände, die Fahrgäste stören oder Personen gefährden könnten, eine Genehmigung der TTC nötig.",
          "혼잡 시간이나 비상시에는 승객에게 불편을 주거나 승객·직원을 위험하게 할 수 있는 큰 짐을 가져오려면 TTC의 허가가 필요하다.",
        ],
      },
      {
        source: "torontoEntry",
        actor: "TTC Halloween Fest 2024",
        authority: "event",
        topics: ["entry"],
        status: "allow",
        language: "en",
        quote: "Costumes are welcomed but optional",
        summary: [
          "TTC welcomed costumes at its 2024 Halloween Fest at Bay Lower Station. Dressing up for this event was optional.",
          "TTC 在 Bay Lower 站举办的 2024 年万圣节活动欢迎穿装，参加者可自行决定。",
          "TTC が Bay Lower 駅で開いた2024年のハロウィーンイベントでは仮装を歓迎し、着用は任意だった。",
          "Beim Halloween Fest 2024 der TTC in der Station Bay Lower waren Kostüme willkommen und freiwillig.",
          "TTC가 Bay Lower역에서 개최한 2024년 핼러윈 행사에서는 분장을 환영했으며 착용은 선택 사항이었다.",
        ],
      },
    ],
  },
  "mexico-city": {
    center: [-99.13, 19.43],
    names: [
      "Mexico City",
      "墨西哥城",
      "メキシコシティ",
      "Mexiko-Stadt",
      "멕시코시티",
    ],
    metroReview: {
      language: "es",
      terms: "Metro CDMX · viajar disfrazado · cosplay · máscaras",
      source: "mexicoCityGeneral",
    },
    rules: [
      {
        source: "mexicoCityGeneral",
        actor: "Ciudad de México",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "es",
        quote:
          "deben circular en las estaciones y las zonas de acceso o salida destinadas para el efecto y en el sentido que se encuentre señalado",
        summary: [
          "Passengers must use the designated station routes and follow the indicated direction.",
          "乘客在车站及出入口须使用指定动线，按标示方向通行。",
          "乗客は駅構内や出入口で指定の通路を使い、表示された方向に進む。",
          "Fahrgäste müssen in Stationen und an Zugängen die vorgesehenen Wege in der ausgeschilderten Richtung nutzen.",
          "승객은 역과 출입구에서 지정된 통로를 이용하고 표시된 방향으로 이동해야 한다.",
        ],
      },
      {
        source: "mexicoCityEntry",
        actor: "La Mole Convention",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "es",
        quote: "Todas las armas deberán ser presentadas en la mesa de revisión",
        summary: [
          "La Mole requires attendees to present weapon props at the inspection desk.",
          "La Mole 要求携带武器类道具的参加者前往检查台送检。",
          "La Mole は武器型小道具を検査台に提示するよう求めている。",
          "Bei La Mole müssen Teilnehmende Waffenattrappen an der Kontrollstelle vorzeigen.",
          "La Mole에서는 무기 형태의 소품을 검사대에 제시해야 한다.",
        ],
      },
    ],
  },
  "rio-de-janeiro": {
    center: [-43.17, -22.91],
    names: [
      "Rio de Janeiro",
      "里约热内卢",
      "リオデジャネイロ",
      "Rio de Janeiro",
      "리우데자네이루",
    ],
    rules: [
      {
        source: "rioDeJaneiroAttire",
        actor: "MetrôRio",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "attire",
        language: "pt",
        quote: "Não é permitido embarcar sem camisa ou com trajes de banho.",
        summary: [
          "MetrôRio bars boarding shirtless or in swimwear. The clause addresses those two forms of dress.",
          "MetrôRio 禁止赤膊或穿泳装乘车。这条规定列出的是这两种着装情况。",
          "MetrôRio は上半身裸または水着での乗車を禁じている。条文の対象はこの二つの服装。",
          "MetrôRio verbietet das Einsteigen mit freiem Oberkörper oder in Badekleidung. Die Klausel nennt diese beiden Fälle.",
          "MetrôRio는 상의를 벗거나 수영복을 입은 채 탑승하는 것을 금지한다. 해당 조항은 이 두 가지 차림을 다룬다.",
        ],
      },
      {
        source: "rioDeJaneiroArchive",
        actor: "MetrôRio / ANPTrilhos · 2020",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "archive",
        language: "pt",
        quote:
          "A medida tem como objetivo a prevenção de acidentes com fantasias e adereços, muito comuns nesta época do ano.",
        summary: [
          "During Carnival 2020, MetrôRio switched off some escalators to prevent accidents involving costumes and accessories.",
          "2020 年狂欢节期间，MetrôRio 停用部分自动扶梯，以防服装或配饰引发事故。",
          "2020年のカーニバル期間中、MetrôRio は衣装や装飾品による事故を防ぐため、一部のエスカレーターを停止した。",
          "Zum Karneval 2020 schaltete MetrôRio einige Rolltreppen ab, um Unfälle mit Kostümen und Zubehör zu verhindern.",
          "2020년 카니발 기간에 MetrôRio는 의상과 장신구로 인한 사고를 막기 위해 일부 에스컬레이터를 정지했다.",
        ],
      },
    ],
  },
  "buenos-aires": {
    center: [-58.38, -34.6],
    names: [
      "Buenos Aires",
      "布宜诺斯艾利斯",
      "ブエノスアイレス",
      "Buenos Aires",
      "부에노스아이레스",
    ],
    venue: "https://comic-con.com.ar/faq/",
    metroReview: {
      language: "es",
      terms: "Emova · viajar disfrazado en el Subte · cosplay",
      source: "buenosAiresGeneral",
    },
    rules: [
      {
        source: "buenosAiresGeneral",
        actor: "Emova",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "es",
        quote:
          "un tamaño máximo de 50 x 50 x 80 cm, siempre y cuando se acceda a través del molinete.",
        summary: [
          "Emova’s guide gives a maximum baggage size of 50 × 50 × 80 cm and requires entry through the turnstile.",
          "Emova 的乘客指南列出的行李上限为 50 × 50 × 80 厘米，乘客须经闸机进站。",
          "Emova の案内では荷物の上限は50 × 50 × 80 cmで、回転式改札を通って入場する。",
          "Emova nennt für Gepäck höchstens 50 × 50 × 80 cm und verlangt den Zugang durch das Drehkreuz.",
          "Emova는 짐 크기를 최대 50 × 50 × 80cm로 안내하며 회전식 개찰구로 입장하도록 한다.",
        ],
      },
      {
        source: "buenosAiresPublish",
        actor: "Argentina Comic Con",
        authority: "event",
        topics: ["publish"],
        status: "guide",
        language: "es",
        quote:
          "Las personas participantes ceden a la organización el uso de fotos, audios y videos del concurso para difusión en medios y redes sociales.",
        summary: [
          "Entrants in the December 2026 cosplay contest grant the organizer use of contest photos and recordings for publicity in media and on social networks.",
          "参加 2026 年 12 月角色扮演比赛的选手同意主办方使用比赛照片和录音录像在媒体及社交平台宣传。",
          "2026年12月の大会出場者は、主催者が大会の写真や音声・映像をメディアやSNSでの広報に使うことに同意する。",
          "Die Teilnehmenden am Wettbewerb im Dezember 2026 gestatten dem Veranstalter, Wettbewerbsfotos und Aufnahmen in Medien und sozialen Netzwerken zu verbreiten.",
          "2026년 12월 대회 참가자는 주최 측이 대회 사진·녹음·영상을 언론과 소셜 미디어 홍보에 사용하도록 동의한다.",
        ],
      },
    ],
  },
  "cape-town": {
    center: [18.42, -33.93],
    names: ["Cape Town", "开普敦", "ケープタウン", "Kapstadt", "케이프타운"],
    rules: [
      {
        source: "capeTownNetwork",
        actor: "City of Cape Town",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "en",
        quote: "Metrorail is the Western Cape's train provider.",
        summary: [
          "Cape Town is served by the regional Metrorail commuter railway. This entry identifies the local transport network.",
          "开普敦的 Metrorail 是区域通勤铁路，此处记录的是当地交通方式。",
          "ケープタウンには広域通勤鉄道 Metrorail がある。ここでは現地の交通機関を確認した。",
          "In Kapstadt verkehrt die regionale Pendlerbahn Metrorail. Die Quelle beschreibt das örtliche Verkehrsangebot.",
          "케이프타운의 Metrorail은 광역 통근철도다. 이 자료는 현지 교통망을 설명한다.",
        ],
      },
      {
        source: "capeTownPhoto",
        actor: "Comic Con Cape Town",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote: "Always ask permission before photographing another attendee.",
        summary: [
          "Comic Con Cape Town asks photographers to obtain the other attendee’s permission before taking a photo.",
          "开普敦漫展要求拍摄其他参加者前先征得本人同意。",
          "ケープタウンのコミコンでは、ほかの参加者を撮影する前に本人の許可を取るよう求めている。",
          "Auf der Comic Con Cape Town soll vor dem Fotografieren anderer Gäste deren Zustimmung eingeholt werden.",
          "케이프타운 코믹콘에서는 다른 참가자를 촬영하기 전에 본인의 동의를 구하도록 안내한다.",
        ],
      },
    ],
  },
  cairo: {
    center: [31.24, 30.04],
    names: ["Cairo", "开罗", "カイロ", "Kairo", "카이로"],
    metroReview: {
      language: "ar",
      terms: "مترو القاهرة · ملابس تنكرية · أزياء تنكرية · ركاب",
      source: "cairoGeneral",
    },
    rules: [
      {
        source: "cairoGeneral",
        actor: "مترو القاهرة",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "ar",
        quote: "أحترام خصوصيات الركاب الاخرين",
        summary: [
          "Cairo Metro asks passengers to respect other riders’ privacy.",
          "开罗地铁要求乘客尊重其他乘客的隐私。",
          "カイロ地下鉄は、ほかの乗客のプライバシーを尊重するよう求めている。",
          "Die Metro Kairo bittet Fahrgäste, die Privatsphäre anderer zu respektieren.",
          "카이로 지하철은 다른 승객의 사생활을 존중하도록 안내한다.",
        ],
      },
    ],
  },
  dubai: {
    center: [55.27, 25.2],
    names: ["Dubai", "迪拜", "ドバイ", "Dubai", "두바이"],
    metroReview: {
      language: "ar",
      terms: "مترو دبي · ملابس تنكرية · أزياء تنكرية · قواعد السلوك",
      source: "dubaiGeneral",
      extra: [
        "هيئة الطرق والمواصلات · المترو اختياري",
        "https://www.rta.ae/wpsv5/links/dubai_metro/Dubai_Metro_Brochure_Arabic.pdf#page=24",
        "general",
      ],
    },
    rules: [
      {
        source: "dubaiGeneral",
        actor: "RTA",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote:
          "All luggage must be stowed in the dedicated luggage area, which can be found in each cabin.",
        summary: [
          "RTA directs passengers to use the designated luggage area in each carriage.",
          "迪拜道路交通管理局要求乘客将行李放在车厢内的指定区域。",
          "ドバイ道路交通局は、荷物を各車両の指定スペースに置くよう求めている。",
          "Die RTA verlangt, Gepäck im dafür vorgesehenen Bereich des jeweiligen Wagens zu verstauen.",
          "두바이 도로교통청은 짐을 각 객차의 지정된 공간에 두도록 한다.",
        ],
      },
    ],
  },
  delhi: {
    center: [77.21, 28.61],
    names: ["Delhi", "德里", "デリー", "Delhi", "델리"],
    venue: "https://shop.comicconindia.com/events/delhi-comic-con-2026",
    metroReview: {
      language: "hi",
      terms: "दिल्ली मेट्रो · कॉस्प्ले · पोशाक · ड्रेस कोड · डीएमआरसी",
      source: "delhiDress",
      extra: [
        "दैनिक जागरण · दिल्ली मेट्रो का बयान",
        "https://www.jagran.com/delhi/new-delhi-city-ncr-viral-bikini-girl-travelling-in-delhi-metro-dmrc-appeal-to-wear-modest-dress-23375341.html",
        "attire",
      ],
    },
    rules: [
      {
        source: "delhiDress",
        actor: "DMRC · The Indian Express, 2023",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "attire",
        status: "guide",
        language: "en",
        quote: "the choice of clothing while travelling is a personal issue",
        summary: [
          "DMRC called clothing a personal choice and asked passengers to observe decorum. The statement concerned revealing dress and did not address cosplay.",
          "德里地铁公司就暴露穿着回应，乘客可自行选择衣着，同时呼吁保持礼仪。这份答复没有谈及角色服。",
          "DMRC は露出の多い服装をめぐり、服装は個人の選択としつつ節度を求めた。コスプレには言及していない。",
          "Die DMRC bezeichnete die Kleiderwahl als persönliche Entscheidung und bat um angemessenes Verhalten. Anlass war freizügige Kleidung. Cosplay wird nicht behandelt.",
          "델리 지하철은 노출이 많은 복장에 관해 옷차림은 개인의 선택이라면서 예절을 지키도록 요청했다. 코스프레에 대한 답변은 없다.",
        ],
      },
      {
        source: "delhiGeneral",
        actor: "Delhi Metro",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote:
          "personal belongings not exceeding 80 centimetres x 50 centimetres x 30 centimetres",
        summary: [
          "On ordinary metro services, a rider may carry one bag up to 80 × 50 × 30 cm and 25 kg. Larger baggage needs prior approval. The Airport Express has separate limits.",
          "普通地铁线路每人可带一件不超过 80 × 50 × 30 厘米、25 公斤的行李。超限须事先获批。机场快线另有标准。",
          "一般路線は1人1個、80 × 50 × 30 cm・25 kgまで。超過には事前許可が必要。空港急行線は別基準。",
          "Im regulären Metroverkehr gilt ein Gepäckstück bis 80 × 50 × 30 cm und 25 kg pro Person. Überschreitungen erfordern vorherige Genehmigung. Für den Airport Express gelten eigene Grenzen.",
          "일반 노선은 1인당 80 × 50 × 30cm, 25kg 이하 짐 한 개까지 허용한다. 초과 시 사전 승인이 필요하며 공항 급행은 별도 기준을 적용한다.",
        ],
      },
      {
        source: "delhiPhoto",
        actor: "Comic Con India",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote:
          "please ensure that you get permission from your fellow attendees before taking pictures.",
        summary: [
          "Comic Con India asks attendees to seek permission before photographing fellow visitors.",
          "Comic Con India 要求参加者在拍摄其他观众前先征得同意。",
          "Comic Con India は、ほかの来場者を撮影する前に許可を取るよう案内している。",
          "Comic Con India bittet vor Aufnahmen anderer Gäste um deren Einwilligung.",
          "Comic Con India는 다른 참가자를 촬영하기 전 동의를 구하도록 안내한다.",
        ],
      },
    ],
  },
  "kuala-lumpur": {
    center: [101.69, 3.14],
    names: [
      "Kuala Lumpur",
      "吉隆坡",
      "クアラルンプール",
      "Kuala Lumpur",
      "쿠알라룸푸르",
    ],
    metroReview: {
      language: "ms",
      terms: "Rapid KL · pakai kostum cosplay · naik MRT · peraturan",
      source: "kualaLumpurGeneral",
      extra: [
        "THE MAGIC RAIN · Cosplay Commuter 2018",
        "https://themagicrain.com/2018/09/dress-up-and-join-us-at-cosplay-commuter-2018/",
        "venueEvidence",
      ],
    },
    rules: [
      {
        source: "kualaLumpurGeneral",
        actor: "Rapid KL",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "ms",
        quote:
          "Jika beg anda besar, sila letakkan beg di bawah agar tidak mengganggu penumpang lain.",
        summary: [
          "Rapid KL asks riders with large bags to put them down so they do not get in other passengers’ way.",
          "Rapid KL 要求乘客把大包放下，以免妨碍其他乘客。",
          "Rapid KL は、大きな荷物を下に置いてほかの乗客の妨げにならないよう呼びかけている。",
          "Rapid KL bittet darum, große Taschen abzustellen, damit sie andere Fahrgäste nicht behindern.",
          "Rapid KL은 큰 가방을 내려놓아 다른 승객을 방해하지 않도록 안내한다.",
        ],
      },
      {
        source: "kualaLumpurEntry",
        actor: "Comic Fiesta",
        authority: "event",
        topics: ["entry"],
        status: "allow",
        language: "en",
        quote: "Comic Fiesta only has jurisdiction over the convention area.",
        summary: [
          "Comic Fiesta encourages cosplay and specifies that its rules apply within the convention area.",
          "Comic Fiesta 鼓励角色扮演，并明确主办方的管理范围为展会区域。",
          "Comic Fiesta はコスプレを歓迎し、主催者の管轄範囲を会場内と明記している。",
          "Comic Fiesta begrüßt Cosplay und beschränkt seinen Zuständigkeitsbereich auf das Veranstaltungsgelände.",
          "Comic Fiesta는 코스프레를 장려하며 주최 측의 관할 범위를 행사장 안으로 명시한다.",
        ],
      },
    ],
  },
  madrid: {
    center: [-3.7, 40.42],
    names: ["Madrid", "马德里", "マドリード", "Madrid", "마드리드"],
    metroReview: {
      language: "es",
      terms: "Metro de Madrid · viajar disfrazado · cosplay · máscaras",
      source: "madridGeneral",
      extra: [
        "Comunidad de Madrid · Halloween en Metro",
        "https://www.comunidad.madrid/noticias/2025/10/30/comunidad-madrid-transforma-metro-teatro-celebrar-halloween-tributo-musical-fantasma-opera",
        "venueEvidence",
      ],
    },
    rules: [
      {
        source: "madridGeneral",
        actor: "Comunidad de Madrid",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "es",
        quote:
          "SIEMPRE QUE ESTOS NO SUPONGAN MOLESTIAS O PELIGRO PARA OTROS VIAJEROS",
        summary: [
          "Hand baggage may be taken on the metro if it does not inconvenience or endanger other passengers.",
          "地铁允许携带手提行李，条件是不会妨碍其他乘客或危及其安全。",
          "ほかの乗客の迷惑や危険にならない範囲で手荷物を持ち込める。",
          "Handgepäck ist zulässig, sofern es andere Fahrgäste weder stört noch gefährdet.",
          "다른 승객에게 불편이나 위험을 초래하지 않는 범위에서 휴대 수하물을 반입할 수 있다.",
        ],
      },
      {
        source: "madridEntry",
        actor: "Japan Weekend Madrid",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "es",
        quote: "Japan Weekend nunca ha dado entrada gratuita por ser cosplayer",
        summary: [
          "Japan Weekend Madrid charges admission even when a visitor comes in cosplay.",
          "在马德里 Japan Weekend，观众穿角色服入场也需要购票。",
          "マドリードの Japan Weekend は、コスプレで来場する場合も入場券が必要と案内している。",
          "Auch Gäste im Kostüm benötigen für die Japan Weekend Madrid eine Eintrittskarte.",
          "마드리드 Japan Weekend는 코스프레 차림의 관객도 입장권이 필요하다고 안내한다.",
        ],
      },
    ],
  },
  berlin: {
    center: [13.41, 52.52],
    names: ["Berlin", "柏林", "ベルリン", "Berlin", "베를린"],
    metroReview: {
      language: "de",
      terms: "BVG · im Kostüm U-Bahn fahren · Cosplay · Verkleidung",
      source: "berlinGeneral",
      extra: [
        "BVG · Nutzungsordnung",
        "https://www.bvg.de/de/service-und-kontakt/nutzungsordnung",
        "general",
      ],
    },
    rules: [
      {
        source: "berlinGeneral",
        actor: "BVG / VBB",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "de",
        quote:
          "die Benutzbarkeit der Betriebseinrichtungen, der Durchgänge und der Ein- und Ausgänge durch z. B. sperrige Gegenstände zu beeinträchtigen,",
        summary: [
          "Passengers must keep passages, entrances and exits usable, including when carrying bulky objects.",
          "携带大件物品时，仍须保持通道和出入口畅通。",
          "大型の荷物が通路や出入口の利用を妨げてはならない。",
          "Sperrige Gegenstände dürfen die Nutzung von Durchgängen und Ein- und Ausgängen nicht beeinträchtigen.",
          "부피가 큰 물건으로 통로나 출입구 이용을 방해해서는 안 된다.",
        ],
      },
      {
        source: "berlinEntry",
        actor: "MMC Berlin",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "de",
        quote: "Röcke/Kleider: maximal 2 Meter Durchmesser",
        summary: [
          "MMC Berlin limits skirts and dresses at the convention to two metres in diameter.",
          "MMC Berlin 对会场内的服装设有尺寸限制，裙装直径最多两米。",
          "MMC Berlinは会場のスカート・ドレスの直径を2m以内としている。",
          "Bei der MMC Berlin dürfen Röcke und Kleider auf dem Veranstaltungsgelände höchstens zwei Meter Durchmesser haben.",
          "MMC 베를린은 행사장 내 치마와 드레스의 지름을 2m 이하로 제한한다.",
        ],
      },
    ],
  },
  hamburg: {
    center: [9.99, 53.55],
    names: ["Hamburg", "汉堡", "ハンブルク", "Hamburg", "함부르크"],
    metroReview: {
      language: "de",
      terms: "hvv · Hochbahn · verkleidet U-Bahn fahren · Fursuit",
      source: "hamburgGeneral",
    },
    rules: [
      {
        source: "hamburgGeneral",
        actor: "hvv",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "de",
        quote:
          "dass die Sicherheit und Ordnung des Betriebes nicht gefährdet und andere Fahrgäste nicht belästigt werden können.",
        summary: [
          "Passengers must stow and supervise belongings so they do not jeopardize service or disturb other riders.",
          "乘客须放好并看管随身物品，避免危及运营安全或打扰其他乘客。",
          "持ち物は運行の安全を損なわず、ほかの乗客の迷惑にならないよう管理する。",
          "Mitgeführte Sachen müssen so verstaut und beaufsichtigt werden, dass sie den Betrieb nicht gefährden und andere Fahrgäste nicht belästigen.",
          "소지품은 운행 안전을 해치거나 다른 승객에게 불편을 주지 않도록 보관하고 관리해야 한다.",
        ],
      },
      {
        source: "hamburgEntry",
        actor: "POLARIS 2026",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "de",
        quote: "Die Kostüme und Waffen werden am Cosplay-Check kontrolliert",
        summary: [
          "POLARIS inspects costumes and prop weapons at its cosplay checkpoint. The rule applies to admission to the 2026 convention.",
          "POLARIS 2026 在会场的 Cosplay 检查点检查服装和武器道具，适用于当届漫展入场。",
          "POLARIS 2026は会場の入場チェックで衣装と武器型小道具を検査する。",
          "Bei der POLARIS 2026 werden Kostüme und Waffenrequisiten vor dem Zutritt zum Gelände am Cosplay-Check geprüft.",
          "폴라리스 2026은 행사 입장 시 코스프레 검사대에서 복장과 무기 소품을 확인한다.",
        ],
      },
    ],
  },
  munich: {
    center: [11.58, 48.14],
    names: ["Munich", "慕尼黑", "ミュンヘン", "München", "뮌헨"],
    metroReview: {
      language: "de",
      terms: "MVG · Kostümierung in der U-Bahn · Cosplay · Fasching",
      source: "munichGeneral",
      extra: [
        "MVG · Stellungnahme zur Holi-Veranstaltung, S. 18",
        "https://ru.muenchen.de/pdf/2014/ru-2014-09-19.pdf#page=18",
        "attire",
      ],
    },
    rules: [
      {
        source: "munichGeneral",
        actor: "MVG",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "de",
        quote:
          "Sie dürfen Ein- und Ausgänge sowie die Gänge im Fahrzeug nicht blockieren.",
        summary: [
          "Items carried aboard must leave doors and aisles clear. MVG also requires that they pose no safety risk.",
          "携带物品不得堵住车门或车内通道，也不得影响安全。",
          "持ち物で乗降口や車内通路をふさがず、安全を損なわないこと。",
          "Mitgeführte Gegenstände dürfen weder die Sicherheit beeinträchtigen noch Türen oder Gänge blockieren.",
          "소지품은 차량 출입구와 통로를 막거나 안전을 해쳐서는 안 된다.",
        ],
      },
      {
        source: "munichEntry",
        actor: "CCC Munich · Championship 2026",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "de",
        quote:
          "Alle Kostüme und Requisiten müssen der allgemeinen Hausordnung der Motorworld München entsprechen.",
        summary: [
          "The 2026 championship requires contestants’ costumes and props to comply with Motorworld München’s house rules.",
          "2026 年 CCC 比赛要求参赛者的角色服和道具符合 Motorworld München 场馆守则。",
          "2026年のCCC大会は出場者の衣装・小道具に会場Motorworld Münchenの規則を適用。",
          "Für Teilnehmende der Championship 2026 gelten für Kostüme und Requisiten die Hausregeln der Motorworld München.",
          "2026년 CCC 대회는 참가자의 의상과 소품이 모터월드 뮌헨의 시설 규정을 따르도록 한다.",
        ],
      },
    ],
  },
  vienna: {
    center: [16.37, 48.21],
    names: ["Vienna", "维也纳", "ウィーン", "Wien", "빈"],
    metroReview: {
      language: "de",
      terms: "Wiener Linien · im Kostüm in den Öffis · Verkleidung · Fasching",
      source: "viennaGeneral",
    },
    rules: [
      {
        source: "viennaGeneral",
        actor: "Wiener Linien",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "de",
        quote:
          "Sie dürfen mit diesen Gegenständen andere Fahrgäste nicht behindern, verschmutzen, belästigen oder gefährden.",
        summary: [
          "Hand luggage must fit in the hand or on the lap. It must not obstruct, soil, disturb or endanger other passengers.",
          "手提物品须能拿在手中或放在膝上，不得妨碍、弄脏、打扰其他乘客或危及其安全。",
          "手荷物は手で持つか膝に置けるもの。他の乗客を妨げたり、汚したり、迷惑や危険を及ぼしたりしてはならない。",
          "Handgepäck muss sich auf dem Schoß oder in der Hand halten lassen, ohne andere Fahrgäste zu behindern, zu verschmutzen, zu belästigen oder zu gefährden.",
          "휴대품은 손에 들거나 무릎에 놓을 수 있어야 하며 다른 승객을 방해하거나 더럽히거나 불편·위험을 초래해서는 안 된다.",
        ],
      },
      {
        source: "viennaJourney",
        actor: "VIECC · Vienna Comic Con",
        authority: "event",
        topics: ["metro", "transit", "entry"],
        status: "limit",
        language: "de",
        quote:
          "Während der An- und Abreise sind sie jedoch aufgrund der aktuellen Gesetzeslage nicht erlaubt (ausgenommen FFP2-Masken).",
        summary: [
          "VIECC tells guests that face coverings are allowed inside Messe Wien but must be removed for travel to and from the event, except FFP2 masks. This is the organizer’s instruction about face coverings.",
          "VIECC 告知参加者，场内可遮面，往返展会途中须取下遮面装扮（FFP2 口罩除外）。这是主办方对遮面的要求。",
          "VIECCは会場内で顔を覆うことを認める一方、来退場の道中はFFP2マスクを除いて外すよう参加者に案内。主催者による顔の覆いについての指示。",
          "Die VIECC erlaubt Gesichtsverhüllung in der Messe Wien. Für den Hin- und Rückweg weist der Veranstalter Gäste an, das Gesicht freizulassen; FFP2-Masken sind ausgenommen.",
          "VIECC는 행사장 안에서는 얼굴을 가릴 수 있지만 행사 왕복 중에는 FFP2 마스크를 제외한 얼굴 가리개를 벗도록 안내한다. 주최 측의 얼굴 가림 지침이다.",
        ],
      },
    ],
  },
  copenhagen: {
    center: [12.57, 55.68],
    names: [
      "Copenhagen",
      "哥本哈根",
      "コペンハーゲン",
      "Kopenhagen",
      "코펜하겐",
    ],
    metroReview: {
      language: "da",
      terms: "Københavns Metro · udklædt i metroen · kostumer · fastelavn",
      source: "copenhagenGeneral",
      extra: [
        "Metroselskabet · Halloween på Kongens Nytorv",
        "https://metroselskabet.dk/da/kontakt-og-presse/presse/pressemeddelelser/uhyggelige-monstre-inviterer-til-halloween-i-metroen/",
        "venueEvidence",
      ],
    },
    rules: [
      {
        source: "copenhagenGeneral",
        actor: "Metroselskabet · fælles rejseregler",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "da",
        quote: "Bagagen mm. skal placeres, så de ikke er til gene eller fare.",
        summary: [
          "Under the joint travel rules, luggage must be placed where it creates no nuisance or danger.",
          "统一乘车守则要求妥善放置行李，避免造成妨碍或危险。",
          "共通乗車規則は、荷物を迷惑や危険にならない場所に置くよう定める。",
          "Nach den gemeinsamen Reisebestimmungen muss Gepäck so abgestellt werden, dass es niemanden stört oder gefährdet.",
          "공통 승차 규정에 따라 짐은 불편이나 위험을 초래하지 않도록 두어야 한다.",
        ],
      },
      {
        source: "denmark",
        actor: "Comic Con Denmark",
        authority: "event",
        topics: ["entry"],
        status: "guide",
        language: "en",
        quote:
          "we recommend that you arrive as fully dressed as possible and use the room for final touches.",
        summary: [
          "Comic Con Denmark recommends arriving dressed and using the changing room for finishing touches.",
          "Comic Con Denmark 建议尽量穿好角色服到场，更衣区留作最后整理。",
          "Comic Con Denmarkはできるだけ着替えて来場し、更衣室で仕上げるよう推奨。",
          "Comic Con Denmark empfiehlt die Anreise in möglichst vollständigem Kostüm. Der Umkleidebereich dient dem letzten Schliff.",
          "덴마크 코믹콘은 되도록 의상을 입고 도착해 탈의실에서 마무리하도록 권한다.",
        ],
      },
    ],
  },
  shanghai: {
    center: [121.47, 31.23],
    names: ["Shanghai", "上海", "上海", "Shanghai", "상하이"],
    rules: [
      {
        source: "sh",
        metroEvidence: "costume",
        metroScope: "ordinary",
        actor: "上海地铁",
        authority: "operator",
        topics: ["metro"],
        status: "limit",
        language: "zh",
        quote:
          "妆容、装扮容易引起他人不适，造成恐慌、人员围观聚集、影响轨道交通运营安全的，地铁工作人员会进行劝阻",
        summary: [
          "Staff may intervene over alarm, crowds or disruption (2024).",
          "妆扮若可能引发恐慌、围观或妨碍运营，工作人员会劝阻（2024 年答复）。",
          "不安や人だかり、運行支障を招く装いには係員が声をかける（2024年の回答）。",
          "Bei beunruhigenden Kostümen, Gedränge oder Betriebsstörungen kann das Personal einschreiten (2024).",
          "불안·인파·운행 지장을 유발하는 차림에는 직원이 개입할 수 있다(2024년 답변).",
        ],
      },
    ],
  },
  taipei: {
    center: [121.56, 25.04],
    names: ["Taipei", "台北", "台北", "Taipeh", "타이베이"],
    rules: [
      {
        source: "taipeiDressNotice",
        actor: "臺北捷運公司 · 2025-12-24",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "costume",
        metroScope: "ordinary",
        status: "limit",
        language: "zh-Hant",
        quote: "惟旅客裝扮應以不影響公共安全、不造成他人驚嚇或不適為前提。",
        summary: [
          "Cosplay is accepted under the usual passenger rules. Staff may refuse carriage if an identified security concern, such as an alarming disguise obscuring the face, is not resolved after a warning.",
          "北捷明确接受一般乘客穿角色服。若遮面等装扮造成规定所列的安全疑虑，劝导后仍未改善，可以拒绝运送。",
          "台北メトロは一般の乗車規則の下でコスプレを認める。顔を隠して不安を招くなど規定に該当する安全上の懸念があり、注意後も改善されなければ乗車を断れる。",
          "Cosplay ist nach den üblichen Fahrgastregeln zulässig. Bleiben konkrete Sicherheitsbedenken nach einer Aufforderung bestehen, etwa bei einer beunruhigenden Gesichtsverhüllung, darf die Beförderung abgelehnt werden.",
          "타이베이 메트로는 일반 승객 규정에 따라 코스프레를 허용한다. 얼굴을 가려 불안을 일으키는 등 규정상 안전 우려가 있고 안내 후에도 개선되지 않으면 탑승을 거절할 수 있다.",
        ],
      },
      {
        source: "taipei",
        metroEvidence: "costume",
        metroScope: "ordinary",
        actor: "臺北捷運",
        authority: "operator",
        topics: ["metro"],
        status: "limit",
        language: "zh-Hant",
        quote: "原則上仍比照一般旅客進站及乘車相關規範辦理，不另設限制。",
        summary: [
          "Ordinary passenger rules apply. Staff may intervene for safety.",
          "穿角色服按一般乘客规定进站乘车。遇具体安全问题，站方可介入。",
          "通常の旅客規則が適用される。安全上の問題には係員が対応する。",
          "Es gelten die üblichen Fahrgastregeln. Bei Sicherheitsproblemen kann das Personal eingreifen.",
          "일반 승객 규정이 적용되며 안전 문제가 있으면 직원이 개입할 수 있다.",
        ],
      },
    ],
  },
  "new-york": {
    center: [-74.01, 40.71],
    names: ["New York City", "纽约", "ニューヨーク", "New York City", "뉴욕"],
    metroReview: {
      language: "en",
      terms: "MTA · subway riders in costume · Halloween · Comic Con",
      source: "newYorkGeneral",
    },
    rules: [
      {
        source: "newYorkGeneral",
        actor: "MTA · New York City Transit",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote:
          "obstructs or may tend to obstruct the flow of traffic on facilities or conveyances",
        summary: [
          "The conduct rules prohibit blocking movement in stations or vehicles.",
          "行为守则禁止妨碍车站或车厢内的通行。",
          "駅や車内で人の流れを妨げる行為は禁止されている。",
          "Die Verhaltensregeln untersagen es, den Verkehrsfluss in Stationen oder Fahrzeugen zu behindern.",
          "역이나 차량 안에서 통행을 가로막는 행위는 금지된다.",
        ],
      },
      {
        source: "ny",
        actor: "New York Comic Con",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote:
          "Always ask permission before taking photos with or of a cosplayer",
        summary: [
          "NYCC asks visitors to get permission before photographing or posing with a cosplayer.",
          "纽约漫展要求拍摄角色扮演者或与其合照前先征得本人同意。",
          "NYCCはコスプレイヤーの撮影や一緒の記念撮影の前に許可を取るよう求める。",
          "Die NYCC verlangt vorherige Zustimmung für Aufnahmen von oder mit Cosplayern.",
          "뉴욕 코믹콘은 코스플레이어 단독 사진이나 함께 찍는 사진 모두 사전 동의를 요구한다.",
        ],
      },
    ],
  },
  chengdu: {
    center: [104.07, 30.67],
    names: ["Chengdu", "成都", "成都", "Chengdu", "청두"],
    rules: [
      {
        source: "chengdu",
        metroEvidence: "costume",
        metroScope: "ordinary",
        actor: "成都地铁",
        authority: "operator",
        topics: ["metro"],
        status: "allow",
        language: "zh",
        quote: "您反馈的着动漫服饰的情况并未在禁止行为中",
        summary: [
          "Metro reply reported in 2024: anime clothing was absent from its list of bans.",
          "据 2024 年报道，地铁方答复称，穿动漫服饰未列入禁止行为。",
          "2024年の報道で、地下鉄側はアニメ衣装は禁止事項に含まれないと回答。",
          "Laut Pressebericht von 2024 standen Anime-Kostüme nicht auf der Verbotsliste der Metro.",
          "2024년 보도에 따르면 지하철 측은 애니메이션 복장이 금지 항목에 없다고 답했다.",
        ],
      },
    ],
  },
  xian: {
    center: [108.94, 34.34],
    names: ["Xi’an", "西安", "西安", "Xi’an", "시안"],
    rules: [
      {
        source: "xian",
        metroEvidence: "costume",
        metroScope: "ordinary",
        actor: "西安地铁",
        authority: "operator",
        topics: ["metro"],
        status: "limit",
        language: "zh",
        quote: "穿古装汉服是可以坐地铁的，穿cosplay服饰也可以。",
        summary: [
          "Staff allowed cosplay and warned about sharp accessories (2024 interview).",
          "工作人员表示可以穿角色服乘车，尖锐配饰须注意安全（2024 年采访）。",
          "係員は衣装での乗車を認め、尖った装飾品に注意を求めた（2024年取材）。",
          "Laut Interview von 2024 ist Cosplay erlaubt. Das Personal warnt vor spitzem Zubehör.",
          "2024년 인터뷰에서 직원은 코스프레 승차가 가능하며 뾰족한 장식은 주의해야 한다고 했다.",
        ],
      },
    ],
  },
  guangzhou: {
    center: [113.26, 23.13],
    names: ["Guangzhou", "广州", "広州", "Guangzhou", "광저우"],
    rules: [
      {
        source: "guangzhouCostume",
        actor: "广州地铁 · 南方都市报，2023",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "costume",
        metroScope: "ordinary",
        status: "limit",
        language: "zh",
        quote:
          "像Cosplay、Lolita等美化类二次元服装以及JK制服等也是可以进站乘车的。",
        summary: [
          "Guangzhou Metro said decorative cosplay outfits could board. It distinguished them from looks likely to alarm other riders, citing its passenger code in a 2023 Halloween clarification.",
          "广州地铁在 2023 年万圣节前解释乘客守则时，明确表示美化类 Cosplay 服装可以进站乘车，并区分了容易引起其他乘客恐慌的装扮。",
          "広州地下鉄は2023年のハロウィーン前に乗車規則を説明し、装飾的なコスプレ衣装での乗車を認めた。他の乗客を怖がらせる装いは別に扱う。",
          "Die Metro Guangzhou erklärte 2023 vor Halloween ihre Fahrgastregeln. Dekorative Cosplay-Kleidung ist zulässig. Erscheinungsbilder, die andere in Angst versetzen können, werden gesondert behandelt.",
          "광저우 지하철은 2023년 핼러윈을 앞두고 승객 규정을 설명하며 꾸미기 위한 코스프레 복장의 탑승을 허용했다. 다른 승객에게 공포를 일으킬 차림은 구분했다.",
        ],
      },
      {
        source: "guangzhou",
        metroEvidence: "attire",
        actor: "广州市交通运输局",
        authority: "operator",
        topics: ["metro"],
        status: "limit",
        language: "zh",
        quote: "佩戴面具和带有容易引起他人不适、造成恐慌的妆容、装扮",
        summary: [
          "Article 13(9) restricts masks and looks likely to cause discomfort or alarm.",
          "乘客守则第十三条第九项限制面具及易引起他人不适、恐慌的妆扮。",
          "乗車規則第13条第9号は仮面や不快感・不安を招く装いを制限。",
          "Art. 13 Nr. 9 beschränkt Masken und Aufmachungen, die Unbehagen oder Angst auslösen können.",
          "승객 수칙 제13조 9항은 가면 및 불편·공포를 일으킬 수 있는 분장을 제한한다.",
        ],
      },
    ],
  },
  shenzhen: {
    center: [114.06, 22.54],
    names: ["Shenzhen", "深圳", "深圳", "Shenzhen", "선전"],
    rules: [
      {
        source: "shenzhenCostume",
        actor: "深圳地鐵客服 · 香港01 引瀟湘晨報，2024",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "costume",
        metroScope: "ordinary",
        status: "limit",
        language: "zh-Hant",
        quote:
          "cosplay的乘客倡導卸妝出行，相關物品可以放入背包安檢後進站乘車。",
        summary: [
          "In a 2024 case, customer service said staff could refuse what it called unusual attire. It encouraged cosplayers to remove makeup and put accessories in a bag for screening. The account is a reported reply.",
          "据 2024 年个案报道，客服表示被认定为「奇装异服」的乘客不能进站，并倡导 Coser 卸妆、将物品收进背包安检后乘车。「倡导」是客服对卸妆的措辞。",
          "2024年の個別事例を伝えた報道によると、窓口は「奇抜な服装」と判断されると入場できないと回答し、メイクを落とし小物をかばんに入れて検査を受けるよう勧めた。",
          "Laut einem Bericht von 2024 erklärte der Kundendienst zu einem Einzelfall, auffällige Kleidung könne zur Zurückweisung führen. Er empfahl, Schminke abzunehmen und Zubehör für die Kontrolle einzupacken.",
          "2024년 사례 보도에서 고객센터는 특이한 복장으로 판단하면 입장이 거부될 수 있다고 답했다. 분장을 지우고 소품을 가방에 넣어 보안 검색을 받도록 권했다.",
        ],
      },
      {
        source: "shenzhenAttire",
        actor: "深圳地铁 · 极目新闻采访，2023",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "attire",
        language: "zh",
        quote:
          "正常万圣节化妆和穿万圣节衣服是可以进站的，但具体执行需要视情况而定。",
        summary: [
          "In a 2023 interview, staff said ordinary Halloween dress and makeup could enter, subject to the circumstances. The reply concerned Halloween.",
          "2023 年客服受访时说，一般万圣节妆容、服装可以进站，具体看现场情况。这次答复针对万圣节。",
          "2023年の取材で、通常のハロウィーン衣装・メイクは状況に応じて入場できると回答。ハロウィーンについての案内。",
          "2023 erklärte der Kundendienst, übliche Halloween-Kostüme und Schminke seien je nach Situation beim Einlass möglich. Die Auskunft bezog sich auf Halloween.",
          "2023년 고객센터는 일반적인 핼러윈 분장과 복장은 현장 상황에 따라 입장이 가능하다고 답했다. 핼러윈에 관한 답변이다.",
        ],
      },
      {
        source: "shenzhen",
        actor: "深圳地铁 · 港铁（深圳）",
        authority: "operator",
        topics: ["photo"],
        status: "limit",
        language: "zh",
        quote: "在车站公共区域拍摄需主动向车站工作人员咨询",
        summary: [
          "Shenzhen Metro asks photographers to consult station staff. MTR Shenzhen asks for notification when using professional equipment.",
          "深圳地铁要求在站内公共区域拍摄前咨询工作人员；港铁深圳要求使用专业设备者向站控室报备。",
          "深圳地鉄は駅の公共エリアでの撮影前に係員への相談を、港鉄深圳は業務用機材を使う場合に駅への届出を求める。",
          "Shenzhen Metro bittet vor Aufnahmen im Bahnhof um Rücksprache. Bei MTR Shenzhen ist professionelle Ausrüstung der Stationsleitung zu melden.",
          "선전 지하철은 역 공용 구역 촬영 전 직원에게 문의하도록 하고, MTR 선전은 전문 장비 이용 시 사전 신고를 요구한다.",
        ],
      },
    ],
  },
  hangzhou: {
    center: [120.16, 30.27],
    names: ["Hangzhou", "杭州", "杭州", "Hangzhou", "항저우"],
    metroReview: {
      language: "zh",
      terms: "杭州地铁 · 穿 cosplay 服装 · 乘坐地铁 · 动漫节",
      source: "hangzhouFestivalRide",
    },
    rules: [
      {
        source: "hangzhouFestivalRide",
        actor: "杭州地铁集团 · 浙江在线，2018",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "archive",
        metroScope: "occasion",
        status: "limit",
        language: "zh",
        quote: "身穿cosplay服装是可以乘坐地铁的，但是不能在地铁内进行商业拍摄",
        summary: [
          "For the 2018 animation festival, Zhejiang Online’s report on Hangzhou Metro expressly allowed costumed travel. It excluded certain sharp props and props whose three dimensions totalled over 1.8 m.",
          "据浙江在线对杭州地铁集团的报道，2018 年动漫节期间可穿角色服乘车；符合管制刀具标准的锐器和长宽高合计超过 1.8 米的道具不能带上车。",
          "2018年の動漫節では衣装での地下鉄利用が認められたと浙江在線が報じた。規制対象の刃物や三辺の合計が1.8 mを超える小道具は持ち込めなかった。",
          "Für das Animationsfestival 2018 berichtete Zhejiang Online über die Auskunft der Metro, dass Kostüme im Zug zulässig waren. Bestimmte scharfe sowie in der Summe der drei Maße über 1,8 m große Requisiten waren ausgeschlossen.",
          "저장온라인은 2018년 애니메이션 축제 때 코스프레 차림으로 지하철을 탈 수 있었다고 보도했다. 규제 대상 흉기나 세 변의 합이 1.8m를 넘는 소품은 반입할 수 없었다.",
        ],
      },
      {
        source: "hangzhouGeneral",
        actor: "杭州市交通运输局",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "zh",
        quote: "禁止携带充气气球等影响地铁运营秩序和安全的物品",
        summary: [
          "The municipal code bars items such as inflated balloons that affect safe operation. It gives no cosplay-specific instruction in this clause.",
          "市级乘车规则禁止携带影响运营秩序和安全的充气气球等物品。这一条没有专门规定角色服。",
          "市の乗車規則は膨らませた風船など運行の安全・秩序に影響する物品を禁止。この条文に衣装の指定はない。",
          "Die städtische Regel untersagt etwa aufgeblasene Ballons, wenn sie den Betrieb beeinträchtigen. Die Klausel enthält keine Kostümvorgabe.",
          "시 승차 규정은 운행 질서와 안전에 영향을 주는 공기 주입 풍선 등의 반입을 금지한다. 이 조항에는 코스프레 복장 규정이 없다.",
        ],
      },
      {
        source: "hangzhouArchive",
        actor: "杭州地铁 · 钱江晚报，2015",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "archive",
        language: "zh",
        quote:
          "不过如果穿着和携带可能会影响其他乘客，涉及到乘车安全等，站务人员也将劝阻进站。",
        summary: [
          "For the 2015 festival, Qianjiang Evening News reported case-by-case screening of cosplayers. This describes that edition only.",
          "《钱江晚报》报道，2015 年动漫节期间地铁对穿角色服进站酌情处理，影响安全可能被劝阻。此记录限当届。",
          "2015年の動漫節期間、衣装での入場は個別判断と報道された。当時の開催回に限る記録。",
          "Für das Festival 2015 berichtete die Qianjiang Evening News von Einzelfallentscheidungen beim Einlass in Kostüm. Der Bericht gilt für diese Ausgabe.",
          "2015년 축제 기간에는 코스프레 복장 입장을 개별적으로 판단했다고 현지 신문이 보도했다. 당시 행사에 한정된 기록이다.",
        ],
      },
      {
        source: "hangzhou",
        actor: "中国国际动漫节",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "zh",
        quote: "所有特殊着装人员须走服装审核通道经预审核后方可入场",
        summary: [
          "The 2026 festival required a costume check before entry.",
          "2026 年动漫节要求特殊着装者经专门通道审核后入场。",
          "2026年の動漫節では特別な衣装の入場者に専用レーンでの審査を義務付けた。",
          "Das Festival verlangte 2026 vor dem Einlass eine Kostümkontrolle auf einer eigenen Spur.",
          "2026년 애니메이션 축제에서는 특수 복장 방문객이 전용 통로에서 심사를 받아야 했다.",
        ],
      },
    ],
  },
  beijing: {
    center: [116.41, 39.9],
    names: ["Beijing", "北京", "北京", "Peking", "베이징"],
    rules: [
      {
        source: "beijingAttire",
        actor: "北京地铁 · 极目新闻采访，2023",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "attire",
        language: "zh",
        quote: "具体能否进站，则以安检员现场判定为准。",
        summary: [
          "Asked about frightening Halloween makeup in 2023, staff said a look that draws a crowd and compromises safety can be refused at screening.",
          "2023 年客服就万圣节惊悚妆容答复，夸张妆容若引发围观、影响安全，安检员可当场拒绝入站。",
          "2023年の取材では、ハロウィーンの怖いメイクが人だかりを招き安全に影響する場合は、保安検査で入場を断ることがあると回答。",
          "Zur Halloween-Schminke erklärte der Kundendienst 2023, dass die Kontrolle bei Menschenansammlungen und Sicherheitsrisiken den Zutritt verweigern kann.",
          "2023년 고객센터는 공포스러운 핼러윈 분장이 인파를 모아 안전에 영향을 준다면 현장 보안요원이 입장을 거부할 수 있다고 답했다.",
        ],
      },
      {
        source: "beijing",
        actor: "北京环球度假区",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "zh",
        quote:
          "北京环球度假区不允许游客穿着可能被误以为是工作人员或演职人员的服装。",
        summary: [
          "Universal Beijing Resort bars outfits that could be mistaken for staff or performer uniforms.",
          "北京环球度假区禁止游客穿可能被误认为工作人员或演职人员的服装入园。",
          "北京ユニバーサル・リゾートはスタッフや出演者と見間違われる服装を禁止。",
          "Universal Beijing Resort untersagt Kleidung, die mit der von Personal oder Darstellenden verwechselt werden kann.",
          "베이징 유니버설 리조트는 직원이나 공연자로 오인될 수 있는 복장을 금지한다.",
        ],
      },
    ],
  },
  "hong-kong": {
    center: [114.17, 22.32],
    names: ["Hong Kong", "香港", "香港", "Hongkong", "홍콩"],
    metroReview: {
      language: "zh-Hant",
      terms: "港鐵 · 穿角色服 · 乘搭港鐵 · 裝扮 · 動漫節",
      source: "hongKongGeneral",
      extra: [
        "港鐵 · 香港鐵路附例",
        "https://www.mtr.com.hk/ch/customer/main/mtr_by_laws.html",
        "general",
      ],
    },
    rules: [
      {
        source: "hongKongGeneral",
        actor: "港鐵 MTR",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "zh-Hant",
        quote: "小心看管隨身物品，特別是體積較大或有尖角的物品",
        summary: [
          "MTR asks passengers to keep close control of belongings, especially large items and objects with sharp corners.",
          "港铁要求乘客看管随身物品，特别注意体积较大或有尖角的物件。",
          "港鉄は大型の荷物や角の尖った物を特に注意して管理するよう呼びかけている。",
          "Die MTR bittet Fahrgäste, besonders auf große Gegenstände und solche mit scharfen Ecken zu achten.",
          "MTR은 특히 크거나 모서리가 날카로운 소지품을 주의 깊게 관리하도록 안내한다.",
        ],
      },
      {
        source: "hongkong",
        actor: "ACGHK",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "zh-Hant",
        quote:
          "進場時需出示Cosplay角色原圖（官方圖片）及Cosplay服飾（或已完成裝扮）",
        summary: [
          "For the 2025 cosplay pass, show an official character image and present or wear the outfit.",
          "持 2025 年 Cosplay 票进场时须出示官方角色图，并出示服装或已穿好的装扮。",
          "2025年のコスプレ券では公式キャラ画像と衣装（着用可）を提示。",
          "Für den Cosplay-Pass 2025 mussten ein offizielles Charakterbild und das Kostüm vorgezeigt werden. Es durfte bereits getragen werden.",
          "2025년 코스프레 패스 입장 시 공식 캐릭터 이미지와 의상을 제시해야 하며 의상은 입고 와도 된다.",
        ],
      },
    ],
  },
  tokyo: {
    center: [139.69, 35.69],
    names: ["Tokyo", "东京", "東京", "Tokio", "도쿄"],
    metroReview: {
      language: "ja",
      terms: "東京メトロ・都営地下鉄 · コスプレのまま乗車 · 仮装 · 回答",
      source: "tokyoGeneral",
      extra: [
        "東京メトロからのお願い",
        "https://www.tokyometro.jp/safety/attention/index.html",
        "general",
      ],
    },
    rules: [
      {
        source: "tokyoGeneral",
        actor: "東京メトロ",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "ja",
        quote: "他の旅客に危害を及ぼすおそれがあるもの。",
        summary: [
          "Tokyo Metro excludes items that may harm other passengers under its hand-luggage rules.",
          "东京 Metro 的手提物品条款禁止携带可能危害其他乘客的物品上车。",
          "東京メトロの手回り品規定は、他の旅客に危害を及ぼすおそれのある物の車内持ち込みを禁じている。",
          "Tokyo Metro schließt Gegenstände aus, die anderen Fahrgästen schaden könnten.",
          "도쿄메트로는 다른 승객에게 위해를 줄 수 있는 물품의 차내 반입을 금지한다.",
        ],
      },
      {
        source: "comic",
        actor: "Comic Market 108",
        authority: "event",
        topics: ["entry"],
        status: "bar",
        language: "en",
        quote: "You may be denied entry if you arrive in cosplay.",
        summary: [
          "Comic Market 108 bars arrival and departure in costume. Change in its designated rooms.",
          "Comic Market 108 禁止穿角色服到场或离场，要求参加者使用指定更衣室。",
          "コミックマーケット108は衣装での来退場を禁止し、指定更衣室での着替えを求める。",
          "Beim Comic Market 108 sind Ankunft und Verlassen des Geländes im Kostüm untersagt. Umkleiden vor Ort sind vorgeschrieben.",
          "코믹마켓 108은 코스프레 차림으로 입장·퇴장하는 것을 금지하며 지정 탈의실을 이용하도록 한다.",
        ],
      },
      {
        source: "comic",
        actor: "Comic Market 108",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote:
          "You must get individual permission from each cosplayer before taking any photos.",
        summary: [
          "Comic Market requires each cosplayer’s permission before shooting.",
          "Comic Market 要求拍摄前逐一取得被摄者同意。",
          "コミケットでは撮影前に一人ずつ同意を得る。",
          "Der Comic Market verlangt vor dem Fotografieren die Zustimmung jeder abgebildeten Person.",
          "코믹마켓은 촬영 전 피사체 한 사람씩 동의를 받도록 한다.",
        ],
      },
      {
        source: "metro",
        actor: "東京メトロ",
        authority: "operator",
        topics: ["photo"],
        status: "limit",
        language: "ja",
        quote: "周囲のお客様や従業員を無断で撮影する行為はおやめください。",
        summary: [
          "Tokyo Metro asks riders to obtain permission before photographing passengers or staff.",
          "东京 Metro 要求勿擅自拍摄周围的乘客或工作人员。",
          "東京メトロは周囲の乗客や従業員の無断撮影を控えるよう求める。",
          "Tokyo Metro bittet darum, Fahrgäste und Beschäftigte nur mit ihrer Zustimmung zu fotografieren.",
          "도쿄메트로는 주변 승객이나 직원을 무단 촬영하지 말라고 안내한다.",
        ],
      },
    ],
  },
  nagoya: {
    center: [136.91, 35.18],
    names: ["Nagoya", "名古屋", "名古屋", "Nagoya", "나고야"],
    rules: [
      {
        source: "city",
        metroEvidence: "costume",
        metroScope: "ordinary",
        actor: "名古屋市",
        authority: "operator",
        topics: ["metro", "transit"],
        status: "limit",
        language: "ja",
        quote:
          "市営地下鉄および市営バスにおいては、一般の乗客の皆さまのご迷惑とならない範囲でのご乗車をお願いしております。",
        summary: [
          "Municipal subway and buses: avoid disturbing others. Staff may restrict travel when crowded or unsafe.",
          "市营地铁和公交要求顾及其他乘客；拥挤或可能影响安全、舒适时，可能会请乘客暂缓乘车。",
          "市営地下鉄・バスでは周囲に配慮すること。混雑時などは利用を控えるよう求められる場合がある。",
          "In städtischen U-Bahnen und Bussen Rücksicht nehmen. Bei Gedränge oder Sicherheitsproblemen kann die Fahrt eingeschränkt werden.",
          "시영 지하철·버스에서는 다른 승객을 배려해야 한다. 혼잡하거나 안전에 지장이 있으면 이용 자제를 요청할 수 있다.",
        ],
      },
      {
        source: "meicos",
        actor: "Meicos",
        authority: "event",
        topics: ["metro", "transit"],
        status: "guide",
        language: "ja",
        quote:
          "上着を羽織る、道具にはカバーをかけるなど、一般のお客様への十分なご配慮をお願いいたします。",
        summary: [
          "Meicos asks participants to wear a jacket, cover props and follow station staff’s instructions.",
          "Meicos 请参加者搭乘公共交通时披上外套、遮盖道具，并听从站务人员指示。",
          "メイコスは公共交通で上着を羽織り、道具を覆い、駅係員の指示に従うよう案内。",
          "Meicos bittet bei der Anreise um eine Jacke, verhüllte Requisiten und Rücksicht auf Anweisungen des Personals.",
          "메이코스는 대중교통 이용 시 겉옷을 걸치고 소품을 덮으며 역무원의 안내를 따르도록 요청한다.",
        ],
      },
      {
        source: "park",
        actor: "acosta! · 鶴舞公園",
        authority: "event",
        topics: ["metro", "transit"],
        status: "bar",
        language: "ja",
        quote:
          "コスプレのまま乗り合いの公共交通機関（電車・バスなど）を利用することは禁止です。",
        summary: [
          "acosta! Tsuruma Park bars its participants from shared trains and buses in costume.",
          "acosta! 鹤舞公园场禁止参加者穿角色服搭乘公共电车或公交车。",
          "acosta! 鶴舞公園は参加者のコスプレ姿での電車・バスの利用を禁止。",
          "acosta! im Tsuruma-Park untersagt Teilnehmenden die Anreise im Kostüm in öffentlichen Bahnen und Bussen.",
          "쓰루마 공원 acosta!는 참가자가 코스프레 차림으로 대중 전철·버스를 이용하는 것을 금지한다.",
        ],
      },
      {
        source: "park",
        actor: "acosta! · 鶴舞公園",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "ja",
        quote: "お互いに合意の上での撮影のみ可能です。",
        summary: [
          "acosta! Tsuruma Park requires mutual consent for photography.",
          "acosta! 鹤舞公园场只允许在双方同意后拍摄。",
          "acosta! 鶴舞公園は相互の同意がある撮影のみ認める。",
          "acosta! im Tsuruma-Park erlaubt Fotos nur im gegenseitigen Einverständnis.",
          "쓰루마 공원 acosta!에서는 상호 동의하에 촬영할 수 있다.",
        ],
      },
    ],
  },
  toyako: {
    center: [140.76, 42.55],
    names: ["Tōyako", "洞爷湖町", "洞爺湖町", "Tōyako", "도야코정"],
    rules: [
      {
        source: "toyakoNetwork",
        actor: "洞爺湖温泉観光協会",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "ja",
        quote: "洞爺駅からは道南バスまたはタクシーをご利用ください。",
        summary: [
          "The festival district is reached from JR Tōya Station by bus or taxi. There is no local metro service.",
          "到温泉街需从 JR 洞爷站换乘公交或出租车，当地没有地铁。",
          "温泉街へはJR洞爺駅からバスまたはタクシーで向かう。町内に地下鉄はない。",
          "Zum Thermalviertel fährt man vom JR-Bahnhof Tōya per Bus oder Taxi. Eine örtliche U-Bahn gibt es nicht.",
          "온천가에는 JR 도야역에서 버스나 택시로 이동한다. 현지 지하철은 없다.",
        ],
      },
      {
        source: "toyako",
        actor: "TOYAKO マンガ・アニメフェスタ",
        authority: "event",
        topics: ["space"],
        status: "allow",
        language: "ja",
        quote: "コスプレのまま洞爺湖温泉街での撮影や、飲食店で食事が出来ます",
        summary: [
          "The festival allows costumed dining and photography in participating areas of the hot-spring district.",
          "祭典允许在温泉街指定范围内穿角色服拍照、在餐饮店用餐。",
          "祭りの対象エリアでは衣装のまま温泉街で撮影し、飲食店で食事ができる。",
          "Das Festival erlaubt im ausgewiesenen Thermalviertel Fotos und Restaurantbesuche im Kostüm.",
          "축제 지정 온천 거리에서는 코스프레 차림으로 촬영과 식당 이용이 가능하다.",
        ],
      },
      {
        source: "toyako",
        actor: "TOYAKO マンガ・アニメフェスタ",
        authority: "event",
        topics: ["publish"],
        status: "limit",
        language: "ja",
        quote:
          "インターネット等で写真を公開する場合には、被写体の方に十分な説明して許可を得てください",
        summary: [
          "Explain the planned online publication and get the subject’s permission.",
          "要在网上发布照片，须向被摄者说明并征得本人许可。",
          "ネット公開前に被写体へ十分に説明し許可を得る。",
          "Vor der Online-Veröffentlichung die abgebildete Person informieren und ihre Erlaubnis einholen.",
          "온라인 게시 계획을 피사체에게 충분히 설명하고 허락을 받아야 한다.",
        ],
      },
      {
        source: "toyako",
        actor: "TOYAKO マンガ・アニメフェスタ",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "ja",
        quote:
          "写真撮影をする際は、ご本人の許可を得てから撮るようお願いいたします",
        summary: [
          "The festival asks for the subject’s permission before taking a photo.",
          "祭典要求拍照前取得被摄者本人许可。",
          "撮影は本人の許可を得てから行う。",
          "Das Festival bittet vor dem Fotografieren um die Zustimmung der Person.",
          "축제 측은 촬영 전 당사자의 허락을 받도록 한다.",
        ],
      },
    ],
  },
  izumisano: {
    center: [135.33, 34.41],
    names: ["Izumisano", "泉佐野", "泉佐野", "Izumisano", "이즈미사노"],
    rules: [
      {
        source: "izumisanoNetwork",
        actor: "泉佐野市",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "ja",
        quote:
          "本市には、JR阪和線、JR関西空港線、南海電鉄空港線、南海電鉄南海本線の4路線が乗り入れ",
        summary: [
          "The city lists four JR and Nankai railway lines. The event’s instruction for public trains and buses applies to its attendees’ journey.",
          "市方列出的四条铁路由 JR 和南海电铁运营，当地没有地铁。活动方另对参加者往返时搭乘电车和公交作出要求。",
          "市内の鉄道はJR・南海の4路線で、地下鉄はない。イベントは参加者の往復の電車・バス利用を別に定める。",
          "Die Stadt führt vier JR- und Nankai-Bahnlinien auf. Die Anreisevorgabe des Veranstalters für Bahn und Bus gilt für seine Gäste.",
          "시내에는 JR과 난카이의 4개 철도 노선이 있으며 지하철은 없다. 행사 측의 전철·버스 지침은 참가자의 왕복에 적용된다.",
        ],
      },
      {
        source: "osaka",
        actor: "Osaka Night Gateway",
        authority: "event",
        topics: ["metro", "transit"],
        status: "bar",
        language: "ja",
        quote:
          "コスプレのまま公共交通機関（電車・バス等）を使用しないでください。（退場時も同様）",
        summary: [
          "Osaka Night Gateway asks attendees to avoid public trains and buses in costume in both directions.",
          "Osaka Night Gateway 要求参加者往返活动时勿穿角色服乘电车或公交。",
          "OSAKA NIGHT GATEWAYは来場・退場とも、衣装で電車やバスを利用しないよう求める。",
          "Osaka Night Gateway untersagt Gästen die Hin- und Rückfahrt im Kostüm mit öffentlichen Bahnen oder Bussen.",
          "오사카 나이트 게이트웨이는 참가자에게 행사 왕복 시 코스프레 차림으로 전철·버스를 타지 말라고 안내한다.",
        ],
      },
      {
        source: "osaka",
        actor: "Osaka Night Gateway",
        authority: "event",
        topics: ["publish"],
        status: "limit",
        language: "ja",
        quote:
          "HP、SNSへの写真掲載・雑誌への投稿などは、必ず被写体の方の許可を得てください。",
        summary: [
          "The organizer requires the subject’s permission for websites, social media or magazines.",
          "主办方要求在网站、社交平台或杂志发布照片前先得到被摄者许可。",
          "ウェブ・SNS・雑誌への写真掲載には被写体の許可が必要。",
          "Für Fotos auf Websites, in sozialen Medien oder in Zeitschriften verlangt der Veranstalter die Zustimmung der abgebildeten Person.",
          "주최 측은 웹사이트·SNS·잡지에 사진을 올리려면 피사체의 허락을 받도록 한다.",
        ],
      },
    ],
  },
  fukuoka: {
    center: [130.4, 33.59],
    names: ["Fukuoka", "福冈", "福岡", "Fukuoka", "후쿠오카"],
    metroReview: {
      language: "ja",
      terms: "福岡市地下鉄 · コスプレ衣装で乗車 · 仮装 · 乗車を断られる",
      source: "fukuokaDress",
    },
    rules: [
      {
        source: "fukuokaDress",
        actor: "福岡市地下鉄",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "attire",
        status: "guide",
        language: "ja",
        quote: "著しく奇異又は不潔な服装をしている方",
        summary: [
          "The municipal subway FAQ lists markedly unusual or unclean dress among circumstances where staff may refuse carriage if other passengers are inconvenienced. It gives no cosplay example.",
          "福冈市地下铁的问答列举了「显著奇异或不洁的服装」，说明妨碍其他乘客时可拒载。该答复未说明角色服是否属于此类。",
          "市地下鉄のFAQは、他の乗客の迷惑となる場合に乗車を断る例として著しく奇異または不潔な服装を挙げる。コスプレの扱いは明示していない。",
          "Die FAQ nennt auffällig ungewöhnliche oder schmutzige Kleidung als Beispiel für eine mögliche Zurückweisung, wenn andere Fahrgäste beeinträchtigt werden. Cosplay wird nicht eingeordnet.",
          "시 지하철 FAQ는 다른 승객에게 폐를 끼치면 탑승을 거절할 수 있는 예로 현저히 기이하거나 불결한 복장을 든다. 코스프레 복장에 대한 판단은 제시하지 않는다.",
        ],
      },
      {
        source: "fukuokaGeneral",
        actor: "福岡市地下鉄",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "ja",
        quote:
          "混雑時には、手荷物の持ち方について、周りの方へのご配慮をお願いします。",
        summary: [
          "The subway asks riders to carry bags considerately when trains are crowded and bars dangerous items in stations and trains.",
          "福冈市地下铁请乘客在拥挤时留意拿行李的方式，并禁止携带危险物进入车站和列车。",
          "福岡市地下鉄は、混雑時の手荷物の持ち方に配慮するよう呼びかけ、駅と車内への危険物の持ち込みを禁止している。",
          "Die U-Bahn bittet bei Gedränge um Rücksicht mit Gepäck. Gefährliche Gegenstände sind in Stationen und Zügen untersagt.",
          "후쿠오카시 지하철은 혼잡할 때 소지품을 드는 방식에 유의하도록 하고, 역과 열차 내 위험물 반입을 금지한다.",
        ],
      },
      {
        source: "hakata",
        actor: "Cosplay City Hakata 2025",
        authority: "event",
        topics: ["entry"],
        status: "bar",
        language: "ja",
        quote: "コスプレをしたままの来場及び退場。",
        summary: [
          "Cosplay City Hakata 2025 barred arrival and departure in costume.",
          "Cosplay City Hakata 2025 禁止穿角色服到场或离场。",
          "コスプレシティ博多2025はコスプレでの来退場を禁止。",
          "Bei Cosplay City Hakata 2025 waren Ankunft und Verlassen des Geländes im Kostüm untersagt.",
          "코스프레 시티 하카타 2025는 코스프레 차림의 행사장 입장·퇴장을 금지했다.",
        ],
      },
    ],
  },
  chigasaki: {
    center: [139.4, 35.33],
    names: ["Chigasaki", "茅崎", "茅ヶ崎", "Chigasaki", "치가사키"],
    rules: [
      {
        source: "chigasakiNetwork",
        actor: "茅ヶ崎市",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "ja",
        quote: "鉄道は、ＪＲ東日本が運営する２路線（東海道本線、相模線）があり",
        summary: [
          "The city lists two JR East railway lines, the Tōkaidō and Sagami lines. Neither is a municipal metro.",
          "市方列出 JR 东日本的东海道本线与相模线两条铁路，当地没有地铁。",
          "市内の鉄道はJR東日本の東海道本線と相模線。地下鉄の路線はない。",
          "Die Stadt nennt die JR-Linien Tōkaidō und Sagami. Eine U-Bahn gibt es hier nicht.",
          "시가 안내하는 철도는 JR동일본의 도카이도 본선과 사가미선이며 별도의 지하철은 없다.",
        ],
      },
      {
        source: "jr",
        actor: "JR東日本",
        authority: "event",
        topics: ["photo"],
        status: "allow",
        language: "ja",
        quote: "入換車両で車両留置施設へ移動中に車内で撮影いただけるほか",
        summary: [
          "JR East allowed participants on a booked rail-yard tour to take photos aboard its shunting train.",
          "JR 东日本允许已预约车辆基地专场的参加者，在调车列车移动时于车内拍照。",
          "JR東日本は車両基地イベントの予約参加者に、移動中の入換車両内での撮影を認めた。",
          "JR East gestattete bei einer gebuchten Veranstaltung im Bahnbetriebshof Fotos im fahrenden Rangierzug.",
          "JR동일본은 차량기지 행사 예약 참가자에게 이동 중인 입환 열차 안에서 촬영을 허용했다.",
        ],
      },
    ],
  },
  "san-diego": {
    center: [-117.16, 32.72],
    names: ["San Diego", "圣迭戈", "サンディエゴ", "San Diego", "샌디에이고"],
    rules: [
      {
        source: "sanDiegoNetwork",
        actor: "San Diego Metropolitan Transit System",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "en",
        quote:
          "Trolley light rail service that connects San Diego’s downtown with East County",
        summary: [
          "MTS classifies the Trolley as light rail. Its Comic-Con costume guidance is under the bus and light-rail activity.",
          "MTS 将 Trolley 归为轻轨。运营方关于漫展服装的说明在「穿角色服坐公交或轻轨」项下。",
          "MTSはトロリーをライトレールに分類。コミコンの衣装に関する案内はバス・ライトレールの項目に掲載。",
          "MTS führt den Trolley als Stadtbahn. Die Comic-Con-Kostümhinweise stehen unter Bus und Stadtbahn.",
          "MTS는 트롤리를 경전철로 분류한다. 코믹콘 복장 지침은 버스·경전철 항목에서 볼 수 있다.",
        ],
      },
      {
        source: "sanDiego",
        actor: "San Diego MTS",
        authority: "operator",
        topics: ["transit"],
        status: "limit",
        language: "en",
        quote:
          "No weapons – real or simulated – are allowed on board MTS buses or Trolleys.",
        summary: [
          "MTS welcomes costumed Comic-Con riders on its Trolley and buses. Weapon props are barred.",
          "MTS 欢迎漫展乘客穿角色服搭乘轻轨和公交，禁止携带仿真武器道具。",
          "MTSはコミコン客の衣装でのトロリー・バス乗車を歓迎。模造武器は持ち込み禁止。",
          "MTS begrüßt kostümierte Comic-Con-Gäste in Stadtbahn und Bus. Waffenattrappen sind verboten.",
          "MTS는 코믹콘 승객의 경전철·버스 코스프레 승차를 환영하며 모형 무기 반입은 금지한다.",
        ],
      },
    ],
  },
  villepinte: {
    center: [2.54, 48.96],
    names: ["Villepinte", "维勒班特", "ヴィルパント", "Villepinte", "빌팽트"],
    venue: "https://paris.japan-expo.com/fr/acces",
    rules: [
      {
        source: "villepinteNetwork",
        actor: "Société des grands projets",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "fr",
        quote: "De Bourget Aéroport à Parc des Expositions en 2029.",
        summary: [
          "The exhibition centre is served by RER B. The project schedules metro line 17 to reach it in 2029.",
          "展览中心目前由 RER B 区域铁路服务。按工程时间表，地铁 17 号线预计 2029 年才通到展览中心。",
          "展示会場には現在RER B線が乗り入れる。地下鉄17号線の会場駅への延伸は計画上2029年。",
          "Das Messegelände wird vom RER B bedient. Laut Projektplan soll die Métro-Linie 17 den Standort 2029 erreichen.",
          "전시장은 현재 광역철도 RER B가 운행한다. 계획상 지하철 17호선이 전시장에 오는 시기는 2029년이다.",
        ],
      },
      {
        source: "paris",
        actor: "Japan Expo",
        authority: "event",
        topics: ["entry"],
        status: "guide",
        language: "en",
        quote:
          "changing rooms are available for them to put on their costumes and then leave their belongings at the checkroom before going through security.",
        summary: [
          "Japan Expo offers changing rooms before security for visitors with oversized costume bags.",
          "Japan Expo 为携带超大服装包的访客在安检前提供换装及寄存安排。",
          "Japan Expoは大型の衣装バッグを持つ来場者に保安検査前の更衣室と荷物預かりを案内。",
          "Japan Expo bietet Gästen mit übergroßen Kostümtaschen vor der Kontrolle Umkleiden und eine Gepäckabgabe an.",
          "재팬 엑스포는 대형 의상 가방 소지자에게 보안 검색 전 탈의실과 보관소를 제공한다.",
        ],
      },
    ],
  },
  london: {
    center: [-0.13, 51.51],
    names: ["London", "伦敦", "ロンドン", "London", "런던"],
    rules: [
      {
        source: "londonCostume",
        actor: "Transport for London · Community Team",
        authority: "operator",
        topics: ["metro"],
        status: "allow",
        metroEvidence: "costume",
        metroScope: "ordinary",
        language: "en",
        quote:
          "Avengers assemble on our network with your creative fancy dress costumes!",
        summary: [
          "TfL’s community blog encourages fancy dress on its network. This is travel advice, not a clause granting unconditional access.",
          "伦敦交通局的社区文章鼓励乘客穿创意角色服出行。这是出行建议，文章没有规定无条件准入。",
          "TfLの広報記事は衣装で交通網を利用する楽しみを紹介。運送約款ではなく利用者向けの記事。",
          "Der Community-Blog von TfL ermuntert zu Kostümen im Netz. Das ist ein redaktioneller Reisetipp; die Beförderungsbedingungen regelt der Beitrag nicht.",
          "TfL 커뮤니티 글은 교통망에서 창의적인 분장을 즐기라고 권한다. 이용자 안내 글이며 무조건적인 승차 권리를 규정하지는 않는다.",
        ],
      },
      {
        source: "london",
        actor: "London Anime & Gaming Con",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote:
          "Ask first before taking close-up photos of a specific person or group.",
        summary: [
          "The convention asks for permission before close-ups of individuals or groups.",
          "漫展要求在近距离拍摄特定个人或群体前征得同意。",
          "主催者は個人やグループをアップで撮る前に同意を求める。",
          "Die Convention bittet bei Nahaufnahmen von Einzelnen oder Gruppen um vorheriges Einverständnis.",
          "주최 측은 특정 개인이나 단체의 근접 촬영 전 동의를 구하도록 한다.",
        ],
      },
    ],
  },
  leipzig: {
    center: [12.37, 51.34],
    names: ["Leipzig", "莱比锡", "ライプツィヒ", "Leipzig", "라이프치히"],
    rules: [
      {
        source: "leipzigNetwork",
        actor: "Leipziger Verkehrsbetriebe",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "de",
        quote:
          "Netzpläne sowie Aushang- und Tabellenfahrpläne für unsere Straßenbahnen und Busse",
        summary: [
          "Leipzig’s local network uses trams and buses. The City-Tunnel carries S-Bahn trains. There is no separate U-Bahn service to assess.",
          "莱比锡本地运营方提供有轨电车和公交；市中心隧道运行的是 S-Bahn 市郊铁路。当地没有单独的 U-Bahn 地铁。",
          "市内交通はトラム・バスが中心。シティトンネルはSバーンが走り、独立のUバーンはない。",
          "Die LVB betreiben Straßenbahnen und Busse. Durch den City-Tunnel fährt die S-Bahn. Ein eigenes U-Bahn-Angebot gibt es hier nicht.",
          "시내 교통은 트램과 버스가 중심이며 시티터널에는 S반이 운행한다. 별도 U반 지하철은 없다.",
        ],
      },
      {
        source: "leipzigNetworkDetail",
        actor: "Leipzig Tourismus und Marketing",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "network",
        language: "de",
        quote:
          "Der City-Tunnel Leipzig ist das Herzstück des Mitteldeutschen S-Bahn-Netzes",
        summary: [
          "The City-Tunnel is part of the central German S-Bahn network.",
          "市中心隧道属于德国中部 S-Bahn 路网。",
          "シティトンネルは中部ドイツのSバーン網の一部。",
          "Der City-Tunnel gehört zur mitteldeutschen S-Bahn.",
          "시티터널은 독일 중부 S반 노선망의 일부다.",
        ],
      },
      {
        source: "leipzig",
        actor: "Leipziger Messe",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "de",
        quote: "unbedingt nach deren Erlaubnis gefragt werden",
        summary: [
          "Leipziger Messe asks photographers to explain the intended use and obtain consent before shooting.",
          "莱比锡展览公司要求拍摄前说明用途，并征得被摄者同意。",
          "ライプツィヒ見本市は撮影前に用途を説明し、本人に許可を求めるよう案内。",
          "Die Leipziger Messe bittet darum, den Zweck zu erklären und vor der Aufnahme die Person um Erlaubnis zu fragen.",
          "라이프치히 박람회는 촬영 전 용도를 설명하고 피사체의 동의를 구하도록 한다.",
        ],
      },
      {
        source: "leipzig",
        actor: "Leipziger Messe",
        authority: "event",
        topics: ["publish"],
        status: "limit",
        language: "de",
        quote:
          "Bei der Veröffentlichung der Aufnahmen muss die explizite Erlaubnis der Person eingeholt werden.",
        summary: [
          "Publishing a photo requires the subject’s explicit permission.",
          "公开发布照片须取得被摄者明确许可。",
          "写真の公開には本人の明示的な許可が必要。",
          "Für eine Veröffentlichung verlangt die Messe die ausdrückliche Erlaubnis der abgebildeten Person.",
          "사진을 공개하려면 피사체의 명시적인 허락이 필요하다.",
        ],
      },
    ],
  },
  goyang: {
    center: [126.83, 37.66],
    names: ["Goyang", "高阳", "高陽", "Goyang", "고양"],
    venue: "https://comicw.net/c/337",
    metroReview: {
      language: "ko",
      terms: "코레일 · 일산선 · 코스프레 복장 · 지하철 탑승",
      source: "goyangGeneral",
    },
    rules: [
      {
        source: "goyangGeneral",
        actor: "KORAIL · 일산선",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "ko",
        quote: "158cm를 초과하는 물품은 휴대하고 승차할 수 없습니다.",
        summary: [
          "On KORAIL’s Ilsan Line, the metropolitan rail terms ordinarily limit carried items to 32 kg and a total of 158 cm across three dimensions. Exceptions are listed separately.",
          "高阳一山线适用 KORAIL 广域铁路条款。一般携带物上限为 32 公斤、长宽高合计 158 厘米，另列例外。",
          "KORAIL一山線の広域鉄道規約では、一般の携帯品は32kg・三辺合計158cmまで。例外は別に定める。",
          "Auf der Ilsan-Linie begrenzen die KORAIL-Bedingungen normales Gepäck auf 32 kg und insgesamt 158 cm Kantenlänge. Ausnahmen sind gesondert geregelt.",
          "코레일 일산선의 광역철도 약관은 일반 휴대품을 중량 32kg, 세 변의 합 158cm까지로 제한하며 예외를 별도로 정한다.",
        ],
      },
      {
        source: "comicWorld",
        actor: "코믹월드",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "ko",
        quote:
          "코스어 촬영은 반드시 해당 코스어의 사전 동의를 받은 경우에만 가능합니다.",
        summary: [
          "Comic World requires the cosplayer’s prior consent and directs photographers to designated zones.",
          "Comic World 要求事先取得被摄者同意，并在指定区域拍摄。",
          "Comic Worldは本人の事前同意を求め、撮影を指定エリアに限定。",
          "Comic World verlangt vorherige Zustimmung und verweist auf ausgewiesene Fotozonen.",
          "코믹월드는 지정 구역에서 코스플레이어의 사전 동의를 받아 촬영하도록 한다.",
        ],
      },
    ],
  },
  singapore: {
    center: [103.82, 1.35],
    names: ["Singapore", "新加坡", "シンガポール", "Singapur", "싱가포르"],
    metroReview: {
      language: "en",
      terms: "SMRT · LTA · wearing cosplay on the MRT · costume props",
      source: "singaporeGeneral",
    },
    rules: [
      {
        source: "singaporeGeneral",
        actor: "Singapore · Rapid Transit Systems Regulations",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote:
          "causes a nuisance or inconvenience to other persons using the railway premises",
        summary: [
          "Regulation 7 covers luggage and articles that exceed posted limits or cause nuisance to other railway users.",
          "第 7 条限制超出车站公示限额，或给其他使用者造成妨碍的行李及物品。",
          "第7条は駅で掲示された制限を超える荷物や、ほかの利用者に迷惑をかける物品を制限。",
          "Vorschrift 7 beschränkt Gepäck und Gegenstände, die ausgehängte Grenzen überschreiten oder andere Reisende beeinträchtigen.",
          "제7조는 역에 게시된 제한을 넘거나 다른 이용자에게 불편을 주는 짐과 물품을 제한한다.",
        ],
      },
      {
        source: "singapore",
        actor: "Singapore Comic Con",
        authority: "event",
        topics: ["entry"],
        status: "limit",
        language: "en",
        quote:
          "If your costume has elements that hide your facial features, you may be asked to remove the feature at any time.",
        summary: [
          "SGCC staff may ask visitors to remove face coverings.",
          "SGCC 的工作人员可以要求访客取下遮挡面部的配饰。",
          "SGCCのスタッフは顔を隠す装具の取り外しを求める場合がある。",
          "Die SGCC kann Gäste auffordern, Gesichtsbedeckungen abzunehmen.",
          "SGCC 직원은 얼굴을 가리는 분장 소품을 벗도록 요청할 수 있다.",
        ],
      },
      {
        source: "singapore",
        actor: "Singapore Comic Con",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote: "ask for their permission",
        summary: [
          "SGCC asks visitors to obtain consent before shooting.",
          "SGCC 要求访客在拍摄前征得同意。",
          "SGCCは撮影前に同意を得るよう案内。",
          "Die SGCC bittet vor Aufnahmen um Zustimmung.",
          "SGCC는 촬영 전 동의를 구하도록 한다.",
        ],
      },
    ],
  },
  montreal: {
    center: [-73.57, 45.5],
    names: ["Montréal", "蒙特利尔", "モントリオール", "Montréal", "몬트리올"],
    metroReview: {
      language: "fr",
      terms: "STM · déguisement dans le métro · costume · arme factice",
      source: "montrealCostume",
    },
    rules: [
      {
        source: "montrealCostume",
        actor: "STM · Halloween 2026",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "archive",
        metroScope: "occasion",
        status: "limit",
        language: "fr",
        quote:
          "Si vous transportez une arme factice, elle doit être complètement recouverte.",
        summary: [
          "For Halloween 2026, STM welcomed riders in costume on its network and required imitation weapons to be completely covered.",
          "2026 年万圣节，STM 欢迎乘客穿装搭乘公共交通，并要求将仿制武器完全遮盖。",
          "2026年のハロウィーンに STM は仮装での利用を歓迎し、模造武器は完全に覆うよう求めた。",
          "Zu Halloween 2026 begrüßte die STM kostümierte Fahrgäste und verlangte, Waffenattrappen vollständig zu verhüllen.",
          "STM은 2026년 핼러윈에 분장한 승객을 환영하며 모형 무기를 완전히 가리도록 안내했다.",
        ],
      },
      {
        source: "montrealGeneral",
        actor: "Société de transport de Montréal (STM)",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "fr",
        quote:
          "gêner, de nuire ou d’entraver la libre circulation d’une ou des personnes",
        summary: [
          "STM prohibits conduct that obstructs the movement of other people.",
          "STM 禁止妨碍其他乘客自由通行的行为。",
          "STMはほかの人の自由な通行を妨げる行為を禁じている。",
          "Die STM untersagt Verhaltensweisen, die andere Menschen am freien Durchkommen hindern.",
          "STM은 다른 사람의 자유로운 통행을 방해하는 행동을 금지한다.",
        ],
      },
      {
        source: "montreal",
        actor: "Otakuthon 2026",
        authority: "event",
        topics: ["space"],
        status: "limit",
        language: "en",
        quote:
          "If a group causes traffic problems, staff members can ask you to move.",
        summary: [
          "Otakuthon meetups last up to an hour. Staff may move groups that block circulation.",
          "Otakuthon 的聚会场地最多使用一小时。阻碍通行时，工作人员可请团体移位。",
          "Otakuthonの交流会は最長1時間。通行を妨げるグループには移動を求める場合がある。",
          "Otakuthon begrenzt Treffen auf eine Stunde. Gruppen, die Wege blockieren, können gebeten werden, den Platz zu wechseln.",
          "오타쿠톤 모임은 최대 한 시간이며 통행에 방해가 되면 직원이 이동을 요청할 수 있다.",
        ],
      },
    ],
  },
  sydney: {
    center: [151.21, -33.87],
    names: ["Sydney", "悉尼", "シドニー", "Sydney", "시드니"],
    venue: "https://www.supanova.com.au/events/sydney-2026/ticket-info/",
    metroReview: {
      language: "en",
      terms: "Sydney Metro · travelling in costume · cosplay · Mardi Gras",
      source: "sydneyGeneral",
    },
    rules: [
      {
        source: "sydneyGeneral",
        actor: "Transport for NSW",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "en",
        quote:
          "If you have luggage, use the lifts to get to and from the platform.",
        summary: [
          "The metro safety guide directs passengers with luggage to use lifts to reach or leave the platform.",
          "地铁安全指南请携带行李的乘客使用升降机进出站台。",
          "地下鉄の安全案内は荷物のある乗客にホームとの往来ではエレベーターを使うよう求める。",
          "Der Sicherheitsleitfaden empfiehlt Reisenden mit Gepäck den Aufzug zum und vom Bahnsteig.",
          "지하철 안전 안내는 짐이 있는 승객에게 승강장 이동 시 엘리베이터를 이용하도록 한다.",
        ],
      },
      {
        source: "australia",
        actor: "Supanova",
        authority: "event",
        topics: ["photo"],
        status: "limit",
        language: "en",
        quote:
          "remember to always ask permission before you photograph any cosplayers.",
        summary: [
          "Supanova asks for prior consent and limits visitors to handheld, non-commercial photography.",
          "Supanova 要求拍前征得角色扮演者同意，访客限用手持设备作非商业拍摄。",
          "Supanovaは撮影前の同意を求め、一般来場者の撮影を手持ち機材による非商用に限定。",
          "Supanova bittet vor Fotos um Erlaubnis und gestattet Gästen nichtkommerzielle Aufnahmen mit Handgeräten.",
          "슈파노바는 촬영 전 동의를 구하고 방문객 촬영을 비상업적 휴대 장비 촬영으로 제한한다.",
        ],
      },
    ],
  },
  "sao-paulo": {
    center: [-46.63, -23.55],
    names: ["São Paulo", "圣保罗", "サンパウロ", "São Paulo", "상파울루"],
    metroReview: {
      language: "pt",
      terms: "Metrô de São Paulo · viajar fantasiado · fantasias · Carnaval",
      source: "saoPauloCarnival",
    },
    rules: [
      {
        source: "saoPauloCarnival",
        actor: "Secretaria dos Transportes Metropolitanos · Carnaval 2025",
        authority: "operator",
        topics: ["metro"],
        metroEvidence: "archive",
        metroScope: "occasion",
        status: "limit",
        language: "pt",
        quote:
          "É importante também que o tamanho das fantasias não comprometa a circulação dos demais passageiros.",
        summary: [
          "The state transport authority’s 2025 Carnival guidance for Metrô and other services asks riders to choose costumes that leave room for others to move.",
          "圣保罗州交通主管部门在 2025 年狂欢节的地铁等公共交通指引中提醒，服装大小不能妨碍其他乘客通行。",
          "州の交通当局は2025年のカーニバルに際し、地下鉄などの乗客に、ほかの乗客の通行を妨げる大きさの衣装を避けるよう求めた。",
          "Zum Karneval 2025 bat die Verkehrsbehörde des Bundesstaats die Fahrgäste der Metrô und weiterer Verkehrsmittel, mit der Größe ihrer Kostüme andere nicht zu behindern.",
          "주 교통 당국은 2025년 카니발 지하철 등 대중교통 안내에서 의상의 크기가 다른 승객의 통행을 방해하지 않도록 당부했다.",
        ],
      },
      {
        source: "saoPauloGeneral",
        actor: "Companhia do Metropolitano de São Paulo",
        authority: "operator",
        topics: ["metro"],
        status: "guide",
        metroEvidence: "general",
        language: "pt",
        quote: "Transportar volumes com dimensões superiores a 150x60x30cm",
        summary: [
          "The guide prohibits baggage over 150 × 60 × 30 cm and smaller items that cause disruption or pose a risk to other passengers.",
          "乘客指南禁止携带超过 150 × 60 × 30 厘米的物品；尺寸以内但会造成妨碍或危险的物品也受限。",
          "150 × 60 × 30cmを超える荷物は禁止。範囲内でもほかの乗客の迷惑や危険になる物は持ち込めない。",
          "Gepäck über 150 × 60 × 30 cm ist untersagt. Kleinere Gegenstände dürfen andere Fahrgäste weder behindern noch gefährden.",
          "150 × 60 × 30cm 초과 물품은 금지되며 이보다 작아도 다른 승객에게 불편이나 위험을 초래하면 제한된다.",
        ],
      },
      {
        source: "brazil",
        actor: "CCXP 2026",
        authority: "event",
        topics: ["entry"],
        status: "guide",
        language: "pt",
        quote:
          "uma estrutura completa de camarins e assistência para seu cosplay",
        summary: [
          "CCXP provides changing rooms and costume assistance at São Paulo Expo.",
          "CCXP 在 São Paulo Expo 提供更衣室和服装协助。",
          "CCXPはサンパウロ・エキスポで更衣室と衣装のサポートを提供。",
          "Die CCXP bietet auf der São Paulo Expo Umkleiden und Hilfe mit Kostümen an.",
          "CCXP는 상파울루 엑스포에 탈의실과 의상 지원을 마련한다.",
        ],
      },
    ],
  },
} as const satisfies Record<
  string,
  {
    center: readonly [number, number];
    names: PracticeText;
    venue?: string;
    metroReview?: MetroReview;
    rules: readonly PracticeRule[];
  }
>;

export const regionalPracticeCases = {
  chengdu: {
    city: "chengdu",
    scope: "Riding in costume",
    title: "Chengdu Metro",
    text: "In an August 2024 reply, Chengdu Metro said its rules did not list anime clothing as a reason to refuse travel. Staff interviewed by Shangyou News advised riders to avoid elaborate makeup or outfits that might disturb others.",
    sources: ["chengdu"],
    posts: [],
  },
  xian: {
    city: "xian",
    scope: "Riding in costume",
    title: "Xi’an Metro",
    text: "Xi’an Metro staff told Huashang Daily in January 2024 that passengers could ride in hanfu or cosplay. They singled out sharp accessories and risks to other passengers.",
    sources: ["xian"],
    posts: [],
  },
  guangzhou: {
    city: "guangzhou",
    scope: "Riding in costume",
    title: "Guangzhou urban rail",
    text: "Guangzhou’s 2024 passenger code covers station entrances, platforms and carriages. Article 13(9) addresses masks and makeup or outfits likely to cause discomfort or alarm. Article 12(10) separately requires the operator’s consent for films, TV dramas and advertising shoots.",
    sources: ["guangzhou"],
    posts: [],
  },
  shenzhen: {
    city: "shenzhen",
    scope: "Taking and sharing photos",
    title: "Shenzhen metro stations",
    text: "In a March 2023 reply about personal photography in public station areas, Shenzhen Metro asked riders to consult staff. MTR Shenzhen asked people with professional equipment to notify station control. Both specified no flash and no interference with train or door operations.",
    sources: ["shenzhen"],
    posts: [],
  },
  hangzhou: {
    city: "hangzhou",
    scope: "Entry and changing",
    title: "Hangzhou · China International Cartoon & Animation Festival",
    text: "At the festival’s June 2026 exhibition at White Horse Lake, visitors in special attire had to use a costume-check lane before admission. The organizer provided a changing area at the entrance for adjustments.",
    sources: ["hangzhou"],
    posts: [],
  },
  beijing: {
    city: "beijing",
    scope: "Entry and changing",
    title: "Beijing · Universal Beijing Resort",
    text: "In its FAQ on cosplay, the resort bars guests from wearing outfits that other visitors could mistake for staff or performers’ uniforms. This is the resort’s admission policy.",
    sources: ["beijing"],
    posts: [],
  },
  hongkong: {
    city: "hong-kong",
    scope: "Entry and changing",
    title: "Hong Kong · Ani-com & Games Hong Kong",
    text: "For its 2025 cosplayer pass, ACGHK required entrants to show an official character image and either present the costume or wear it. The pass included use of a changing room.",
    sources: ["hongkong"],
    posts: [],
  },
  tokyoConvention: {
    city: "tokyo",
    scope: "Entry and changing",
    title: "Tokyo · Comic Market 108",
    text: "Comic Market required participants to arrive and leave in everyday clothes and change in its designated rooms. It warned that someone arriving already in costume could be refused admission.",
    sources: ["comic"],
    posts: [],
  },
  nagoyaEvents: {
    city: "nagoya",
    scope: "Riding in costume",
    title: "Nagoya · Two events, two travel rules",
    text: "Meicos asks participants travelling in costume to cover up with a jacket, cover props and follow station staff’s instructions. At Tsuruma Park, acosta! bars its participants from taking shared trains or buses in costume and expressly allows taxis.",
    sources: ["meicos", "park"],
    posts: [],
  },
  toyako: {
    city: "toyako",
    scope: "Use of shared space",
    title: "Hokkaido · Lake Toya hot-spring district",
    text: "The TOYAKO festival allows costumed dining and photography in the hot-spring district. Its map excludes places such as unlisted hotels and private homes. Photographers must ask the subject before shooting and explain and obtain permission for online publication.",
    sources: ["toyako"],
    posts: [],
  },
  osaka: {
    city: "izumisano",
    scope: "Riding in costume",
    title: "Izumisano · Osaka Night Gateway",
    text: "The Japan Cosplay Committee allows arrival in costume by private car using parking near this event. It asks participants to avoid trains and buses in costume in both directions and to check with the taxi company before riding in costume.",
    sources: ["osaka"],
    posts: [],
  },
  hakata: {
    city: "fukuoka",
    scope: "Entry and changing",
    title: "Fukuoka · JR Hakata City",
    text: "At Cosplay City Hakata 2025, participants had to change on site and leave out of costume. During the event they could enter only the participating shops in costume, even within the same station complex.",
    sources: ["hakata"],
    posts: [],
  },
  chigasaki: {
    city: "chigasaki",
    scope: "Taking and sharing photos",
    title: "Kanagawa · Chigasaki rail yard",
    text: "For a February 2026 cosplay event, JR East advertised a plan that allowed photos aboard a shunting train on the way into its yard. The permission covered that booked journey.",
    sources: ["jr"],
    posts: [],
  },
  sanDiego: {
    city: "san-diego",
    scope: "Riding in costume",
    title: "United States · San Diego trolley and buses",
    text: "San Diego MTS welcomes costumed riders in its Comic-Con travel guide. It bars real and simulated weapons on board. Staff may ask a rider to leave if a prop is unsafe.",
    sources: ["sanDiego"],
    posts: [],
  },
  paris: {
    city: "villepinte",
    scope: "Entry and changing",
    title: "France · Japan Expo Paris",
    text: "Japan Expo offers changing rooms before security for visitors whose costume bags exceed the size limit. They can put on the costume and check the bag before entering.",
    sources: ["paris"],
    posts: [],
  },
  london: {
    city: "london",
    scope: "Taking and sharing photos",
    title: "United Kingdom · London Anime & Gaming Con",
    text: "The London event asks visitors to get permission before a close-up of a person or group. Posing together, hugging or other physical contact also requires asking first.",
    sources: ["london"],
    posts: [],
  },
  leipzig: {
    city: "leipzig",
    scope: "Taking and sharing photos",
    title: "Germany · Leipzig Manga Comic Con",
    text: "Leipzig’s visitor FAQ asks photographers to explain the intended use and ask before taking someone’s picture. Publishing the image requires the person’s explicit permission.",
    sources: ["leipzig"],
    posts: [],
  },
  comicWorld: {
    city: "goyang",
    scope: "Taking and sharing photos",
    title: "South Korea · Comic World",
    text: "Comic World directs photography to its designated indoor zones. Photographers need the cosplayer’s prior consent. The organizer excludes general lobbies and outdoor areas from its photo zones.",
    sources: ["comicWorld"],
    posts: [],
  },
  singapore: {
    city: "singapore",
    scope: "Entry and changing",
    title: "Singapore · Singapore Comic Con",
    text: "SGCC asks visitors in military or police-themed outfits to include a feature that identifies the outfit as a costume. Staff may ask visitors to remove a mask or helmet that hides their face.",
    sources: ["singapore"],
    posts: [],
  },
  montreal: {
    city: "montreal",
    scope: "Use of shared space",
    title: "Canada · Otakuthon Montréal",
    text: "At Otakuthon 2026, fan-organized cosplay meetups could use a gathering spot for up to one hour. Staff could ask a group to move if it blocked circulation, even during its slot.",
    sources: ["montreal"],
    posts: [],
  },
  australia: {
    city: "sydney",
    scope: "Taking and sharing photos",
    title: "Australia · Supanova Comic Con & Gaming",
    text: "Supanova permits handheld, non-commercial photography and asks visitors to get the cosplayer’s permission before shooting. Studio setups such as tripods and backdrops are excluded.",
    sources: ["australia"],
    posts: [],
  },
  brazil: {
    city: "sao-paulo",
    scope: "Entry and changing",
    title: "Brazil · CCXP São Paulo",
    text: "CCXP’s 2026 guide lists dressing rooms and on-site help for cosplayers at São Paulo Expo. It establishes that visitors can change at the venue. It leaves open whether they may travel to it in costume.",
    sources: ["brazil"],
    posts: [],
  },
} as const;

export const practiceNavigation = {
  "japan-etiquette": [
    "Japan’s cosplay etiquette",
    "日本的 Cosplay 惯例",
    "日本のコスプレ慣習",
    "Cosplay-Etikette in Japan",
    "일본의 코스프레 관행",
  ],
  "international-practice": [
    "Compare cities",
    "城市对照",
    "都市別の比較",
    "Städtevergleich",
    "도시별 비교",
  ],
  "japan-reasons": [
    "Why these norms matter",
    "日方给出的理由",
    "慣習を守る理由",
    "Begründungen aus Japan",
    "일본에서 제시된 이유",
  ],
} as const;

export const cosplayPractices = [
  {
    id: "japan-etiquette",
    title: "Where does the custom apply in Japan?",
    intro:
      "Of 665 posts, 51 mainly urged people to follow local or fan etiquette, 32 favoured designated venues and 44 challenged unwritten rules or the authority behind them. Another 14 asked how visitors could find the rules. The dispute turns on whether a convention’s expectations follow someone onto an ordinary train. The operator in this case remains unconfirmed.",
    items: [
      {
        scope: "Community practice",
        title: "Where to change",
        text: "A study of the Miyashiro street cosplay event describes a longstanding convention of keeping costumes and wigs within the event area. It also documents how organizers can turn a town into a venue. At Comic Market 108, participants had to arrive and leave out of costume and use designated changing rooms. The organizer could refuse entry to someone arriving in costume.",
        sources: ["machi", "comic"],
        posts: [
          {
            id: "2128324446436073760",
            label:
              "A writer calls this basic cosplay etiquette, even for an individual.",
          },
          {
            id: "2128516262682841242",
            label:
              "Another argues that an event’s arrival rule ends at the event.",
          },
        ],
      },
      {
        scope: "Public space",
        title: "Where to walk and take pictures",
        text: "Ikebukuro’s Halloween festival lets participants explore parts of the neighbourhood in costume. Its map identifies participating locations. Some shops remain off limits, and the festival generally requires changing on site, with an exception for a specific hotel plan. Streets shared with local residents still have everyday uses.",
        sources: ["ike", "machi"],
        posts: [],
      },
      {
        scope: "Public transport",
        title: "Who sets the conditions for the journey?",
        text: "Nagoya asks costumed riders on the municipal subway and buses to consider other passengers. Staff may ask them to refrain from riding when crowds, safety or comfort are a concern. In the same city, acosta! at Tsuruma Park allows arrival in costume by car or taxi but bars participants from using shared trains or buses in costume. A participant can face both sets of conditions.",
        sources: ["city", "park"],
        posts: [
          {
            id: "2128716138905317415",
            label:
              "A commenter cites Nagoya’s municipal guidance in the debate.",
          },
        ],
      },
      {
        scope: "Photography and publication",
        title: "What changes when the camera comes out?",
        text: "Tokyo Metro asks hobby photographers to avoid capturing passengers or staff without permission. Its photography FAQ contains no express costume ban. The Japan Cosplay Committee requires the subject’s permission to publish event photos online. JR East separately advertised a Chigasaki cosplay session with a plan allowing photos aboard a train moving into a rail yard. That permission was specific to the session.",
        sources: ["metro", "jpcc", "jr"],
        posts: [
          {
            id: "2128271040954638522",
            label:
              "This writer accepts unusual clothes but objects to taking pictures on a train.",
          },
          {
            id: "2128164741403361431",
            label:
              "This reply considers riding in costume acceptable if other people are undisturbed.",
          },
        ],
      },
    ],
  },
  {
    id: "international-practice",
    title: "Cosplay rules by city",
    intro: `Select an activity to compare passenger rules with instructions for event attendees. The metro comparison covers ${Object.keys(cityPractices).length} locations. On 9 December 2026 we rechecked the 25 places previously represented by general passenger rules. Four yielded costume guidance for named festivals. The globe separates those journeys from everyday travel.`,
    items: [
      {
        scope: "Arrival · Denmark",
        city: "copenhagen",
        title: "Comic Con Denmark encourages dressing before arrival",
        text: "The organizer expects its changing area to be busy and advises visitors to arrive as fully dressed as possible. It reserves the space for finishing touches. Comic Market 108 directs visitors to change on site. The events give opposite advice about the very same step.",
        sources: ["denmark", "comic"],
        posts: [],
      },
      {
        scope: "Travel · Shanghai",
        city: "shanghai",
        title: "Metro staff described conditional access",
        text: "In January 2024, Knews reported Shanghai Metro’s clarification after a cosplayer was stopped. Staff said passengers could ride in costume and might be asked to adjust a look likely to cause alarm, attract a crowd or disrupt service. This dated account qualifies the much broader assurance in one invitation to China.",
        sources: ["sh"],
        posts: [
          {
            id: "2129402303480275051",
            label:
              "A reply invites the cosplayer to China and reassures her about riding the metro in costume.",
          },
        ],
      },
      {
        scope: "Travel · Taipei",
        city: "taipei",
        title: "The ordinary passenger rules apply by default",
        text: "Taipei Metro explicitly includes cosplay among forms of dress generally treated like other passengers’ clothing. Staff can intervene over specific safety concerns and refuse carriage if those concerns remain after a warning. The guidance addresses riding in costume.",
        sources: ["taipei"],
        posts: [],
      },
      {
        scope: "Photography · New York",
        city: "new-york",
        title: "The person in costume still decides",
        text: "New York Comic Con asks visitors to get permission before photographing a cosplayer or posing with them. Comic Market also requires permission for photos and asks people to keep walkways clear. The events share a consent principle even though arrival customs vary.",
        sources: ["ny", "comic"],
        posts: [],
      },
      ...Object.values(regionalPracticeCases),
    ],
  },
  {
    id: "japan-reasons",
    title: "Why do some people in Japan defend these norms?",
    intro:
      "Organizers explain the conditions they set. Japanese-language contributors describe personal concerns, including possible consequences. Their language cannot establish nationality, and these examples do not measure Japanese public opinion. Expand a source below to compare the analysis with the captured wording.",
    items: [
      {
        scope: "Shared space · Organizer and commenter",
        title: "Give passersby a choice about joining in",
        text: "Ikebukuro’s organizers point out that residents, shoppers and visitors still use the same streets. A Japanese-language writer says fans developed their own etiquette to avoid startling or inconveniencing people unfamiliar with cosplay.",
        sources: ["ike", "machi"],
        posts: [
          {
            id: "2128517844631711819",
            label:
              "The writer explains why fans try to avoid surprising bystanders.",
          },
        ],
      },
      {
        scope: "Privacy · Operator and commenters",
        title: "A quiet carriage can still have someone in the frame",
        text: "Tokyo Metro cites personal information and privacy in its guidance. One writer asked for a bystander to be blurred. Another distinguished appearing in costume from photographing and posting. The image alone cannot tell us whether a passenger agreed or complained.",
        sources: ["metro"],
        posts: [
          {
            id: "2128157304726159602",
            label: "A request to blur someone in the picture.",
          },
          {
            id: "2128552714963747106",
            label:
              "A writer separates the clothing question from photography and bystanders.",
          },
        ],
      },
      {
        scope: "Continued access · Organizer and commenters",
        title: "Organizers want to keep future events possible",
        text: "Ikebukuro’s organizers warn that breaches could make future events difficult to hold. Commenters describe trust earned over years and worry that complaints could lead to restrictions. We found no evidence that this post cost anyone a venue or triggered a new rule.",
        sources: ["ike"],
        posts: [
          {
            id: "2128649012756815926",
            label: "A writer links community rules to trust built over time.",
          },
          {
            id: "2128644071103295911",
            label: "A writer fears that complaints could lead to restrictions.",
          },
        ],
      },
      {
        scope: "Reputation · Research and fan interpretation",
        title: "A character can become associated with the wearer’s conduct",
        text: "Kikuchi and Shizuka describe concern about the impression a costume may leave of the original work. Meicos asks participants to protect the character’s image. One commenter frames restraint as respect for the creator. Another questions the leap from that expectation to a claim of infringement.",
        sources: ["machi", "meicos"],
        posts: [
          {
            id: "2128420811552039300",
            label:
              "A writer says a cosplayer can be seen as representing the work.",
          },
          {
            id: "2128310039819784221",
            label: "A critic invokes respect for the creator and character.",
          },
          {
            id: "2128525486473240747",
            label:
              "A commenter asks for evidence behind claims about infringement.",
          },
        ],
      },
      {
        scope: "Disagreement · Posts",
        title:
          "Should visitors know a custom they have never seen written down?",
        text: "One writer compares following local etiquette to taking off shoes in a home. A second Japanese-language writer judges this particular costume by the space it occupies. An English-language reply asks how much unwritten etiquette a visitor could reasonably research. These are competing ways to judge the same journey.",
        sources: [],
        posts: [
          {
            id: "2128794355565744131",
            label: "The analogy with removing shoes.",
          },
          {
            id: "2128509553348341763",
            label: "A comparison between bulky wings and ordinary clothing.",
          },
          {
            id: "2128455423174840489",
            label: "A visitor’s ability to anticipate unwritten expectations.",
          },
        ],
      },
    ],
  },
] as const satisfies readonly {
  id: keyof typeof practiceNavigation;
  title: string;
  intro: string;
  items: readonly {
    city?: keyof typeof cityPractices;
    scope: string;
    title: string;
    text: string;
    sources: readonly (keyof typeof practiceSources)[];
    posts: readonly { id: string; label: string }[];
  }[];
}[];

export const wordingCopy = {
  reasons: {
    restricted: [
      "X restricts who can view this post.",
      "X 限制了这条帖子的可见范围。",
      "X で閲覧が制限されています。",
      "Auf X nur eingeschränkt sichtbar.",
      "X에서 열람이 제한됩니다.",
    ],
    notFound: [
      "X reported that the page was not found.",
      "X 显示找不到该页面。",
      "X ではページが見つかりません。",
      "X meldete die Seite als nicht gefunden.",
      "X에서 페이지를 찾을 수 없었습니다.",
    ],
  },
  evidence: {
    x: [
      "Original view on X",
      "X 原文模式",
      "X の原文表示",
      "Originalansicht auf X",
      "X 원문 표시",
    ],
    matched: [
      "X and mirror agree",
      "X 与镜像正文一致",
      "X とミラーが一致",
      "X und Spiegel stimmen überein",
      "X와 미러 일치",
    ],
    mirror: [
      "Mirror text only",
      "仅镜像正文",
      "ミラー本文のみ",
      "Nur Spiegeltext",
      "미러 본문만 확인",
    ],
    nonverbal: [
      "No words to assess",
      "无可判读文字",
      "判定できる文なし",
      "Kein auswertbarer Text",
      "판독할 문장 없음",
    ],
    unavailable: [
      "Could not verify",
      "无法核实",
      "確認できず",
      "Nicht verifizierbar",
      "확인 불가",
    ],
  },
  verification: [
    "How was the wording checked?",
    "正文是如何核实的？",
    "本文の確認方法",
    "Wie wurde der Wortlaut geprüft?",
    "본문 확인 방법",
  ],
  mirrorLink: [
    "View mirror",
    "查看镜像",
    "ミラーを見る",
    "Spiegel öffnen",
    "미러 보기",
  ],
  noAssessment: [
    "Excluded from language, tone and stance comparisons.",
    "未纳入语言、语气和立场对比。",
    "言語・語調・立場の比較から除外しました。",
    "Aus Sprach-, Ton- und Positionsvergleichen ausgeschlossen.",
    "언어·어조·입장 비교에서 제외했습니다.",
  ],
  note: [
    "Select a count to read the posts. The charts compare 643 texts checked on X. Posts without assessable wording are listed separately.",
    "点击数字查看帖子。语言、语气和立场对比采用在 X 核对过的 643 条正文。无可判读文字和无法核实的记录单独列出。",
    "件数を選ぶと投稿が読めます。言語・語調・立場の比較には X で確認した643件の本文を使い、判定できない投稿は別に示します。",
    "Eine Zahl öffnet die Beiträge. Die Vergleiche beruhen auf 643 auf X geprüften Texten. Beiträge ohne auswertbaren Wortlaut sind separat aufgeführt.",
    "숫자를 선택하면 게시물을 볼 수 있습니다. 언어·어조·입장은 X에서 확인한 본문 643건을 비교합니다. 판독하거나 확인할 수 없는 글은 별도로 표시합니다.",
  ],
} as const;

export const cosplayArchiveCopy = {
  navigation: [
    "Study sections",
    "研究分区",
    "調査の各ページ",
    "Bereiche der Studie",
    "연구 메뉴",
  ],
  article: ["Research article", "研究文章", "調査記事", "Studie", "연구 기사"],
  charts: [
    "Interactive data",
    "互动数据",
    "対話型グラフ",
    "Interaktive Daten",
    "인터랙티브 데이터",
  ],
  data: [
    "Post archive",
    "原帖档案",
    "投稿アーカイブ",
    "Beitragsarchiv",
    "원문 아카이브",
  ],
  all: ["All", "全部", "すべて", "Alle", "전체"],
  search: [
    "Search original text or a post ID",
    "搜索原文或帖子 ID",
    "収集本文・投稿 ID を検索",
    "Text oder Beitrags-ID suchen",
    "수집 본문 또는 게시물 ID 검색",
  ],
  reset: [
    "Reset filters",
    "重置筛选",
    "絞り込みを解除",
    "Filter zurücksetzen",
    "필터 초기화",
  ],
  empty: [
    "No posts match these filters.",
    "没有符合当前条件的帖子。",
    "該当する投稿はありません。",
    "Keine passenden Beiträge.",
    "조건에 맞는 게시물이 없습니다.",
  ],
  details: [
    "View analysis and labels",
    "查看分析与标注",
    "分析と分類を見る",
    "Analyse und Einordnung",
    "분석 및 분류 보기",
  ],
  context: [
    "Source post and six posts by the cosplayer · excluded from the 665",
    "事件原帖与当事人的 6 条发言 · 不计入 665 条第三方帖子",
    "元の投稿と本人の6件の投稿 · 第三者の665件には含みません",
    "Ausgangsbeitrag und sechs Beiträge der Cosplayerin · separat von den 665",
    "원글과 코스플레이어의 게시물 6건 · 제3자 게시물 665건에서 제외",
  ],
  original: [
    "Original post",
    "事件原帖",
    "元の投稿",
    "Ausgangsbeitrag",
    "원글",
  ],
  limits: [
    "Posts without verifiable wording retain their links and have no language, tone or stance rating.",
    "无法核实或没有可判读文字的帖子只保留出处，不评定语种、语气和立场。",
    "本文を確認できない場合も出典を残し、言語・語調・立場は判定しません。",
    "Fehlt prüfbarer Wortlaut, bleiben die Links erhalten. Sprache, Ton und Haltung werden nicht bewertet.",
    "본문을 확인할 수 없는 게시물은 출처를 보존하고 언어·어조·입장을 평가하지 않습니다.",
  ],
} as const;

export const readingDeskCopy = {
  topics: [
    "Explore a question",
    "选择想了解的问题",
    "問いを選ぶ",
    "Eine Frage auswählen",
    "살펴볼 질문",
  ],
  subject: [
    "What do the posts say about this?",
    "发帖者对此怎么看？",
    "この点をどう考えている？",
    "Welche Positionen vertreten die Beiträge?",
    "이 문제를 어떻게 보는가?",
  ],
  tone: [
    "How do people talk about this?",
    "谈到这件事时，是什么语气？",
    "どんな語調で語られている？",
    "In welchem Ton wird darüber gesprochen?",
    "어떤 어조로 이야기하는가?",
  ],
  scope: [
    "{n} posts discuss this topic",
    "{n} 条帖子谈到这个话题",
    "この話題に触れた投稿は {n} 件",
    "{n} Beiträge zu diesem Thema",
    "이 주제를 다룬 게시물 {n}건",
  ],
  nPosts: ["{n} posts", "{n} 条帖子", "{n} 件", "{n} Beiträge", "{n}건"],
  whole: [
    "All languages",
    "所有语言合计",
    "全言語の合計",
    "Alle Sprachen",
    "전체 언어 합계",
  ],
  languages: [
    "Compare languages",
    "分语言对比",
    "言語別に比較",
    "Sprachen vergleichen",
    "언어별 비교",
  ],
  share: [
    "Share of these posts. Select a bar to read the originals.",
    "色条显示本组帖子占比。点一行，在下方读原文。",
    "割合の分母はこのグループの投稿数です。行を選ぶと下に原文が表示されます。",
    "Anteil an den Beiträgen der Gruppe. Eine Zeile öffnet die Originaltexte.",
    "막대는 그룹 내 게시물 비율입니다. 행을 누르면 아래에서 원문을 볼 수 있습니다.",
  ],
  more: [
    "Show all {n} languages",
    "展开全部 {n} 种原文语言",
    "{n} 言語すべてを表示",
    "Alle {n} Sprachen anzeigen",
    "전체 {n}개 언어 보기",
  ],
  fewer: [
    "Show the three largest groups",
    "只看帖数最多的三种语言",
    "投稿数の多い3言語を表示",
    "Nur die drei größten Gruppen",
    "게시물이 많은 세 언어만 보기",
  ],
  extras: [
    "Explore further",
    "进一步探索",
    "さらに詳しく",
    "Weitere Auswertungen",
    "더 살펴보기",
  ],
  advanced: [
    "Build a comparison",
    "自定义对比",
    "条件を選んで比較",
    "Eigener Vergleich",
    "맞춤 비교",
  ],
  advancedHint: [
    "Combine topics, languages, stances and tone",
    "自由组合话题、语言、立场和语气",
    "話題・言語・立場・語調を組み合わせる",
    "Themen, Sprachen, Positionen und Ton kombinieren",
    "주제·언어·입장·어조 조합",
  ],
  filters: [
    "Filter posts",
    "筛选帖子",
    "投稿を絞り込む",
    "Beiträge filtern",
    "게시물 필터",
  ],
  applying: [
    "Filters active",
    "已启用筛选",
    "絞り込み中",
    "Filter aktiv",
    "필터 적용 중",
  ],
  issue: {
    wear: [
      "Cosplay in public",
      "公共场所穿装",
      "公共の場でのコスプレ",
      "Cosplay in der Öffentlichkeit",
      "공공장소에서 의상 착용",
    ],
    shoot: [
      "Taking photos on the train",
      "在车厢内拍照",
      "車内での撮影",
      "Fotografieren im Zug",
      "열차 안에서 촬영",
    ],
    attacks: [
      "Online attacks on the cosplayer",
      "网友对当事人的围攻",
      "本人への集中攻撃",
      "Onlinekritik an der Cosplayerin",
      "당사자에 대한 온라인 비난",
    ],
    privacy: [
      "Passenger privacy",
      "乘客入镜与隐私",
      "乗客の写り込み",
      "Privatsphäre der Fahrgäste",
      "승객 노출과 사생활",
    ],
    rights: [
      "Copyright and permission",
      "版权与授权",
      "著作権と許諾",
      "Urheberrecht und Erlaubnis",
      "저작권과 이용 허락",
    ],
    respect: [
      "Respect for the original work",
      "对原作与作者的尊重",
      "原作や作者への敬意",
      "Respekt für Werk und Urheber",
      "원작과 창작자 존중",
    ],
  },
} as const;

export const discussionTimelineCopy = {
  coverage: [
    "{archived} third-party posts in the archive · {readable} with readable text",
    "归档第三方帖子 {archived} 条，其中 {readable} 条有可读原文",
    "収録した第三者の投稿 {archived} 件のうち、本文を読めるのは {readable} 件",
    "{archived} archivierte Beiträge Dritter, davon {readable} mit lesbarem Text",
    "수집한 제3자 게시물 {archived}건 중 원문을 읽을 수 있는 게시물 {readable}건",
  ],
  title: [
    "When were these posts published?",
    "这些帖子集中在哪几天？",
    "投稿が集中したのはいつ？",
    "Wann wurden diese Beiträge veröffentlicht?",
    "게시물이 집중된 날은 언제인가요?",
  ],
  note: [
    "Dates use Tokyo time. The first and last days cover only part of the day. Select a day to read the archived posts.",
    "按东京时间统计，首尾两天只计观察时段内的帖子。选择日期可查看当天归档的原帖。",
    "日付は東京時間です。初日と最終日は観測時間内のみを集計しています。日付を選ぶとその日の投稿を読めます。",
    "Die Daten beziehen sich auf die Ortszeit in Tokio. Der erste und der letzte Tag sind nur teilweise erfasst. Ein Datum öffnet die archivierten Beiträge dieses Tages.",
    "도쿄 시간 기준이며 첫날과 마지막 날은 관찰 시간대만 포함합니다. 날짜를 선택하면 그날 수집한 게시물을 볼 수 있습니다.",
  ],
  archived: ["Archived", "归档", "収録", "Archiviert", "수집"],
  readable: [
    "Readable text",
    "可读原文",
    "本文あり",
    "Text lesbar",
    "원문 있음",
  ],
} as const;

export const cosplayDashboardCopy = {
  title: [
    "What were people debating on X?",
    "X 上的人在争论什么？",
    "Xでは何が議論されたのか？",
    "Worüber wurde auf X diskutiert?",
    "X에서는 무엇을 두고 논쟁했나요?",
  ],
  report: [
    "Read the research report",
    "阅读研究报告",
    "調査報告を読む",
    "Forschungsbericht lesen",
    "연구 보고서 읽기",
  ],
  intro: [
    "Compare stances and tone in public reactions to a Genshin Impact cosplay post on a Tokyo train.",
    "比较东京列车上《原神》Cosplay 帖子引发的公开讨论，查看不同群组的立场和语气。",
    "東京の列車内で撮影された『原神』のコスプレ投稿に対する公開反応を、立場と語調で比較します。",
    "Vergleiche Positionen und Ton öffentlicher Reaktionen auf einen Genshin-Impact-Cosplay-Post aus einem Zug in Tokio.",
    "도쿄 전철에서 촬영한 《원신》 코스프레 게시물에 달린 공개 반응을 살펴보고 그룹별 입장과 어조를 비교해 보세요.",
  ],
  browseLanguages: [
    "Browse all third-party posts by language",
    "按语言查看全部第三方帖子",
    "第三者の全投稿を言語別に見る",
    "Alle Beiträge Dritter nach Sprache ansehen",
    "제3자 게시물 전체를 언어별로 보기",
  ],
  captured: [
    "Posts captured",
    "收录帖子",
    "収集した投稿",
    "Erfasste Beiträge",
    "수집한 게시물",
  ],
  assessed: [
    "Readable third-party posts",
    "已评估的第三方帖子",
    "分類した第三者の投稿",
    "Bewertete Beiträge Dritter",
    "분석한 제3자 게시물",
  ],
  cutoff: [
    "Posting cutoff (Tokyo time)",
    "发帖截止（东京时间）",
    "投稿の締切（日本時間）",
    "Stichtag für Beiträge (Tokio)",
    "게시물 마감 시각(도쿄 기준)",
  ],
  compare: [
    "Compare reactions",
    "立场、语气与语言对比",
    "反応を比較",
    "Reaktionen vergleichen",
    "입장·어조·언어 비교",
  ],
  direct: [
    "Side by side",
    "并排对比",
    "並べて比較",
    "Direktvergleich",
    "나란히 비교",
  ],
  matrix: ["Full matrix", "完整矩阵", "全項目の表", "Gesamttabelle", "전체 표"],
  readChart: [
    "How to read this chart",
    "统计口径与分类说明",
    "集計方法と分類",
    "Zählweise und Kategorien",
    "집계 기준과 분류 방법",
  ],
  ratio: [
    "Each bar shows a share of the posts in its column. Select a value for the text and X link.",
    "每列按本组帖数计算占比。点击数值，下方可查看正文和 X 原帖。",
    "各列の投稿数に占める割合です。数値を選ぶと本文と X のリンクを下に表示します。",
    "Jeder Balken zeigt den Anteil an den Beiträgen seiner Spalte. Ein Klick öffnet Text und X-Link unter der Grafik.",
    "각 열의 전체 게시물 수를 기준으로 비율을 계산합니다. 수치를 누르면 아래에서 본문과 X 원문 링크를 볼 수 있습니다.",
  ],
  groupPage: [
    "Groups {start}–{end} of {total}",
    "第 {start}–{end} 组，共 {total} 组",
    "全 {total} 組中 {start}〜{end} 組",
    "Gruppen {start}–{end} von {total}",
    "총 {total}개 그룹 중 {start}–{end}",
  ],
  nextGroups: [
    "Next groups",
    "下一组",
    "次のグループ",
    "Weitere Gruppen",
    "다음 그룹",
  ],
  previousGroups: [
    "Previous groups",
    "上一组",
    "前のグループ",
    "Vorherige Gruppen",
    "이전 그룹",
  ],
  topicLimit: [
    "A post can discuss multiple topics. Each post counts once in the sample and once per matching topic.",
    "一帖可涉及多个话题。样本量按帖子去重，各话题的数量不能直接相加。",
    "1件に複数の話題が含まれるため、話題別の件数は合算できません。",
    "Ein Beitrag kann mehrere Themen behandeln. Die Stichprobe zählt jeden Beitrag nur einmal.",
    "한 게시물에 여러 주제가 포함될 수 있습니다. 표본 수는 중복을 제외합니다.",
  ],
  rowDimension: [
    "Group posts by",
    "分组依据",
    "グループ分けの基準",
    "Beiträge gruppieren nach",
    "게시물 분류 기준",
  ],
  measure: [
    "Compare within groups",
    "组内对比指标",
    "グループ内で比べる項目",
    "Innerhalb der Gruppen vergleichen",
    "그룹 내 비교 항목",
  ],
  swap: [
    "Swap grouping and comparison",
    "交换分组依据和对比指标",
    "グループ分けと比較項目を入れ替える",
    "Gruppierung und Vergleich tauschen",
    "분류 기준과 비교 항목 바꾸기",
  ],
  filterLanguages: [
    "Post languages · Select one or more",
    "帖子原文语言（可多选）",
    "投稿の原文言語（複数選択可）",
    "Originalsprachen der Beiträge · Mehrfachauswahl",
    "게시물 원문 언어 (복수 선택 가능)",
  ],
  filteredPosts: [
    "Posts in this comparison · {count} of {total}",
    "本次对比 {count} 条，共 {total} 条可读帖子",
    "比較対象 {count} 件（本文を確認できた全 {total} 件）",
    "Beiträge im Vergleich · {count} von {total}",
    "비교 대상 {count}건 · 읽을 수 있는 전체 게시물 {total}건",
  ],
  denominator: [
    "Rows are grouped by {rows}. Each percentage uses the post count (n) in that row.",
    "每行按{rows}分组。百分比以该行的帖子总数（n）为分母。",
    "{rows}で行を分けます。割合の分母は各行の投稿数（n）です。",
    "Die Zeilen sind nach {rows} gruppiert. Jeder Prozentwert bezieht sich auf die Beitragszahl (n) seiner Zeile.",
    "{rows}별로 행을 구분합니다. 각 행의 전체 게시물 수(n)를 기준으로 비율을 계산합니다.",
  ],
  chartHint: [
    "Select a color segment or cell to see the posts behind it.",
    "点击色块，下方可查看正文和 X 原帖。",
    "色の区分やセルを選ぶと、該当する投稿を確認できます。",
    "Wähle ein Segment oder eine Zelle, um die zugehörigen Beiträge zu sehen.",
    "색상 영역을 누르면 아래에서 본문과 X 원문 링크를 볼 수 있습니다.",
  ],
  view: ["Chart display", "图表样式", "表示形式", "Darstellung", "차트 유형"],
  composition: [
    "Composition",
    "构成图",
    "構成比",
    "Gestapelte Balken",
    "구성비",
  ],
  heatmap: ["Heatmap", "热力图", "ヒートマップ", "Heatmap", "히트맵"],
  breakdown: [
    "Three positions on the shoot and the backlash",
    "关于拍摄和围攻的三种立场",
    "支持・批判・反発への批判",
    "Unterstützung, Kritik und Gegenreaktion",
    "촬영과 집단 공격에 관한 세 가지 입장",
  ],
  small: [
    "Small sample",
    "小样本",
    "少数のサンプル",
    "Kleine Stichprobe",
    "소표본",
  ],
  smallNote: [
    "Groups with fewer than 10 posts are marked as small samples.",
    "少于 10 条的群组标为小样本。",
    "10 件未満のグループには少数のサンプルと表示します。",
    "Gruppen mit weniger als 10 Beiträgen sind als kleine Stichprobe markiert.",
    "게시물이 10건 미만인 그룹에는 소표본 표시가 붙습니다.",
  ],
  noData: [
    "No coded posts match this comparison.",
    "没有符合这一对比条件的已编码帖子。",
    "この条件に該当する判定済み投稿はありません。",
    "Für diesen Vergleich liegen keine codierten Beiträge vor.",
    "조건에 맞는 게시물이 없습니다.",
  ],
  sourcePosts: [
    "Matching posts",
    "对应帖子",
    "該当する投稿",
    "Zugehörige Beiträge",
    "해당 게시물",
  ],
  sourceTextNote: [
    "Posts appear in their original language with links to X.",
    "仅展示帖子原文和出处。",
    "投稿は原文と出典を表示します。",
    "Die Beiträge erscheinen in der Originalsprache mit Quellenlink.",
    "게시물은 원문과 출처로 표시합니다.",
  ],
  sourceNoText: [
    "No readable text was available in the capture.",
    "采集时没有可读文字。",
    "収集時に読めるテキストがありませんでした。",
    "Bei der Erfassung war kein lesbarer Text verfügbar.",
    "수집 당시 읽을 수 있는 본문이 없었습니다.",
  ],
  closeSources: ["Close", "关闭", "閉じる", "Schließen", "닫기"],
  openSource: [
    "Open on X",
    "查看 X 原帖",
    "X で元の投稿を開く",
    "Auf X öffnen",
    "X에서 원문 보기",
  ],
  sourceLoading: [
    "Loading post links…",
    "正在加载原帖链接…",
    "投稿リンクを読み込み中…",
    "Beitragslinks werden geladen…",
    "원문 링크를 불러오는 중…",
  ],
  sourceError: [
    "Post links could not be loaded.",
    "未能加载原帖链接。",
    "投稿リンクを読み込めませんでした。",
    "Die Beitragslinks konnten nicht geladen werden.",
    "원문 링크를 불러오지 못했습니다.",
  ],
  retrySources: ["Retry", "重试", "再試行", "Erneut versuchen", "다시 시도"],
  moreSources: [
    "Show more posts",
    "查看更多帖子",
    "さらに投稿を表示",
    "Weitere Beiträge anzeigen",
    "게시물 더 보기",
  ],
  sourceProgress: [
    "Showing {count} of {total}",
    "已显示 {count} 条，共 {total} 条",
    "{total} 件中 {count} 件を表示",
    "{count} von {total} angezeigt",
    "총 {total}건 중 {count}건 표시",
  ],
  countOf: [
    "{count} of {total} posts",
    "{total} 条帖子中有 {count} 条",
    "{total} 件中 {count} 件",
    "{count} von {total} Beiträgen",
    "게시물 {total}건 중 {count}건",
  ],
  coverageNote: [
    "The charts describe the captured X sample. The research report explains collection gaps and includes research sources.",
    "图表描述的是本次采集的 X 样本。研究报告说明采集缺口，并附研究出处。",
    "グラフは収集できた X のサンプルを示しています。収集上の制約と出典は調査報告に記載しています。",
    "Die Diagramme beschreiben die erfasste X-Stichprobe. Der Forschungsbericht erläutert Erfassungslücken und nennt die Quellen.",
    "이 차트는 수집한 X 게시물 표본을 보여 줍니다. 수집 범위의 한계와 출처는 연구 보고서에서 확인할 수 있습니다.",
  ],
  dimensions: {
    language: ["Language", "语言", "言語", "Sprache", "언어"],
    topic: ["Topic", "话题", "話題", "Thema", "주제"],
    postType: [
      "Post type",
      "帖子类型",
      "投稿の種類",
      "Beitragsart",
      "게시물 유형",
    ],
    likes: ["Likes", "点赞数", "いいね数", "Likes", "좋아요 수"],
    date: ["Posting date", "发帖日期", "投稿日", "Datum", "게시일"],
    stance: ["Stance", "立场", "立場", "Position", "입장"],
    tone: [
      "Emotional tone",
      "情绪语气",
      "感情的な語調",
      "Emotionaler Ton",
      "감정과 어조",
    ],
  },
  notes: {
    language: [
      "Language describes the checked text, and gives no evidence of citizenship.",
      "语种指复核正文所用语言，无法据此推断国籍。",
      "言語は確認した本文に基づき、国籍を示しません。",
      "Die Sprache des geprüften Texts gibt keinen Aufschluss über die Staatsangehörigkeit.",
      "확인한 본문의 언어로 국적을 판단할 수 없습니다.",
    ],
    topic: [
      "Topics were assigned from review notes and checks of selected originals for all 643 readable posts. Topics can overlap.",
      "根据逐帖复核记录及部分原文回查，为 643 条可读帖子标注话题。一帖可以涉及多个话题。",
      "本文を確認できた643件を記録と一部の原文から分類しました。複数の話題を含む投稿もあります。",
      "Alle 643 lesbaren Beiträge wurden anhand der Prüfnotizen und ausgewählter Originale thematisch eingeordnet. Mehrere Themen sind möglich.",
      "읽을 수 있는 643건의 검토 기록과 일부 원문을 바탕으로 분류했습니다. 여러 주제에 해당할 수 있습니다.",
    ],
    postType: [
      "Replies with an unverified immediate parent appear in separate groups.",
      "无法确认直接回复对象的帖子单独分组。",
      "直接の返信先を確認できなかった投稿は別のグループに表示します。",
      "Antworten mit ungeklärtem direktem Bezug stehen in separaten Gruppen.",
      "어떤 글에 직접 답했는지 확인되지 않은 답글은 별도 그룹으로 분류합니다.",
    ],
    likes: [
      "Groups use the like count recorded at capture time. Each post counts once.",
      "按采集时记录的点赞数分组，每帖计一次。",
      "収集時点のいいね数で分け、各投稿を一度ずつ数えます。",
      "Die Gruppen verwenden die bei der Erfassung sichtbaren Likes. Jeder Beitrag zählt einmal.",
      "수집 당시의 좋아요 수로 구분하며 게시물마다 한 번씩 집계합니다.",
    ],
    date: [
      "Dates use Tokyo time. The opening and cutoff dates cover partial days.",
      "日期按东京时间计算，首日和截止日仅覆盖部分时段。",
      "日付は日本時間です。開始日と締切日は一日の一部のみを集計しています。",
      "Die Daten folgen der Ortszeit in Tokio. Der erste und der letzte Tag sind nur teilweise erfasst.",
      "날짜는 도쿄 시간 기준입니다. 첫날과 마감일은 하루 중 일부 시간만 포함합니다.",
    ],
    stance: [
      "Each question is coded separately. No clear position includes silence and ambiguity. The sample summary preserves the original overall response categories.",
      "每个问题单独判断。未明确表态包括没有提及和无法确定。样本概览保留最初的整体回应分类。",
      "問いごとに判断する。言及のない場合や曖昧な場合は立場不明とした。標本の概要には当初の総合分類を掲載する。",
      "Jede Frage wird einzeln bewertet. Fehlende oder mehrdeutige Aussagen gelten als unklar. Die Stichprobenübersicht enthält die ursprüngliche Gesamteinordnung.",
      "문제별로 따로 판단한다. 언급이 없거나 모호하면 입장 불명으로 분류한다. 표본 개요에서 초기의 전체 반응 분류를 확인할 수 있다.",
    ],
    tone: [
      "Tone describes how the writer expresses a view. A writer may direct hostility at the cosplayer, other commenters, or a wider group.",
      "语气标签说明发帖者怎样表达。发帖者的敌意可能指向这位 Cosplayer、其他评论者或某个群体。",
      "語調は投稿者の表現の仕方を示します。投稿者はコスプレイヤー、別の投稿者、または集団に敵意を向けることがあります。",
      "Der Ton beschreibt die Ausdrucksweise der Verfassenden. Ihre Feindseligkeit kann sich gegen die Cosplayerin, andere Kommentierende oder eine Gruppe richten.",
      "어조는 작성자가 의견을 표현하는 방식입니다. 적대감이 향하는 대상은 코스플레이어, 다른 댓글 작성자 또는 특정 집단일 수 있습니다.",
    ],
  },
  groups: {
    ja: ["Japanese", "日语", "日本語", "Japanisch", "일본어"],
    en: ["English", "英语", "英語", "Englisch", "영어"],
    zh: ["Chinese", "中文", "中国語", "Chinesisch", "중국어"],
    it: ["Italian", "意大利语", "イタリア語", "Italienisch", "이탈리아어"],
    pt: [
      "Portuguese",
      "葡萄牙语",
      "ポルトガル語",
      "Portugiesisch",
      "포르투갈어",
    ],
    fr: ["French", "法语", "フランス語", "Französisch", "프랑스어"],
    es: ["Spanish", "西班牙语", "スペイン語", "Spanisch", "스페인어"],
    ru: ["Russian", "俄语", "ロシア語", "Russisch", "러시아어"],
    de: ["German", "德语", "ドイツ語", "Deutsch", "독일어"],
    th: ["Thai", "泰语", "タイ語", "Thailändisch", "태국어"],
    ko: ["Korean", "韩语", "韓国語", "Koreanisch", "한국어"],
    und: ["Undetermined", "未确定", "判定不能", "Unbestimmt", "언어 미상"],
    in: [
      "Indonesian",
      "印度尼西亚语",
      "インドネシア語",
      "Indonesisch",
      "인도네시아어",
    ],
    publicOrder: [
      "Public order or privacy",
      "公共秩序或隐私",
      "公共の秩序・プライバシー",
      "Öffentliche Ordnung oder Privatsphäre",
      "공공질서 또는 사생활",
    ],
    etiquette: [
      "Etiquette and fan norms",
      "礼仪与社群规范",
      "マナーとファンの規範",
      "Etikette und Fan-Normen",
      "예절과 팬 커뮤니티 규범",
    ],
    consequences: [
      "Predicted consequences",
      "预期后果",
      "予想される影響",
      "Erwartete Folgen",
      "예상되는 결과",
    ],
    copyright: [
      "Copyright and creator respect",
      "版权与对创作者的尊重",
      "著作権と制作者への敬意",
      "Urheberrecht und Respekt vor Kreativen",
      "저작권과 창작자 존중",
    ],
    freedom: [
      "Freedom or critique of overreach",
      "自由或对过度约束的批评",
      "自由・過度な制約への批判",
      "Freiheit oder Kritik an übermäßigen Regeln",
      "자유 또는 과도한 규제에 대한 비판",
    ],
    exclusion: [
      "Exclusion or personal/identity rhetoric",
      "排斥或针对个人与身份的言论",
      "排除・個人や属性をめぐる言説",
      "Ausgrenzung oder Aussagen über Personen und Identität",
      "배척이나 개인·정체성을 겨냥한 발언",
    ],
    international: [
      "International comparison",
      "跨国比较",
      "国際比較",
      "Ländervergleich",
      "국가 간 비교",
    ],
    quote: [
      "Direct quote",
      "直接引用帖",
      "直接の引用投稿",
      "Direktes Zitat",
      "직접 인용 글",
    ],
    reply: [
      "Direct reply",
      "直接回复",
      "直接の返信",
      "Direkte Antwort",
      "직접 답글",
    ],
    nested_reply: [
      "Confirmed nested reply",
      "已确认的嵌套回复",
      "確認済みの入れ子返信",
      "Bestätigte verschachtelte Antwort",
      "답글에 달린 답글로 확인됨",
    ],
    thread_reply: [
      "Thread reply · parent unverified",
      "主题串回复 · 对象未确认",
      "スレッドの返信 · 返信先未確認",
      "Thread-Antwort · Bezug ungeklärt",
      "스레드 내 답글 · 직접 답한 대상 미확인",
    ],
    conversation_reply: [
      "Conversation reply · parent unverified",
      "会话回复 · 对象未确认",
      "会話内の返信 · 返信先未確認",
      "Gesprächsantwort · Bezug ungeklärt",
      "대화 내 답글 · 직접 답한 대상 미확인",
    ],
    zero: ["0 likes", "0 个赞", "いいね 0 件", "0 Likes", "좋아요 0개"],
    low: [
      "1–4 likes",
      "1–4 个赞",
      "いいね 1〜4 件",
      "1–4 Likes",
      "좋아요 1~4개",
    ],
    middle: [
      "5–24 likes",
      "5–24 个赞",
      "いいね 5〜24 件",
      "5–24 Likes",
      "좋아요 5~24개",
    ],
    high: [
      "25+ likes",
      "25 个赞及以上",
      "いいね 25 件以上",
      "Mindestens 25 Likes",
      "좋아요 25개 이상",
    ],
    missing: [
      "Likes unavailable",
      "点赞数未知",
      "いいね数不明",
      "Likes unbekannt",
      "좋아요 수 미상",
    ],
    critical: [
      "The writer criticizes the train shoot or the cosplayer",
      "发帖者批评地铁拍摄或这位 Cosplayer",
      "投稿者は車内撮影やコスプレイヤーを批判",
      "Die Verfassenden kritisieren die Aufnahmen im Zug oder die Cosplayerin",
      "작성자가 전철 내 촬영이나 해당 코스플레이어를 비판함",
    ],
    defends: [
      "The writer defends wearing the costume or taking the photos on the train",
      "发帖者支持在列车上穿这套服装或拍照",
      "投稿者は車内での衣装の着用または撮影を擁護",
      "Die Verfassenden verteidigen das Kostüm oder die Fotos im Zug",
      "작성자가 열차 내 의상 착용 또는 촬영을 옹호함",
    ],
    criticalOpposes: [
      "The writer criticizes the train shoot or the cosplayer and opposes the pile-on",
      "发帖者批评地铁拍摄或这位 Cosplayer，同时反对网友围攻她",
      "投稿者は車内撮影やコスプレイヤーを批判しつつ、集団攻撃には反対",
      "Die Verfassenden kritisieren die Aufnahmen oder die Cosplayerin und lehnen kollektive Angriffe auf sie ab",
      "작성자가 촬영이나 코스플레이어를 비판하면서도 집단 공격에 반대함",
    ],
    opposes: [
      "The writer opposes attacks on the cosplayer or restrictions on public cosplay",
      "发帖者反对网友围攻这位 Cosplayer，或反对限制公共场所 Cosplay",
      "投稿者はコスプレイヤーへの集団攻撃や公共の場でのコスプレ規制に反対",
      "Die Verfassenden lehnen Angriffe auf die Cosplayerin oder Einschränkungen von Cosplay im öffentlichen Raum ab",
      "작성자가 코스플레이어에 대한 집단 공격이나 공공장소 코스프레 제한에 반대함",
    ],
    mixed: [
      "The writer expresses mixed views",
      "发帖者表达多种立场",
      "投稿者は複数の立場を表明",
      "Die Verfassenden äußern gemischte Ansichten",
      "작성자가 여러 입장을 함께 밝힘",
    ],
    neutral: [
      "The writer reports or summarizes the discussion neutrally",
      "发帖者中立陈述或转述讨论内容",
      "投稿者は中立的に報告または要約",
      "Die Verfassenden berichten neutral über die Diskussion",
      "작성자가 중립적으로 서술하거나 논의를 요약함",
    ],
    praise: [
      "The writer praises the costume",
      "发帖者称赞这套 Cosplay 服装",
      "投稿者はコスプレ衣装を称賛",
      "Die Verfassenden loben das Kostüm",
      "작성자가 코스프레 의상을 칭찬함",
    ],
    joke: [
      "The writer mainly makes a joke",
      "发帖者以开玩笑为主",
      "投稿者は主に冗談を述べる",
      "Die Verfassenden machen vor allem einen Scherz",
      "작성자가 주로 농담을 함",
    ],
    unclear: [
      "The writer’s stance is unclear",
      "发帖者的立场不明确",
      "投稿者の立場は不明",
      "Die Position der Verfassenden bleibt unklar",
      "작성자의 입장이 불분명함",
    ],
  },
  stanceKeys: [
    "defends",
    "critical",
    "opposes",
    "criticalOpposes",
    "mixed",
    "neutral",
    "praise",
    "joke",
    "unclear",
  ],
  toneLabels: [
    [
      "Hostility or contempt",
      "敌意或轻蔑",
      "敵意・軽蔑",
      "Feindseligkeit oder Verachtung",
      "적대감 또는 경멸",
    ],
    [
      "Concern or disapproval",
      "担忧或不认同",
      "懸念・不賛同",
      "Besorgnis oder Missbilligung",
      "우려 또는 반대",
    ],
    ["Sarcasm", "讽刺", "皮肉", "Sarkasmus", "비꼼"],
    [
      "Matter-of-fact",
      "平实陈述",
      "淡々とした記述",
      "Sachlichkeit",
      "담담한 서술",
    ],
    [
      "Appreciation or warmth",
      "欣赏或友善",
      "称賛・好意",
      "Wertschätzung oder Wärme",
      "호감 또는 친근함",
    ],
    ["Playfulness", "轻松调侃", "遊び心", "Verspieltheit", "가벼운 농담"],
    [
      "Unclear or unavailable",
      "语气不明或缺失",
      "語調不明・取得不可",
      "Unklar oder nicht verfügbar",
      "어조 불명 또는 본문 누락",
    ],
  ],
} as const;

export const panelTools = {
  slug: "panel-tools",
  name: "Panel Tools",
  searchTitle: "Panel Tools for Photoshop on Windows",
  category: "Windows desktop tool",
  summary:
    "Bring Photoshop panels close to your pointer with configurable shortcuts, panel mirroring, and real-window recall.",
  repository: "https://github.com/kiochan/photoshop-panel-tools",
  stack: ["C#", ".NET 8", "WinForms", "Windows x64"],
  status: "Experimental trial",
  compatibility:
    "Targets Photoshop 2019 and later on Windows x64. Photoshop runtime compatibility has not been verified.",
  features: [
    {
      title: "Five configurable slots",
      text: "Bind a panel, mode, and shortcut to each slot. Default Alt+1–5 shortcuts toggle summon and close or restore.",
    },
    {
      title: "Mirror or move",
      text: "Mirror a panel and forward mouse-compatible messages, or temporarily move an explicitly bound floating panel and restore its recorded position.",
    },
    {
      title: "Recovery and limits",
      text: "Recovery records support restoring moved panels. Native pen pressure, tilt, eraser, and Wintab forwarding are not implemented.",
    },
  ],
} as const;

export const colorPicker = {
  slug: "kio-color-picker",
  name: "Kio Color Picker",
  searchTitle: "Kio Color Picker for Windows",
  category: "Photoshop plugin",
  summary:
    "A Photoshop color picker with a hue wheel, saturation and brightness diamond, RGB sliders, and linked colors.",
  repository: "https://github.com/kiochan/kio-color-picker-photoshop",
  stack: ["Photoshop UXP", "React", "TypeScript"],
  status: "Experimental",
  compatibility:
    "Targets Windows 11 and Photoshop 2026 (27.x) with Adobe UXP WebView Support. Photoshop compatibility is still being tested.",
  features: [
    {
      title: "Color controls",
      text: "Choose colors using a hue wheel, saturation and brightness diamond, RGB sliders, or HEX input.",
    },
    {
      title: "Foreground and background",
      text: "Switch between foreground and background swatches and optionally link their colors.",
    },
  ],
} as const;

export const runActions = {
  slug: "run-actions",
  name: "Run Actions CEP",
  searchTitle: "Run Actions CEP for Photoshop",
  category: "Photoshop plugin",
  summary:
    "Queue Photoshop actions and run them on document layers from a dockable CEP panel.",
  repository: "https://github.com/kiochan/photoshop-run-actions",
  stack: ["Photoshop CEP", "JavaScript", "ExtendScript"],
  status: "Legacy CEP",
  compatibility:
    "Targets Photoshop CC 2019 and later versions that still support CEP. The unsigned ZIP requires CEP debug mode; host compatibility must be verified.",
  features: [
    {
      title: "Action queue",
      text: "Read loaded action sets, queue actions, and run them in sequence.",
    },
    {
      title: "Layer processing",
      text: "Process all layers or selected layers, with an optional history snapshot.",
    },
  ],
} as const;

export const micopi = {
  slug: "micopi",
  name: "MiCoPi",
  summary:
    "An open-source painting app for anime and manga artists on Windows.",
  website: "https://esora.one/tools/micopi",
  repository: "https://github.com/kiochan/MiCoPi",
  status: "Early development",
  keywords: "Mind Color Pixel Esora illustration drawing Rust egui Windows x64",
  screenshotAlt:
    "MiCoPi’s warm workbench with a landscape on the canvas, brush controls and a docked layer panel.",
  screenshot: {
    url: "/projects/micopi/workbench.png",
    width: 1700,
    height: 1150,
  },
} as const;

// Only projects with a local detail page belong in the site catalogue.
export const projectCatalog = [panelTools, colorPicker, runActions] as const;

export const about = {
  introduction:
    "I build web interfaces, interactive graphics, and practical desktop tools. My public projects connect React and TypeScript with browser rendering, native Windows APIs, and repeatable builds.",
  perspective:
    "The strongest thread across these projects is integration: connecting an interface to a rendering engine, a native window, or a release workflow. The public code shows hands-on work across these boundaries, rather than a single narrow stack.",
  skills: [
    {
      title: "React & TypeScript",
      text: "Typed component APIs, stateful controls, and reusable viewer interfaces. The public react-cubism library exposes model parameters, view transforms, and event callbacks through React.",
      evidence: "react-cubism",
      url: "https://github.com/kiochan/react-cubism/blob/dev/packages/live2d-react/src/Live2DViewer.tsx",
      tags: ["React", "TypeScript", "Component APIs"],
    },
    {
      title: "Interactive graphics",
      text: "Browser experiments combine rendering and simulation. Liquid Playground connects React controls to a WebAssembly physics engine and a canvas-based renderer.",
      evidence: "Liquid Playground",
      url: "https://github.com/kiochan/liquid-playground/blob/dev/src/components/FluidSimulation.tsx",
      tags: ["Canvas", "WebAssembly", "Simulation"],
    },
    {
      title: "Windows tooling",
      text: "Panel Tools brings C# and WinForms together with native window handling, configurable hotkeys, and panel recovery. Its Photoshop runtime compatibility remains unverified.",
      evidence: "Panel Tools",
      url: "https://github.com/kiochan/photoshop-panel-tools",
      tags: ["C#", ".NET", "WinForms", "Windows APIs"],
    },
    {
      title: "Builds & delivery",
      text: "Panel Tools uses GitHub Actions for checked Windows builds, packaged artifacts, and separate development and production publication. Build checks are kept distinct from runtime verification.",
      evidence: "Panel Tools CI",
      url: "https://github.com/kiochan/photoshop-panel-tools/blob/dev/.github/workflows/ci.yml",
      tags: ["GitHub Actions", "Packaging", "CI/CD"],
    },
  ],
  attribution:
    "Some public repositories are forks or experiments. Lattice Generator credits MoonMoonCha’s original work and describes this fork as independently maintained. Repository presence alone is not a claim of original authorship.",
  attributionUrl: "https://github.com/kiochan/lattice-generator",
} as const;

// Notes are retained as drafts while the public section is paused.
export const notes = [
  {
    slug: "a-theme-without-a-framework",
    title: "A shared theme should not choose your framework.",
    category: "Design systems",
    summary:
      "Separating the visual language from the components that happen to use it.",
    introduction:
      "A consistent website does not require every application to use the same component library. The useful boundary is between the visual decisions and the code that consumes them.",
    sections: [
      {
        heading: "Start with meaning",
        paragraphs: [
          "A canvas color, readable text, and a brand accent describe what a design needs. They do not describe a React component. Here, these decisions are plain CSS variables with a --kio- prefix, distributed by packages/theme.",
          "That package has no React, Tailwind, or shadcn dependencies. Another application can import the stylesheet and keep its own rendering model.",
        ],
      },
      {
        heading: "Let the application do the adapting",
        paragraphs: [
          "The Next.js application maps shared tokens to Tailwind utilities and shadcn variable names. These adapters belong to the application. Replacing a component library should change an adapter, not redefine the brand palette.",
          "The dependency runs in one direction: the application depends on the theme, while the theme knows nothing about the application.",
        ],
      },
      {
        heading: "Keep preference separate from color",
        paragraphs: [
          "Light, dark, and system are user preferences. The website remembers the choice locally and resolves it to a data-theme attribute. CSS supplies the colors from the shared package.",
          "JavaScript decides which mode is active; it does not duplicate the palette. That small contract remains useful when the rest of the stack changes.",
        ],
      },
    ],
  },
  {
    slug: "from-commit-to-production",
    title: "Making a small deployment predictable.",
    category: "Building for the web",
    summary:
      "Versioned images, migrations before replacement, and checks that ask useful questions.",
    introduction:
      "A personal website still deserves a repeatable release process. This site's deployment separates a few responsibilities so a release is easier to understand and recover from.",
    sections: [
      {
        heading: "Identify the release",
        paragraphs: [
          "A production push runs lint, TypeScript checks, a build, and container integration checks. The workflow publishes a website image and a migration image identified by the same commit SHA.",
          "The server deploys that exact pair. A mutable tag is convenient, but a commit-specific tag answers the important question: which code is actually being deployed?",
        ],
      },
      {
        heading: "Give the database its own lifecycle",
        paragraphs: [
          "PostgreSQL is an independent service with persistent storage. The website has its own database and restricted login. Replacing a web container does not recreate the database service.",
          "Deployment creates a backup and applies checked-in Prisma migrations before replacing the website. Schema changes must remain compatible with the previous image, because an image rollback does not undo a migration.",
        ],
      },
      {
        heading: "Check more than the process",
        paragraphs: [
          "The release checks web health, a real database query, the public page, and its generated stylesheet through HTTPS.",
          "If local health checks fail, the previous website image is restored when available. Backups still need an off-server copy and a tested restore procedure before they become a disaster-recovery plan.",
        ],
      },
    ],
  },
] as const;

export type Note = (typeof notes)[number];

export function readingTime(note: Note) {
  const text = [
    note.introduction,
    ...note.sections.flatMap((s) => s.paragraphs),
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).length / 200));
}

// Browser-selected translations; English remains the static rendering default.
export const translations: Record<
  string,
  { zh: string; ja: string; de: string; ko?: string }
> = {
  Share: { zh: "分享", ja: "共有", de: "Teilen", ko: "공유" },
  "Share this page": {
    zh: "分享此页面",
    ja: "このページを共有",
    de: "Diese Seite teilen",
    ko: "이 페이지 공유",
  },
  "Page link": {
    zh: "页面链接",
    ja: "ページのリンク",
    de: "Seitenlink",
    ko: "페이지 링크",
  },
  "Copy link": {
    zh: "复制链接",
    ja: "リンクをコピー",
    de: "Link kopieren",
    ko: "링크 복사",
  },
  "More sharing options": {
    zh: "更多分享方式",
    ja: "その他の共有方法",
    de: "Weitere Optionen",
    ko: "다른 방법으로 공유",
  },
  "Share on X": {
    zh: "分享到 X",
    ja: "X で共有",
    de: "Auf X teilen",
    ko: "X에 공유",
  },
  "Link copied": {
    zh: "链接已复制",
    ja: "リンクをコピーしました",
    de: "Link kopiert",
    ko: "링크를 복사했습니다",
  },
  "Select and copy the link": {
    zh: "请选中并复制链接",
    ja: "リンクを選択してコピーしてください",
    de: "Link auswählen und kopieren",
    ko: "링크를 선택해 복사하세요",
  },
  Close: { zh: "关闭", ja: "閉じる", de: "Schließen", ko: "닫기" },
  Home: { zh: "首页", ja: "ホーム", de: "Startseite", ko: "홈" },
  "Kiochan home": {
    zh: "Kiochan 首页",
    ja: "Kiochan ホーム",
    de: "Kiochan Startseite",
    ko: "Kiochan 홈",
  },
  Observations: {
    zh: "社会观察",
    ja: "社会観察",
    de: "Studien",
    ko: "사회 관찰",
  },
  "Footer navigation": {
    zh: "页脚导航",
    ja: "フッターナビゲーション",
    de: "Fußnavigation",
    ko: "하단 탐색",
  },
  "Release channels": {
    zh: "发布通道",
    ja: "リリースチャンネル",
    de: "Release-Kanäle",
  },
  "Breadcrumb navigation": {
    zh: "面包屑导航",
    ja: "パンくずリスト",
    de: "Navigationspfad",
    ko: "탐색 경로",
  },
  "Main navigation": {
    zh: "主导航",
    ja: "メインナビゲーション",
    de: "Hauptnavigation",
    ko: "기본 탐색",
  },
  "Open menu": {
    zh: "打开菜单",
    ja: "メニューを開く",
    de: "Menü öffnen",
    ko: "메뉴 열기",
  },
  "Close menu": {
    zh: "关闭菜单",
    ja: "メニューを閉じる",
    de: "Menü schließen",
    ko: "메뉴 닫기",
  },
  "Jump to a page": {
    zh: "快速跳转",
    ja: "ページに移動",
    de: "Seite aufrufen",
    ko: "페이지로 이동",
  },
  "Find a project, experiment or study": {
    zh: "查找项目、实验或研究",
    ja: "プロジェクト、実験、調査を検索",
    de: "Projekte, Experimente oder Studien suchen",
    ko: "프로젝트, 실험 또는 연구 찾기",
  },
  "Close search": {
    zh: "关闭搜索",
    ja: "検索を閉じる",
    de: "Suche schließen",
    ko: "검색 닫기",
  },
  "No matching pages": {
    zh: "没有匹配的页面",
    ja: "一致するページがありません",
    de: "Keine passenden Seiten",
    ko: "일치하는 페이지가 없습니다",
  },
  "Matching pages": {
    zh: "匹配的页面",
    ja: "一致するページ",
    de: "Passende Seiten",
    ko: "일치하는 페이지",
  },
  "Page not found": {
    zh: "页面不存在",
    ja: "ページが見つかりません",
    de: "Seite nicht gefunden",
    ko: "페이지를 찾을 수 없음",
  },
  Workspace: {
    zh: "工作区",
    ja: "ワークスペース",
    de: "Arbeitsbereich",
  },
  "Case studies of online public discourse with documented sources, sentiment analysis, and explicit observation windows.":
    {
      zh: "通过有明确截止时间的案例研究，结合原帖与情绪分析，观察网上的公共讨论。",
      ja: "対象期間を定めた事例を通じ、出典と語調の分析からオンラインの議論を読み解きます。",
      de: "Fallstudien zu öffentlichen Online-Debatten mit Quellen, Stimmungsanalysen und klaren Beobachtungszeiträumen.",
      ko: "명시된 관찰 기간과 출처, 감정 분석을 바탕으로 온라인 공론을 살펴보는 사례 연구입니다.",
    },
  "Social Observations": {
    ko: "사회 관찰",
    zh: "社会观察",
    ja: "社会観察",
    de: "Gesellschaftsbeobachtungen",
  },
  "Open the interactive dashboard": {
    ko: "대시보드 열기",
    zh: "打开互动图表",
    ja: "インタラクティブなグラフを開く",
    de: "Interaktives Dashboard öffnen",
  },
  "Read the research report": {
    ko: "연구 보고서 읽기",
    zh: "阅读研究报告",
    ja: "調査報告を読む",
    de: "Forschungsbericht lesen",
  },
  "Code, tools & little experiments.": {
    zh: "写点代码，玩点有趣的。",
    ja: "コードとツール、ちょっとした実験。",
    de: "Code, Werkzeuge & kleine Experimente.",
  },
  "A small corner of the internet": {
    zh: "互联网里的一小块地方",
    ja: "インターネットの小さな居場所",
    de: "Ein kleiner Ort im Internet",
  },
  "Hello, world.": {
    zh: "你好，世界。",
    ja: "Hello, world.",
    de: "Hallo, Welt.",
  },
  "For the fun of it.": {
    zh: "就是想玩一玩。",
    ja: "楽しむために。",
    de: "Einfach zum Spaß.",
  },
  "A few small things you can open and play with. No installation needed.": {
    zh: "一些打开就能玩的小东西，不用安装。",
    ja: "開いてすぐに試せる小さなもの。インストールは不要です。",
    de: "Kleine Dinge zum Öffnen und Ausprobieren. Ohne Installation.",
  },
  experiments: { zh: "个实验", ja: "の実験", de: "Experimente" },
  "Default shortcuts": {
    zh: "默认快捷键",
    ja: "既定のショートカット",
    de: "Standard-Tastenkürzel",
  },
  "Terminal command": {
    zh: "终端命令",
    ja: "ターミナルコマンド",
    de: "Terminal-Befehl",
  },
  "Type help to get started.": {
    zh: "输入 help 开始探索。",
    ja: "help と入力して始めましょう。",
    de: "Gib help ein, um loszulegen.",
  },
  "Available commands": {
    zh: "可用命令",
    ja: "使えるコマンド",
    de: "Verfügbare Befehle",
  },
  "Command not found. Type help.": {
    zh: "没有这个命令，试试 help。",
    ja: "コマンドが見つかりません。help をお試しください。",
    de: "Befehl nicht gefunden. Versuche help.",
  },
  "Navigate with a command, or click a shortcut.": {
    zh: "输入命令跳转，或点击快捷入口。",
    ja: "コマンドを入力するか、ショートカットをクリック。",
    de: "Navigiere per Befehl oder klicke auf eine Verknüpfung.",
  },
  "Run command": { zh: "执行命令", ja: "実行", de: "Befehl ausführen" },
  "Open the lab": { zh: "打开实验室", ja: "ラボを開く", de: "Labor öffnen" },

  "Ideas.": { zh: "让想法，", ja: "アイデアを、", de: "Ideen." },
  "In motion.": { zh: "动起来。", ja: "動かそう。", de: "In Bewegung." },
  "Independent projects / Open source": {
    zh: "独立项目 / 开源代码",
    ja: "個人プロジェクト / オープンソース",
    de: "Eigene Projekte / Open Source",
  },
  "Original digital artwork": {
    zh: "原创数字插画",
    ja: "オリジナルのデジタルアート",
    de: "Originale digitale Illustration",
  },
  "Scroll to explore": {
    zh: "向下探索",
    ja: "スクロールして探索",
    de: "Weiter entdecken",
  },
  "Tools for your next idea.": {
    zh: "为下一个想法，备好工具。",
    ja: "次のアイデアのためのツール。",
    de: "Werkzeuge für deine nächste Idee.",
  },
  "A place to play.": {
    zh: "一个尽情探索的地方。",
    ja: "遊びと実験の場所。",
    de: "Ein Ort zum Ausprobieren.",
  },
  "Small experiments in graphics, patterns, and play. Open a tab and see what happens.":
    {
      zh: "关于图形、纹样与游戏的小实验。打开一个窗口，看看会发生什么。",
      ja: "グラフィックス、模様、ゲームの小さな実験。タブを開いて試してみてください。",
      de: "Kleine Experimente mit Grafik, Mustern und Spielen. Öffne einen Tab und probiere es aus.",
    },
  "Illustrative interface study": {
    zh: "界面示意设计",
    ja: "インターフェースのイメージ",
    de: "Illustrative Oberflächenstudie",
  },
  "Explore the project": {
    zh: "探索项目",
    ja: "プロジェクトを探索",
    de: "Projekt entdecken",
  },

  "Find me on GitHub": {
    zh: "在 GitHub 找到我",
    ja: "GitHub で見る",
    de: "Auf GitHub finden",
  },
  "Browse public repositories": {
    zh: "浏览公开仓库",
    ja: "公開リポジトリを見る",
    de: "Öffentliche Repositories ansehen",
  },
  "Original project": {
    zh: "原始项目",
    ja: "元のプロジェクト",
    de: "Ursprüngliches Projekt",
  },
  "Package source & README": {
    zh: "包源码与 README",
    ja: "パッケージのソースと README",
    de: "Paketquellcode & README",
  },

  "Practical tools, interactive experiments, and the source behind them. Start with Panel Tools or explore the lab.":
    {
      zh: "实用工具、交互实验，以及它们背后的源码。从 Panel Tools 开始，或到实验室动手试试。",
      ja: "実用的なツール、インタラクティブな実験、そしてそのソース。Panel Tools を見たり、ラボで試したりできます。",
      de: "Praktische Werkzeuge, interaktive Experimente und der Quellcode dahinter. Starte mit Panel Tools oder entdecke das Labor.",
    },
  "Hi, I’m Kiochan.": {
    zh: "你好，我是 Kiochan。",
    ja: "こんにちは、Kiochan です。",
    de: "Hallo, ich bin Kiochan.",
  },
  "I build web interfaces, interactive graphics, and Windows tools. I enjoy connecting ideas to something you can open, use, and explore.":
    {
      zh: "我构建网页界面、交互图形和 Windows 工具，喜欢把想法变成可以打开、使用和探索的东西。",
      ja: "ウェブ UI、インタラクティブなグラフィックス、Windows ツールを作っています。アイデアを、開いて使って試せるものにするのが好きです。",
      de: "Ich entwickle Weboberflächen, interaktive Grafiken und Windows-Werkzeuge. Ich mache aus Ideen gerne etwas, das man öffnen, nutzen und erkunden kann.",
    },
  "More about me": {
    zh: "更多关于我",
    ja: "私について詳しく",
    de: "Mehr über mich",
  },

  "Windows desktop tool": {
    zh: "Windows 桌面工具",
    ja: "Windows デスクトップツール",
    de: "Windows-Desktopwerkzeug",
  },
  "Experimental trial": {
    zh: "实验性试用",
    ja: "実験的な試用版",
    de: "Experimentelle Testversion",
  },
  "Selected project": {
    zh: "精选项目",
    ja: "注目のプロジェクト",
    de: "Ausgewähltes Projekt",
  },
  "View project": {
    zh: "查看项目",
    ja: "プロジェクトを見る",
    de: "Projekt ansehen",
  },
  "Tools to use. Ideas to explore.": {
    zh: "实用工具，探索想法。",
    ja: "使えるツール。試せるアイデア。",
    de: "Werkzeuge nutzen. Ideen erkunden.",
  },
  "Read the source, try an experiment, or explore Panel Tools for Photoshop.": {
    zh: "阅读源码、体验实验，或了解为 Photoshop 开发的 Panel Tools。",
    ja: "ソースを読み、実験を試し、Photoshop 向けの Panel Tools をご覧ください。",
    de: "Lies den Quellcode, probiere ein Experiment aus oder entdecke Panel Tools für Photoshop.",
  },
  "Read the source, try an experiment, or explore MiCoPi for Windows.": {
    zh: "阅读源码、体验实验，或了解 Windows 绘画工具 MiCoPi。",
    ja: "ソースを読み、実験を試し、Windows 向けの MiCoPi をご覧ください。",
    de: "Lies den Quellcode, probiere ein Experiment aus oder entdecke MiCoPi für Windows.",
  },
  "Early development": {
    zh: "早期开发",
    ja: "開発初期",
    de: "Frühe Entwicklung",
  },
  "Visit website": {
    zh: "访问官网",
    ja: "公式サイトへ",
    de: "Zur Website",
  },
  [micopi.summary]: {
    zh: "面向动漫插画和漫画创作的开源 Windows 绘画软件。",
    ja: "アニメやマンガを描く人のための、Windows 向けオープンソースのペイントソフトです。",
    de: "Ein quelloffenes Malprogramm für Anime- und Manga-Zeichnungen unter Windows.",
  },
  "Bring Photoshop panels close to your pointer with configurable shortcuts, panel mirroring, and real-window recall.":
    {
      zh: "通过可配置快捷键、面板镜像与真实窗口召回，将 Photoshop 面板带到指针附近。",
      ja: "設定可能なショートカット、パネルのミラー表示、実ウィンドウの呼び出しで Photoshop パネルをポインターの近くへ。",
      de: "Photoshop-Panels per konfigurierbaren Tastenkürzeln, Spiegelung und Fensterabruf in die Nähe des Mauszeigers bringen.",
    },
  "Targets Photoshop 2019 and later on Windows x64. Photoshop runtime compatibility has not been verified.":
    {
      zh: "面向 Windows x64 上的 Photoshop 2019 及更高版本。Photoshop 运行兼容性尚未验证。",
      ja: "Windows x64 の Photoshop 2019 以降を対象としています。Photoshop 上での動作互換性は未検証です。",
      de: "Ziel ist Photoshop 2019 und neuer unter Windows x64. Die Laufzeitkompatibilität mit Photoshop ist noch nicht verifiziert.",
    },
  "Five configurable slots": {
    zh: "五个可配置槽位",
    ja: "5つの設定可能なスロット",
    de: "Fünf konfigurierbare Plätze",
  },
  "Bind a panel, mode, and shortcut to each slot. Default Alt+1–5 shortcuts toggle summon and close or restore.":
    {
      zh: "为每个槽位绑定面板、模式和快捷键。默认 Alt+1–5 切换召出与关闭或恢复。",
      ja: "各スロットにパネル、モード、ショートカットを設定できます。既定の Alt+1–5 で呼び出しと終了・復元を切り替えます。",
      de: "Jedem Platz ein Panel, einen Modus und ein Tastenkürzel zuweisen. Alt+1–5 schaltet standardmäßig zwischen Aufrufen und Schließen bzw. Wiederherstellen um.",
    },
  "Mirror or move": {
    zh: "镜像或移动",
    ja: "ミラー表示または移動",
    de: "Spiegeln oder verschieben",
  },
  "Mirror a panel and forward mouse-compatible messages, or temporarily move an explicitly bound floating panel and restore its recorded position.":
    {
      zh: "镜像面板并转发兼容鼠标的消息，或临时移动已明确绑定的浮动面板，然后恢复其记录位置。",
      ja: "パネルをミラー表示してマウス互換メッセージを転送するか、明示的に登録したフローティングパネルを一時移動し、記録した位置へ復元します。",
      de: "Ein Panel spiegeln und mauskompatible Nachrichten weiterleiten oder ein ausdrücklich zugeordnetes schwebendes Panel vorübergehend verschieben und seine gespeicherte Position wiederherstellen.",
    },
  "Recovery and limits": {
    zh: "恢复与限制",
    ja: "復元と制限",
    de: "Wiederherstellung und Grenzen",
  },
  "Recovery records support restoring moved panels. Native pen pressure, tilt, eraser, and Wintab forwarding are not implemented.":
    {
      zh: "恢复记录用于还原被移动的面板。尚未实现原生压感、倾斜、橡皮擦及 Wintab 转发。",
      ja: "復元記録で移動したパネルを戻せます。ネイティブの筆圧、傾き、消しゴム、Wintab の転送は未実装です。",
      de: "Wiederherstellungsdaten helfen beim Zurücksetzen verschobener Panels. Native Weiterleitung von Stiftdruck, Neigung, Radierer und Wintab ist nicht implementiert.",
    },
  "Skills in practice": {
    zh: "实践中的技能",
    ja: "実践でのスキル",
    de: "Kompetenzen in der Praxis",
  },
  "Grounded in public code": {
    zh: "以公开代码为依据",
    ja: "公開コードに基づいて",
    de: "Auf öffentlichen Code gestützt",
  },
  "View the code": { zh: "查看代码", ja: "コードを見る", de: "Code ansehen" },
  "Origins & attribution": {
    zh: "来源与署名",
    ja: "由来とクレジット",
    de: "Herkunft und Namensnennung",
  },
  "I build web interfaces, interactive graphics, and practical desktop tools. My public projects connect React and TypeScript with browser rendering, native Windows APIs, and repeatable builds.":
    {
      zh: "我构建网页界面、交互图形和实用桌面工具。公开项目将 React、TypeScript 与浏览器渲染、原生 Windows API 及可重复构建连接起来。",
      ja: "ウェブ UI、インタラクティブなグラフィックス、実用的なデスクトップツールを作っています。公開プロジェクトでは React と TypeScript をブラウザー描画、Windows API、再現可能なビルドと組み合わせています。",
      de: "Ich entwickle Weboberflächen, interaktive Grafiken und praktische Desktopwerkzeuge. Meine öffentlichen Projekte verbinden React und TypeScript mit Browserdarstellung, nativen Windows-APIs und wiederholbaren Builds.",
    },
  "The strongest thread across these projects is integration: connecting an interface to a rendering engine, a native window, or a release workflow. The public code shows hands-on work across these boundaries, rather than a single narrow stack.":
    {
      zh: "这些项目最突出的共同点是集成：将界面连接到渲染引擎、原生窗口或发布流程。公开代码展示了跨越这些边界的实际工作，而不仅限于单一技术栈。",
      ja: "これらのプロジェクトに共通する強みは、UI と描画エンジン、ネイティブウィンドウ、リリース工程をつなぐ統合です。公開コードからは、ひとつの技術領域にとどまらない実装経験が読み取れます。",
      de: "Der stärkste gemeinsame Faden ist Integration: Oberflächen mit Rendering-Engines, nativen Fenstern oder Release-Abläufen verbinden. Der öffentliche Code zeigt praktische Arbeit über diese Grenzen hinweg.",
    },
  "React & TypeScript": {
    zh: "React 与 TypeScript",
    ja: "React と TypeScript",
    de: "React & TypeScript",
  },
  "Typed component APIs, stateful controls, and reusable viewer interfaces. The public react-cubism library exposes model parameters, view transforms, and event callbacks through React.":
    {
      zh: "类型化组件 API、有状态控件与可复用查看器界面。公开的 react-cubism 库通过 React 暴露模型参数、视图变换和事件回调。",
      ja: "型付きコンポーネント API、状態を持つ操作部、再利用できるビューアー。公開の react-cubism ライブラリは、モデルパラメーター、表示変換、イベントコールバックを React で提供します。",
      de: "Typisierte Komponenten-APIs, zustandsbehaftete Steuerungen und wiederverwendbare Viewer. Die öffentliche react-cubism-Bibliothek stellt Modellparameter, Ansichtstransformationen und Ereignis-Callbacks über React bereit.",
    },
  "Interactive graphics": {
    zh: "交互图形",
    ja: "インタラクティブグラフィックス",
    de: "Interaktive Grafik",
  },
  "Browser experiments combine rendering and simulation. Liquid Playground connects React controls to a WebAssembly physics engine and a canvas-based renderer.":
    {
      zh: "浏览器实验结合渲染与模拟。Liquid Playground 将 React 控件连接到 WebAssembly 物理引擎和基于 Canvas 的渲染器。",
      ja: "ブラウザーの実験で描画とシミュレーションを組み合わせています。Liquid Playground は React の操作部を WebAssembly 物理エンジンと Canvas 描画につなぎます。",
      de: "Browserexperimente verbinden Darstellung und Simulation. Liquid Playground verbindet React-Steuerungen mit einer WebAssembly-Physikengine und einem Canvas-Renderer.",
    },
  "Windows tooling": {
    zh: "Windows 工具开发",
    ja: "Windows ツール開発",
    de: "Windows-Werkzeuge",
  },
  "Panel Tools brings C# and WinForms together with native window handling, configurable hotkeys, and panel recovery. Its Photoshop runtime compatibility remains unverified.":
    {
      zh: "Panel Tools 结合 C#、WinForms、原生窗口操作、可配置快捷键和面板恢复。其 Photoshop 运行兼容性仍未验证。",
      ja: "Panel Tools は C# と WinForms に、ネイティブウィンドウ操作、設定可能なホットキー、パネル復元を組み合わせています。Photoshop 上での動作互換性は未検証です。",
      de: "Panel Tools verbindet C# und WinForms mit nativer Fenstersteuerung, konfigurierbaren Hotkeys und Panel-Wiederherstellung. Die Photoshop-Laufzeitkompatibilität ist noch nicht verifiziert.",
    },
  "Builds & delivery": {
    zh: "构建与交付",
    ja: "ビルドと配布",
    de: "Builds & Auslieferung",
  },
  "Panel Tools uses GitHub Actions for checked Windows builds, packaged artifacts, and separate development and production publication. Build checks are kept distinct from runtime verification.":
    {
      zh: "Panel Tools 使用 GitHub Actions 执行 Windows 构建检查、产物打包以及独立的开发和正式渠道发布。构建检查与运行时验证明确区分。",
      ja: "Panel Tools は GitHub Actions で Windows ビルドの検証、成果物のパッケージ化、開発版と正式版の個別公開を行います。ビルド検証と実行時検証は区別しています。",
      de: "Panel Tools nutzt GitHub Actions für geprüfte Windows-Builds, Pakete und getrennte Entwicklungs- und Produktionsveröffentlichungen. Build-Prüfungen und Laufzeitverifikation bleiben getrennt.",
    },
  "Some public repositories are forks or experiments. Lattice Generator credits MoonMoonCha’s original work and describes this fork as independently maintained. Repository presence alone is not a claim of original authorship.":
    {
      zh: "部分公开仓库是派生项目或实验。Lattice Generator 注明原作者 MoonMoonCha，并说明该分支独立维护。仓库存在本身并不代表原创归属。",
      ja: "公開リポジトリにはフォークや実験もあります。Lattice Generator は MoonMoonCha の原作を明記し、このフォークを独立して保守していると説明しています。リポジトリの所有だけで原作者であるとは主張しません。",
      de: "Einige öffentliche Repositories sind Forks oder Experimente. Lattice Generator nennt MoonMoonCha als Urheber und beschreibt den Fork als unabhängig gepflegt. Ein Repository zu besitzen bedeutet nicht, dessen ursprünglicher Autor zu sein.",
    },
  "Hi, I’m Kiochan. I build things for the web, explore practical ideas, and make tools to try.":
    {
      zh: "你好，我是 Kiochan。我构建网页项目、探索实用想法，也开发可以动手体验的工具。",
      ja: "こんにちは、Kiochan です。ウェブで動くものを作り、実用的なアイデアを試し、使えるツールを開発しています。",
      de: "Hallo, ich bin Kiochan. Ich entwickle fürs Web, erprobe praktische Ideen und baue Werkzeuge zum Ausprobieren.",
    },
  "This page may have moved, or the address may be incomplete. Find your way back to the projects and experiments.":
    {
      zh: "页面可能已移动，或地址不完整。请返回项目和实验继续浏览。",
      ja: "ページが移動したか、アドレスが不完全かもしれません。プロジェクトや実験から探してみてください。",
      de: "Die Seite wurde möglicherweise verschoben oder die Adresse ist unvollständig. Zurück zu den Projekten und Experimenten.",
    },

  "Source on GitHub": {
    ko: "GitHub 소스 코드",
    zh: "GitHub 源码",
    ja: "GitHub のソース",
    de: "Quellcode auf GitHub",
  },
  "Explore runnable experiments in the lab or browse public repositories on GitHub.":
    {
      zh: "在实验室体验可运行的实验，或在 GitHub 浏览公开仓库。",
      ja: "ラボで実験を試したり、GitHub で公開リポジトリを閲覧できます。",
      de: "Probiere Experimente im Labor aus oder stöbere in den öffentlichen Repositories auf GitHub.",
    },
  "The source for this website is available on GitHub.": {
    zh: "本网站的源码可在 GitHub 查看。",
    ja: "このサイトのソースは GitHub で公開しています。",
    de: "Der Quellcode dieser Website ist auf GitHub verfügbar.",
  },
  "Website issues": {
    zh: "网站问题反馈",
    ja: "サイトの不具合報告",
    de: "Website-Probleme melden",
  },

  "A personal corner of the internet": {
    zh: "互联网中的个人角落",
    ja: "インターネットの小さな居場所",
    de: "Ein persönlicher Ort im Internet",
  },
  "Curiosity,": {
    zh: "好奇心，",
    ja: "好奇心を、",
    de: "Neugier,",
  },
  "turned into": {
    zh: "化为",
    ja: "かたちにする",
    de: "verwandelt in",
  },
  "code.": {
    zh: "代码。",
    ja: "コード。",
    de: "Code.",
  },
  "Hi, I’m Kiochan. I build things for the web, explore practical ideas, and keep notes along the way.":
    {
      zh: "你好，我是 Kiochan。我构建网页项目，探索实用想法，并记录过程。",
      ja: "こんにちは、Kiochan です。ウェブで動くものを作り、実用的なアイデアを試し、その過程を記録しています。",
      de: "Hallo, ich bin Kiochan. Ich entwickle fürs Web, erprobe praktische Ideen und halte meine Erfahrungen fest.",
    },
  "Explore the lab": {
    zh: "探索实验室",
    ja: "ラボを探索",
    de: "Das Labor entdecken",
  },
  "A little about me": {
    zh: "关于我",
    ja: "私について",
    de: "Über mich",
  },
  "experiments / one home": {
    zh: "个实验 / 一个家",
    ja: "の実験 / ひとつの場所",
    de: "Experimente / ein Zuhause",
  },
  "Enter the lab ↗": {
    zh: "进入实验室 ↗",
    ja: "ラボへ ↗",
    de: "Zum Labor ↗",
  },
  "01 / Selected work": {
    zh: "01 / 精选项目",
    ja: "01 / ピックアップ",
    de: "01 / Ausgewählte Projekte",
  },
  "Things I’ve been making.": {
    zh: "最近在做的东西。",
    ja: "最近作っているもの。",
    de: "Woran ich arbeite.",
  },
  "All projects": {
    zh: "所有项目",
    ja: "すべてのプロジェクト",
    de: "Alle Projekte",
  },
  "A few guiding principles": {
    zh: "一些基本原则",
    ja: "大切にしていること",
    de: "Ein paar Leitgedanken",
  },
  "Useful over complicated.": {
    zh: "实用胜于复杂。",
    ja: "複雑さより使いやすさ。",
    de: "Nützlich statt kompliziert.",
  },
  "Room to keep exploring.": {
    zh: "为探索留出空间。",
    ja: "探求を続ける余地。",
    de: "Raum zum Weiterentdecken.",
  },
  "Clear interfaces, small boundaries, and tools that earn their place. This site is a place to put those ideas into practice.":
    {
      zh: "清晰的界面、明确的边界，以及真正有用的工具。这个网站是实践这些想法的地方。",
      ja: "わかりやすい画面、小さく明確な境界、役に立つ道具。このサイトで、その考えを実践しています。",
      de: "Klare Oberflächen, überschaubare Grenzen und Werkzeuge, die sich bewähren. Auf dieser Website setze ich diese Ideen um.",
    },
  "More about this space": {
    zh: "了解这个空间",
    ja: "この場所について",
    de: "Mehr über diesen Ort",
  },
  "02 / From the notebook": {
    zh: "02 / 笔记摘录",
    ja: "02 / ノートから",
    de: "02 / Aus dem Notizbuch",
  },
  "Notes on the process.": {
    zh: "过程中的笔记。",
    ja: "制作の過程を記録。",
    de: "Notizen zum Entstehen.",
  },
  "All notes": {
    zh: "所有笔记",
    ja: "すべてのノート",
    de: "Alle Notizen",
  },
  Lab: {
    ko: "실험실",
    zh: "实验室",
    ja: "ラボ",
    de: "Labor",
  },
  Projects: {
    ko: "프로젝트",
    zh: "项目",
    ja: "プロジェクト",
    de: "Projekte",
  },
  Releases: {
    zh: "发布",
    ja: "リリース",
    de: "Releases",
  },
  Notes: {
    zh: "笔记",
    ja: "ノート",
    de: "Notizen",
  },
  About: {
    ko: "소개",
    zh: "关于",
    ja: "紹介",
    de: "Über mich",
  },
  Contact: {
    ko: "연락처",
    zh: "联系",
    ja: "連絡先",
    de: "Kontakt",
  },
  "Made with care. Always a work in progress.": {
    ko: "정성을 다해 만들고 꾸준히 개선하고 있습니다.",
    zh: "用心构建，持续完善。",
    ja: "丁寧に作り、少しずつ育てています。",
    de: "Mit Sorgfalt gemacht. Immer in Arbeit.",
  },
  "Get in touch": {
    ko: "문의하기",
    zh: "联系我",
    ja: "連絡する",
    de: "Kontakt aufnehmen",
  },
  "About this site": {
    zh: "关于本站",
    ja: "このサイトについて",
    de: "Über diese Website",
  },
  "Keep in touch": {
    zh: "保持联系",
    ja: "つながる",
    de: "In Verbindung bleiben",
  },
  "A question, an idea, a hello.": {
    zh: "问题、想法，或一句你好。",
    ja: "質問も、アイデアも、ご挨拶も。",
    de: "Eine Frage, eine Idee, ein Hallo.",
  },
  "Find a way to connect": {
    zh: "找到联系方式",
    ja: "連絡先を見る",
    de: "Kontaktmöglichkeiten",
  },
  "Behind the projects": {
    zh: "项目背后",
    ja: "プロジェクトの背景",
    de: "Hinter den Projekten",
  },
  "Hello, I’m Kiochan": {
    zh: "你好，我是 Kiochan",
    ja: "こんにちは、Kiochan です",
    de: "Hallo, ich bin Kiochan",
  },
  "This is where I collect what I’m building and write down the ideas worth keeping.":
    {
      zh: "这里收集我正在构建的项目，并记录值得保留的想法。",
      ja: "作っているものをまとめ、残しておきたいアイデアを書き留める場所です。",
      de: "Hier sammle ich meine Projekte und halte Ideen fest, die es wert sind.",
    },
  "My interests meet around web development, practical tools, and making software easier to live with. Some projects start with a useful problem; others start with a simple question: what happens if I try this?":
    {
      zh: "我关注网页开发、实用工具，以及如何让软件更易用。有些项目始于实际问题，有些则始于一个简单的问题：试试这个会怎样？",
      ja: "ウェブ開発や実用的なツール、使いやすいソフトウェアに関心があります。身近な課題から始まるものも、「試したらどうなる？」という疑問から始まるものもあります。",
      de: "Mich interessieren Webentwicklung, praktische Werkzeuge und Software, die den Alltag erleichtert. Manche Projekte beginnen mit einem konkreten Problem, andere mit der Frage: Was passiert, wenn ich das ausprobiere?",
    },
  "Think of this space as a working notebook. Projects have context, notes describe actual decisions, and there is always room for the next experiment.":
    {
      zh: "把这里当作一本持续更新的工作笔记：项目有背景，笔记记录真实决策，也始终为下一个实验留有空间。",
      ja: "ここは制作中のノートのような場所です。プロジェクトの背景や実際の判断を記し、次の実験の余地も残しています。",
      de: "Dieser Ort ist ein Arbeitsnotizbuch. Projekte bekommen Kontext, Notizen erklären konkrete Entscheidungen, und das nächste Experiment hat immer Platz.",
    },
  "Find me on GitHub ↗": {
    zh: "在 GitHub 找到我 ↗",
    ja: "GitHub で見る ↗",
    de: "Auf GitHub finden ↗",
  },
  "About this space": {
    zh: "关于这个空间",
    ja: "この場所について",
    de: "Über diesen Ort",
  },
  "Small pieces. Clear boundaries.": {
    zh: "小模块，清晰边界。",
    ja: "小さな部品。明確な境界。",
    de: "Kleine Bausteine. Klare Grenzen.",
  },
  "A shared palette, independent of the UI library.": {
    zh: "独立于 UI 库的共享配色。",
    ja: "UI ライブラリに依存しない共通パレット。",
    de: "Eine gemeinsame Palette, unabhängig von der UI-Bibliothek.",
  },
  "Public pages that do not need a database to render.": {
    zh: "无需数据库即可渲染的公开页面。",
    ja: "データベースなしで表示できる公開ページ。",
    de: "Öffentliche Seiten, die ohne Datenbank gerendert werden.",
  },
  "A remembered theme preference, with system mode by default.": {
    zh: "记住主题偏好，默认跟随系统。",
    ja: "テーマ設定を保存し、初期設定ではシステムに合わせます。",
    de: "Gespeicherte Theme-Einstellung, standardmäßig dem System folgend.",
  },
  "Versioned releases, with checks before deployment.": {
    zh: "带版本的发布，部署前完成检查。",
    ja: "バージョン付きリリースとデプロイ前の検証。",
    de: "Versionierte Releases mit Prüfungen vor dem Deployment.",
  },
  "Explore the site project →": {
    zh: "查看网站项目 →",
    ja: "サイトのプロジェクトを見る →",
    de: "Zum Website-Projekt →",
  },
  "Say hello": {
    zh: "打个招呼",
    ja: "ご挨拶",
    de: "Hallo sagen",
  },
  "Good things start": {
    zh: "美好的事情",
    ja: "よいことは",
    de: "Gute Dinge beginnen",
  },
  "with a conversation": {
    zh: "始于一次交流",
    ja: "会話から始まる",
    de: "mit einem Gespräch",
  },
  "Have a question, spotted a bug, or want to share an idea? You can find me on GitHub or LinkedIn. For something project-specific, its issue tracker is the best place to start.":
    {
      zh: "有问题、发现了缺陷，或想分享想法？可以在 GitHub 或 LinkedIn 找到我。与具体项目有关的问题，建议从该项目的 Issues 开始。",
      ja: "質問、不具合、アイデアがあれば GitHub や LinkedIn へどうぞ。個別のプロジェクトに関する内容は、その Issues から始めるのがおすすめです。",
      de: "Fragen, einen Fehler gefunden oder eine Idee? Du findest mich auf GitHub oder LinkedIn. Für projektspezifische Themen ist der jeweilige Issue-Tracker der beste Einstieg.",
    },
  "Connect on LinkedIn": {
    zh: "在 LinkedIn 联系我",
    ja: "LinkedIn でつながる",
    de: "Auf LinkedIn vernetzen",
  },
  "Kiochan on GitHub": {
    zh: "GitHub 上的 Kiochan",
    ja: "GitHub の Kiochan",
    de: "Kiochan auf GitHub",
  },
  "Start with a project.": {
    zh: "从项目开始。",
    ja: "プロジェクトから始める。",
    de: "Mit einem Projekt beginnen.",
  },
  "A little context makes it easier to have a useful conversation. Include the project, what you tried, and what you expected.":
    {
      zh: "提供一些背景有助于交流。请说明项目、尝试过的操作，以及预期结果。",
      ja: "背景があると話が進めやすくなります。プロジェクト名、試したこと、期待した結果を添えてください。",
      de: "Etwas Kontext hilft weiter: Nenne das Projekt, was du ausprobiert hast und welches Ergebnis du erwartet hast.",
    },
  "Questions, ideas, and issue reports": {
    zh: "问题、想法与缺陷报告",
    ja: "質問・アイデア・不具合報告",
    de: "Fragen, Ideen und Fehlermeldungen",
  },
  "The work": {
    zh: "作品",
    ja: "制作物",
    de: "Die Arbeit",
  },
  "Projects & experiments": {
    zh: "项目与实验",
    ja: "プロジェクトと実験",
    de: "Projekte & Experimente",
  },
  "A curated look at things I’ve built and explored. Each project has a little context and a path to the source.":
    {
      zh: "精选构建和探索过的项目，每个项目都附有背景介绍与源码入口。",
      ja: "作ったものや試したものをまとめました。各プロジェクトに背景とソースへのリンクがあります。",
      de: "Eine Auswahl meiner Projekte und Experimente, jeweils mit etwas Kontext und einem Weg zum Quellcode.",
    },
  "There’s more in the archive.": {
    zh: "归档中还有更多。",
    ja: "ほかの制作物もあります。",
    de: "Im Archiv gibt es mehr.",
  },
  "Browse public repositories ↗": {
    zh: "浏览公开仓库 ↗",
    ja: "公開リポジトリを見る ↗",
    de: "Öffentliche Repositories ansehen ↗",
  },
  "← All projects": {
    zh: "← 所有项目",
    ja: "← すべてのプロジェクト",
    de: "← Alle Projekte",
  },
  "Explore the source": {
    zh: "查看源码",
    ja: "ソースを見る",
    de: "Quellcode ansehen",
  },
  "A closer look": {
    zh: "进一步了解",
    ja: "詳しく見る",
    de: "Genauer betrachtet",
  },
  "Questions about this project?": {
    zh: "对这个项目有疑问？",
    ja: "このプロジェクトについて質問がありますか？",
    de: "Fragen zu diesem Projekt?",
  },
  "The notebook": {
    zh: "笔记本",
    ja: "ノートブック",
    de: "Das Notizbuch",
  },
  "Thinking out loud": {
    zh: "思考随笔",
    ja: "考えを書き留める",
    de: "Gedanken festhalten",
  },
  "Short notes on design decisions, useful boundaries, and the process of making things for the web.":
    {
      zh: "关于设计决策、实用边界和网页构建过程的简短笔记。",
      ja: "設計の判断、役立つ境界、ウェブ制作の過程についての短い記録。",
      de: "Kurze Notizen zu Designentscheidungen, sinnvollen Grenzen und der Arbeit fürs Web.",
    },
  "← All notes": {
    zh: "← 所有笔记",
    ja: "← すべてのノート",
    de: "← Alle Notizen",
  },
  "min read": {
    zh: "分钟阅读",
    ja: "分で読めます",
    de: "Min. Lesezeit",
  },
  "See these ideas in this website’s project →": {
    zh: "在网站项目中了解这些想法 →",
    ja: "サイトのプロジェクトで実例を見る →",
    de: "Diese Ideen im Website-Projekt ansehen →",
  },
  "In this note": {
    zh: "本文目录",
    ja: "このノートの内容",
    de: "In dieser Notiz",
  },
  "The lab": {
    zh: "实验室",
    ja: "ラボ",
    de: "Das Labor",
  },
  "Small ideas. Open tabs": {
    zh: "小想法，新窗口",
    ja: "小さなアイデア。開いたタブ",
    de: "Kleine Ideen. Offene Tabs",
  },
  "A home for the useful, the curious, and the just-for-fun. These are little projects to open and play with, all in one place.":
    {
      zh: "实用、好奇与纯粹乐趣的集合。在这里打开这些小项目，动手试试。",
      ja: "便利なもの、気になるもの、遊びのためのもの。開いて試せる小さなプロジェクトを集めています。",
      de: "Ein Ort für Nützliches, Neugieriges und Spaßprojekte. Kleine Projekte zum Öffnen und Ausprobieren, alle an einem Platz.",
    },
  "An evolving collection. More experiments will find their way here.": {
    zh: "持续更新的集合，更多实验会陆续加入。",
    ja: "少しずつ増えていく実験のコレクションです。",
    de: "Eine wachsende Sammlung. Weitere Experimente kommen hinzu.",
  },
  "All experiments": {
    zh: "所有实验",
    ja: "すべての実験",
    de: "Alle Experimente",
  },
  "Small projects, one home.": {
    zh: "小项目，一个家。",
    ja: "小さなプロジェクト、ひとつの場所。",
    de: "Kleine Projekte, ein Zuhause.",
  },
  "An evolving collection of things to try.": {
    zh: "持续增加的可体验项目。",
    ja: "試せるものを少しずつ増やしています。",
    de: "Eine wachsende Sammlung zum Ausprobieren.",
  },
  "Switch experiment": {
    zh: "切换实验",
    ja: "実験を切り替える",
    de: "Experiment wechseln",
  },
  "Lab projects": {
    zh: "实验室项目",
    ja: "ラボのプロジェクト",
    de: "Laborprojekte",
  },
  "Lab sidebar": {
    zh: "实验室侧栏",
    ja: "ラボのサイドバー",
    de: "Labor-Seitenleiste",
  },
  "Open experiment": {
    zh: "打开实验",
    ja: "実験を開く",
    de: "Experiment öffnen",
  },
  "Read the game engine source · TypeScript": {
    zh: "阅读游戏引擎源码 · TypeScript",
    ja: "ゲームエンジンのソースを読む · TypeScript",
    de: "Spielengine-Quellcode lesen · TypeScript",
  },
  "This is the engine running above. Input, rendering, and React controls live alongside it in the project package.":
    {
      zh: "这是上方实际运行的引擎。输入处理、渲染和 React 控件位于同一个项目包中。",
      ja: "上で動いているエンジンです。入力処理、描画、React の操作部分も同じパッケージにあります。",
      de: "Dies ist die oben laufende Engine. Eingabe, Darstellung und React-Steuerung liegen im selben Projektpaket.",
    },
  "Further development continues here, in the Kiochan monorepo.": {
    zh: "后续开发在 Kiochan monorepo 中继续。",
    ja: "今後の開発は Kiochan のモノレポで続きます。",
    de: "Die Weiterentwicklung findet hier im Kiochan-Monorepo statt.",
  },
  "Original project ↗": {
    zh: "原始项目 ↗",
    ja: "元のプロジェクト ↗",
    de: "Ursprüngliches Projekt ↗",
  },
  "Package source & README ↗": {
    zh: "包源码与 README ↗",
    ja: "パッケージのソースと README ↗",
    de: "Paketquellcode & README ↗",
  },
  "Built to be used": {
    zh: "为使用而构建",
    ja: "使うためのソフトウェア",
    de: "Zum Verwenden gebaut",
  },
  "Fresh builds": {
    zh: "最新构建",
    ja: "最新ビルド",
    de: "Aktuelle Builds",
  },
  "Downloads, release notes, and the details worth reading before you install.":
    {
      zh: "下载、发布说明，以及安装前值得了解的信息。",
      ja: "ダウンロード、リリースノート、インストール前に確認したい情報。",
      de: "Downloads, Release-Notizen und Details, die du vor der Installation lesen solltest.",
    },
  "Prod · publication channel": {
    zh: "Prod · 正式发布渠道",
    ja: "Prod · 公開チャンネル",
    de: "Prod · Veröffentlichungskanal",
  },
  "Dev · development builds": {
    zh: "Dev · 开发构建",
    ja: "Dev · 開発ビルド",
    de: "Dev · Entwicklungsbuilds",
  },
  "Latest only, in each channel": {
    zh: "每个渠道仅保留最新版",
    ja: "各チャンネルの最新版のみ",
    de: "Nur die neueste Version je Kanal",
  },
  "Software release": {
    zh: "软件发布",
    ja: "ソフトウェアリリース",
    de: "Software-Release",
  },
  "Release notes & downloads": {
    zh: "发布说明与下载",
    ja: "リリースノートとダウンロード",
    de: "Release-Notizen & Downloads",
  },
  "Nothing published yet.": {
    zh: "暂未发布。",
    ja: "まだ公開されていません。",
    de: "Noch nichts veröffentlicht.",
  },
  "When a release is published, its latest downloads and installation notes will appear here. Production and development are kept separate.":
    {
      zh: "发布后，最新下载与安装说明会显示在这里。正式与开发渠道相互独立。",
      ja: "公開されると、最新のダウンロードとインストール手順がここに表示されます。正式版と開発版は別々です。",
      de: "Nach einer Veröffentlichung erscheinen hier die neuesten Downloads und Installationshinweise. Produktion und Entwicklung bleiben getrennt.",
    },
  "Explore the projects": {
    zh: "探索项目",
    ja: "プロジェクトを見る",
    de: "Projekte entdecken",
  },
  "A successful build is not the same as runtime compatibility. Check the release notes for supported targets, verification status, and known limitations.":
    {
      zh: "构建成功不代表运行时兼容。请阅读发布说明中的支持平台、验证状态及已知限制。",
      ja: "ビルド成功は動作互換性を保証しません。対応環境、検証状況、既知の制限はリリースノートをご確認ください。",
      de: "Ein erfolgreicher Build garantiert keine Laufzeitkompatibilität. Unterstützte Plattformen, Prüfstatus und bekannte Einschränkungen stehen in den Release-Notizen.",
    },
  "← All releases": {
    zh: "← 所有发布",
    ja: "← すべてのリリース",
    de: "← Alle Releases",
  },
  "The latest, in two channels": {
    zh: "两个渠道，各自最新",
    ja: "2つのチャンネルの最新版",
    de: "Das Neueste aus zwei Kanälen",
  },
  Version: {
    zh: "版本",
    ja: "バージョン",
    de: "Version",
  },
  Published: {
    zh: "发布时间",
    ja: "公開日",
    de: "Veröffentlicht",
  },
  "Latest download": {
    zh: "最新下载",
    ja: "最新版ダウンロード",
    de: "Neuester Download",
  },
  "SHA256 checksum": {
    zh: "SHA256 校验和",
    ja: "SHA256 チェックサム",
    de: "SHA256-Prüfsumme",
  },
  "Compatibility targets": {
    zh: "兼容目标",
    ja: "対応環境",
    de: "Zielplattformen",
  },
  "Only the latest build is retained in this channel. This download address stays the same when a new build is published.":
    {
      zh: "此渠道仅保留最新构建。新构建发布后，下载地址保持不变。",
      ja: "このチャンネルには最新ビルドのみを保持します。新しいビルドが公開されてもダウンロード先は変わりません。",
      de: "Dieser Kanal behält nur den neuesten Build. Die Downloadadresse bleibt bei einer neuen Veröffentlichung gleich.",
    },
  "Analytics preferences": {
    ko: "분석 설정",
    zh: "访问统计偏好",
    ja: "アクセス解析の設定",
    de: "Analyse-Einstellungen",
  },
  "This site counts total page views without cookies. Allow Google Analytics to also measure website usage with cookies? You can change your choice in the footer.":
    {
      ko: "이 사이트는 쿠키 없이 전체 페이지 조회 수를 집계합니다. Google Analytics에서 쿠키를 이용해 사이트 사용량도 측정하도록 허용하시겠어요? 페이지 하단에서 언제든지 선택을 변경할 수 있습니다.",
      zh: "本站不使用 Cookie 即可统计页面浏览总量。是否也允许 Google Analytics 使用 Cookie 分析网站使用情况？你可以在页脚更改选择。",
      ja: "このサイトは Cookie を使わずにページ閲覧数を集計します。Google Analytics による Cookie を使った利用状況の測定も許可しますか？選択はフッターで変更できます。",
      de: "Diese Website zählt Seitenaufrufe ohne Cookies. Darf Google Analytics die Nutzung zusätzlich mit Cookies messen? Du kannst deine Auswahl in der Fußzeile ändern.",
    },
  "Decline analytics": {
    ko: "분석 거부",
    zh: "拒绝统计",
    ja: "解析を拒否",
    de: "Analyse ablehnen",
  },
  "Allow analytics": {
    ko: "분석 허용",
    zh: "允许统计",
    ja: "解析を許可",
    de: "Analyse erlauben",
  },
  "Skip to content": {
    ko: "본문 바로 가기",
    zh: "跳转到内容",
    ja: "本文へスキップ",
    de: "Zum Inhalt springen",
  },
  "404 / A wrong turn": {
    zh: "404 / 走错路了",
    ja: "404 / 道を間違えたようです",
    de: "404 / Falsch abgebogen",
  },
  "Nothing here. Plenty to explore.": {
    zh: "这里没有内容，还有更多可探索。",
    ja: "ここにはありませんが、ほかにも探索できます。",
    de: "Hier ist nichts. Aber viel zu entdecken.",
  },
  "This page may have moved, or the address may be incomplete. Find your way back to the projects and notes.":
    {
      zh: "页面可能已移动，或地址不完整。请返回项目和笔记继续浏览。",
      ja: "ページが移動したか、アドレスが不完全かもしれません。プロジェクトやノートから探してみてください。",
      de: "Die Seite wurde möglicherweise verschoben oder die Adresse ist unvollständig. Zurück zu den Projekten und Notizen.",
    },
  "Back home": {
    zh: "返回首页",
    ja: "ホームへ戻る",
    de: "Zur Startseite",
  },
  "Explore projects": {
    zh: "探索项目",
    ja: "プロジェクトを見る",
    de: "Projekte entdecken",
  },
  "Please wait. The content will appear here.": {
    zh: "请稍候，内容即将显示。",
    ja: "しばらくお待ちください。ここに内容が表示されます。",
    de: "Bitte warten. Der Inhalt erscheint hier.",
  },
  "Loading page": {
    zh: "正在加载页面",
    ja: "ページを読み込み中",
    de: "Seite wird geladen",
  },
  "Loading experiment": {
    zh: "正在加载实验",
    ja: "実験を読み込み中",
    de: "Experiment wird geladen",
  },
  Theme: {
    ko: "테마",
    zh: "主题",
    ja: "テーマ",
    de: "Design",
  },
  Light: {
    ko: "라이트",
    zh: "浅色",
    ja: "ライト",
    de: "Hell",
  },
  Dark: {
    ko: "다크",
    zh: "深色",
    ja: "ダーク",
    de: "Dunkel",
  },
  Auto: {
    ko: "자동",
    zh: "自动",
    ja: "自動",
    de: "Automatisch",
  },
  Language: {
    ko: "언어",
    zh: "语言",
    ja: "言語",
    de: "Sprache",
  },
  "Personal website": {
    zh: "个人网站",
    ja: "個人サイト",
    de: "Persönliche Website",
  },
  "This website": {
    zh: "本站",
    ja: "このサイト",
    de: "Diese Website",
  },
  "A home for the things I build.": {
    zh: "为我的作品安个家。",
    ja: "作ったものの居場所。",
    de: "Ein Zuhause für meine Projekte.",
  },
  "An evolving personal site with a shared visual language and a straightforward path from code to production.":
    {
      zh: "一个持续完善的个人网站，采用共享视觉语言，并建立从代码到生产的清晰流程。",
      ja: "共通のビジュアルと、コードから本番までの明快な流れを備えた、成長する個人サイト。",
      de: "Eine wachsende persönliche Website mit gemeinsamer Gestaltung und einem klaren Weg vom Code in den Betrieb.",
    },
  "This is the project you are visiting: a place to collect work and document the decisions behind it. The website uses Next.js and React, with a pnpm workspace that leaves room for other applications.":
    {
      zh: "你正在访问的就是这个项目：收集作品并记录背后决策的地方。网站采用 Next.js 和 React，使用 pnpm 工作区为其他应用保留空间。",
      ja: "今ご覧のサイト自体がこのプロジェクトです。制作物とその判断を記録します。Next.js と React を使い、pnpm ワークスペースで他のアプリも追加できる構成です。",
      de: "Dies ist das Projekt, das du gerade besuchst: ein Ort für Arbeiten und die Entscheidungen dahinter. Die Website nutzt Next.js und React in einem pnpm-Workspace mit Platz für weitere Anwendungen.",
    },
  "One visual language": {
    zh: "统一的视觉语言",
    ja: "ひとつのビジュアル言語",
    de: "Eine gemeinsame Gestaltung",
  },
  "A framework-independent CSS package owns the palette. The website adapts its tokens to Tailwind and local shadcn/ui components. Future applications can share the colors without sharing a UI runtime.":
    {
      zh: "独立于框架的 CSS 包管理配色。网站将其令牌适配到 Tailwind 和本地 shadcn/ui 组件。未来应用可以共享配色，而无需共享 UI 运行时。",
      ja: "フレームワークに依存しない CSS パッケージが配色を管理します。サイト側で Tailwind とローカルの shadcn/ui に対応させるため、別のアプリも UI ランタイムを共有せず同じ色を使えます。",
      de: "Ein unabhängiges CSS-Paket verwaltet die Palette. Die Website passt dessen Tokens an Tailwind und lokale shadcn/ui-Komponenten an. Weitere Anwendungen können Farben ohne gemeinsame UI-Laufzeit teilen.",
    },
  "A production foundation": {
    zh: "生产环境基础",
    ja: "本番環境の基盤",
    de: "Eine Grundlage für den Betrieb",
  },
  "Prisma provides PostgreSQL access. Website and database containers have separate lifecycles, while GitHub Actions checks and deploys versioned images with migration and health checks.":
    {
      zh: "Prisma 提供 PostgreSQL 访问。网站和数据库容器具有独立生命周期；GitHub Actions 检查并部署带版本的镜像，执行迁移和健康检查。",
      ja: "Prisma が PostgreSQL へのアクセスを担います。サイトとデータベースのコンテナは別々のライフサイクルを持ち、GitHub Actions がバージョン付きイメージの検証、移行、ヘルスチェックとデプロイを行います。",
      de: "Prisma ermöglicht den PostgreSQL-Zugriff. Website und Datenbank haben getrennte Container-Lebenszyklen. GitHub Actions prüft und deployt versionierte Images mit Migrationen und Zustandsprüfungen.",
    },
  "Content first": {
    zh: "内容优先",
    ja: "コンテンツを第一に",
    de: "Inhalte zuerst",
  },
  "Public pages render statically and remain available without a database connection. Light, dark, or system preference is remembered in the browser.":
    {
      zh: "公开页面静态渲染，无需数据库连接也可访问。浏览器会记住浅色、深色或跟随系统的偏好。",
      ja: "公開ページは静的に描画され、データベース接続なしでも利用できます。ライト、ダーク、システム設定の選択はブラウザーに保存されます。",
      de: "Öffentliche Seiten werden statisch gerendert und bleiben ohne Datenbankverbindung verfügbar. Der Browser merkt sich Hell, Dunkel oder die Systemeinstellung.",
    },
  "Design systems": {
    zh: "设计系统",
    ja: "デザインシステム",
    de: "Designsysteme",
  },
  "A shared theme should not choose your framework.": {
    zh: "共享主题不应替你选择框架。",
    ja: "共通テーマはフレームワークを選ばない。",
    de: "Ein gemeinsames Theme sollte kein Framework vorgeben.",
  },
  "Separating the visual language from the components that happen to use it.": {
    zh: "将视觉语言与使用它的组件分离。",
    ja: "見た目のルールを、それを使うコンポーネントから切り離す。",
    de: "Die Gestaltung von den Komponenten trennen, die sie verwenden.",
  },
  "A consistent website does not require every application to use the same component library. The useful boundary is between the visual decisions and the code that consumes them.":
    {
      zh: "一致的网站体验不要求所有应用采用同一个组件库。真正有用的边界在于视觉决策与使用这些决策的代码之间。",
      ja: "統一感のために、すべてのアプリで同じコンポーネントライブラリを使う必要はありません。大切なのは、見た目の判断と、それを利用するコードの境界です。",
      de: "Ein konsistenter Auftritt erfordert nicht in jeder Anwendung dieselbe Komponentenbibliothek. Die sinnvolle Grenze liegt zwischen visuellen Entscheidungen und dem Code, der sie nutzt.",
    },
  "Start with meaning": {
    zh: "从语义开始",
    ja: "意味から始める",
    de: "Mit Bedeutung beginnen",
  },
  "A canvas color, readable text, and a brand accent describe what a design needs. They do not describe a React component. Here, these decisions are plain CSS variables with a --kio- prefix, distributed by packages/theme.":
    {
      zh: "画布颜色、可读文字和品牌强调色描述设计需要什么，而非 React 组件。在这里，这些决策是以 --kio- 为前缀的普通 CSS 变量，由 packages/theme 分发。",
      ja: "背景色、読みやすい文字、ブランドのアクセントは、React 部品ではなくデザインの要件です。ここでは --kio- 接頭辞の CSS 変数として packages/theme から配布します。",
      de: "Hintergrundfarbe, lesbarer Text und Markenakzent beschreiben Designanforderungen, keine React-Komponente. Hier sind sie einfache CSS-Variablen mit dem Präfix --kio- aus packages/theme.",
    },
  "That package has no React, Tailwind, or shadcn dependencies. Another application can import the stylesheet and keep its own rendering model.":
    {
      zh: "这个包不依赖 React、Tailwind 或 shadcn。其他应用可以导入样式表，同时保留自己的渲染模型。",
      ja: "このパッケージは React、Tailwind、shadcn に依存しません。他のアプリはスタイルシートを読み込み、独自の描画方式を使えます。",
      de: "Das Paket hängt weder von React noch von Tailwind oder shadcn ab. Andere Anwendungen können das Stylesheet importieren und ihr eigenes Rendering beibehalten.",
    },
  "Let the application do the adapting": {
    zh: "由应用负责适配",
    ja: "適応はアプリ側で行う",
    de: "Die Anwendung übernimmt die Anpassung",
  },
  "The Next.js application maps shared tokens to Tailwind utilities and shadcn variable names. These adapters belong to the application. Replacing a component library should change an adapter, not redefine the brand palette.":
    {
      zh: "Next.js 应用将共享令牌映射到 Tailwind 工具类和 shadcn 变量名。这些适配器属于应用。更换组件库应修改适配器，而非重新定义品牌配色。",
      ja: "Next.js アプリが共通トークンを Tailwind ユーティリティと shadcn の変数名へ対応させます。アダプターはアプリの責務です。ライブラリの交換時は、配色ではなくアダプターを変更します。",
      de: "Die Next.js-Anwendung ordnet gemeinsame Tokens den Tailwind-Utilities und shadcn-Variablen zu. Diese Adapter gehören zur Anwendung. Ein Bibliothekswechsel sollte den Adapter ändern, nicht die Markenpalette.",
    },
  "The dependency runs in one direction: the application depends on the theme, while the theme knows nothing about the application.":
    {
      zh: "依赖是单向的：应用依赖主题，而主题不需要了解应用。",
      ja: "依存は一方向です。アプリはテーマに依存しますが、テーマはアプリを知りません。",
      de: "Die Abhängigkeit läuft in eine Richtung: Die Anwendung kennt das Theme, das Theme kennt die Anwendung nicht.",
    },
  "Keep preference separate from color": {
    zh: "将偏好与颜色分离",
    ja: "設定と色を分ける",
    de: "Präferenz und Farbe trennen",
  },
  "Light, dark, and system are user preferences. The website remembers the choice locally and resolves it to a data-theme attribute. CSS supplies the colors from the shared package.":
    {
      zh: "浅色、深色和跟随系统属于用户偏好。网站在本地记住选择，并将其解析为 data-theme 属性。CSS 从共享包提供颜色。",
      ja: "ライト、ダーク、システムは利用者の設定です。サイトは選択をローカルに保存し、data-theme 属性へ反映します。色は共通パッケージの CSS が提供します。",
      de: "Hell, Dunkel und System sind Nutzereinstellungen. Die Website speichert die Wahl lokal und setzt sie als data-theme-Attribut um. CSS liefert die Farben aus dem gemeinsamen Paket.",
    },
  "JavaScript decides which mode is active; it does not duplicate the palette. That small contract remains useful when the rest of the stack changes.":
    {
      zh: "JavaScript 决定当前模式，不重复定义配色。即使技术栈其他部分变化，这个小约定仍然有用。",
      ja: "JavaScript は有効なモードを決め、配色を重複定義しません。この小さな約束は、他の技術が変わっても役立ちます。",
      de: "JavaScript bestimmt den aktiven Modus, ohne die Palette zu duplizieren. Diese kleine Vereinbarung bleibt auch bei Änderungen am restlichen Stack nützlich.",
    },
  "Building for the web": {
    zh: "网页构建",
    ja: "ウェブ制作",
    de: "Fürs Web entwickeln",
  },
  "Making a small deployment predictable.": {
    zh: "让小型部署变得可预测。",
    ja: "小さなデプロイを予測可能に。",
    de: "Kleine Deployments vorhersehbar machen.",
  },
  "Versioned images, migrations before replacement, and checks that ask useful questions.":
    {
      zh: "带版本的镜像、替换前的迁移，以及有实际意义的检查。",
      ja: "バージョン付きイメージ、置き換え前の移行、意味のある検証。",
      de: "Versionierte Images, Migrationen vor dem Austausch und aussagekräftige Prüfungen.",
    },
  "A personal website still deserves a repeatable release process. This site's deployment separates a few responsibilities so a release is easier to understand and recover from.":
    {
      zh: "个人网站也值得拥有可重复的发布流程。本站部署将职责分离，让发布更易理解，也更易恢复。",
      ja: "個人サイトにも再現可能なリリース手順は大切です。このサイトでは責務を分け、リリースを理解しやすく、復旧しやすくしています。",
      de: "Auch eine persönliche Website verdient einen wiederholbaren Release-Prozess. Die getrennten Zuständigkeiten erleichtern hier das Verständnis und die Wiederherstellung.",
    },
  "Identify the release": {
    zh: "标识发布版本",
    ja: "リリースを特定する",
    de: "Das Release identifizieren",
  },
  "A production push runs lint, TypeScript checks, a build, and container integration checks. The workflow publishes a website image and a migration image identified by the same commit SHA.":
    {
      zh: "推送到生产分支会运行 lint、TypeScript 检查、构建和容器集成检查。工作流发布由相同提交 SHA 标识的网站镜像和迁移镜像。",
      ja: "本番ブランチへの push で lint、TypeScript、ビルド、コンテナ統合検証を実行します。同じコミット SHA のサイト用イメージと移行用イメージを公開します。",
      de: "Ein Push in den Produktionszweig startet Lint, TypeScript-Prüfungen, Build und Container-Integrationstests. Der Workflow veröffentlicht Website- und Migrationsimage mit derselben Commit-SHA.",
    },
  "The server deploys that exact pair. A mutable tag is convenient, but a commit-specific tag answers the important question: which code is actually being deployed?":
    {
      zh: "服务器部署这对确切的镜像。可变标签虽方便，但提交专属标签能够回答关键问题：实际部署的是哪份代码？",
      ja: "サーバーはその組み合わせを正確にデプロイします。可変タグは便利ですが、コミット固有のタグなら、どのコードを配置したかがわかります。",
      de: "Der Server deployt genau dieses Paar. Ein veränderliches Tag ist bequem, ein commitbezogenes Tag beantwortet jedoch die Frage, welcher Code tatsächlich deployt wird.",
    },
  "Give the database its own lifecycle": {
    zh: "为数据库提供独立生命周期",
    ja: "データベースに独自のライフサイクルを",
    de: "Der Datenbank einen eigenen Lebenszyklus geben",
  },
  "PostgreSQL is an independent service with persistent storage. The website has its own database and restricted login. Replacing a web container does not recreate the database service.":
    {
      zh: "PostgreSQL 是具有持久化存储的独立服务。网站使用专属数据库与受限账户。替换网页容器不会重建数据库服务。",
      ja: "PostgreSQL は永続ストレージを持つ独立サービスです。サイト専用のデータベースと制限されたログインを用意し、ウェブコンテナの交換ではデータベースを作り直しません。",
      de: "PostgreSQL ist ein unabhängiger Dienst mit persistentem Speicher. Die Website hat eine eigene Datenbank und einen eingeschränkten Zugang. Ein neuer Webcontainer erstellt den Datenbankdienst nicht neu.",
    },
  "Deployment creates a backup and applies checked-in Prisma migrations before replacing the website. Schema changes must remain compatible with the previous image, because an image rollback does not undo a migration.":
    {
      zh: "部署会先创建备份并应用已纳入版本管理的 Prisma 迁移，再替换网站。架构变更须与上一个镜像兼容，因为回滚镜像不会撤销迁移。",
      ja: "デプロイではバックアップと管理済みの Prisma 移行を先に行い、その後サイトを置き換えます。イメージのロールバックでは移行を取り消せないため、スキーマは旧イメージとの互換性を保ちます。",
      de: "Vor dem Austausch der Website erstellt das Deployment ein Backup und wendet eingecheckte Prisma-Migrationen an. Schemaänderungen müssen zum vorherigen Image passen, da ein Image-Rollback keine Migration rückgängig macht.",
    },
  "Check more than the process": {
    zh: "不只检查进程",
    ja: "プロセス以外も確認する",
    de: "Mehr als den Prozess prüfen",
  },
  "The release checks web health, a real database query, the public page, and its generated stylesheet through HTTPS.":
    {
      zh: "发布会检查网站健康状态、真实数据库查询、公开页面，以及通过 HTTPS 提供的生成样式表。",
      ja: "リリース時はウェブの状態、実際のデータベースクエリ、公開ページ、生成された CSS の HTTPS 配信を確認します。",
      de: "Die Release-Prüfung umfasst Webzustand, eine echte Datenbankabfrage, die öffentliche Seite und ihr generiertes Stylesheet über HTTPS.",
    },
  "If local health checks fail, the previous website image is restored when available. Backups still need an off-server copy and a tested restore procedure before they become a disaster-recovery plan.":
    {
      zh: "本地健康检查失败时，会在可用的情况下恢复上一个网站镜像。备份还需要异地副本与经过测试的恢复流程，才能成为灾难恢复方案。",
      ja: "ローカルのヘルスチェックに失敗した場合、利用可能なら前のサイトイメージを復元します。災害復旧計画とするには、別サーバーへのコピーと復元手順の検証も必要です。",
      de: "Scheitern lokale Zustandsprüfungen, wird nach Möglichkeit das vorherige Website-Image wiederhergestellt. Für einen Notfallplan brauchen Backups außerdem eine externe Kopie und ein getestetes Wiederherstellungsverfahren.",
    },
  Simulation: {
    zh: "模拟",
    ja: "シミュレーション",
    de: "Simulation",
  },
  "Creative tools": {
    zh: "创作工具",
    ja: "制作ツール",
    de: "Kreativwerkzeuge",
  },
  "Filter by tag": {
    zh: "按标签筛选",
    ja: "タグで絞り込む",
    de: "Nach Schlagwort filtern",
  },
  "{count} of {total} experiments": {
    zh: "显示 {count} 个实验，共 {total} 个",
    ja: "全{total}件のうち{count}件を表示",
    de: "{count} von {total} Experimenten",
  },
  "Photo collages": {
    zh: "照片拼贴",
    ja: "写真コラージュ",
    de: "Fotocollagen",
  },
  "Color design": {
    zh: "色彩设计",
    ja: "配色デザイン",
    de: "Farbgestaltung",
  },
  "React · Local files": {
    zh: "React · 本地文件",
    ja: "React · ローカルファイル",
    de: "React · Lokale Dateien",
  },
  [meowRide.description]: {
    zh: "对比不同模型用同一提示词制作的猫娘骑自行车 SVG。按提供方或互动功能筛选，再打开任意版本体验。",
    ja: "さまざまなモデルが同じ猫耳の自転車シーンを SVG で制作しました。提供元や操作で絞り込んで試せます。",
    de: "Vergleiche mehrere SVG-Szenen zur gleichen Fahrradidee. Filtere nach Anbieter oder Interaktion und öffne eine Fahrt.",
  },
  "Little Wheely Day shows a yellow-clad rider on a mint bicycle in a sunny pastel scene.":
    {
      zh: "《Little Wheely Day》中，身穿黄色上衣的骑手骑着薄荷绿自行车，穿过阳光明媚的粉彩场景。",
      ja: "『Little Wheely Day』では、黄色い服の乗り手がミント色の自転車で明るいパステルの風景を走ります。",
      de: "In Little Wheely Day radelt eine gelb gekleidete Figur auf einem Minzrad durch eine sonnige Pastelllandschaft.",
    },
  "Silent bell with greetings, hearts and flowers": {
    zh: "按铃飘出问候、爱心和花朵，无声音",
    ja: "音のないベルで挨拶、ハート、花が出現",
    de: "Stumme Klingel mit Gruß, Herzen und Blumen",
  },
  "Petal & Pedal follows a chestnut-haired rider on a coral bicycle through a flower meadow.":
    {
      zh: "《Petal & Pedal》中，栗发骑手骑着珊瑚色自行车穿过花草地。",
      ja: "『Petal & Pedal』では、栗色の髪の乗り手がコーラル色の自転車で花の咲く草原を走ります。",
      de: "In Petal & Pedal radelt eine kastanienbraunhaarige Figur auf einem korallfarbenen Fahrrad über eine Blumenwiese.",
    },
  "Bell releases notes and petals": {
    zh: "按铃飘出音符和花瓣",
    ja: "ベルで音符と花びらが舞う",
    de: "Klingel löst Noten und Blütenblätter aus",
  },
  "A Little Joyride shows a smiling catgirl riding a mint bicycle with a basket of flowers.":
    {
      zh: "《A Little Joyride》中，微笑的猫娘骑着薄荷绿自行车，车篮里装着鲜花。",
      ja: "『A Little Joyride』では、笑顔の猫耳の女の子が花かご付きのミント色の自転車に乗っています。",
      de: "In A Little Joyride fährt ein lächelndes Katzenmädchen auf einem Minzrad mit Blumenkorb.",
    },
  "Breeze button pauses the scene": {
    zh: "微风按钮控制整幅画面的播放",
    ja: "風のボタンでシーンを一時停止",
    de: "Windtaste pausiert die Szene",
  },
  "Pedal & Purr features lavender-haired Miko cycling through a pastel meadow with a flower basket.":
    {
      zh: "《Pedal & Purr》中，淡紫色头发的米可骑着带花篮的自行车穿过粉彩草地。",
      ja: "『Pedal & Purr』では、ラベンダー色の髪のミコが花かごを載せてパステル色の草原を走ります。",
      de: "In Pedal & Purr fährt die lavendelhaarige Miko mit einem Blumenkorb über eine pastellfarbene Wiese.",
    },
  "A “Ding!” appears with the chime": {
    zh: "响铃时弹出「叮！」字样",
    ja: "ベルと一緒に「Ding!」を表示",
    de: "„Ding!“ erscheint beim Klingeln",
  },
  "All providers": {
    zh: "所有提供方",
    ja: "すべての提供元",
    de: "Alle Anbieter",
  },
  "All interactions": {
    zh: "所有互动",
    ja: "すべての操作",
    de: "Alle Interaktionen",
  },
  "Model provider": {
    zh: "模型提供方",
    ja: "モデルの提供元",
    de: "Modellanbieter",
  },
  "Model announced": {
    zh: "模型公布日期",
    ja: "モデル発表日",
    de: "Modell angekündigt am",
  },
  "Model tier": { zh: "模型档位", ja: "モデルのクラス", de: "Modellklasse" },
  "All tiers": { zh: "所有档位", ja: "すべてのクラス", de: "Alle Klassen" },
  Flagship: { zh: "旗舰", ja: "フラッグシップ", de: "Flaggschiff" },
  Balanced: { zh: "均衡", ja: "バランス型", de: "Ausgewogen" },
  Lightweight: { zh: "轻量", ja: "軽量", de: "Leichtgewichtig" },
  "Reasoning effort": {
    zh: "思考深度",
    ja: "推論の強度",
    de: "Schlussfolgerungsaufwand",
  },
  "All effort levels": {
    zh: "所有思考深度",
    ja: "すべての強度",
    de: "Alle Aufwandsstufen",
  },
  "Sort models": {
    zh: "排序方式",
    ja: "モデルの並べ替え",
    de: "Modelle sortieren",
  },
  "Newest announcement": {
    zh: "公布日期从新到旧",
    ja: "発表日の新しい順",
    de: "Neueste Ankündigung",
  },
  "Highest tier first": {
    zh: "旗舰优先",
    ja: "上位クラスから",
    de: "Höchste Klasse zuerst",
  },
  "Group by model": {
    zh: "合并同模型",
    ja: "同じモデルをまとめる",
    de: "Nach Modell gruppieren",
  },
  "{count} versions": {
    zh: "{count} 个版本",
    ja: "{count} バージョン",
    de: "{count} Versionen",
  },
  "Tiers reflect each provider’s positioning at announcement.": {
    zh: "档位依据各厂商公布模型时的产品定位。",
    ja: "クラスは発表時の各提供元の位置付けに基づきます。",
    de: "Die Klassen folgen der Positionierung der Anbieter bei der Ankündigung.",
  },
  Interaction: { zh: "互动功能", ja: "操作", de: "Interaktion" },
  "Speed control": { zh: "调速", ja: "速度調整", de: "Tempo" },
  Sound: { zh: "声音", ja: "サウンド", de: "Ton" },
  "A pink-haired cyclist rides past little houses and cherry trees in a pastel village.":
    {
      zh: "粉发猫娘骑着粉色自行车，经过粉彩小镇里的房屋和樱花树。",
      ja: "ピンクの髪の乗り手が、桜や小さな家が並ぶパステル色の村を走ります。",
      de: "Eine rosahaarige Fahrerin radelt an kleinen Häusern und Kirschbäumen in einem pastellfarbenen Dorf vorbei.",
    },
  "Pet the rider for hearts and an ear twitch": {
    zh: "摸头冒爱心，猫耳跟着动",
    ja: "なでるとハートが出て耳が動く",
    de: "Streicheln für Herzen und zuckende Ohren",
  },
  "SVG export": { zh: "导出 SVG", ja: "SVG 書き出し", de: "SVG-Export" },
  "A purple-haired rider on a pink bicycle with a flower-filled basket and lavender hills.":
    {
      zh: "紫发猫娘骑着粉色自行车，前车篮装满鲜花，背景是淡紫色山丘。",
      ja: "紫髪の猫耳の女の子が、花かご付きのピンクの自転車で薄紫の丘を走ります。",
      de: "Eine lilahaarige Fahrerin auf einem rosa Rad mit Blumenkorb vor violetten Hügeln.",
    },
  "The SVG keeps your chosen colors": {
    zh: "导出的 SVG 保留所选配色",
    ja: "選択した配色でSVGを保存",
    de: "SVG übernimmt die gewählten Farben",
  },
  "A soft beige and rose-pink scene with a sleepy rider, a blush bicycle and small floating hearts.":
    {
      zh: "暖米色和玫瑰粉的画面里，闭着眼的骑手经过漂浮的小爱心。",
      ja: "ベージュとローズ色の風景を、眠そうな乗り手がピンクの自転車で走ります。",
      de: "Eine schläfrige Fahrerin auf einem rosa Rad zwischen beigen Hügeln und kleinen Herzen.",
    },
  "Spinning wheels and drifting clouds": {
    zh: "车轮转动，云朵缓缓飘过",
    ja: "回る車輪と流れる雲",
    de: "Drehende Räder und ziehende Wolken",
  },
  "A softly outlined catgirl with a mint bicycle, a woven basket and a kitten peeking over the rim.":
    {
      zh: "柔和线条勾勒出薄荷绿自行车，编织车篮里探出一只小猫。",
      ja: "やわらかな線で描かれた猫耳の乗り手と、子猫を乗せたミント色の自転車。",
      de: "Eine sanft gezeichnete Radfahrerin auf einem Minzrad mit einem Kätzchen im Flechtkorb.",
    },
  "Background color changes only on the page": {
    zh: "背景换色仅在网页中生效",
    ja: "背景色を変えられるのはページ上のみ",
    de: "Hintergrundfarbe ändert sich nur auf der Seite",
  },
  "A mint-green picnic scene with a flower basket, a pink bow and lettering drawn into the SVG.":
    {
      zh: "薄荷绿的野餐场景里有花篮、粉色蝴蝶结，插画本身也包含手写字样。",
      ja: "花かごとピンクのリボンがあるミント色のピクニック風景。文字も SVG に描かれています。",
      de: "Eine mintgrüne Picknickszene mit Blumenkorb, rosa Schleife und Schriftzug im SVG.",
    },
  "Still illustration with two lighting modes": {
    zh: "静态插画，可切换两种光照",
    ja: "2種類の光を選べる静止画",
    de: "Standbild mit zwei Lichtstimmungen",
  },
  "A smiling rider on a mint bicycle in a pink picture-frame scene with drifting petals.":
    {
      zh: "粉色相框里，微笑的骑手骑着薄荷绿自行车，花瓣从身旁飘过。",
      ja: "ピンクの額縁の中を、笑顔の乗り手がミント色の自転車で走ります。",
      de: "Eine lächelnde Fahrerin auf einem Minzrad in einem rosa Rahmen mit schwebenden Blütenblättern.",
    },
  "Ring for a flower greeting": {
    zh: "按铃弹出鲜花问候",
    ja: "ベルで花の挨拶を表示",
    de: "Blumengruß beim Klingeln",
  },
  "A dark-haired rider on a red bicycle with green wheels, set in a spring cycling-club page.":
    {
      zh: "深发骑手戴着花饰，骑着红色车架、绿色车轮的自行车。",
      ja: "髪に花をつけた乗り手が、緑の車輪の赤い自転車に乗った春のサイクリングクラブのページ。",
      de: "Eine dunkelhaarige Fahrerin auf einem roten Rad mit grünen Rädern auf einer Frühlingsseite für den Fahrradclub.",
    },
  "Route and cycling club sections": {
    zh: "附骑行路线和骑行社介绍",
    ja: "ルートとサイクリングクラブの紹介",
    de: "Strecken- und Vereinsinfos",
  },
  "A cat mascot and a pink bicycle in a peach-colored illustration, with a matching spring route section.":
    {
      zh: "蜜桃色插画里有一只白色猫咪和一辆粉色自行车，下方配有春日路线。",
      ja: "桃色の風景に白い猫のマスコットとピンクの自転車が描かれ、春のルートが添えられています。",
      de: "Ein weißes Katzenmaskottchen und ein rosa Rad in einer pfirsichfarbenen Szene mit Frühlingsroute.",
    },
  "Cheer and save show messages only": {
    zh: "加油和收藏只显示提示，路线不会保存",
    ja: "応援と保存はメッセージのみ。ルートは保存されません",
    de: "Jubel und Speichern zeigen nur Hinweise",
  },
  "A pink-haired rider on a pink bicycle against green hills under a bright blue sky.":
    {
      zh: "蓝天和绿丘下，粉发猫娘骑着粉色自行车。",
      ja: "青空と緑の丘の下で、ピンクの髪の乗り手がピンクの自転車で走ります。",
      de: "Eine rosahaarige Fahrerin auf einem rosa Fahrrad unter blauem Himmel vor grünen Hügeln.",
    },
  "Pet the rider or toggle falling blossoms": {
    zh: "摸头冒爱心，可开关飘落的樱花",
    ja: "なでるとハート、桜吹雪の切り替え",
    de: "Streicheln oder Blütenregen umschalten",
  },
  "Scene themes": { zh: "场景主题", ja: "シーンのテーマ", de: "Szenen" },
  "Clear filters": {
    zh: "清除筛选",
    ja: "絞り込みを解除",
    de: "Filter zurücksetzen",
  },
  "Models shown": {
    zh: "显示的模型",
    ja: "表示中のモデル",
    de: "Angezeigte Modelle",
  },
  "No rides match these filters.": {
    zh: "没有符合筛选条件的版本。",
    ja: "条件に一致する作品はありません。",
    de: "Keine Fahrt entspricht diesen Filtern.",
  },
  "Open ride": { zh: "打开骑行", ja: "作品を開く", de: "Fahrt öffnen" },
  "Back to model comparison": {
    zh: "返回模型对比",
    ja: "モデル比較に戻る",
    de: "Zurück zum Modellvergleich",
  },
  Gallery: { zh: "画廊", ja: "ギャラリー", de: "Galerie" },
  "Compare features": { zh: "功能对比", ja: "機能を比較", de: "Vergleich" },
  "Compare rides": {
    zh: "作品对比",
    ja: "作品の比較",
    de: "Fahrten vergleichen",
  },
  "Compare with": {
    zh: "对照版本",
    ja: "比較するモデル",
    de: "Vergleichen mit",
  },
  "Compare all models": {
    zh: "全部模型对比",
    ja: "全モデルを比較",
    de: "Alle Modelle vergleichen",
  },
  "Ride features": { zh: "作品功能", ja: "作品の機能", de: "Funktionen" },
  Feature: { zh: "功能", ja: "機能", de: "Funktion" },
  "What stands out": { zh: "特色细节", ja: "見どころ", de: "Details" },
  "In the scene": { zh: "画面内容", ja: "シーンの内容", de: "Motiv" },
  Available: { zh: "支持", ja: "あり", de: "Vorhanden" },
  "No dedicated control": {
    zh: "无此控件",
    ja: "専用の操作なし",
    de: "Kein eigenes Bedienelement",
  },
  "A dash means the demo has no dedicated control. SVG export refers to the artwork, separate from the source download.":
    {
      zh: "横线表示作品内没有对应控件。导出 SVG 指保存画面，和下载源码是两项功能。",
      ja: "横線は専用の操作がないことを示します。SVG 書き出しは絵の保存を指し、ソースのダウンロードとは別です。",
      de: "Ein Strich bedeutet, dass die Demo dafür kein eigenes Bedienelement hat. Der SVG-Export speichert das Bild. Den Quellcode kannst du separat herunterladen.",
    },
  Bell: { zh: "车铃", ja: "ベル", de: "Klingel" },
  Music: { zh: "音乐", ja: "音楽", de: "Musik" },
  "A chestnut-haired catgirl rides a mint bicycle through a layered landscape with a kitten peeking out of her basket.":
    {
      zh: "栗发猫娘骑着薄荷绿自行车穿过层层景色，一只小猫从车篮里探出头。",
      ja: "栗色の髪の猫耳の女の子がミント色の自転車で奥行きのある風景を走り、前かごから子猫が顔をのぞかせます。",
      de: "Ein kastanienbraunhaariges Katzenmädchen fährt auf einem mintgrünen Fahrrad durch eine Landschaft mit mehreren Tiefenebenen. Ein Kätzchen schaut aus dem Korb.",
    },
  "Mochi rides a mint bicycle past pastel hills and wildflowers on her way to the bakery.":
    {
      zh: "Mochi 骑着薄荷绿自行车，经过淡彩山丘和野花，前往面包店。",
      ja: "モチはミント色の自転車で淡い色の丘や野花のそばを通り、パン屋へ向かいます。",
      de: "Auf dem Weg zur Bäckerei fährt Mochi auf einem mintgrünen Fahrrad an pastellfarbenen Hügeln und Wildblumen vorbei.",
    },
  "Silent bell releases hearts, stars and musical notes": {
    zh: "按下车铃会无声地飘出爱心、星星和音符",
    ja: "ベルを押すと、音を立てずにハートや星、音符が浮かぶ",
    de: "Die stumme Klingel lässt Herzen, Sterne und Musiknoten aufsteigen",
  },
  "Neko-chan’s Sunday Ride follows a scarf-wearing catgirl on a mint bicycle along a flower-lined path.":
    {
      zh: "《猫娘的周日骑行》里，系着围巾的猫娘骑着薄荷绿自行车，沿着开满野花的小路前行。",
      ja: "『ネコちゃんの日曜サイクリング』では、マフラーを巻いた猫耳の女の子がミント色の自転車で花の咲く小道を走ります。",
      de: "In Neko-chans Sonntagsfahrt fährt ein Katzenmädchen mit Schal auf einem mintgrünen Fahrrad einen blumengesäumten Weg entlang.",
    },
  "Ring the handlebar bell for a speech bubble": {
    zh: "按下车把上的铃铛会弹出对话气泡",
    ja: "ハンドルのベルを鳴らすと吹き出しが現れる",
    de: "Die Klingel am Lenker läuten, um eine Sprechblase anzuzeigen",
  },
  "Ring the bell from the handlebars or tap the rider": {
    zh: "点击车把上的铃铛或骑车的猫娘即可响铃",
    ja: "ハンドルのベルや女の子をタップしてベルを鳴らす",
    de: "Die Klingel am Lenker oder die Fahrerin antippen",
  },
  "0.4–2.4× slider": {
    zh: "0.4–2.4 倍速滑块",
    ja: "0.4〜2.4倍速スライダー",
    de: "Regler für 0,4- bis 2,4-fache Geschwindigkeit",
  },
  "Spring, sunset, starlight": {
    zh: "春日、日落、星夜",
    ja: "春・日没・星明かり",
    de: "Frühling, Sonnenuntergang, Sternenlicht",
  },
  "Sakura Breeze follows a catgirl on a mint bicycle past cherry blossoms with a kitten in the basket.":
    {
      zh: "《樱花微风》里，猫娘骑着薄荷绿自行车经过盛开的樱花，车篮里坐着一只小猫。",
      ja: "『桜のそよ風』では、猫耳の女の子が前かごに子猫を乗せ、ミント色の自転車で桜並木を走ります。",
      de: "In Sakura Breeze fährt ein Katzenmädchen auf einem mintgrünen Fahrrad an Kirschblüten vorbei. Im Korb sitzt ein Kätzchen.",
    },
  "Pet the rider or the kitten for hearts and chimes": {
    zh: "摸摸骑车的猫娘或篮里的小猫，会冒出爱心并响起铃音",
    ja: "女の子や子猫をなでると、ハートが浮かび、チャイムが鳴る",
    de: "Fahrerin oder Kätzchen streicheln, um Herzen und Klänge auszulösen",
  },
  "Bell and chimes": {
    zh: "车铃和铃音",
    ja: "ベルとチャイム",
    de: "Fahrradklingel und Glockenklänge",
  },
  "Morning, sunset, twilight": {
    zh: "清晨、日落、暮色",
    ja: "朝・日没・薄暮",
    de: "Morgen, Sonnenuntergang, Dämmerung",
  },
  "Bell and music": {
    zh: "车铃、音乐",
    ja: "ベル・音楽",
    de: "Klingel, Musik",
  },
  "Bell and meow": {
    zh: "车铃、猫叫",
    ja: "ベル・鳴き声",
    de: "Klingel, Miauen",
  },
  "Bell, music and meow": {
    zh: "车铃、音乐、猫叫",
    ja: "ベル・音楽・鳴き声",
    de: "Klingel, Musik, Miauen",
  },
  "Day, sunset, night": {
    zh: "白天、日落、夜晚",
    ja: "昼・夕暮れ・夜",
    de: "Tag, Abendrot, Nacht",
  },
  "Spring and golden hour": {
    zh: "春日、金色夕阳",
    ja: "春の日差し・夕映え",
    de: "Frühling, Abendsonne",
  },
  "Afternoon and sunset": {
    zh: "午后、日落",
    ja: "午後・夕暮れ",
    de: "Nachmittag, Abendrot",
  },
  "Blossoms, meadow, sunset, night": {
    zh: "樱花、草地、日落、夜晚",
    ja: "桜・草原・夕暮れ・夜",
    de: "Blüten, Wiese, Abendrot, Nacht",
  },
  "Berry, mint, wisteria": {
    zh: "莓果、薄荷、紫藤",
    ja: "ベリー・ミント・藤",
    de: "Beere, Minze, Glyzinie",
  },
  "Mint, pink, sky blue": {
    zh: "薄荷绿、樱花粉、天蓝",
    ja: "ミント・ピンク・空色",
    de: "Minzgrün, Rosa, Himmelblau",
  },
  "Sunshine and dusk": {
    zh: "晴天、黄昏",
    ja: "晴天・夕暮れ",
    de: "Sonne, Dämmerung",
  },
  "Day and night": { zh: "白天、夜晚", ja: "昼・夜", de: "Tag, Nacht" },
  "Blossoms, peach sunset, stars": {
    zh: "樱花晴日、蜜桃日落、星夜",
    ja: "桜の昼・桃色の夕暮れ・星空",
    de: "Kirschblüte, Pfirsichrot, Sternenhimmel",
  },
  "Three speeds": { zh: "三档速度", ja: "3段階", de: "Drei Stufen" },
  "Bob cycle 0.45–2 s": {
    zh: "起伏周期 0.45–2 秒",
    ja: "上下動の周期 0.45〜2秒",
    de: "Wippdauer 0,45–2 s",
  },
  "Selected palette": {
    zh: "当前配色",
    ja: "選択中の配色",
    de: "Gewählte Farben",
  },
  "Original illustration": {
    zh: "原始插画",
    ja: "元の絵",
    de: "Originalgrafik",
  },
  "Current scene": {
    zh: "当前画面",
    ja: "表示中のシーン",
    de: "Aktuelle Szene",
  },
  "Switch model": {
    zh: "切换模型",
    ja: "モデルを切り替える",
    de: "Modell wechseln",
  },
  "Previous model": {
    zh: "上一个模型",
    ja: "前のモデル",
    de: "Vorheriges Modell",
  },
  "Next model": {
    zh: "下一个模型",
    ja: "次のモデル",
    de: "Nächstes Modell",
  },
  "Filter models": {
    zh: "筛选模型",
    ja: "モデルを絞り込む",
    de: "Modelle filtern",
  },
  "Open demo in a new tab": {
    zh: "在新标签页打开演示",
    ja: "デモを新しいタブで開く",
    de: "Demo in einem neuen Tab öffnen",
  },
  "Download the SVG and JavaScript source": {
    zh: "下载 SVG 和 JavaScript 源码",
    ja: "SVG と JavaScript のソースをダウンロード",
    de: "SVG- und JavaScript-Quellcode herunterladen",
  },
  "Original prompt": {
    zh: "原始提示词",
    ja: "元のプロンプト",
    de: "Ursprünglicher Prompt",
  },
  "Prompt translation": {
    zh: "提示词译文",
    ja: "プロンプトの翻訳",
    de: "Übersetzung des Prompts",
  },
  [meowRide.prompt]: {
    zh: "帮我做一个可爱的网页，用 SVG 展示猫娘骑自行车。",
    ja: "猫耳の女の子が自転車に乗っている様子を SVG で描いた、かわいいウェブページを作ってください。",
    de: "Erstelle mir eine niedliche Webseite mit einer SVG-Illustration, die ein Katzenmädchen auf einem Fahrrad zeigt.",
  },
  "Meow Ride models": {
    zh: "喵喵骑行模型",
    ja: "にゃんこサイクリングのモデル",
    de: "Modelle für die Miau-Radtour",
  },
  "Stroll to zoomies slider": {
    zh: "从漫步到飞驰的速度滑块",
    ja: "のんびりから全速力までのスライダー",
    de: "Regler vom Bummeltempo bis zum Sprint",
  },
  "Day, sunset": {
    zh: "白天、日落",
    ja: "昼、夕焼け",
    de: "Tag, Sonnenuntergang",
  },
  "Marmalade carries a fish in her basket along a seaside road while a gull follows her.":
    {
      zh: "玛玛蕾德沿海边公路骑行，车篮里装着鱼，一只海鸥紧随其后。",
      ja: "マーマレードが魚をかごに入れて海沿いを走り、カモメが後を追います。",
      de: "Marmalade fährt mit einem Fisch im Korb an der Küste entlang, verfolgt von einer Möwe.",
    },
  "Ring the bell to startle the gull": {
    zh: "按铃吓走海鸥",
    ja: "ベルを鳴らすとカモメが驚く",
    de: "Die Möwe mit der Klingel aufschrecken",
  },
  "Mikan pedals a coral bicycle by the sea with a black kitten in her front basket.":
    {
      zh: "蜜柑沿海骑着珊瑚色自行车，前车篮里坐着一只黑猫。",
      ja: "ミカンが黒い子猫を前かごに乗せ、コーラル色の自転車で海沿いを走ります。",
      de: "Mikan fährt auf einem korallfarbenen Fahrrad am Meer und hat ein schwarzes Kätzchen im Korb.",
    },
  "Ring the bell for an animated chime": {
    zh: "按铃播放铃声动画",
    ja: "ベルを鳴らすと音とアニメーションが流れる",
    de: "Die Klingel löst einen Ton und eine Animation aus",
  },
  "Mochi rides a mint bicycle past rolling hills with a kitten in the basket.":
    {
      zh: "麻薯骑着薄荷绿自行车穿过起伏的山丘，车篮里坐着一只小猫。",
      ja: "モチが子猫をかごに乗せ、ミント色の自転車で丘を走ります。",
      de: "Mochi fährt mit einem Kätzchen im Korb auf einem mintgrünen Fahrrad durch sanfte Hügel.",
    },
  "Tap Mochi or the kitten to say hi": {
    zh: "点按麻薯或小猫打招呼",
    ja: "モチか子猫をタップして挨拶",
    de: "Mochi oder das Kätzchen antippen, um Hallo zu sagen",
  },
  "A pink-haired catgirl pedals a pink bicycle through pastel countryside.": {
    zh: "粉发猫娘骑着粉色自行车穿过淡彩乡间。",
    ja: "ピンクの髪の猫耳の女の子が、ピンクの自転車で淡い色の田園を走ります。",
    de: "Ein rosahaariges Katzenmädchen fährt auf einem rosa Fahrrad durch eine Landschaft in Pastellfarben.",
  },
  "Switch to sunset as the catgirl rides": {
    zh: "骑行时可以切换至日落场景",
    ja: "走行中に夕焼けへ切り替えられる",
    de: "Während der Fahrt zum Sonnenuntergang wechseln",
  },
  "Open ride by {model}": {
    zh: "打开 {model} 的骑行演示",
    ja: "{model} の作品を開く",
    de: "Fahrt von {model} öffnen",
  },
  "A pink cat in a mint dress rides a pink bicycle with a yellow basket across green hills.":
    {
      zh: "一只穿着薄荷绿连衣裙的粉色猫咪，骑着带黄色车篮的粉色自行车穿过绿丘。",
      ja: "ミント色のワンピースを着たピンクの猫が、黄色いかご付きのピンクの自転車で緑の丘を走ります。",
      de: "Eine rosa Katze im mintgrünen Kleid fährt auf einem rosa Fahrrad mit gelbem Korb über grüne Hügel.",
    },
  "Meow shows text and a heart, silently": {
    zh: "猫叫按钮显示文字和爱心，无声音",
    ja: "鳴き声ボタンで文字とハートを無音表示",
    de: "Stumme Miau-Taste mit Text und Herz",
  },
  "A short-haired catgirl on a pink bicycle with a flower basket rides through rolling green hills.":
    {
      zh: "短发猫娘骑着带花篮的粉色自行车，穿过起伏的绿丘。",
      ja: "短い髪の猫耳の女の子が、花かご付きのピンクの自転車で緑の丘を走ります。",
      de: "Ein kurzhaariges Katzenmädchen fährt auf einem rosa Fahrrad mit Blumenkorb durch sanfte grüne Hügel.",
    },
  "Bell makes the stars sparkle": {
    zh: "按铃触发星星闪烁",
    ja: "ベルを鳴らすと星が輝く",
    de: "Sterne funkeln beim Klingeln",
  },
  "Petal & Pedal follows Poppy on a pink bicycle with a basket of daisies in a pastel meadow.":
    {
      zh: "《Petal & Pedal》里，波比骑着粉色自行车穿过粉彩草地，车篮里装着雏菊。",
      ja: "「Petal & Pedal」では、ポピーがかごにデイジーを入れ、ピンクの自転車でパステル色の野原を走ります。",
      de: "In Petal & Pedal fährt Poppy mit einem rosa Fahrrad und einem Korb voller Gänseblümchen über eine pastellfarbene Wiese.",
    },
  "Single steps with reduced motion": {
    zh: "减少动态效果时可逐步踩踏",
    ja: "視差効果を減らす設定でコマ送り",
    de: "Einzelschritte bei reduzierter Bewegung",
  },
  "Mimi rides a coral bicycle through flower fields, her red scarf flying behind her and daisies filling the basket.":
    {
      zh: "咪咪骑着珊瑚红的自行车穿过花田，红围巾随风飘扬，车篮里装满了雏菊。",
      ja: "ミミが赤いマフラーをなびかせ、かごいっぱいのデイジーを乗せたコーラル色の自転車で花畑を走ります。",
      de: "Mimi radelt auf einem korallroten Fahrrad durch Blumenfelder. Ihr roter Schal weht im Wind und der Korb ist voller Gänseblümchen.",
    },
  "Full screen, Space to pause, B for bell": {
    zh: "可全屏，空格暂停，B 键按铃",
    ja: "全画面、スペースで一時停止、Bでベル",
    de: "Vollbild, Leertaste für Pause, B für Klingel",
  },
  "Mimi cycles past a windmill and sunny flower fields with a kitten in her bicycle basket.":
    {
      zh: "咪咪骑车经过风车和阳光下的花田，车篮里坐着一只小猫。",
      ja: "ミミがかごに子猫を乗せて、風車や日差しの降り注ぐ花畑のそばを走ります。",
      de: "Mimi fährt mit einem Kätzchen im Fahrradkorb an einer Windmühle und sonnigen Blumenfeldern vorbei.",
    },
  "Tap the kitten to ring the bell and see it smile": {
    zh: "点车篮里的小猫，车铃响起，小猫会笑",
    ja: "かごの子猫をタップするとベルが鳴り、子猫が笑う",
    de: "Tippe das Kätzchen an. Die Klingel ertönt und es lächelt.",
  },
  "Mimi’s Ride follows a scarf-wearing catgirl on a pink bicycle with a kitten in the basket.":
    {
      zh: "戴围巾的猫娘咪咪骑着粉色自行车，车篮里坐着一只小猫。",
      ja: "マフラーを巻いた猫耳のミミが、かごに子猫を乗せてピンクの自転車で走ります。",
      de: "Mimi trägt einen Schal und fährt auf einem rosa Fahrrad mit einem Kätzchen im Korb.",
    },
  "Switch the sky in either direction": {
    zh: "左右切换天空时段",
    ja: "左右の矢印で時間帯を切り替え",
    de: "Tageszeit vor- und zurückschalten",
  },
  "A storybook countryside with layered scenery, a windmill and a kitten riding in the basket.":
    {
      zh: "绘本风乡间小路，带有多层景深、远处的风车和坐在车篮里的小猫。",
      ja: "風車とカゴの子猫がいる、奥行きのある絵本風の田園風景。",
      de: "Eine Bilderbuchlandschaft mit mehreren Ebenen, Windmühle und einem Kätzchen im Korb.",
    },
  "A cherry-blossom scene with a mint bicycle, four landscapes and swappable rider colors.":
    {
      zh: "樱花背景和薄荷色自行车，可在四种场景间切换，也可以更换骑手配色。",
      ja: "桜とミント色の自転車。四つの風景と配色を切り替えられます。",
      de: "Kirschblüten, ein mintfarbenes Fahrrad und vier Landschaften mit wechselbaren Farben.",
    },
  "A bright picture-book road with rounded green hills, a blue bicycle and a yellow scarf.":
    {
      zh: "明亮的绘本道路，搭配圆润的绿丘、蓝色自行车和黄色围巾。",
      ja: "丸い緑の丘、青い自転車、黄色いマフラーの明るい絵本風景。",
      de: "Eine helle Bilderbuchszene mit grünen Hügeln, blauem Fahrrad und gelbem Schal.",
    },
  "A pastel spring road with a pink bicycle and looping petals, hearts and pedaling.":
    {
      zh: "粉彩春景和粉色单车，花瓣、爱心和踩踏动作持续循环。",
      ja: "ピンクの自転車に、花びらやハートが舞い続ける春の風景。",
      de: "Eine pastellfarbene Frühlingsstraße mit rosa Fahrrad, Blütenblättern und Herzen.",
    },
  "A mint bicycle and dark-haired rider drawn in simple shapes against a lavender sky.":
    {
      zh: "用简洁色块绘制的深发骑手和薄荷色单车，背景是淡紫色天空。",
      ja: "薄紫の空の下、黒髪の乗り手とミント色の自転車をシンプルな形で表現。",
      de: "Eine dunkelhaarige Figur auf einem mintfarbenen Rad vor lavendelfarbenem Himmel.",
    },
  "Tap the kitten to hear it meow": {
    zh: "点车篮里的小猫会发出猫叫",
    ja: "かごの子猫をタップすると鳴く",
    de: "Kätzchen antippen, um es miauen zu hören",
  },
  "Fish boost and four rider palettes": {
    zh: "小鱼加速，四套骑手配色",
    ja: "魚で加速、乗り手の配色は4種類",
    de: "Fisch-Turbo und vier Farbkombinationen",
  },
  "Tap for hearts and changing messages": {
    zh: "点画面弹出爱心和轮换台词",
    ja: "タップでハートと変わる台詞",
    de: "Antippen für Herzen und wechselnde Sprüche",
  },
  "Looping pedals, petals and hearts": {
    zh: "踩踏、花瓣与爱心循环播放",
    ja: "ペダルと花びらとハートのループ",
    de: "Pedale, Blüten und Herzen in Schleife",
  },
  "Tap the scene to pause or resume": {
    zh: "点画面即可暂停或继续",
    ja: "画面をタップして一時停止・再開",
    de: "Zum Anhalten oder Fortsetzen ins Bild tippen",
  },
  "Meow Ride": {
    zh: "喵喵骑行",
    ja: "にゃんこサイクリング",
    de: "Miau-Radtour",
  },
  Animation: { zh: "动画", ja: "アニメーション", de: "Animation" },
  SVG: { zh: "SVG", ja: "SVG", de: "SVG" },
  "Image Palette": {
    zh: "图片配色",
    ja: "画像の配色",
    de: "Bildpalette",
  },
  "Photo Waterfall": {
    zh: "照片瀑布流",
    ja: "写真の段組みコラージュ",
    de: "Foto-Spaltencollage",
  },
  "Photo Mosaic": {
    zh: "照片拼图",
    ja: "写真モザイク",
    de: "Fotomosaik",
  },
  "Texture Array": {
    zh: "纹理阵列",
    ja: "テクスチャ配列",
    de: "Textur-Array",
  },
  "Liquid Playground": {
    zh: "流体模拟",
    ja: "流体シミュレーション",
    de: "Flüssigkeitssimulation",
  },
  "Lattice Generator": {
    zh: "格纹生成器",
    ja: "チェック柄ジェネレーター",
    de: "Karomuster-Generator",
  },
  "Cubism Workbench": {
    zh: "Cubism 工作台",
    ja: "Cubism ワークベンチ",
    de: "Cubism-Werkbank",
  },
  Breakout: {
    zh: "打砖块",
    ja: "ブロック崩し",
    de: "Breakout",
  },
  "Quick Snake": {
    zh: "贪吃蛇",
    ja: "スネーク",
    de: "Quick Snake",
  },
  "AIM / BOUNCE / BREAK": {
    zh: "瞄准 / 反弹 / 打砖块",
    ja: "狙う / 跳ね返す / 壊す",
    de: "ZIELEN / ABPRALLEN / TREFFEN",
  },
  "MODEL MANIFEST": {
    zh: "模型清单",
    ja: "モデルマニフェスト",
    de: "MODELLMANIFEST",
  },
  TEXTURES: {
    zh: "纹理",
    ja: "テクスチャ",
    de: "TEXTUREN",
  },
  MOTIONS: {
    zh: "动作",
    ja: "モーション",
    de: "BEWEGUNGEN",
  },
  "MANIFEST ONLY / NO MODEL ASSETS": {
    zh: "仅查看清单 / 不含模型资源",
    ja: "マニフェストのみ / モデル素材なし",
    de: "NUR MANIFEST / OHNE MODELLDATEIEN",
  },
  "REPEAT / WEAVE / EXPORT": {
    zh: "重复 / 编织 / 导出",
    ja: "繰り返す / 織る / 書き出す",
    de: "WIEDERHOLEN / WEBEN / EXPORTIEREN",
  },
  "POUR / GRAVITY / FLOW": {
    zh: "倾倒 / 重力 / 流动",
    ja: "注ぐ / 重力 / 流れ",
    de: "GIESSEN / SCHWERKRAFT / FLUSS",
  },
  "STEER / GROW / REPEAT": {
    zh: "转向 / 吃食物 / 变长",
    ja: "曲がる / 伸びる / 繰り返す",
    de: "LENKEN / WACHSEN / WIEDERHOLEN",
  },
  "IMAGE / ARRAY / SEAMLESS": {
    zh: "图片 / 阵列 / 无缝",
    ja: "画像 / 配列 / シームレス",
    de: "BILD / ARRAY / NAHTLOS",
  },
  "Extract several color palettes from one image and copy the HEX codes.": {
    zh: "从一张图片提取多组配色，并直接复制 HEX 色值。",
    ja: "1 枚の画像から複数の配色を抽出し、HEX コードをコピーできます。",
    de: "Mehrere Farbpaletten aus einem Bild extrahieren und die HEX-Codes kopieren.",
  },
  "Loading image palette tool": {
    zh: "正在加载图片配色工具",
    ja: "画像の配色ツールを読み込み中",
    de: "Werkzeug für Bildpaletten wird geladen",
  },
  "Choose an image": {
    zh: "选择图片",
    ja: "画像を選択",
    de: "Bild auswählen",
  },
  "Replace image": {
    zh: "替换图片",
    ja: "画像を変更",
    de: "Bild ersetzen",
  },
  "Source image": {
    zh: "原图",
    ja: "元の画像",
    de: "Ausgangsbild",
  },
  "Drop or paste one image. It stays in your browser.": {
    zh: "也可拖入或粘贴一张图片。图片仅在浏览器内处理。",
    ja: "画像を 1 枚ドロップまたは貼り付けてください。処理はブラウザ内で行われます。",
    de: "Ein Bild ablegen oder einfügen. Es bleibt im Browser.",
  },
  "Extracting colors…": {
    zh: "正在提取颜色…",
    ja: "色を抽出中…",
    de: "Farben werden extrahiert…",
  },
  "This image could not be opened. Try a PNG, JPEG, or WebP.": {
    zh: "无法打开这张图片。请尝试 PNG、JPEG 或 WebP。",
    ja: "画像を開けませんでした。PNG、JPEG、WebP のいずれかをお試しください。",
    de: "Das Bild konnte nicht geöffnet werden. Versuche es mit PNG, JPEG oder WebP.",
  },
  "This image has no visible colors.": {
    zh: "这张图片没有可见颜色。",
    ja: "この画像には表示できる色がありません。",
    de: "Dieses Bild enthält keine sichtbaren Farben.",
  },
  "Extracted palettes": {
    zh: "提取的配色",
    ja: "抽出した配色",
    de: "Extrahierte Farbpaletten",
  },
  "Dominant colors": {
    zh: "主色",
    ja: "主要色",
    de: "Dominante Farben",
  },
  "Color accents": {
    zh: "强调色",
    ja: "アクセントカラー",
    de: "Akzentfarben",
  },
  "Light tones": {
    zh: "浅色",
    ja: "明るい色",
    de: "Helle Farbtöne",
  },
  "Deep tones": {
    zh: "深色",
    ja: "深い色",
    de: "Dunkle Farbtöne",
  },
  "Copy palette": {
    zh: "复制整组",
    ja: "配色をコピー",
    de: "Palette kopieren",
  },
  "Copy color": {
    zh: "复制色值",
    ja: "色をコピー",
    de: "Farbe kopieren",
  },
  Copied: {
    zh: "已复制",
    ja: "コピー済み",
    de: "Kopiert",
  },
  "Copied to clipboard": {
    zh: "已复制到剪贴板",
    ja: "クリップボードにコピーしました",
    de: "In die Zwischenablage kopiert",
  },
  "Clipboard unavailable. Select a HEX code to copy it manually.": {
    zh: "无法访问剪贴板，请选中 HEX 色值并手动复制。",
    ja: "クリップボードを利用できません。HEX コードを選択して手動でコピーしてください。",
    de: "Die Zwischenablage ist nicht verfügbar. Wähle einen HEX-Code aus und kopiere ihn manuell.",
  },
  "Pattern design": {
    zh: "图案设计",
    ja: "パターンデザイン",
    de: "Mustergestaltung",
  },
  Physics: {
    zh: "物理",
    ja: "物理",
    de: "Physik",
  },
  "Model inspection": {
    zh: "模型检查",
    ja: "モデル検査",
    de: "Modellprüfung",
  },
  Arcade: {
    zh: "街机",
    ja: "アーケード",
    de: "Arcade",
  },
  "Arrange full photos in balanced columns and export the collage as PNG, WebP, or JPG.":
    {
      zh: "将完整照片排列在高度均衡的列中，将拼图导出为 PNG、WebP 或 JPG。",
      ja: "写真全体を高さのそろった列に並べ、コラージュを PNG、WebP、JPG のいずれかで書き出せます。",
      de: "Vollständige Fotos in ausgeglichenen Spalten anordnen und die Collage als PNG, WebP oder JPG exportieren.",
    },
  "Drop in local photos, move and resize tiles, and shuffle the layout around locked photos.":
    {
      zh: "拖入本地照片，自由移动或缩放拼图块，也可以固定照片后随机重排其余照片。",
      ja: "ローカルの写真をドロップしてタイルを移動・拡大縮小し、固定した写真を残したまま配置をシャッフルできます。",
      de: "Lokale Fotos hineinziehen, Kacheln verschieben oder in der Größe ändern und das Layout um fixierte Fotos neu mischen.",
    },
  "Build seamless square textures from local images with GPU arrays, a movable canvas, and editable project history.":
    {
      zh: "使用本地图片、GPU 阵列、可移动画布和可编辑工程历史，制作无缝正方形贴图。",
      ja: "ローカル画像、GPU 配列、移動できるキャンバス、編集履歴を使って、シームレスな正方形テクスチャを作成できます。",
      de: "Nahtlose quadratische Texturen aus lokalen Bildern mit GPU-Arrays, verschiebbarer Zeichenfläche und bearbeitbarem Projektverlauf erstellen.",
    },
  Games: {
    zh: "游戏",
    ja: "ゲーム",
    de: "Spiele",
  },
  "Pour particles, change gravity, and play with a lightweight fluid-like simulation.":
    {
      zh: "倾倒粒子、改变重力，体验轻量流体模拟。",
      ja: "粒子を注ぎ、重力を変えて、軽量な流体風シミュレーションで遊べます。",
      de: "Partikel einfüllen, die Schwerkraft ändern und eine einfache Flüssigkeitssimulation ausprobieren.",
    },
  "Design a repeating plaid, adjust its rhythm and colors, and export SVG or PNG.":
    {
      zh: "设计重复格纹，调整节奏与颜色，导出 SVG 或 PNG。",
      ja: "繰り返すチェック柄を作り、間隔や色を調整して SVG や PNG に書き出せます。",
      de: "Ein wiederholendes Karomuster gestalten, Rhythmus und Farben anpassen und als SVG oder PNG exportieren.",
    },
  "Inspect a local Cubism model manifest and explore the resource-free viewer integration.":
    {
      zh: "检查本地 Cubism 模型清单，探索不含资源的查看器集成。",
      ja: "ローカルの Cubism モデルマニフェストを調べ、リソースを含まないビューアー連携を確認できます。",
      de: "Ein lokales Cubism-Modellmanifest prüfen und die ressourcenfreie Viewer-Integration erkunden.",
    },
  "A small brick-breaking game rebuilt for the browser, with readable TypeScript source.":
    {
      zh: "为浏览器重建的打砖块小游戏，附有可阅读的 TypeScript 源码。",
      ja: "ブラウザー向けに作り直した小さなブロック崩し。TypeScript のソースも読めます。",
      de: "Ein kleines, für den Browser neu gebautes Breakout-Spiel mit lesbarem TypeScript-Quellcode.",
    },
  "A keyboard and touch-friendly Snake game with food, collision handling, and source to explore.":
    {
      zh: "支持键盘和触控的贪吃蛇，包含食物、碰撞处理与可阅读源码。",
      ja: "キーボードとタッチ対応のスネークゲーム。食べ物、衝突判定、読めるソースを備えています。",
      de: "Ein Snake-Spiel für Tastatur und Touch, mit Futter, Kollisionserkennung und Quellcode zum Erkunden.",
    },
  "Prod channel": {
    zh: "正式渠道",
    ja: "正式版チャンネル",
    de: "Produktionskanal",
  },
  "Dev channel": {
    zh: "开发渠道",
    ja: "開発版チャンネル",
    de: "Entwicklungskanal",
  },
  "A development build. Expect changes and unverified behavior.": {
    zh: "开发构建，可能存在变更及未经验证的行为。",
    ja: "開発ビルドです。変更や未検証の動作が含まれる場合があります。",
    de: "Ein Entwicklungsbuild. Änderungen und ungeprüftes Verhalten sind zu erwarten.",
  },
  "The current published build. Read its verification notes before installing.":
    {
      zh: "当前正式发布的构建。安装前请阅读验证说明。",
      ja: "現在公開中のビルドです。インストール前に検証状況をご確認ください。",
      de: "Der aktuell veröffentlichte Build. Vor der Installation bitte die Prüfhinweise lesen.",
    },
  "Invalid project JSON. Choose a saved Texture Array project.": {
    zh: "工程 JSON 无效，请选择已保存的 Texture Array 工程文件。",
    ja: "プロジェクトの JSON が無効です。保存済みのテクスチャ配列プロジェクトを選択してください。",
    de: "Ungültiges Projekt-JSON. Wähle ein gespeichertes Texture-Array-Projekt.",
  },
  "Unable to decode image. Choose a valid PNG, JPEG, or WebP image.": {
    zh: "无法解码图片，请选择有效的 PNG、JPEG 或 WebP 图片。",
    ja: "画像を読み込めません。正しい PNG、JPEG、WebP 画像を選択してください。",
    de: "Das Bild konnte nicht decodiert werden. Wähle ein gültiges PNG-, JPEG- oder WebP-Bild.",
  },
  "3 × 3 check": {
    zh: "3 × 3 拼接检查",
    ja: "3 × 3 で確認",
    de: "3 × 3 prüfen",
  },
  "A pattern starts with an image.": {
    zh: "从一张图片开始创作。",
    ja: "まず画像を追加してください。",
    de: "Ein Muster beginnt mit einem Bild.",
  },
  "A project supports up to 12 source images.": {
    zh: "每个工程最多支持 12 张原图。",
    ja: "1 つのプロジェクトに元画像を 12 枚まで追加できます。",
    de: "Ein Projekt unterstützt bis zu 12 Quellbilder.",
  },
  "Add PNG, JPEG, or WebP images above.": {
    zh: "请在上方添加 PNG、JPEG 或 WebP 图片。",
    ja: "上のボタンから PNG、JPEG、WebP 画像を追加してください。",
    de: "Füge oben PNG-, JPEG- oder WebP-Bilder hinzu.",
  },
  "Add images": {
    zh: "添加图片",
    ja: "画像を追加",
    de: "Bilder hinzufügen",
  },
  "Array angle (°)": {
    zh: "阵列角度（°）",
    ja: "配列の角度 (°)",
    de: "Winkel der Anordnung (°)",
  },
  "Cancel export": {
    zh: "取消导出",
    ja: "書き出しをキャンセル",
    de: "Export abbrechen",
  },
  "Change image scaling": {
    zh: "更改图像采样方式",
    ja: "画像の拡大・縮小方式を変更",
    de: "Skalierungsmodus ändern",
  },
  "Change output size": {
    zh: "更改输出尺寸",
    ja: "出力サイズを変更",
    de: "Ausgabegröße ändern",
  },
  "Change {setting}": {
    zh: "更改{setting}",
    ja: "{setting}を変更",
    de: "{setting} ändern",
  },
  "Choose PNG, JPEG, or WebP images of up to 8 MB each.": {
    zh: "请选择 PNG、JPEG 或 WebP 图片，每张不超过 8 MB。",
    ja: "1 枚あたり 8 MB 以下の PNG、JPEG、WebP 画像を選択してください。",
    de: "Wähle PNG-, JPEG- oder WebP-Bilder mit jeweils höchstens 8 MB.",
  },
  Columns: {
    zh: "列数",
    ja: "列数",
    de: "Spalten",
  },
  "Diagonal 45°": {
    zh: "45° 斜排",
    ja: "斜め 45°",
    de: "Diagonal 45°",
  },
  "Diagonal array preset": {
    zh: "应用斜排预设",
    ja: "斜めのプリセットを適用",
    de: "Diagonales Raster anwenden",
  },
  "Drag to pan · Arrow keys to move · Fit to reset": {
    zh: "拖动平移 · 方向键移动 · 点击适应画布复位",
    ja: "ドラッグまたは矢印キーで移動 · 全体表示でリセット",
    de: "Ziehen oder Pfeiltasten zum Verschieben · Einpassen setzt die Ansicht zurück",
  },
  Duplicate: {
    zh: "复制",
    ja: "複製",
    de: "Duplizieren",
  },
  "Duplicate image identifiers.": {
    zh: "原图标识重复。",
    ja: "元画像の ID が重複しています。",
    de: "Quellbild-IDs sind doppelt vorhanden.",
  },
  "Duplicate layer": {
    zh: "复制图层",
    ja: "レイヤーを複製",
    de: "Ebene duplizieren",
  },
  "Duplicate layer identifiers.": {
    zh: "图层标识重复。",
    ja: "レイヤーの ID が重複しています。",
    de: "Ebenen-IDs sind doppelt vorhanden.",
  },
  "Edit history": {
    zh: "操作历史",
    ja: "編集履歴",
    de: "Bearbeitungsverlauf",
  },
  Fit: {
    zh: "适应画布",
    ja: "全体表示",
    de: "Einpassen",
  },
  "Fitted center spacing: X {x}% · Y {y}% of tile. Uniform seamless repeats use discrete spacing steps.":
    {
      zh: "实际中心间距：横向占画布 {x}% · 纵向占画布 {y}%。均匀无缝排列会按可用的周期档位匹配间距。",
      ja: "調整後の中心間隔はタイルに対して X {x}%、Y {y}% です。均一で継ぎ目のない繰り返しに合わせ、間隔は段階的に調整されます。",
      de: "Angepasster Abstand zwischen den Mittelpunkten, bezogen auf die Kachel: X {x} % · Y {y} %. Für eine gleichmäßige, nahtlose Wiederholung wird der Abstand stufenweise angepasst.",
    },
  "GPU context lost. Your project is still available to save. Restore the context or reload your saved project.":
    {
      zh: "GPU 上下文已丢失，工程仍可保存。请等待恢复，或重新载入已保存的工程。",
      ja: "GPU コンテキストが失われました。プロジェクトは引き続き保存できます。復旧を待つか、保存済みのプロジェクトを開き直してください。",
      de: "Der GPU-Kontext ist verloren gegangen. Du kannst dein Projekt weiterhin speichern. Warte auf die Wiederherstellung oder öffne das gespeicherte Projekt erneut.",
    },
  "GPU could not allocate the output canvas. Try a smaller resolution.": {
    zh: "GPU 无法分配输出画布，请尝试较低分辨率。",
    ja: "GPU が出力キャンバスのメモリを確保できませんでした。解像度を下げてください。",
    de: "Die GPU konnte keinen Speicher für die Ausgabezeichenfläche reservieren. Versuche es mit einer kleineren Auflösung.",
  },
  "GPU rendering failed. Try fewer images or a smaller output.": {
    zh: "GPU 渲染失败，请减少图片数量或降低输出尺寸。",
    ja: "GPU の描画に失敗しました。画像を減らすか、出力サイズを小さくしてください。",
    de: "Das Rendern auf der GPU ist fehlgeschlagen. Versuche es mit weniger Bildern oder einer kleineren Ausgabegröße.",
  },
  "Grid array": {
    zh: "规则网格",
    ja: "格子状",
    de: "Gleichmäßiges Raster",
  },
  "Grid array preset": {
    zh: "应用网格预设",
    ja: "格子状のプリセットを適用",
    de: "Gleichmäßiges Raster anwenden",
  },
  "Half-drop array": {
    zh: "错行阵列",
    ja: "半分ずらし",
    de: "Halbversatz",
  },
  "Half-drop array preset": {
    zh: "应用错行预设",
    ja: "半分ずらしのプリセットを適用",
    de: "Raster mit Halbversatz anwenden",
  },
  "Half-drop shifts neighboring rows by about half a cell. The repeat is fitted to the square edges.":
    {
      zh: "错行阵列将相邻行错开约半个单元，并匹配正方形边缘的无缝周期。",
      ja: "半分ずらしでは、隣り合う行を約半マスずらします。正方形の端で柄がつながるように調整します。",
      de: "Beim Halbversatz sind benachbarte Zeilen um etwa eine halbe Zelle versetzt. Das Muster wird so angepasst, dass es an den Kachelrändern nahtlos anschließt.",
    },
  Hide: {
    zh: "隐藏",
    ja: "非表示",
    de: "Ausblenden",
  },
  "Hide layer": {
    zh: "隐藏图层",
    ja: "レイヤーを非表示",
    de: "Ebene ausblenden",
  },
  "Horizontal spacing (%)": {
    zh: "横向间距（%）",
    ja: "横方向の間隔 (%)",
    de: "Horizontaler Abstand (%)",
  },
  "Image exceeds this GPU's {size}px texture limit.": {
    zh: "图片超过此 GPU 的 {size} 像素纹理尺寸限制。",
    ja: "画像がこの GPU のテクスチャサイズ上限 ({size} px) を超えています。",
    de: "Das Bild überschreitet die maximale Texturgröße dieser GPU von {size} px.",
  },
  "Image rotation (°)": {
    zh: "图片旋转（°）",
    ja: "画像の回転 (°)",
    de: "Bilddrehung (°)",
  },
  "Image scaling": {
    zh: "图像采样",
    ja: "画像の拡大・縮小方式",
    de: "Bildskalierung",
  },
  "Images are still loading. Please try again.": {
    zh: "图片仍在加载，请稍后重试。",
    ja: "画像を読み込み中です。しばらくしてから再試行してください。",
    de: "Die Bilder werden noch geladen. Versuche es gleich noch einmal.",
  },
  "Import {count} image(s)": {
    zh: "导入 {count} 张图片",
    ja: "画像を {count} 枚読み込む",
    de: "Bilder importieren ({count})",
  },
  "Invalid image sampling mode.": {
    zh: "图像采样模式无效。",
    ja: "画像のサンプリング方式が無効です。",
    de: "Die Methode zur Bildabtastung ist ungültig.",
  },
  "Invalid lattice settings.": {
    zh: "周期网格参数无效。",
    ja: "格子の設定が無効です。",
    de: "Die Rastereinstellungen sind ungültig.",
  },
  "Invalid layer source.": {
    zh: "图层原图引用无效。",
    ja: "レイヤーが参照する元画像が無効です。",
    de: "Das Quellbild der Ebene ist ungültig.",
  },
  "Invalid or oversized image source.": {
    zh: "原图数据无效或超过大小限制。",
    ja: "元画像が無効か、サイズ上限を超えています。",
    de: "Das Quellbild ist ungültig oder zu groß.",
  },
  "Invalid output resolution.": {
    zh: "输出分辨率无效。",
    ja: "出力解像度が無効です。",
    de: "Die Ausgabeauflösung ist ungültig.",
  },
  "Invalid project history.": {
    zh: "工程历史记录无效。",
    ja: "プロジェクトの履歴が無効です。",
    de: "Der Projektverlauf ist ungültig.",
  },
  "Invalid project setting.": {
    zh: "工程参数无效。",
    ja: "プロジェクトの設定が無効です。",
    de: "Eine Projekteinstellung ist ungültig.",
  },
  "Invalid project structure.": {
    zh: "工程文件结构无效。",
    ja: "プロジェクトの構造が無効です。",
    de: "Die Projektstruktur ist ungültig.",
  },
  "Invalid project text.": {
    zh: "工程文本字段无效。",
    ja: "プロジェクトのテキスト項目が無効です。",
    de: "Ein Textfeld im Projekt ist ungültig.",
  },
  "LAYERS & ARRAY": {
    zh: "图层与阵列",
    ja: "レイヤーと配列",
    de: "EBENEN UND ANORDNUNG",
  },
  "Later layers draw on top. Size preserves the original aspect ratio.": {
    zh: "靠后的图层显示在上方。调整大小时保留原图宽高比。",
    ja: "一覧の後ろにあるレイヤーほど手前に描画されます。サイズを変更しても元画像の縦横比は変わりません。",
    de: "Spätere Ebenen werden über früheren gezeichnet. Beim Skalieren bleibt das ursprüngliche Seitenverhältnis erhalten.",
  },
  "Loading texture editor": {
    zh: "正在加载贴图编辑器",
    ja: "テクスチャエディターを読み込み中",
    de: "Textur-Editor wird geladen",
  },
  "Local images. Editable arrays. One seamless square.": {
    zh: "本地图片，可编辑阵列，一张无缝正方形贴图。",
    ja: "ローカル画像を並べて、継ぎ目のない正方形のテクスチャを作れます。",
    de: "Ordne lokale Bilder zu einer nahtlosen quadratischen Textur an.",
  },
  "Move down": {
    zh: "下移",
    ja: "下へ移動",
    de: "Nach unten",
  },
  "Move layer down": {
    zh: "下移图层",
    ja: "レイヤーを下へ移動",
    de: "Ebene nach unten verschieben",
  },
  "Move layer up": {
    zh: "上移图层",
    ja: "レイヤーを上へ移動",
    de: "Ebene nach oben verschieben",
  },
  "Move up": {
    zh: "上移",
    ja: "上へ移動",
    de: "Nach oben",
  },
  "New project": {
    zh: "新建工程",
    ja: "新規プロジェクト",
    de: "Neues Projekt",
  },
  "No images yet.": {
    zh: "尚未添加图片。",
    ja: "画像がまだありません。",
    de: "Noch keine Bilder vorhanden.",
  },
  "Offset X (%)": {
    zh: "横向偏移（%）",
    ja: "X 方向のずれ (%)",
    de: "X-Versatz (%)",
  },
  "Offset Y (%)": {
    zh: "纵向偏移（%）",
    ja: "Y 方向のずれ (%)",
    de: "Y-Versatz (%)",
  },
  "Opacity (%)": {
    zh: "不透明度（%）",
    ja: "不透明度 (%)",
    de: "Deckkraft (%)",
  },
  "Open project": {
    zh: "打开工程",
    ja: "プロジェクトを開く",
    de: "Projekt öffnen",
  },
  "Output resolution exceeds this GPU's limit.": {
    zh: "输出分辨率超过此 GPU 的限制。",
    ja: "出力解像度がこの GPU の上限を超えています。",
    de: "Die Ausgabeauflösung überschreitet das Limit dieser GPU.",
  },
  "Output size": {
    zh: "输出尺寸",
    ja: "出力サイズ",
    de: "Ausgabegröße",
  },
  "Periodic lattice enumeration failed.": {
    zh: "周期网格生成失败。",
    ja: "周期格子の座標を列挙できませんでした。",
    de: "Die Punkte des periodischen Rasters konnten nicht ermittelt werden.",
  },
  "Pixel · Hard edges": {
    zh: "像素模式 · 保留硬边缘",
    ja: "ピクセル · くっきりした輪郭",
    de: "Pixel · Harte Kanten",
  },
  "Processing local files…": {
    zh: "正在处理本地文件…",
    ja: "ローカルファイルを処理中…",
    de: "Lokale Dateien werden verarbeitet…",
  },
  "Project exceeds the 70 MB limit.": {
    zh: "工程文件超过 70 MB 限制。",
    ja: "プロジェクトが 70 MB の上限を超えています。",
    de: "Das Projekt überschreitet das Limit von 70 MB.",
  },
  Redo: {
    zh: "重做",
    ja: "やり直す",
    de: "Wiederholen",
  },
  Remove: {
    zh: "删除",
    ja: "削除",
    de: "Entfernen",
  },
  "Remove layer": {
    zh: "删除图层",
    ja: "レイヤーを削除",
    de: "Ebene entfernen",
  },
  "Reset spacing": {
    zh: "重置间距",
    ja: "間隔をリセット",
    de: "Abstände zurücksetzen",
  },
  "Row stagger (%)": {
    zh: "行错位（%）",
    ja: "行のずれ (%)",
    de: "Zeilenversatz (%)",
  },
  Rows: {
    zh: "行数",
    ja: "行数",
    de: "Zeilen",
  },
  "Save project": {
    zh: "保存工程",
    ja: "プロジェクトを保存",
    de: "Projekt speichern",
  },
  "Shader linking failed.": {
    zh: "着色器链接失败。",
    ja: "シェーダーのリンクに失敗しました。",
    de: "Das Verknüpfen der Shader ist fehlgeschlagen.",
  },
  "Shader compilation failed.": {
    zh: "着色器编译失败。",
    ja: "シェーダーのコンパイルに失敗しました。",
    de: "Das Kompilieren des Shaders ist fehlgeschlagen.",
  },
  "Sharp balances detail and smooth edges. Pixel preserves hard pixels and may alias when reduced. Zoom reveals output pixels without extra smoothing.":
    {
      zh: "清晰模式兼顾细节与平滑边缘。像素模式保留硬像素边缘，缩小时可能产生锯齿。放大预览直接显示输出像素，不再额外柔化。",
      ja: "シャープは細部を保ちながら輪郭をなめらかにします。ピクセルはくっきりした輪郭を保ちますが、縮小時にジャギーが出ることがあります。拡大表示では出力ピクセルがそのまま表示されます。",
      de: "Scharf erhält Details und glättet Kanten. Pixel erhält harte Kanten und kann beim Verkleinern Treppeneffekte erzeugen. Beim Zoomen werden die Ausgabepixel ohne zusätzliche Glättung gezeigt.",
    },
  "Sharp · Smooth edges": {
    zh: "清晰模式 · 平滑边缘",
    ja: "シャープ · なめらかな輪郭",
    de: "Scharf · Glatte Kanten",
  },
  Show: {
    zh: "显示",
    ja: "表示",
    de: "Einblenden",
  },
  "Show layer": {
    zh: "显示图层",
    ja: "レイヤーを表示",
    de: "Ebene einblenden",
  },
  "Single tile": {
    zh: "单张贴图",
    ja: "タイル 1 枚",
    de: "Einzelne Kachel",
  },
  "Size (% of tile)": {
    zh: "大小（占画布 %）",
    ja: "サイズ (タイルに対する %)",
    de: "Größe (% der Kachel)",
  },
  "Something went wrong.": {
    zh: "操作失败，请重试。",
    ja: "問題が発生しました。",
    de: "Ein Fehler ist aufgetreten.",
  },
  "Source images exceed the project's 48 MB binary budget.": {
    zh: "原图总大小超过工程约 48 MB 的限制。",
    ja: "元画像の合計サイズがプロジェクトの上限 (48 MB) を超えています。",
    de: "Die Quellbilder überschreiten zusammen das Projektlimit von 48 MB.",
  },
  "Source images must be at most 8192px per side and 32 megapixels.": {
    zh: "原图每边最多 8192 像素，总像素数最多 3200 万。",
    ja: "元画像は各辺 8192 px 以下、合計 3200 万画素以下にしてください。",
    de: "Quellbilder dürfen höchstens 8192 px pro Seite und 32 Megapixel haben.",
  },
  "Spacing follows the rotated array axes. 100% uses the Columns and Rows baseline; higher values spread motifs apart without resizing the images.":
    {
      zh: "间距沿旋转后的阵列两轴调整。100% 使用当前列数和行数的基准间距；数值越大，图案越疏，图片本身大小不变。",
      ja: "間隔は回転後の配列の軸に沿って調整されます。100% は列数と行数で決まる基準の間隔です。値を上げると画像のサイズを保ったまま柄の間隔が広がります。",
      de: "Die Abstände folgen den gedrehten Achsen der Anordnung. Bei 100 % bestimmen die Spalten und Zeilen den Grundabstand. Höhere Werte vergrößern den Abstand der Motive bei gleichbleibender Bildgröße.",
    },
  "Square seamless texture preview": {
    zh: "正方形无缝贴图预览",
    ja: "継ぎ目のない正方形テクスチャのプレビュー",
    de: "Vorschau der nahtlosen quadratischen Textur",
  },
  "TEXTURE ARRAY / SEAMLESS WORKSPACE": {
    zh: "纹理阵列 / 无缝贴图工作区",
    ja: "テクスチャ配列 / シームレス編集",
    de: "TEXTURANORDNUNG / NAHTLOSE MUSTER",
  },
  "Texture Array editor": {
    zh: "纹理阵列编辑器",
    ja: "テクスチャ配列エディター",
    de: "Editor für Texturanordnungen",
  },
  "Texture viewport. Drag to pan, or use arrow keys. Plus and minus zoom. Home resets the view.":
    {
      zh: "贴图视口：拖动或使用方向键平移，加减键缩放，Home 键复位。",
      ja: "テクスチャの表示領域。ドラッグまたは矢印キーで移動し、プラスキーとマイナスキーで拡大・縮小します。Home キーで表示をリセットします。",
      de: "Texturansicht. Verschiebe die Ansicht durch Ziehen oder mit den Pfeiltasten. Plus und Minus ändern den Zoom. Pos1 setzt die Ansicht zurück.",
    },
  "The density limit is active; both axes are adjusted proportionally.": {
    zh: "已达到密度上限，两轴间距已按比例调整。",
    ja: "密度の上限に達したため、両方の軸で間隔を同じ比率で調整しています。",
    de: "Das Dichtelimit wurde erreicht. Die Abstände beider Achsen werden proportional angepasst.",
  },
  "The outline is the finite preview area. 3 × 3 shows nine copies; export always saves one square tile. View movement never changes your design.":
    {
      zh: "边框内是有限的预览区域。3 × 3 显示九份拼接副本，导出始终保存一张正方形贴图。移动视图不会改变设计。",
      ja: "枠内がプレビューの範囲です。3 × 3 ではタイルを 9 枚表示します。書き出されるのは正方形のタイル 1 枚です。プレビューを移動してもデザインは変わりません。",
      de: "Der Rahmen begrenzt die Vorschau. 3 × 3 zeigt neun Kopien der Kachel. Der Export speichert stets eine quadratische Kachel. Das Verschieben der Ansicht ändert das Muster nicht.",
    },
  "Too many layers.": {
    zh: "图层数量超过限制。",
    ja: "レイヤー数が上限を超えています。",
    de: "Zu viele Ebenen.",
  },
  "Transparent motifs work especially well.": {
    zh: "使用透明背景图案效果更佳。",
    ja: "背景が透明な画像が特に適しています。",
    de: "Motive mit transparentem Hintergrund eignen sich besonders gut.",
  },
  "Unable to allocate GPU resources.": {
    zh: "无法分配 GPU 资源。",
    ja: "GPU リソースを確保できませんでした。",
    de: "GPU-Ressourcen konnten nicht reserviert werden.",
  },
  "Unable to allocate image texture.": {
    zh: "无法分配图片纹理。",
    ja: "画像テクスチャのメモリを確保できませんでした。",
    de: "Für die Bildtextur konnte kein Speicher reserviert werden.",
  },
  "Unable to allocate lattice positions.": {
    zh: "无法分配阵列位置数据。",
    ja: "格子座標のメモリを確保できませんでした。",
    de: "Für die Rasterkoordinaten konnte kein Speicher reserviert werden.",
  },
  "Unable to construct a bounded periodic lattice.": {
    zh: "无法生成有界的周期网格。",
    ja: "範囲内に収まる周期格子を作成できませんでした。",
    de: "Das begrenzte periodische Raster konnte nicht erstellt werden.",
  },
  "Unable to create shader program.": {
    zh: "无法创建着色器程序。",
    ja: "シェーダープログラムを作成できませんでした。",
    de: "Das Shaderprogramm konnte nicht erstellt werden.",
  },
  "Unable to create shader.": {
    zh: "无法创建着色器。",
    ja: "シェーダーを作成できませんでした。",
    de: "Der Shader konnte nicht erstellt werden.",
  },
  "Unable to read image.": {
    zh: "无法读取图片。",
    ja: "画像を読み込めませんでした。",
    de: "Das Bild konnte nicht gelesen werden.",
  },
  Undo: {
    zh: "撤销",
    ja: "元に戻す",
    de: "Rückgängig",
  },
  "Uniform repeat: {angle}° · {count} motifs per tile. The requested angle and spacing are matched to a uniform square repeat, so the actual angle and count may adjust. Image rotation stays independent.":
    {
      zh: "均匀周期：实际角度 {angle}° · 每张贴图 {count} 个图案。请求的角度和间距会匹配为均匀的正方形周期，因此实际角度与数量可能调整。图片自身旋转独立控制。",
      ja: "均一な繰り返し: {angle}° · タイルあたり {count} 個の柄。角度と間隔は正方形のタイルで均一に繰り返すように調整されるため、実際の角度と柄の数が変わることがあります。個々の画像の回転は別に調整できます。",
      de: "Gleichmäßige Wiederholung: {angle}° · {count} Motive pro Kachel. Winkel und Abstand werden an die gleichmäßige Wiederholung der quadratischen Kachel angepasst. Der tatsächliche Winkel und die Anzahl können sich dadurch ändern. Die einzelnen Bilder lassen sich unabhängig davon drehen.",
    },
  "Unsupported texture project.": {
    zh: "不支持此贴图工程格式或版本。",
    ja: "対応していないテクスチャプロジェクトです。",
    de: "Dieses Texturprojekt wird nicht unterstützt.",
  },
  "Up to 12 layers per project. Remove a layer before importing more images.": {
    zh: "每个工程最多 12 个图层，请删除图层后再导入图片。",
    ja: "1 つのプロジェクトで使えるレイヤーは 12 枚までです。画像を追加する前にレイヤーを削除してください。",
    de: "Pro Projekt sind bis zu 12 Ebenen möglich. Entferne eine Ebene, bevor du weitere Bilder importierst.",
  },
  "Up to 12 source images per project, including images retained for undo. Start a new project to clear sources.":
    {
      zh: "每个工程最多保留 12 张原图，包含撤销所需的原图。新建工程可清空原图。",
      ja: "元に戻すために保持している画像を含め、元画像は 1 プロジェクトにつき 12 枚までです。新規プロジェクトを作成すると元画像を一括で削除できます。",
      de: "Pro Projekt sind maximal 12 Quellbilder möglich, einschließlich der Bilder, die für „Rückgängig“ gespeichert sind. Beginne ein neues Projekt, um die Quellbilder zu leeren.",
    },
  "Vertical spacing (%)": {
    zh: "纵向间距（%）",
    ja: "縦方向の間隔 (%)",
    de: "Vertikaler Abstand (%)",
  },
  "WebGL2 is unavailable. Enable hardware acceleration or use a WebGL2-capable browser.":
    {
      zh: "WebGL2 不可用，请启用硬件加速或使用支持 WebGL2 的浏览器。",
      ja: "WebGL2 を利用できません。ハードウェアアクセラレーションを有効にするか、WebGL2 対応のブラウザーを使用してください。",
      de: "WebGL2 ist nicht verfügbar. Aktiviere die Hardwarebeschleunigung oder verwende einen Browser mit WebGL2-Unterstützung.",
    },
  "Zoom in": {
    zh: "放大",
    ja: "拡大",
    de: "Vergrößern",
  },
  "Zoom out": {
    zh: "缩小",
    ja: "縮小",
    de: "Verkleinern",
  },
  Pause: {
    zh: "暂停",
    ja: "一時停止",
    de: "Pausieren",
  },
  "Start game": {
    zh: "开始游戏",
    ja: "ゲームを開始",
    de: "Spiel starten",
  },
  "Reset game": {
    zh: "重置游戏",
    ja: "ゲームをリセット",
    de: "Spiel zurücksetzen",
  },
  Ready: {
    zh: "准备就绪",
    ja: "準備完了",
    de: "Bereit",
  },
  Playing: {
    zh: "游戏中",
    ja: "プレイ中",
    de: "Spiel läuft",
  },
  Paused: {
    zh: "已暂停",
    ja: "一時停止中",
    de: "Pausiert",
  },
  "Game over": {
    zh: "游戏结束",
    ja: "ゲームオーバー",
    de: "Spiel vorbei",
  },
  "You cleared the board!": {
    zh: "你清除了所有砖块！",
    ja: "すべてのブロックを壊しました！",
    de: "Du hast alle Steine abgeräumt!",
  },
  "{status} · Score: {score} · Lives: {lives}": {
    zh: "{status} · 得分：{score} · 剩余球数：{lives}",
    ja: "{status} · スコア：{score} · 残りのボール：{lives}",
    de: "{status} · Punkte: {score} · Leben: {lives}",
  },
  "Breakout game. Left and right arrows move the paddle. Space pauses.": {
    zh: "打砖块游戏。按左右方向键移动挡板，按空格键暂停。",
    ja: "ブロック崩しゲーム。左右の矢印キーでパドルを動かし、スペースキーで一時停止します。",
    de: "Breakout. Mit den Pfeiltasten nach links und rechts steuerst du den Schläger. Die Leertaste pausiert das Spiel.",
  },
  "Use a Canvas-capable browser to play Breakout.": {
    zh: "请使用支持 Canvas 的浏览器玩打砖块。",
    ja: "ブロック崩しを遊ぶには、Canvas に対応したブラウザーを使ってください。",
    de: "Zum Spielen von Breakout brauchst du einen Browser mit Canvas-Unterstützung.",
  },
  "Start, then move the paddle with your pointer, a finger, or the left and right arrow keys. Clear all 28 bricks before losing three balls. Space pauses while the board has focus.":
    {
      zh: "开始游戏后，用鼠标、手指或左右方向键移动挡板。在用完三个球之前击碎全部 28 块砖。游戏区域获得焦点时，按空格键暂停。",
      ja: "ゲームを始めたら、ポインター、指、または左右の矢印キーでパドルを動かします。ボールを 3 個失う前に、28 個のブロックをすべて壊してください。ゲーム画面にフォーカスがある間は、スペースキーで一時停止できます。",
      de: "Starte das Spiel und bewege den Schläger mit dem Zeiger, dem Finger oder den Pfeiltasten nach links und rechts. Räume alle 28 Steine ab, bevor du drei Bälle verlierst. Solange das Spielfeld den Fokus hat, pausierst du mit der Leertaste.",
    },
  "You filled the board!": {
    zh: "你填满了整个棋盘！",
    ja: "盤面を埋め尽くしました！",
    de: "Du hast das ganze Spielfeld gefüllt!",
  },
  "{status} · Score: {score}": {
    zh: "{status} · 得分：{score}",
    ja: "{status} · スコア：{score}",
    de: "{status} · Punkte: {score}",
  },
  "Snake game. Arrow keys or WASD to steer. Space to pause.": {
    zh: "贪吃蛇游戏。按方向键或 WASD 控制方向，按空格键暂停。",
    ja: "スネークゲーム。矢印キーまたは WASD で移動方向を変え、スペースキーで一時停止します。",
    de: "Snake. Mit den Pfeiltasten oder WASD steuerst du die Schlange. Die Leertaste pausiert das Spiel.",
  },
  "Use a Canvas-capable browser to play Snake.": {
    zh: "请使用支持 Canvas 的浏览器玩贪吃蛇。",
    ja: "スネークを遊ぶには、Canvas に対応したブラウザーを使ってください。",
    de: "Zum Spielen von Snake brauchst du einen Browser mit Canvas-Unterstützung.",
  },
  "Snake direction controls": {
    zh: "贪吃蛇方向控制",
    ja: "スネークの方向操作",
    de: "Richtungssteuerung für Snake",
  },
  "Move left": {
    zh: "左移",
    ja: "左へ移動",
    de: "Nach links",
  },
  "Move right": {
    zh: "右移",
    ja: "右へ移動",
    de: "Nach rechts",
  },
  "Start, then steer with the arrow keys, WASD, or the buttons. Eat the round food. Avoid the walls and your own tail. Keys are captured only while the board has focus.":
    {
      zh: "开始游戏后，用方向键、WASD 或按钮控制贪吃蛇。吃掉圆形食物，避开墙壁和自己的尾巴。只有游戏区域获得焦点时，键盘控制才生效。",
      ja: "ゲームを始めたら、矢印キー、WASD、またはボタンで操作します。丸いエサを食べながら、壁と自分のしっぽを避けてください。キー操作は、ゲーム画面にフォーカスがある間だけ有効です。",
      de: "Starte das Spiel und steuere die Schlange mit den Pfeiltasten, WASD oder den Schaltflächen. Friss das runde Futter und weiche den Wänden und deinem eigenen Schwanz aus. Die Tasten funktionieren nur, solange das Spielfeld den Fokus hat.",
    },
  "Start simulation": {
    zh: "开始模拟",
    ja: "シミュレーションを開始",
    de: "Simulation starten",
  },
  "Add water": {
    zh: "加水",
    ja: "水を追加",
    de: "Wasser hinzufügen",
  },
  Clear: {
    zh: "清空",
    ja: "クリア",
    de: "Leeren",
  },
  "Gravity: {value}": {
    zh: "重力：{value}",
    ja: "重力：{value}",
    de: "Schwerkraft: {value}",
  },
  "Particle fluid simulation. Use Add water or tap the canvas to pour.": {
    zh: "流体粒子模拟。选择「加水」或轻点画布即可注水。",
    ja: "流体の粒子シミュレーション。「水を追加」を選ぶか、キャンバスをタップすると水を注げます。",
    de: "Partikelsimulation für Flüssigkeiten. Wähle „Wasser hinzufügen“ oder tippe auf die Zeichenfläche.",
  },
  "Your browser needs Canvas support to show this experiment.": {
    zh: "此实验需要支持 Canvas 的浏览器。",
    ja: "この実験を表示するには、Canvas に対応したブラウザーが必要です。",
    de: "Für dieses Experiment brauchst du einen Browser mit Canvas-Unterstützung.",
  },
  "{count} / {limit} particles · {status}.": {
    zh: "粒子数：{count} / {limit} · {status}。",
    ja: "粒子数：{count} / {limit} · {status}。",
    de: "{count} / {limit} Partikel · {status}.",
  },
  Running: {
    zh: "运行中",
    ja: "実行中",
    de: "Läuft",
  },
  "Tap the canvas to pour. This experiment uses a lightweight particle model to approximate fluid motion.":
    {
      zh: "轻点画布即可注水。此实验使用简化的粒子模型近似模拟流体运动。",
      ja: "キャンバスをタップすると水を注げます。この実験では、簡易的な粒子モデルで流体の動きを近似します。",
      de: "Tippe auf die Zeichenfläche, um Wasser hineinzugießen. Dieses Experiment nähert die Bewegung von Flüssigkeiten mit einem vereinfachten Partikelmodell an.",
    },
  "Repeat: {size}px": {
    zh: "重复间距：{size}px",
    ja: "繰り返し間隔：{size}px",
    de: "Wiederholungsabstand: {size} px",
  },
  "Stripe: {size}px": {
    zh: "条纹宽度：{size}px",
    ja: "ストライプ幅：{size}px",
    de: "Streifenbreite: {size} px",
  },
  "Cross stripes": {
    zh: "交叉条纹",
    ja: "交差するストライプ",
    de: "Querstreifen",
  },
  "Base color": {
    zh: "底色",
    ja: "地色",
    de: "Grundfarbe",
  },
  "Stripe color": {
    zh: "条纹颜色",
    ja: "ストライプの色",
    de: "Streifenfarbe",
  },
  "Line color": {
    zh: "线条颜色",
    ja: "ラインの色",
    de: "Linienfarbe",
  },
  "Live preview of your repeating plaid pattern": {
    zh: "重复格纹的实时预览",
    ja: "繰り返しチェック柄のライブプレビュー",
    de: "Live-Vorschau des wiederholten Karomusters",
  },
  "Preparing your pattern…": {
    zh: "正在准备图案…",
    ja: "パターンを準備しています…",
    de: "Muster wird vorbereitet…",
  },
  "Download SVG": {
    zh: "下载 SVG",
    ja: "SVG をダウンロード",
    de: "SVG herunterladen",
  },
  "Download PNG": {
    zh: "下载 PNG",
    ja: "PNG をダウンロード",
    de: "PNG herunterladen",
  },
  "Download {format}": {
    zh: "下载 {format}",
    ja: "{format} をダウンロード",
    de: "{format} herunterladen",
  },
  "PNG export failed. Try downloading the SVG instead.": {
    zh: "PNG 导出失败。请尝试下载 SVG。",
    ja: "PNG の書き出しに失敗しました。SVG のダウンロードをお試しください。",
    de: "Der PNG-Export ist fehlgeschlagen. Versuche, die SVG-Datei herunterzuladen.",
  },
  "An SVG implementation inspired by Lattice-Generator, with original design by MoonMoonCha and upstream work by Torrekie.":
    {
      zh: "本 SVG 实现受 Lattice-Generator 启发。原始设计来自 MoonMoonCha，上游实现来自 Torrekie。",
      ja: "Lattice-Generator に着想を得た SVG 実装です。原案は MoonMoonCha、上流プロジェクトの開発は Torrekie によるものです。",
      de: "Diese SVG-Implementierung ist von Lattice-Generator inspiriert. Das ursprüngliche Design stammt von MoonMoonCha, die Arbeit am Vorgängerprojekt von Torrekie.",
    },
  "CC BY 4.0 attribution": {
    zh: "CC BY 4.0 署名",
    ja: "CC BY 4.0 のクレジット",
    de: "Namensnennung nach CC BY 4.0",
  },
  "No images leave your browser.": {
    zh: "图像处理始终在浏览器中完成。",
    ja: "画像はブラウザー内だけで処理されます。",
    de: "Bilder werden ausschließlich im Browser verarbeitet.",
  },
  "Bring your own model manifest": {
    zh: "选择本地模型清单",
    ja: "ローカルのモデルマニフェストを選択",
    de: "Eigenes Modellmanifest auswählen",
  },
  "Inspect the reference names in a local .model3.json file. Inspection takes place entirely in your browser.":
    {
      zh: "查看本地 .model3.json 文件中引用的文件名。检查过程完全在浏览器中完成。",
      ja: "ローカルの .model3.json ファイルが参照するファイル名を確認できます。確認処理はすべてブラウザー内で行われます。",
      de: "Prüfe die Dateinamen, auf die eine lokale .model3.json-Datei verweist. Die Prüfung läuft vollständig in deinem Browser.",
    },
  "Model manifest": {
    zh: "模型清单",
    ja: "モデルマニフェスト",
    de: "Modellmanifest",
  },
  "Choose a manifest smaller than 1 MB.": {
    zh: "请选择小于 1 MB 的清单文件。",
    ja: "1 MB 未満のマニフェストを選択してください。",
    de: "Wähle ein Manifest mit weniger als 1 MB.",
  },
  "The manifest is not valid JSON.": {
    zh: "清单文件的 JSON 格式无效。",
    ja: "マニフェストの JSON 形式が無効です。",
    de: "Das Manifest enthält ungültiges JSON.",
  },
  "Could not read the manifest.": {
    zh: "无法读取清单文件。",
    ja: "マニフェストを読み込めませんでした。",
    de: "Das Manifest konnte nicht gelesen werden.",
  },
  "Choose a Cubism .model3.json manifest with Version 3.": {
    zh: "请选择 Version 字段为 3 的 Cubism .model3.json 清单文件。",
    ja: "Version フィールドが 3 の Cubism .model3.json マニフェストを選択してください。",
    de: "Wähle ein Cubism-Manifest (.model3.json) mit dem Wert 3 im Feld Version.",
  },
  "The manifest needs a .moc3 reference.": {
    zh: "清单必须包含 .moc3 文件引用。",
    ja: "マニフェストには .moc3 ファイルへの参照が必要です。",
    de: "Das Manifest muss auf eine .moc3-Datei verweisen.",
  },
  "Texture references must be a list of up to 64 file names.": {
    zh: "纹理引用必须是列表，最多包含 64 个文件名。",
    ja: "テクスチャ参照は、最大 64 個のファイル名を含むリストにしてください。",
    de: "Texturreferenzen müssen als Liste mit höchstens 64 Dateinamen vorliegen.",
  },
  "Manifest references": {
    zh: "清单中的引用",
    ja: "マニフェストの参照先",
    de: "Referenzen im Manifest",
  },
  Model: {
    zh: "模型",
    ja: "モデル",
    de: "Modell",
  },
  Textures: {
    zh: "纹理",
    ja: "テクスチャ",
    de: "Texturen",
  },
  Motions: {
    zh: "动作",
    ja: "モーション",
    de: "Bewegungen",
  },
  Expressions: {
    zh: "表情",
    ja: "表情",
    de: "Gesichtsausdrücke",
  },
  "The package includes viewer integration. Model rendering requires an authorized Cubism runtime adapter and your own authorized model assets.":
    {
      zh: "此软件包提供查看器的集成接口。渲染模型需要经授权的 Cubism 运行时适配器，以及你有权使用的模型资源。",
      ja: "パッケージにはビューアーとの連携機能が含まれています。モデルを描画するには、使用が許可された Cubism ランタイムアダプターと、利用権限のあるモデル素材が必要です。",
      de: "Das Paket bietet eine Viewer-Integration. Zur Anzeige des Modells brauchst du einen autorisierten Cubism-Runtime-Adapter und Modelldateien, für die du eine Nutzungsberechtigung hast.",
    },
  "Loading photo mosaic editor": {
    zh: "正在加载照片马赛克编辑器",
    ja: "フォトモザイクエディターを読み込み中",
    de: "Editor für Fotomosaike wird geladen",
  },
  "Loading photo waterfall editor": {
    zh: "正在加载瀑布流拼图编辑器",
    ja: "写真の段組みエディターを読み込み中",
    de: "Editor für Spaltencollagen wird geladen",
  },
  "Photo mosaic editor": {
    zh: "照片马赛克编辑器",
    ja: "フォトモザイクエディター",
    de: "Fotomosaik-Editor",
  },
  "Photo waterfall editor": {
    zh: "瀑布流拼图编辑器",
    ja: "写真の段組みエディター",
    de: "Editor für Spaltencollagen",
  },
  "Opening photos…": {
    zh: "正在打开照片…",
    ja: "写真を開いています…",
    de: "Fotos werden geöffnet…",
  },
  "Unlock a photo to make room for the new images.": {
    zh: "请解锁一张照片，为新照片留出空间。",
    ja: "新しい画像を追加できるよう、写真の固定を解除してください。",
    de: "Löse die Fixierung eines Fotos, um Platz für die neuen Bilder zu schaffen.",
  },
  "{count} file could not be opened as a photo.": {
    zh: "有 {count} 个文件无法作为照片打开。",
    ja: "{count} 件のファイルを写真として開けませんでした。",
    de: "{count} Datei konnte nicht als Foto geöffnet werden.",
  },
  "{count} files could not be opened as photos.": {
    zh: "有 {count} 个文件无法作为照片打开。",
    ja: "{count} 件のファイルを写真として開けませんでした。",
    de: "{count} Dateien konnten nicht als Fotos geöffnet werden.",
  },
  "This mosaic can hold up to {count} photos.": {
    zh: "此马赛克拼图最多可容纳 {count} 张照片。",
    ja: "このモザイクには最大 {count} 枚の写真を配置できます。",
    de: "Dieses Mosaik bietet Platz für bis zu {count} Fotos.",
  },
  "Unlock another photo to remove this one and keep the canvas filled.": {
    zh: "请解锁另一张照片，以便移除当前照片并填满画布。",
    ja: "この写真を外してキャンバスに隙間を作らないようにするには、別の写真の固定を解除してください。",
    de: "Löse die Fixierung eines anderen Fotos, damit die Fläche beim Entfernen dieses Fotos ausgefüllt bleibt.",
  },
  "Enter whole pixel dimensions from {min} to {max}, up to {total} pixels total.":
    {
      zh: "宽高请输入 {min} 到 {max} 之间的整数，总像素数不超过 {total}。",
      ja: "幅と高さは {min}〜{max} の整数で指定してください。総画素数は {total} 以下です。",
      de: "Gib für Breite und Höhe ganze Werte von {min} bis {max} ein. Insgesamt sind bis zu {total} Pixel möglich.",
    },
  "This size cannot be filled around the locked photos. Unlock photos or try a different size.":
    {
      zh: "按此尺寸调整时，无法填满锁定照片周围的空间。请解锁部分照片，或尝试其他尺寸。",
      ja: "このサイズでは固定した写真の周りを埋められません。写真の固定を解除するか、別のサイズを試してください。",
      de: "Bei dieser Größe bleiben Lücken um die fixierten Fotos. Löse Fixierungen oder wähle eine andere Größe.",
    },
  "This canvas is too small to fit all the photos.": {
    zh: "画布太小，无法容纳所有照片。",
    ja: "すべての写真を配置するにはキャンバスが小さすぎます。",
    de: "Die Arbeitsfläche ist zu klein für alle Fotos.",
  },
  "Calculating and encoding {format}…": {
    zh: "正在计算并编码 {format}…",
    ja: "画像を計算し、{format} に変換しています…",
    de: "{format} wird berechnet und kodiert…",
  },
  "{format} download started.": {
    zh: "已开始下载 {format}。",
    ja: "{format} のダウンロードを開始しました。",
    de: "Der {format}-Download wurde gestartet.",
  },
  "Could not export {format}. Try a smaller canvas.": {
    zh: "无法导出 {format}。请尝试缩小画布。",
    ja: "{format} を書き出せませんでした。キャンバスを小さくしてみてください。",
    de: "{format} konnte nicht exportiert werden. Versuche eine kleinere Arbeitsfläche.",
  },
  "Could not export {format}. Try PNG or a smaller canvas.": {
    zh: "无法导出 {format}。请尝试 PNG 或缩小画布。",
    ja: "{format} を書き出せませんでした。PNG を選ぶか、キャンバスを小さくしてみてください。",
    de: "{format} konnte nicht exportiert werden. Versuche PNG oder eine kleinere Arbeitsfläche.",
  },
  "Photo fit": {
    zh: "图片填充方式",
    ja: "写真の収め方",
    de: "Fotoeinpassung",
  },
  "Automatic layout": {
    zh: "自动",
    ja: "自動配置",
    de: "Automatisches Layout",
  },
  "Keep more of each photo": {
    zh: "最大保留图片",
    ja: "写真をできるだけ残す",
    de: "Möglichst viel vom Foto behalten",
  },
  "Keep whole photos": {
    zh: "完全保留图片",
    ja: "写真全体を表示",
    de: "Ganze Fotos behalten",
  },
  "Balances photo sizes and fills the canvas.": {
    zh: "尽量让照片大小接近，并填满画布。",
    ja: "写真の大きさをそろえ、キャンバス全体を埋めます。",
    de: "Gleicht die Fotogrößen an und füllt die Arbeitsfläche.",
  },
  "Fills the canvas while keeping more of each photo visible.": {
    zh: "填满画布，同时尽量减少每张照片的裁剪。",
    ja: "写真の切り抜きを抑えながら、キャンバス全体を埋めます。",
    de: "Füllt die Arbeitsfläche und hält den Zuschnitt möglichst gering.",
  },
  "Fits whole photos together and minimizes leftover space.": {
    zh: "不裁剪照片，尽量让照片贴合并减少留白。",
    ja: "写真を切り抜かずに敷き詰め、余白を抑えます。",
    de: "Ordnet ganze Fotos dicht an und hält freie Flächen möglichst klein.",
  },
  "Photo spacing (px)": {
    zh: "照片间距（像素）",
    ja: "写真の間隔（px）",
    de: "Fotoabstand (px)",
  },
  "Blank areas": {
    zh: "留白背景",
    ja: "余白の背景",
    de: "Hintergrund freier Flächen",
  },
  "Solid color": {
    zh: "纯色",
    ja: "単色",
    de: "Einfarbig",
  },
  "JPG fills transparent areas with white.": {
    zh: "JPG 会将透明区域填为白色。",
    ja: "JPG では透明部分が白になります。",
    de: "JPG füllt transparente Bereiche mit Weiß.",
  },
  "Preview zoom": {
    zh: "预览缩放",
    ja: "プレビューのズーム",
    de: "Vorschauzoom",
  },
  "Fit to view": {
    zh: "适应窗口",
    ja: "画面に合わせる",
    de: "Ansicht einpassen",
  },
  "Pan preview": {
    zh: "拖动查看",
    ja: "プレビューを移動",
    de: "Vorschau verschieben",
  },
  "Fix position": {
    zh: "固定位置",
    ja: "位置を固定",
    de: "Position fixieren",
  },
  "Fix size": {
    zh: "固定大小",
    ja: "サイズを固定",
    de: "Größe fixieren",
  },
  "Position fixed": {
    zh: "位置已固定",
    ja: "位置を固定済み",
    de: "Position fixiert",
  },
  "Size fixed": {
    zh: "大小已固定",
    ja: "サイズを固定済み",
    de: "Größe fixiert",
  },
  "Position and size fixed": {
    zh: "位置和大小已固定",
    ja: "位置とサイズを固定済み",
    de: "Position und Größe fixiert",
  },
  "{name} ({lock})": {
    zh: "{name}（{lock}）",
    ja: "{name}（{lock}）",
    de: "{name} ({lock})",
  },
  "Locked photos": {
    zh: "已锁定照片",
    ja: "固定した写真",
    de: "Fixierte Fotos",
  },
  "Unlock {name}": {
    zh: "解锁 {name}",
    ja: "{name} の固定を解除",
    de: "Fixierung von {name} lösen",
  },
  Unlock: {
    zh: "解锁",
    ja: "固定を解除",
    de: "Fixierung lösen",
  },
  "Selected photo": {
    zh: "选中的照片",
    ja: "選択した写真",
    de: "Ausgewähltes Foto",
  },
  "Tile width (px)": {
    zh: "拼块宽度（像素）",
    ja: "タイルの幅（px）",
    de: "Kachelbreite (px)",
  },
  "Tile height (px)": {
    zh: "拼块高度（像素）",
    ja: "タイルの高さ（px）",
    de: "Kachelhöhe (px)",
  },
  "Resize tile": {
    zh: "调整拼块大小",
    ja: "タイルのサイズを変更",
    de: "Kachelgröße ändern",
  },
  "Select a photo to resize, lock, or remove it.": {
    zh: "选择一张照片即可调整大小、锁定或移除。",
    ja: "サイズ変更、固定、削除を行う写真を選んでください。",
    de: "Wähle ein Foto aus, um seine Größe zu ändern, es zu fixieren oder es zu entfernen.",
  },
  "That change does not fit around the other photos.": {
    zh: "调整后无法在其他照片周围完成排版。",
    ja: "この変更ではほかの写真の周りに配置できません。",
    de: "Mit dieser Änderung lassen sich die übrigen Fotos nicht passend anordnen.",
  },
  "That tile size does not fit. Try a smaller size or unlock a photo.": {
    zh: "此拼块尺寸放不下。请缩小尺寸或解锁一张照片。",
    ja: "このサイズではタイルが収まりません。サイズを小さくするか、写真の固定を解除してください。",
    de: "Diese Kachelgröße passt nicht. Wähle eine kleinere Größe oder löse die Fixierung eines Fotos.",
  },
  "Unlock a photo to switch to a filled canvas.": {
    zh: "请先解锁一张照片，再切换到填满画布。",
    ja: "キャンバス全体を埋めるには、先に写真の固定を解除してください。",
    de: "Löse die Fixierung eines Fotos, um die Arbeitsfläche vollständig zu füllen.",
  },
  "Add photos": {
    zh: "添加照片",
    ja: "写真を追加",
    de: "Fotos hinzufügen",
  },
  "Tidy layout": {
    zh: "整理排版",
    ja: "配置を整える",
    de: "Layout ordnen",
  },
  "Shuffle layout": {
    zh: "随机重排",
    ja: "配置をシャッフル",
    de: "Layout mischen",
  },
  Preset: {
    zh: "尺寸预设",
    ja: "サイズプリセット",
    de: "Größenvorlage",
  },
  Custom: {
    zh: "自定义",
    ja: "カスタム",
    de: "Benutzerdefiniert",
  },
  "Width (px)": {
    zh: "宽度（px）",
    ja: "幅（px）",
    de: "Breite (px)",
  },
  "Height (px)": {
    zh: "高度（px）",
    ja: "高さ（px）",
    de: "Höhe (px)",
  },
  "Apply size": {
    zh: "应用尺寸",
    ja: "サイズを適用",
    de: "Größe übernehmen",
  },
  Antialiasing: {
    zh: "抗锯齿",
    ja: "アンチエイリアス",
    de: "Kantenglättung",
  },
  "Off (nearest neighbor)": {
    zh: "关闭（最近邻）",
    ja: "オフ（最近傍法）",
    de: "Aus (Nächster Nachbar)",
  },
  Low: {
    zh: "低",
    ja: "低",
    de: "Niedrig",
  },
  Medium: {
    zh: "中",
    ja: "中",
    de: "Mittel",
  },
  High: {
    zh: "高",
    ja: "高",
    de: "Hoch",
  },
  "Mosaic canvas": {
    zh: "马赛克画布",
    ja: "モザイクキャンバス",
    de: "Mosaik-Arbeitsfläche",
  },
  "Unlock a photo before adding more files.": {
    zh: "请先解锁一张照片，再添加更多文件。",
    ja: "写真の固定を解除してから、ファイルを追加してください。",
    de: "Löse die Fixierung eines Fotos, bevor du weitere Dateien hinzufügst.",
  },
  "Drop photos here": {
    zh: "将照片拖到这里",
    ja: "ここに写真をドロップ",
    de: "Fotos hier ablegen",
  },
  "Drop up to {count} images, or use Add photos to browse.": {
    zh: "最多可拖入 {count} 张图片，也可以点击「添加照片」浏览文件。",
    ja: "最大 {count} 枚の画像をドロップするか、「写真を追加」から選択してください。",
    de: "Lege bis zu {count} Bilder ab oder wähle sie über „Fotos hinzufügen“ aus.",
  },
  Locked: {
    zh: "已锁定",
    ja: "固定済み",
    de: "Fixiert",
  },
  "{name} (locked)": {
    zh: "{name}（已锁定）",
    ja: "{name}（固定済み）",
    de: "{name} (fixiert)",
  },
  "Resize left edge": {
    zh: "拖动左边缘调整大小",
    ja: "左端でサイズを変更",
    de: "Größe am linken Rand ändern",
  },
  "Resize right edge": {
    zh: "拖动右边缘调整大小",
    ja: "右端でサイズを変更",
    de: "Größe am rechten Rand ändern",
  },
  "Resize top edge": {
    zh: "拖动上边缘调整大小",
    ja: "上端でサイズを変更",
    de: "Größe am oberen Rand ändern",
  },
  "Resize bottom edge": {
    zh: "拖动下边缘调整大小",
    ja: "下端でサイズを変更",
    de: "Größe am unteren Rand ändern",
  },
  "Drop photos to add them": {
    zh: "松开即可添加照片",
    ja: "写真をドロップして追加",
    de: "Fotos zum Hinzufügen ablegen",
  },
  "{count} photo": {
    zh: "{count} 张照片",
    ja: "写真 {count} 枚",
    de: "{count} Foto",
  },
  "{count} photos": {
    zh: "{count} 张照片",
    ja: "写真 {count} 枚",
    de: "{count} Fotos",
  },
  "{count} locked": {
    zh: "已锁定 {count} 张",
    ja: "{count} 枚を固定",
    de: "{count} fixiert",
  },
  "Unlock photo": {
    zh: "解锁照片",
    ja: "写真の固定を解除",
    de: "Foto entsperren",
  },
  "Lock photo": {
    zh: "锁定照片",
    ja: "写真を固定",
    de: "Foto fixieren",
  },
  "Scale from top-left corner": {
    zh: "从左上角等比缩放",
    ja: "左上の角から縦横比を保って拡大縮小",
    de: "Über die obere linke Ecke proportional skalieren",
  },
  "Scale from top-right corner": {
    zh: "从右上角等比缩放",
    ja: "右上の角から縦横比を保って拡大縮小",
    de: "Über die obere rechte Ecke proportional skalieren",
  },
  "Scale from bottom-left corner": {
    zh: "从左下角等比缩放",
    ja: "左下の角から縦横比を保って拡大縮小",
    de: "Über die untere linke Ecke proportional skalieren",
  },
  "Scale from bottom-right corner": {
    zh: "从右下角等比缩放",
    ja: "右下の角から縦横比を保って拡大縮小",
    de: "Über die untere rechte Ecke proportional skalieren",
  },
  "Drag photos to move them. Drag a side to resize one dimension or a corner to keep the tile's proportions. Arrow keys also work on focused photos and handles.":
    {
      zh: "拖动照片可移动位置，拖动边缘可单独调整宽或高，拖动角点可等比缩放。选中照片或手柄后，也可以使用方向键。",
      ja: "写真はドラッグで移動できます。辺をドラッグすると幅または高さを調整し、角をドラッグすると縦横比を保って拡大縮小できます。写真やハンドルにフォーカスして矢印キーでも操作できます。",
      de: "Ziehe Fotos zum Verschieben. Ziehe an einer Kante, um eine Abmessung zu ändern, oder an einer Ecke, um die Proportionen zu erhalten. Fokussierte Fotos und Griffe lassen sich auch mit den Pfeiltasten bedienen.",
    },
  "Canvas width (px)": {
    zh: "画布宽度（px）",
    ja: "キャンバスの幅（px）",
    de: "Arbeitsflächenbreite (px)",
  },
  "Gap placement": {
    zh: "留白位置",
    ja: "余白の位置",
    de: "Position der Leerflächen",
  },
  Bottom: {
    zh: "底部",
    ja: "下",
    de: "Unten",
  },
  Top: {
    zh: "顶部",
    ja: "上",
    de: "Oben",
  },
  "Top and bottom": {
    zh: "顶部和底部",
    ja: "上下",
    de: "Oben und unten",
  },
  "Between photos": {
    zh: "照片之间",
    ja: "写真の間",
    de: "Zwischen den Fotos",
  },
  "Background color": {
    zh: "背景色",
    ja: "背景色",
    de: "Hintergrundfarbe",
  },
  Transparent: {
    zh: "透明背景",
    ja: "背景を透明にする",
    de: "Transparenter Hintergrund",
  },
  "Auto arrange": {
    zh: "自动排列",
    ja: "自動配置",
    de: "Automatisch anordnen",
  },
  "Export format": {
    zh: "导出格式",
    ja: "書き出し形式",
    de: "Exportformat",
  },
  "Exporting…": {
    zh: "正在导出…",
    ja: "書き出し中…",
    de: "Export läuft…",
  },
  "Fit all": {
    zh: "查看整张拼图",
    ja: "全体を表示",
    de: "Gesamte Collage anzeigen",
  },
  "Scroll to edit": {
    zh: "放大并滚动编辑",
    ja: "拡大してスクロール編集",
    de: "Zum Bearbeiten vergrößern",
  },
  "Drag photos to reorder them or move them to another column.": {
    zh: "拖动照片可以调整顺序，也可以将照片移到其他列。",
    ja: "写真をドラッグして順番を変えたり、別の列に移動したりできます。",
    de: "Ziehe Fotos, um ihre Reihenfolge zu ändern oder sie in eine andere Spalte zu verschieben.",
  },
  "Check the canvas settings": {
    zh: "请检查画布设置",
    ja: "キャンバスの設定を確認",
    de: "Prüfe die Einstellungen der Arbeitsfläche",
  },
  "Enter a valid width and column count to preview the collage.": {
    zh: "请输入有效的宽度和列数，以预览拼图。",
    ja: "コラージュをプレビューするには、有効な幅と列数を入力してください。",
    de: "Gib eine gültige Breite und Spaltenzahl ein, um die Collage anzuzeigen.",
  },
  "Photos stay in your browser.": {
    zh: "照片仅在浏览器内处理。",
    ja: "写真はブラウザー内で処理されます。",
    de: "Deine Fotos bleiben im Browser.",
  },
  "{percent}% unfilled": {
    zh: "{percent}% 留白",
    ja: "余白 {percent}%",
    de: "{percent} % freie Fläche",
  },
  "Remove {name}": {
    zh: "移除 {name}",
    ja: "{name} を削除",
    de: "{name} entfernen",
  },
  "Use 1–12 columns and a whole-pixel width at least as large as the column count.":
    {
      zh: "列数须为 1–12，宽度须为整数像素且至少等于列数。",
      ja: "列数は 1〜12、幅は列数以上の整数ピクセルで指定してください。",
      de: "Wähle 1–12 Spalten und eine ganzzahlige Pixelbreite von mindestens der Spaltenanzahl.",
    },
  "Could not open {files}.": {
    zh: "无法打开 {files}。",
    ja: "{files} を開けませんでした。",
    de: "Folgende Dateien konnten nicht geöffnet werden: {files}.",
  },
  "Could not export the collage on this device.": {
    zh: "当前设备无法导出此拼图。",
    ja: "この端末ではコラージュを書き出せませんでした。",
    de: "Die Collage konnte auf diesem Gerät nicht exportiert werden.",
  },
  "The collage exceeds PNG’s maximum image dimensions.": {
    zh: "拼图尺寸超出 PNG 格式的上限。",
    ja: "コラージュの寸法が PNG 形式の上限を超えています。",
    de: "Die Collage überschreitet die maximalen PNG-Bildabmessungen.",
  },
  "WebP supports up to 16,383 pixels per side. Choose PNG for larger collages.":
    {
      zh: "WebP 每边最多支持 16,383 像素。导出更大的拼图时请选择 PNG。",
      ja: "WebP は各辺 16,383 ピクセルまでです。より大きいコラージュには PNG を選んでください。",
      de: "WebP unterstützt bis zu 16.383 Pixel pro Seite. Wähle für größere Collagen PNG.",
    },
  "JPG supports up to 65,535 pixels per side. Choose PNG for larger collages.":
    {
      zh: "JPG 每边最多支持 65,535 像素。导出更大的拼图时请选择 PNG。",
      ja: "JPG は各辺 65,535 ピクセルまでです。より大きいコラージュには PNG を選んでください。",
      de: "JPG unterstützt bis zu 65.535 Pixel pro Seite. Wähle für größere Collagen PNG.",
    },
  "Waterfall collage preview": {
    zh: "瀑布流拼图预览",
    ja: "段組みコラージュのプレビュー",
    de: "Vorschau der Spaltencollage",
  },
  "Use the arrow keys to reorder this photo or move it to another column.": {
    zh: "使用方向键调整这张照片的顺序，或将它移到其他列。",
    ja: "矢印キーでこの写真の順番を変えたり、別の列に移動したりできます。",
    de: "Verschiebe dieses Foto mit den Pfeiltasten innerhalb der Spalte oder in eine andere Spalte.",
  },
  "{name}, column {column}, position {position}": {
    zh: "{name}，第 {column} 列，第 {position} 个位置",
    ja: "{name}、{column} 列目、{position} 番目",
    de: "{name}, Spalte {column}, Position {position}",
  },
  "Copy palette · {name}": {
    zh: "复制整组配色 · {name}",
    ja: "{name} の配色をコピー",
    de: "Palette kopieren · {name}",
  },
  "Copy color {color}": {
    zh: "复制色值 {color}",
    ja: "色 {color} をコピー",
    de: "Farbe {color} kopieren",
  },
  "Copied to clipboard · {colors}": {
    zh: "已复制到剪贴板 · {colors}",
    ja: "クリップボードにコピーしました · {colors}",
    de: "In die Zwischenablage kopiert · {colors}",
  },
  "Color harmony": {
    zh: "色彩搭配",
    ja: "配色の調和",
    de: "Farbharmonie",
  },
  Analogous: {
    zh: "邻近色",
    ja: "類似色",
    de: "Analog",
  },
  Complementary: {
    zh: "互补色",
    ja: "補色",
    de: "Komplementär",
  },
  Triadic: {
    zh: "三等分色",
    ja: "三色配色",
    de: "Triadisch",
  },
  Monochrome: {
    zh: "同色系",
    ja: "単色",
    de: "Monochrom",
  },
  "Auto palette": {
    zh: "自动配色",
    ja: "配色を自動生成",
    de: "Palette erzeugen",
  },
  "Square tile": {
    zh: "方形图块",
    ja: "正方形タイル",
    de: "Quadratische Kachel",
  },
  "{count} × {count} repeats · {size} × {size}px": {
    zh: "{count} × {count} 次重复 · {size} × {size}px",
    ja: "{count} × {count} 回の繰り返し · {size} × {size}px",
    de: "{count} × {count} Wiederholungen · {size} × {size} px",
  },
  "Preview / export layer": {
    zh: "预览和导出的图层",
    ja: "プレビュー・書き出しのレイヤー",
    de: "Ebene für Vorschau und Export",
  },
  "All layers": {
    zh: "所有图层",
    ja: "すべてのレイヤー",
    de: "Alle Ebenen",
  },
  "all layers": {
    zh: "所有图层",
    ja: "すべてのレイヤー",
    de: "alle Ebenen",
  },
  Background: {
    zh: "背景",
    ja: "背景",
    de: "Hintergrund",
  },
  "Vertical stripes": {
    zh: "竖向条纹",
    ja: "縦ストライプ",
    de: "Vertikale Streifen",
  },
  "Horizontal stripes": {
    zh: "横向条纹",
    ja: "横ストライプ",
    de: "Horizontale Streifen",
  },
  "Fine lines": {
    zh: "细线",
    ja: "細いライン",
    de: "Feine Linien",
  },
  "Preview 3 × 3 tiles": {
    zh: "预览 3 × 3 拼接",
    ja: "3 × 3 のタイルをプレビュー",
    de: "3 × 3 Kacheln anzeigen",
  },
  "Three by three seamless repeat": {
    zh: "3 × 3 无缝拼接",
    ja: "3 × 3 のシームレスな繰り返し",
    de: "Nahtlose 3 × 3 Wiederholung",
  },
  "{view} preview: {layer}": {
    zh: "{view}预览：{layer}",
    ja: "{view}のプレビュー：{layer}",
    de: "Vorschau ({view}): {layer}",
  },
  "{size} × {size}px seamless square. The 3 × 3 preview repeats this tile. Each download contains a single square. Select an individual layer to download it separately. Stripe and fine-line PNGs have transparent backgrounds. All-layer SVGs retain named, editable layers.":
    {
      zh: "{size} × {size}px 的无缝方形图块。3 × 3 预览重复排列这个图块。每次只下载一个方形图块。选择单个图层即可单独下载。条纹和细线图层的 PNG 背景透明。包含所有图层的 SVG 保留可编辑的命名图层。",
      ja: "{size} × {size}px のシームレスな正方形タイルです。3 × 3 のプレビューではこのタイルを繰り返します。ダウンロードされるのは正方形タイル 1 枚です。個別にダウンロードするには、対象のレイヤーを選択してください。ストライプと細線の PNG は背景が透明です。全レイヤーを含む SVG では、名前付きのレイヤーを編集できます。",
      de: "Nahtlose quadratische Kachel mit {size} × {size} px. Die 3 × 3 Vorschau wiederholt diese Kachel. Jeder Download enthält eine einzelne Kachel. Wähle eine Ebene aus, um sie separat herunterzuladen. PNG-Dateien mit Streifen oder feinen Linien haben einen transparenten Hintergrund. SVG-Dateien mit allen Ebenen behalten benannte, editierbare Ebenen.",
    },
  "Download layered SVG": {
    zh: "下载分层 SVG",
    ja: "レイヤー付き SVG をダウンロード",
    de: "SVG mit Ebenen herunterladen",
  },
  "Download layer SVG": {
    zh: "下载图层 SVG",
    ja: "レイヤーを SVG でダウンロード",
    de: "Ebene als SVG herunterladen",
  },
  "Exporting PNG…": {
    zh: "正在导出 PNG…",
    ja: "PNG を書き出しています…",
    de: "PNG wird exportiert…",
  },
  "Download square PNG": {
    zh: "下载方形 PNG",
    ja: "正方形の PNG をダウンロード",
    de: "Quadratisches PNG herunterladen",
  },
  "Download layer PNG": {
    zh: "下载图层 PNG",
    ja: "レイヤーを PNG でダウンロード",
    de: "Ebene als PNG herunterladen",
  },
  "Export needs at least one layer.": {
    zh: "导出需要至少一个图层。",
    ja: "書き出しにはレイヤーが少なくとも 1 枚必要です。",
    de: "Für den Export ist mindestens eine Ebene erforderlich.",
  },
  "Open workspace": {
    zh: "打开工作区",
    ja: "作業画面を開く",
    de: "Arbeitsbereich öffnen",
  },
  "Back to overview": {
    zh: "返回介绍页",
    ja: "概要に戻る",
    de: "Zurück zur Übersicht",
  },
  "Saved in this browser": {
    zh: "已保存到此浏览器",
    ja: "このブラウザーに保存済み",
    de: "In diesem Browser gespeichert",
  },
  "Saving project…": {
    zh: "正在保存工程…",
    ja: "プロジェクトを保存中…",
    de: "Projekt wird gespeichert…",
  },
  "Restoring saved project…": {
    zh: "正在恢复已保存的工程…",
    ja: "保存済みのプロジェクトを復元中…",
    de: "Gespeichertes Projekt wird wiederhergestellt…",
  },
  "The saved project could not be restored. Open a project, start a new one, or replace the saved copy.":
    {
      zh: "无法恢复浏览器中保存的工程，请打开工程、新建工程或替换保存的副本。",
      ja: "保存済みのプロジェクトを復元できませんでした。プロジェクトを開くか、新規作成するか、保存済みのコピーを置き換えてください。",
      de: "Das gespeicherte Projekt konnte nicht wiederhergestellt werden. Öffne ein Projekt, beginne ein neues oder ersetze die gespeicherte Kopie.",
    },
  "Browser storage is unavailable or full. Download Save project to keep your work. Workspace navigation is paused until saving succeeds.":
    {
      zh: "浏览器存储不可用或已满，请点击保存工程下载备份。保存成功前不会跳转到工作区，以免丢失修改。",
      ja: "ブラウザーの保存領域が使えないか、空きがありません。「プロジェクトを保存」でファイルをダウンロードして作業内容を保管してください。保存に成功するまで作業画面から移動できません。",
      de: "Der Browserspeicher ist nicht verfügbar oder voll. Lade über „Projekt speichern“ eine Kopie herunter, um deine Arbeit zu sichern. Du kannst den Arbeitsbereich erst verlassen, wenn das Speichern erfolgreich war.",
    },
  "Replace saved copy": {
    zh: "替换浏览器中的副本",
    ja: "保存済みのコピーを置き換える",
    de: "Gespeicherte Kopie ersetzen",
  },
  "Select all layers": {
    zh: "勾选全部图层",
    ja: "すべてのレイヤーを選択",
    de: "Alle Ebenen auswählen",
  },
  "{count} checked": {
    zh: "已勾选 {count} 层",
    ja: "{count} 枚選択済み",
    de: "{count} ausgewählt",
  },
  "Select {name}": {
    zh: "勾选 {name}",
    ja: "{name}を選択",
    de: "{name} auswählen",
  },
  "Editing {count} layer(s)": {
    zh: "正在调整 {count} 个图层",
    ja: "{count} 枚のレイヤーを編集中",
    de: "Ebenen in Bearbeitung: {count}",
  },
  "Selected layers have different parameters. Confirm to synchronize them with the first checked layer: {name}.":
    {
      zh: "所选图层的参数不一致。确认后将按照列表中第一个勾选图层 {name} 的参数同步。",
      ja: "選択したレイヤーの設定が異なります。最初にチェックされたレイヤー「{name}」に合わせるには、確認してください。",
      de: "Die ausgewählten Ebenen haben unterschiedliche Parameter. Bestätige, um sie mit der ersten ausgewählten Ebene „{name}“ abzugleichen.",
    },
  "Confirm and sync selected layers": {
    zh: "确认并同步所选图层",
    ja: "確認して選択したレイヤーを同期",
    de: "Bestätigen und ausgewählte Ebenen abgleichen",
  },
  "Selected layer parameters": {
    zh: "所选图层参数",
    ja: "選択したレイヤーの設定",
    de: "Parameter der ausgewählten Ebenen",
  },
  "Image actions affect the active layer. Parameters affect checked layers.": {
    zh: "图片操作仅影响当前图层；参数调整影响勾选的图层。",
    ja: "画像の操作はアクティブなレイヤーに適用されます。パラメーターの変更はチェックしたレイヤーに適用されます。",
    de: "Bildaktionen gelten für die aktive Ebene. Parameteränderungen gelten für die ausgewählten Ebenen.",
  },
  Layers: {
    zh: "图层",
    ja: "レイヤー",
    de: "Ebenen",
  },
  "Layer settings": {
    zh: "图层设置",
    ja: "レイヤー設定",
    de: "Ebeneneinstellungen",
  },
  "Parameter clipboard": {
    zh: "参数剪贴板",
    ja: "パラメーターのコピー・貼り付け",
    de: "Parameter kopieren und einfügen",
  },
  "Array parameters": {
    zh: "排列参数",
    ja: "配列パラメーター",
    de: "Anordnungsparameter",
  },
  "Select a layer to edit. Drop one image on a row to replace it.": {
    zh: "选中图层后编辑参数，或将单张图片拖到对应行来替换图片。",
    ja: "編集するレイヤーを選択してください。レイヤーの行に画像を 1 枚ドロップすると、画像が置き換わります。",
    de: "Wähle eine Ebene zum Bearbeiten aus. Ziehe ein einzelnes Bild auf eine Zeile, um das Bild dieser Ebene zu ersetzen.",
  },
  "Layer {number}": {
    zh: "图层 {number}",
    ja: "レイヤー {number}",
    de: "Ebene {number}",
  },
  "Hide {name}": {
    zh: "隐藏 {name}",
    ja: "{name}を非表示",
    de: "{name} ausblenden",
  },
  "Show {name}": {
    zh: "显示 {name}",
    ja: "{name}を表示",
    de: "{name} einblenden",
  },
  "Export size": {
    zh: "导出尺寸",
    ja: "書き出しサイズ",
    de: "Exportgröße",
  },
  "Square side (px)": {
    zh: "正方形边长（像素）",
    ja: "正方形の一辺 (px)",
    de: "Seitenlänge (px)",
  },
  "Pixels · PSD / PNG ZIP": {
    zh: "像素 · PSD / PNG ZIP",
    ja: "ピクセル · PSD / PNG ZIP",
    de: "Pixel · PSD / PNG ZIP",
  },
  "Choose any whole-number side from 1 to 4096 px. Width and height stay equal.":
    {
      zh: "可输入 1 至 4096 的任意整数，宽高保持一致。",
      ja: "一辺の長さは 1〜4096 px の整数で指定できます。幅と高さは同じ値になります。",
      de: "Wähle eine ganzzahlige Seitenlänge von 1 bis 4096 px. Breite und Höhe bleiben gleich.",
    },
  "Copy parameters": {
    zh: "复制参数",
    ja: "パラメーターをコピー",
    de: "Parameter kopieren",
  },
  "Paste parameters": {
    zh: "粘贴参数",
    ja: "パラメーターを貼り付け",
    de: "Parameter einfügen",
  },
  "Paste to all layers": {
    zh: "粘贴到全部图层",
    ja: "すべてのレイヤーに貼り付け",
    de: "In alle Ebenen einfügen",
  },
  "Paste layer parameters": {
    zh: "粘贴图层参数",
    ja: "レイヤーのパラメーターを貼り付け",
    de: "Ebenenparameter einfügen",
  },
  "Parameters copied from {name}.": {
    zh: "已复制图层 {name} 的参数。",
    ja: "{name}からパラメーターをコピーしました。",
    de: "Parameter aus „{name}“ kopiert.",
  },
  "Copy array settings, size, angles, offsets, opacity, and image scaling. Paste keeps each layer's image, name, visibility, and order.":
    {
      zh: "复制排列、大小、角度、偏移、透明度和缩放采样设置。粘贴时保留各图层的图片、名称、可见性和顺序。",
      ja: "配列設定、サイズ、角度、ずれ、不透明度、画像の拡大・縮小方式をコピーできます。貼り付けても各レイヤーの画像、名前、表示状態、順序は変わりません。",
      de: "Kopiere Anordnung, Größe, Winkel, Versatz, Deckkraft und Skalierungsmodus. Beim Einfügen bleiben Bild, Name, Sichtbarkeit und Reihenfolge jeder Ebene erhalten.",
    },
  "Import PSD": {
    zh: "导入 PSD",
    ja: "PSD を読み込む",
    de: "PSD importieren",
  },
  "Choose PSD layers": {
    zh: "选择 PSD 图层",
    ja: "PSD のレイヤーを選択",
    de: "PSD-Ebenen auswählen",
  },
  "Selected layers become independent images. PSD group compositing, masks, effects, blend modes, and document positions are not reproduced.":
    {
      zh: "所选图层将作为独立图片导入，不重现 PSD 组的合成效果、蒙版、特效、混合模式和文档中的位置。",
      ja: "選択したレイヤーは個別の画像として読み込まれます。PSD のグループ合成、マスク、効果、描画モード、ドキュメント内の位置は再現されません。",
      de: "Die ausgewählten Ebenen werden als eigenständige Bilder importiert. Die Verrechnung von PSD-Gruppen, Masken, Effekte, Mischmodi und Positionen im Dokument werden nicht übernommen.",
    },
  "Hidden layers can also be selected. Imported layers start visible.": {
    zh: "也可以选择隐藏图层，导入后图层默认可见。",
    ja: "非表示のレイヤーも選択できます。読み込んだレイヤーは表示された状態になります。",
    de: "Ausgeblendete Ebenen lassen sich ebenfalls auswählen. Importierte Ebenen sind zunächst sichtbar.",
  },
  "Select available": {
    zh: "选择可导入图层",
    ja: "読み込めるレイヤーを選択",
    de: "Importierbare Ebenen auswählen",
  },
  "Clear selection": {
    zh: "清空选择",
    ja: "選択を解除",
    de: "Auswahl aufheben",
  },
  Hidden: {
    zh: "已隐藏",
    ja: "非表示",
    de: "Ausgeblendet",
  },
  "No importable pixels": {
    zh: "没有可导入的像素",
    ja: "読み込めるピクセルがありません",
    de: "Keine importierbaren Pixel",
  },
  "Import selected layers": {
    zh: "导入所选图层",
    ja: "選択したレイヤーを読み込む",
    de: "Ausgewählte Ebenen importieren",
  },
  "Cancel PSD import": {
    zh: "取消导入 PSD",
    ja: "PSD の読み込みをキャンセル",
    de: "PSD-Import abbrechen",
  },
  "Choose a PSD file of up to 70 MB.": {
    zh: "请选择不超过 70 MB 的 PSD 文件。",
    ja: "70 MB 以下の PSD ファイルを選択してください。",
    de: "Wähle eine PSD-Datei mit höchstens 70 MB.",
  },
  "Choose a valid PSD file. PSB is not supported.": {
    zh: "请选择有效的 PSD 文件，暂不支持 PSB。",
    ja: "正しい PSD ファイルを選択してください。PSB には対応していません。",
    de: "Wähle eine gültige PSD-Datei. PSB wird nicht unterstützt.",
  },
  "PSD import supports 8-bit RGB documents only.": {
    zh: "PSD 导入仅支持 8 位 RGB 文档。",
    ja: "PSD の読み込みは 8 ビット RGB ドキュメントにのみ対応しています。",
    de: "Der PSD-Import unterstützt nur RGB-Dokumente mit 8 Bit.",
  },
  "PSD dimensions must be at most 8192px per side and 32 megapixels.": {
    zh: "PSD 每边最多 8192 像素，总像素不超过 3200 万。",
    ja: "PSD は各辺 8192 px 以下、合計 3200 万画素以下にしてください。",
    de: "Eine PSD darf höchstens 8192 px pro Seite und 32 Megapixel haben.",
  },
  "PSD import supports up to 256 layers and 32 nested groups.": {
    zh: "PSD 最多支持 256 个图层和 32 层嵌套组。",
    ja: "PSD の読み込みでは最大 256 レイヤー、グループの入れ子は最大 32 階層まで対応しています。",
    de: "Der PSD-Import unterstützt bis zu 256 Ebenen und 32 Verschachtelungsebenen für Gruppen.",
  },
  "This PSD has no importable pixel layers.": {
    zh: "此 PSD 中没有可导入的像素图层。",
    ja: "この PSD には読み込めるピクセルレイヤーがありません。",
    de: "Diese PSD enthält keine importierbaren Pixelebenen.",
  },
  "Select between 1 and 12 PSD layers.": {
    zh: "请选择 1 至 12 个 PSD 图层。",
    ja: "PSD のレイヤーを 1〜12 枚選択してください。",
    de: "Wähle 1 bis 12 PSD-Ebenen aus.",
  },
  "A selected PSD layer cannot be imported.": {
    zh: "所选 PSD 图层无法导入。",
    ja: "選択した PSD レイヤーのうち、読み込めないレイヤーがあります。",
    de: "Eine ausgewählte PSD-Ebene kann nicht importiert werden.",
  },
  "Unable to decode a selected PSD layer.": {
    zh: "无法解码所选 PSD 图层。",
    ja: "選択した PSD レイヤーをデコードできませんでした。",
    de: "Eine ausgewählte PSD-Ebene konnte nicht decodiert werden.",
  },
  "A selected PSD layer exceeds the 8 MB image limit.": {
    zh: "所选 PSD 图层转换后超过单张图片 8 MB 的限制。",
    ja: "選択した PSD レイヤーのうち、画像サイズの上限 (8 MB) を超えているものがあります。",
    de: "Eine ausgewählte PSD-Ebene überschreitet das Bildlimit von 8 MB.",
  },
  "Open a PSD before selecting layers.": {
    zh: "请先打开 PSD 文件再选择图层。",
    ja: "レイヤーを選択する前に PSD を開いてください。",
    de: "Öffne eine PSD, bevor du Ebenen auswählst.",
  },
  "Unable to read PSD layers.": {
    zh: "无法读取 PSD 图层。",
    ja: "PSD のレイヤーを読み込めませんでした。",
    de: "Die PSD-Ebenen konnten nicht gelesen werden.",
  },
  "PSD import timed out. Choose a smaller file.": {
    zh: "PSD 导入超时，请选择更小的文件。",
    ja: "PSD の読み込みがタイムアウトしました。サイズの小さいファイルを選択してください。",
    de: "Der PSD-Import hat zu lange gedauert. Wähle eine kleinere Datei.",
  },
  "PSD import cancelled.": {
    zh: "PSD 导入已取消。",
    ja: "PSD の読み込みをキャンセルしました。",
    de: "PSD-Import abgebrochen.",
  },
  "Drop one image to replace a layer. Drop multiple images outside the layer list to add them.":
    {
      zh: "替换图层时请拖入一张图片。批量添加请将多张图片拖到图层列表以外的编辑区域。",
      ja: "画像を 1 枚ドロップするとレイヤーの画像を置き換えられます。複数の画像を追加するには、レイヤー一覧の外側にドロップしてください。",
      de: "Ziehe ein einzelnes Bild auf eine Ebene, um ihr Bild zu ersetzen. Ziehe mehrere Bilder außerhalb der Ebenenliste in den Editor, um sie hinzuzufügen.",
    },
  "Drop one image to replace this layer. Its name and settings stay unchanged.":
    {
      zh: "松开以替换此图层的图片，保留图层名称和参数。",
      ja: "画像を 1 枚ドロップすると、このレイヤーの画像を置き換えられます。名前と設定は変わりません。",
      de: "Ziehe ein einzelnes Bild hierher, um das Bild dieser Ebene zu ersetzen. Name und Einstellungen bleiben erhalten.",
    },
  "Drop images anywhere in the editor to add layers. Drop one image onto a layer to replace it.":
    {
      zh: "将图片拖入编辑区域可批量添加图层；将单张图片拖到指定图层上可替换图片。",
      ja: "画像を編集画面にドロップするとレイヤーを追加できます。レイヤーの画像を置き換えるには、そのレイヤーに画像を 1 枚ドロップしてください。",
      de: "Ziehe Bilder in den Editor, um Ebenen hinzuzufügen. Ziehe ein einzelnes Bild auf eine Ebene, um ihr Bild zu ersetzen.",
    },
  "Layer name": {
    zh: "图层名称",
    ja: "レイヤー名",
    de: "Ebenenname",
  },
  "Rename layer": {
    zh: "重命名图层",
    ja: "レイヤー名を変更",
    de: "Ebene umbenennen",
  },
  "Edits keep original image bytes intact. Save project includes sources and up to 100 history states; editing an earlier state replaces its redo branch. The project autosaves in this browser and is not uploaded. Download Save project for a portable backup.":
    {
      zh: "编辑不会改写原图文件。保存工程会包含原图及最多 100 条历史状态；从较早状态继续编辑会替换其后的重做分支。工程会自动保存到此浏览器，不会上传。请下载保存工程文件作为可携带的备份。",
      ja: "編集しても元画像のデータは変わりません。プロジェクトには元画像と最大 100 件の履歴が含まれます。以前の履歴から編集を再開すると、それ以降の履歴は置き換わります。プロジェクトはこのブラウザーに自動保存され、アップロードされません。「プロジェクトを保存」で持ち運べるバックアップをダウンロードできます。",
      de: "Beim Bearbeiten bleiben die Originaldateien unverändert. Das Projekt enthält die Quellbilder und bis zu 100 Bearbeitungsstände. Bearbeitest du einen früheren Stand, werden die nachfolgenden Stände ersetzt. Das Projekt wird automatisch in diesem Browser gespeichert und nicht hochgeladen. Mit „Projekt speichern“ kannst du eine Sicherung als Datei herunterladen.",
    },
  "Encoding export layer {current} of {total}…": {
    zh: "正在编码导出图层 {current}/{total}…",
    ja: "書き出し用のレイヤーをエンコード中 ({current}/{total})…",
    de: "Ebene {current} von {total} für den Export wird codiert…",
  },
  "Export layered PSD": {
    zh: "导出分层 PSD",
    ja: "レイヤー付き PSD を書き出す",
    de: "PSD mit Ebenen exportieren",
  },
  "Export PNG ZIP": {
    zh: "导出 PNG ZIP",
    ja: "PNG ZIP を書き出す",
    de: "PNG als ZIP exportieren",
  },
  "Finishing image export…": {
    zh: "正在生成导出文件…",
    ja: "画像の書き出しを完了中…",
    de: "Bildexport wird abgeschlossen…",
  },
  "GPU context lost during image export. Please try again after recovery.": {
    zh: "图像导出期间 GPU 上下文丢失，请待恢复后重试。",
    ja: "画像の書き出し中に GPU コンテキストが失われました。復旧後に再試行してください。",
    de: "Beim Bildexport ging der GPU-Kontext verloren. Versuche es nach der Wiederherstellung erneut.",
  },
  "GPU rendering failed during image export.": {
    zh: "图像导出期间 GPU 渲染失败。",
    ja: "画像の書き出し中に GPU の描画に失敗しました。",
    de: "Das Rendern auf der GPU ist beim Bildexport fehlgeschlagen.",
  },
  "Invalid export image dimensions or pixels.": {
    zh: "导出图像尺寸或像素数据无效。",
    ja: "書き出す画像のサイズまたはピクセルデータが無効です。",
    de: "Die Bildabmessungen oder Pixeldaten für den Export sind ungültig.",
  },
  "Preparing export composite…": {
    zh: "正在准备导出合成图…",
    ja: "書き出し用の合成画像を準備中…",
    de: "Gesamtbild für den Export wird vorbereitet…",
  },
  "Image encoder failed. Try a smaller output size.": {
    zh: "图像编码失败，请尝试较小的输出尺寸。",
    ja: "画像のエンコードに失敗しました。出力サイズを小さくしてください。",
    de: "Die Bildcodierung ist fehlgeschlagen. Versuche es mit einer kleineren Ausgabegröße.",
  },
  "Export encoder has not started.": {
    zh: "图像编码器尚未启动。",
    ja: "書き出し用のエンコーダーが起動していません。",
    de: "Der Export-Encoder wurde noch nicht gestartet.",
  },
  "Image encoder returned no file.": {
    zh: "图像编码器未生成文件。",
    ja: "画像エンコーダーがファイルを返しませんでした。",
    de: "Der Bild-Encoder hat keine Datei zurückgegeben.",
  },
  "Export exceeds the memory limit. Use a smaller output size.": {
    zh: "导出超过内存限制，请减小输出尺寸。",
    ja: "書き出しに必要なメモリが上限を超えています。出力サイズを小さくしてください。",
    de: "Der Export überschreitet das Speicherlimit. Wähle eine kleinere Ausgabegröße.",
  },
  "Image export cancelled.": {
    zh: "已取消图像导出。",
    ja: "画像の書き出しをキャンセルしました。",
    de: "Bildexport abgebrochen.",
  },
  "PSD keeps layers, transparency, and visibility. PNG ZIP includes each transparent layer, a composite, and a visibility manifest. Exported layers keep custom names. Save project keeps original images and editable array settings.":
    {
      zh: "PSD 保留图层、透明度和可见性。PNG ZIP 包含各图层的透明 PNG、合成图和可见性清单。导出图层保留自定义名称。保存工程可保留原图和可编辑的阵列参数。",
      ja: "PSD はレイヤー、透明度、表示状態を保持します。PNG ZIP には透明度を保った各レイヤー、合成画像、表示状態のマニフェストが含まれます。書き出したレイヤーには設定した名前が付きます。プロジェクトを保存すると、元画像と編集可能な配列設定が保持されます。",
      de: "PSD erhält Ebenen, Transparenz und Sichtbarkeit. Das PNG-ZIP enthält jede Ebene mit Transparenz, ein Gesamtbild und ein Manifest mit Angaben zur Sichtbarkeit. Exportierte Ebenen behalten ihre eigenen Namen. Die Projektdatei enthält die Quellbilder und die Anordnungseinstellungen zur weiteren Bearbeitung.",
    },
  "Export supports up to 12 layers.": {
    zh: "导出最多支持 12 个图层。",
    ja: "書き出しに対応するレイヤーは 12 枚までです。",
    de: "Der Export unterstützt bis zu 12 Ebenen.",
  },
  "Unable to read image encoder response.": {
    zh: "无法读取图像编码器响应。",
    ja: "画像エンコーダーの応答を読み取れませんでした。",
    de: "Die Antwort des Bild-Encoders konnte nicht gelesen werden.",
  },
  "Unable to read export pixels from the GPU.": {
    zh: "无法从 GPU 读取图像像素。",
    ja: "書き出し用のピクセルデータを GPU から読み取れませんでした。",
    de: "Die Pixeldaten für den Export konnten nicht aus der GPU ausgelesen werden.",
  },
  "{size} × {size} · PSD / PNG ZIP": {
    zh: "{size} × {size} · 分层 PSD / PNG ZIP",
    ja: "{size} × {size} · PSD / PNG ZIP",
    de: "{size} × {size} · PSD / PNG-ZIP",
  },
};
