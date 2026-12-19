import { meowRide } from "../../../content/site.ts";

type Model = (typeof meowRide.models)[number];

export type RideGroup = { primary: Model; alternatives: readonly Model[] };

export function modelFamily(model: Model) {
  return "family" in model ? model.family : model.slug;
}

export function groupRideModels(
  models: readonly Model[],
  grouped: boolean,
): RideGroup[] {
  if (!grouped) {
    return models.map((primary) => ({ primary, alternatives: [] }));
  }

  const families = new Map<string, Model[]>();
  for (const model of models) {
    const family = modelFamily(model);
    const versions = families.get(family);
    if (versions) versions.push(model);
    else families.set(family, [model]);
  }

  return Array.from(families.values(), (versions) => {
    const [primary, ...alternatives] = versions.sort(
      (a, b) =>
        meowRide.efforts.indexOf(b.effort) - meowRide.efforts.indexOf(a.effort),
    );
    return { primary, alternatives };
  });
}
