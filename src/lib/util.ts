import _ from "lodash";
import { educationPointsToLevel } from "../education/education";
import { ProbabilityMap } from "./probability";

export type ChartEntry = [label: string, value: number, percentOfMax: number, style?: Record<string, string>];
export type ChartEntryType = "level" | "points" | "key-gradient" | "value-gradient";

type ConvertFnArg = {
  key: number;
  minKey: number;
  maxKey: number;
  probability: number;
  minProbability: number;
  maxProbability: number;
  percentOfMax: number;
};

export const educationLevelColors = new Map<number, string>();
educationLevelColors.set(0, "red");
educationLevelColors.set(1, "orange");
educationLevelColors.set(2, "yellow");
educationLevelColors.set(3, "green");
educationLevelColors.set(4, "#00ff10");

export function probabilityMapToEntries(
  probabilityMap: ProbabilityMap,
  keyToStyle?: (arg: ConvertFnArg) => Record<string, string> | undefined,
  keyToLabel?: (arg: ConvertFnArg) => string | undefined,
): ChartEntry[] {
  const keys = [...probabilityMap.keys()];
  const minKey = _.min(keys) || 0;
  const maxKey = _.max(keys) || 0;
  const probabilities = [...probabilityMap.values()];
  const minProbability = _.min(probabilities) || 0;
  const maxProbability = _.max(probabilities) || 0;

  const entries: ChartEntry[] = [];
  for (let key = 0; key <= maxKey; key++) {
    const probability = probabilityMap.get(key) || 0;

    const percentOfMax = probability / maxProbability;
    const style = keyToStyle ? keyToStyle({ key, minKey, maxKey, probability, minProbability, maxProbability, percentOfMax }) : undefined;
    const label = (keyToLabel && keyToLabel({ key, minKey, maxKey, probability, minProbability, maxProbability, percentOfMax })) || String(key);
    entries.push([
      label,
      probability,
      percentOfMax,
      style
    ]);
  }

  return entries;
}

export function prepareEntries(entriesOrProbabilityMap: ChartEntry[] | ProbabilityMap, type: ChartEntryType): ChartEntry[] {
  if (Array.isArray(entriesOrProbabilityMap)) {
    return entriesOrProbabilityMap;
  } else {
    if (type === "level") {
      return probabilityMapToLevelEntries(entriesOrProbabilityMap);
    } else if (type === "points") {
      return probabilityMapToPointEntries(entriesOrProbabilityMap);
    } else if (type === "key-gradient") {
      return probabilityMapToKeyGradientEntries(entriesOrProbabilityMap);
    } else if (type === "value-gradient") {
      return probabilityMapToValueGradientEntries(entriesOrProbabilityMap);
    } else {
      throw new Error(`invalid type '${type}'`);
    }
  }
}

export function probabilityMapToLevelEntries(probabilityMap: ProbabilityMap): ChartEntry[] {
  return probabilityMapToEntries(
    probabilityMap,
    ({ key }) => ({ "--ChartEntry-color": educationLevelColors.get(key) || "#ff00ff" }),
    ({ key }) => String(key + 1)
  );
}

export function probabilityMapToPointEntries(probabilityMap: ProbabilityMap): ChartEntry[] {
  return probabilityMapToEntries(
    probabilityMap,
    ({ key }) => ({ "--ChartEntry-color": educationLevelColors.get(educationPointsToLevel(key).level) || "#ff00ff" }),
  );
}

function lerpBetween(min: number, max: number, value: number): number {
  return min === max ? 0 : (value - min) / (max - min);
}

export function probabilityMapToKeyGradientEntries(probabilityMap: ProbabilityMap): ChartEntry[] {
  return probabilityMapToEntries(
    probabilityMap,
    ({ key, minKey, maxKey }) => ({ "--ChartEntry-gradient-progress": `${(lerpBetween(minKey, maxKey, key)) * 100}%` })
  );
}

export function probabilityMapToValueGradientEntries(probabilityMap: ProbabilityMap): ChartEntry[] {
  return probabilityMapToEntries(
    probabilityMap,
    ({ percentOfMax }) => ({ "--ChartEntry-gradient-progress": `${percentOfMax * 100}%` })
  );
}
