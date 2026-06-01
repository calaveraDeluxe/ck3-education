import { ProbabilityMap } from '../lib/probability';


export function educationLevel5(quantizedProbabilities: ProbabilityMap, estateHasEducationHall: boolean, hasLegitimacyLegacyDieuEtMonDroit: boolean): ProbabilityMap {
  if (estateHasEducationHall || hasLegitimacyLegacyDieuEtMonDroit) {
    // FIXME: Maybe it makes more sense to number the levels starting at 1
    // This would the naming confusion here, where level 5 in game (and in 
    // the function name) is level 4 in our probabilty map
    const level3Probability = quantizedProbabilities.get(3);
    if (level3Probability) {
      const quantizedProbabilitiesCopy = new Map(quantizedProbabilities);
      quantizedProbabilitiesCopy.set(3, level3Probability / 2);
      quantizedProbabilitiesCopy.set(4, level3Probability / 2);

      return quantizedProbabilitiesCopy;
    }
  }

  return quantizedProbabilities;
}
