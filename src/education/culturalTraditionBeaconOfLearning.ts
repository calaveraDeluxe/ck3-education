// From 00_education_effects.txt cultural_traditions_education_boost_effect (Search for: guardian_education_better_outcomes)

import { ProbabilityMapPointsFn } from '../lib/probability';

function culturalTraditionBeaconOfLearning(): ProbabilityMapPointsFn {
  const result: ProbabilityMapPointsFn = new Map();
  const bonusFn = (v: number, _p: number): number => {
    return Math.min(Math.round(v / 4), 3);
  };
  result.set(bonusFn, 1);

  return result;
}

export { culturalTraditionBeaconOfLearning };
