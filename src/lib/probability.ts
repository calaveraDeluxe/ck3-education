import _ from "lodash";

export const PROBABILITY_MAP_IDENTITY: ProbabilityMap = new Map([[0, 1]]);

function probabilityOfGettingExactly(
  successChance: number,
  sucesses: number,
  tries: number
): number {
  const combinations = binomialCoefficient(tries, sucesses);
  const successProbability = Math.pow(successChance, sucesses);
  const failureProbability = Math.pow(1 - successChance, tries - sucesses);
  const probability = combinations * successProbability * failureProbability;

  return probability;
}

export function probabilityMapOfGettingExactlyAfterNTries(tries: number, successChance: number, pointTransform: (i: number) => number): ProbabilityMap {
  const result: ProbabilityMap = new Map();
  const numberOfOutcomes = tries + 1;
  for (let i = 0; i < numberOfOutcomes; i++) {
    const probability = probabilityOfGettingExactly(successChance, i, tries);
    result.set(pointTransform(i), probability);
  }

  return result;
}

// n choose k
function binomialCoefficient(n: number, k: number): number {
  let coefficient = 1;

  for (let i = 1; i <= k; i++) {
    coefficient *= (n - i + 1) / i;
  }

  return coefficient;
}

// A ProbabilityMap maps values to probabilities.
// As an example, the ProbabilityMap for a fair, 4-sided die is:
// { 1 → 0.25, 2 → 0.25, 3 → 0.25, 4 → 0.25 }
// The ProbabilityMap for a fair coin where one side is worth 5, and the other 2 is:
// {5: 0.5, 2: 0.5}
// The probabilties (i.e. the values of the map) must add up to one. The order of the
// entries is irrelevant.
// This data structure has the property that it can be merged using the function below.
// Taking the 4-sided die from above and merging it with another 4 sided die gives a
// new ProbabilityMap:
// { 2 → 0.0625, 3 → 0.125, 4 → 0.1875, 5 → 0.25, 6 → 0.1875, 7 → 0.125, 8 → 0.0625 }
// In fact, given an array of ProbabilityMapLike you can use reduce with the merge 
// function to merge them together.
export type ProbabilityMap = Map<number, number>;
export type ProbabilityMapFn = (p: ProbabilityMap) => ProbabilityMap;
export type ProbabilityMapPointsFn = Map<(v: number, p: number) => number, number>;
export type ProbabilityMapLike = ProbabilityMap | ProbabilityMapFn | ProbabilityMapPointsFn;

export function merge(
  probabilities1: ProbabilityMap,
  probabilities2: ProbabilityMapLike
): ProbabilityMap {
  if (typeof probabilities2 === "function") {
    probabilities2 = probabilities2(probabilities1);
  }
  const result: ProbabilityMap = new Map();
  for (const [v1, p1] of probabilities1.entries()) {
    for (const entry of probabilities2.entries()) {
      let v2 = entry[0];
      const p2 = entry[1];
      if (typeof v2 === "function") {
        v2 = v2(v1, p1);
      }
      const v = Math.max(v1 + v2, 0);
      const p = p1 * p2 + (result.get(v) || 0);
      result.set(v, p);
    }
  }

  return result;
}

export function applyProbabilityMapPointsFn(probabilities: ProbabilityMap, probabilityFns: ProbabilityMap | ProbabilityMapPointsFn): ProbabilityMap {
  const result: ProbabilityMap = new Map();
  for (const [v1, p1] of probabilities.entries()) {
    for (const [fn, p2] of probabilityFns.entries()) {
      if (typeof fn !== "function") continue;

      const v2 = fn(v1, p1);
      const p = p1 * p2 + (result.get(v2) || 0);
      result.set(v2, p);
    }
  }

  return result.size > 0 ? result : PROBABILITY_MAP_IDENTITY;
}

export function probabilityMapFromWeights(weights: Map<number, number>): ProbabilityMap {
  const total = _.sum([...weights.values()]);
  return new Map([...weights.entries()].map(([points, weight]) => [points, weight / total]));
}
