import { Skill } from '../lib/ck3Info';
import { PROBABILITY_MAP_IDENTITY, ProbabilityMap } from '../lib/probability';

// From 00_education_effects.txt cultural_traditions_education_boost_effect (Search for: diplomacy_education_better_outcomes)

function culturalTraditionCharismatic(educationFocus: Skill): ProbabilityMap {
  if (educationFocus === Skill.Diplomacy) {
    return new Map([
      [1, 0.6],
      [0, 0.4]
    ]);
  } else {
    return PROBABILITY_MAP_IDENTITY;
  }

}

export { culturalTraditionCharismatic };
