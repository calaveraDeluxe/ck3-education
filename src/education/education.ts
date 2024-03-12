import { ProbabilityMap } from "../probability";

export function quantize(probabilities: ProbabilityMap): ProbabilityMap {
  const result: ProbabilityMap = new Map();
  for (let [v, p] of probabilities.entries()) {
    var key: number;
    if (v <= 7) {
      key = 0;
    } else if (v <= 12) {
      key = 1;
    } else if (v <= 17) {
      key = 2;
    } else {
      key = 3;
    }
    result.set(key, (result.get(key) || 0) + p);
  }

  return result;
}
