import { ProbabilityMap } from "../lib/probability";

// From events/education_and_childhood/coming_of_age_events.txt
// trigger = {
//   OR = {
//     dynasty ?= { exists = var:ce1_legitimacy_legacy_5_education_learning_5 }

//     # If you have an Estate with the relevant upgrade, or if your liege has one (assuming you are not a ruler yourself)
//     domicile ?= { has_domicile_parameter = estate_unlock_tier_5_education }
//     AND = {
//       is_ruler = no
//       liege ?= {
//         domicile ?= { has_domicile_parameter = estate_unlock_tier_5_education }
//       }
//     }
//   }
// }
export function educationLevel5(quantizedProbabilities: ProbabilityMap, estateHasEducationHall: boolean, hasLegitimacyLegacyDieuEtMonDroit: boolean): ProbabilityMap {
  const quantizedProbabilitiesCopy = new Map(quantizedProbabilities);
  quantizedProbabilitiesCopy.set(4, 0);

  if (estateHasEducationHall || hasLegitimacyLegacyDieuEtMonDroit) {
    // FIXME: Maybe it makes more sense to number the levels starting at 1
    // This would the naming confusion here, where level 5 in game (and in 
    // the function name) is level 4 in our probabilty map
    const level3Probability = quantizedProbabilities.get(3);
    if (level3Probability) {
      quantizedProbabilitiesCopy.set(3, level3Probability / 2);
      quantizedProbabilitiesCopy.set(4, level3Probability / 2);

      return quantizedProbabilitiesCopy;
    }
  }

  return quantizedProbabilitiesCopy;
}
