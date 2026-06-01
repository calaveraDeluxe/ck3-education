import { ProbabilityMap } from '../lib/probability';

// From 00_education_effects.txt results_of_university_education_points_effect

function university(): ProbabilityMap {
  return new Map([[2, 0.6], [3, 0.4]]);
}

export { university };
