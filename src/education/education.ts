import { ProbabilityMap } from '../lib/probability';

export function sumEducationPointsProbabilitiesByLevel(probabilities: ProbabilityMap): ProbabilityMap {
  const result: ProbabilityMap = new Map();
  for (const [v, p] of probabilities.entries()) {
    let key: number;
    // FIXME: this should use educationPointsToLevel()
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

// From 00_education_values.txt
export function educationPointsToLevel(points: number): { level: number; } {
  if (points <= 7) {
    return { level: 0 };
  } else if (points <= 12) {
    return { level: 1 };
  } else if (points <= 17) {
    return { level: 2 };
  } else {
    return { level: 3 };
  }
}
