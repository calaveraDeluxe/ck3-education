// From 00_education_effects.txt cultural_traditions_education_boost_effect (Search for: guardian_education_better_outcomes)

function cultureTraditionBeaconOfLearning(): Map<(v: number, p: number) => number, number> {
  const result: Map<(v: number, p: number) => number, number> = new Map();
  const bonusFn = (v: number, _p: number): number => {
    return Math.min(Math.round(v / 4), 3);
  };
  result.set(bonusFn, 1);

  return result;
}

export { cultureTraditionBeaconOfLearning };
