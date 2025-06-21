import { Skill } from '../lib/ck3Info';
import { PROBABILITY_MAP_IDENTITY, ProbabilityMap } from '../lib/probability';

// From 00_education_effects.txt cultural_traditions_education_boost_effect (Search for: martial_education_worse_outcomes)

function culturalTraditionAgrarian(educationFocus: Skill): ProbabilityMap {
  if (educationFocus === Skill.Martial) {
    return new Map([
      [-1, 1],
    ]);
  } else {
    return PROBABILITY_MAP_IDENTITY;
  }
}

export { culturalTraditionAgrarian };
