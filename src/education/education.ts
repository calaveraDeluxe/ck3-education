import { ProbabilityMap } from '../lib/probability';

export function sumEducationPointsProbabilitiesByLevel(probabilities: ProbabilityMap): ProbabilityMap {
  const result: ProbabilityMap = new Map();
  for (const [points, probability] of probabilities.entries()) {
    const { level } = educationPointsToLevel(points);
    result.set(level, (result.get(level) || 0) + probability);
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
