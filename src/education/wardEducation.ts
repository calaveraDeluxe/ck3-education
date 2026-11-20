import { Trait, Affinity, Skill } from "../lib/ck3Info";
import { ProbabilityMap, probabilityMapOfGettingExactlyAfterNTries } from "../lib/probability";

/* Its not clear if the number of times the education is applied is 9 or 10.
  The code suggests 10, but in a discussion here it is claimed that it is
  only 9.
  https://ck3.paradoxwikis.com/Talk:Attributes#Odds_of_recieving_each_education_level
*/
const NUMBER_OF_ROLLS = 9;

// From scripted_effects/00_education_effects.txt education_point_acquisition_support_effect
export function wardEducation(
  childEducationFocusSkill: Skill,
  childTraits: Trait[],
  childAffinity: Affinity,
  childCultureHasFlagBetterStewardshipEducation: boolean,
  hasEducator: boolean,
  educatorTraits: Trait[],
  educatorTrainingSkill: number,
  educatorLearningSkill: number,
  educatorCultureHasFlagBetterWardEducation: boolean,
  educatorHouseHasAspirationParameterServiceHouseImprovedEducatorOutcomeChance: boolean,

): ProbabilityMap {
  const success =
    60 +
    successModifications(
      childEducationFocusSkill,
      childTraits,
      childAffinity,
      childCultureHasFlagBetterStewardshipEducation,
      hasEducator,
      educatorTraits,
      educatorTrainingSkill,
      educatorLearningSkill,
      educatorCultureHasFlagBetterWardEducation,
      educatorHouseHasAspirationParameterServiceHouseImprovedEducatorOutcomeChance
    );
  const failure =
    40 + failureModifications(childTraits, hasEducator, educatorTraits);

  const total = success + failure;

  const successChance = success / total;

  const result = probabilityMapOfGettingExactlyAfterNTries(NUMBER_OF_ROLLS, successChance, i => i * 2);

  return result;
}

function successModifications(
  childEducationFocusSkill: Skill,
  childTraits: Trait[],
  childAffinity: Affinity,
  childCultureHasFlagBetterStewardshipEducation: boolean,
  hasEducator: boolean,
  educatorTraits: Trait[],
  educatorTrainingSkill: number,
  educatorLearningSkill: number,
  educatorCultureHasFlagBetterWardEducation: boolean,
  educatorHouseHasAspirationParameterServiceHouseImprovedEducatorOutcomeChance: boolean
): number {
  let successModification = 0;

  if (childTraits.includes(Trait.GoodIntellect3)) {
    successModification += 20;
  }
  if (childTraits.includes(Trait.GoodIntellect2)) {
    successModification += 15;
  }
  if (
    childTraits.includes(Trait.GoodIntellect1) ||
    childTraits.includes(Trait.Shrewd)
  ) {
    successModification += 10;
  }

  if (hasEducator) {
    if (educatorTraits.includes(Trait.GoodIntellect3)) {
      successModification += 15;
    }
    else if (educatorTraits.includes(Trait.GoodIntellect2)) {
      successModification += 10;
    }
    else if (
      educatorTraits.includes(Trait.GoodIntellect1) ||
      educatorTraits.includes(Trait.Shrewd)
    ) {
      successModification += 5;
    }

    successModification += educatorTrainingSkill * 0.4; // educator_skill_modifier_factor
    successModification += educatorLearningSkill * 0.2; // educator_learning_skill_modifier_factor

    if (educatorCultureHasFlagBetterWardEducation) {
      successModification += 10;
    }

    if (educatorHouseHasAspirationParameterServiceHouseImprovedEducatorOutcomeChance) {
      successModification += 5;
    }
  }

  if (childAffinity === Affinity.Positive) {
    successModification += 20; // matching_childhood_trait_modifier_value
  } else if (childAffinity === Affinity.Negative) {
    successModification -= 20; // mismatching_childhood_trait_modifier_value
  }

  if (childEducationFocusSkill === Skill.Stewardship && childCultureHasFlagBetterStewardshipEducation) {
    successModification += 10; // 
  }

  return successModification;
}

function failureModifications(
  childTraits: Trait[],
  hasEducator: boolean,
  educatorTraits: Trait[]
): number {
  let failure = 0;

  if (
    childTraits.includes(Trait.BadIntellect3) ||
    childTraits.includes(Trait.Inbred)
  ) {
    failure += 20;
  }
  if (childTraits.includes(Trait.BadIntellect2)) {
    failure += 15;
  }
  if (
    childTraits.includes(Trait.BadIntellect1) ||
    childTraits.includes(Trait.Dull)
  ) {
    failure += 10;
  }

  if (hasEducator) {
    if (educatorTraits.includes(Trait.BadIntellect3)) {
      failure += 15;
    }
    else if (educatorTraits.includes(Trait.BadIntellect2)) {
      failure += 10;
    }
    else if (
      educatorTraits.includes(Trait.BadIntellect1) ||
      educatorTraits.includes(Trait.Dull)
    ) {
      failure += 5;
    }
  } else {
    failure += 20;
  }

  return failure;
}
