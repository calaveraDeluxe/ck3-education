import { Skill } from "../lib/ck3Info";
import { PROBABILITY_MAP_IDENTITY, ProbabilityMap } from "../lib/probability";

// From 00_education_effects.txt monastic_education_boost_effect

export function monasticEducation(childEducationFocus: Skill): ProbabilityMap {
  if (childEducationFocus === Skill.Stewardship) {
    return new Map([
      [4, 0.1],
      [3, 0.7],
      [2, 0.2],
    ]);
  } else if (childEducationFocus === Skill.Learning) {
    return new Map([
      [4, 0.05],
      [3, 0.45],
      [2, 0.5],
    ]);
  }
  else {
    return PROBABILITY_MAP_IDENTITY;
  }
}
