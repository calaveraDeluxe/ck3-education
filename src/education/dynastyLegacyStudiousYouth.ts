import { ProbabilityMap } from '../lib/probability';

// From 00_education_effects.txt dynasty_legacy_education_boost_effect

function dynastyLegacyStudiousYouth(): ProbabilityMap {
  return new Map([
    [2, 0.6],
    [3, 0.4]
  ]);
}

export { dynastyLegacyStudiousYouth };
