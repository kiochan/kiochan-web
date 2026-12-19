import { meowRide } from "@/content/site";

export const filterGroups = [
  {
    key: "provider",
    label: "Model provider",
    all: "All providers",
    options: meowRide.providers,
  },
  {
    key: "interaction",
    label: "Interaction",
    all: "All interactions",
    options: meowRide.interactions,
  },
  {
    key: "tier",
    label: "Model tier",
    all: "All tiers",
    options: meowRide.tiers,
  },
  {
    key: "effort",
    label: "Reasoning effort",
    all: "All effort levels",
    options: meowRide.efforts,
  },
] as const;

export function readFilters(params: Pick<URLSearchParams, "get">) {
  const validated = new URLSearchParams();
  for (const { key, options } of filterGroups) {
    const value = params.get(key);
    if (value && options.some((option) => option === value))
      validated.set(key, value);
  }
  if (params.get("sort") === "tier") validated.set("sort", "tier");
  if (params.get("group") === "1") validated.set("group", "1");
  if (params.get("view") === "table") validated.set("view", "table");
  const lang = params.get("lang");
  if (lang && ["en", "zh", "ja", "de"].includes(lang))
    validated.set("lang", lang);
  return validated;
}
