import { Modifier, NUMBER_OF_ROLLS, Trait } from "../lib/ck3Info";
import { Condition, ConditionAnd, ConditionOr, ConditionText } from "../lib/conditions";
import { PROBABILITY_MAP_IDENTITY, ProbabilityMap, probabilityMapOfGettingExactlyAfterNTries } from "../lib/probability";


// From 00_basic_values.txt
const _lowSkillRating = 5;
const mediocreSkillRating = 8;
const mediumSkillRating = 10;
const decentSkillRating = 12;
const _highSkillRating = 15;
const veryHighSkillRating = 18;
const _extremelyHighSkillRating = 20;
const _monumentallyHighSkillRating = 25;

// From 00_councillor_effects.txt add_patronage_spouse_education_points_effect

/*
#Learning
spouse_learning_tier_1_trigger = {
  scope:councillor = {
    OR = {
      has_character_modifier = councillor_spouse_learning_2_modifier
      has_character_modifier = councillor_spouse_learning_1_modifier
      has_trait = erudite
      learning >= spouse_skill_rating_1
      is_performing_council_task = task_patronage
    }
  }
}
*/
function spouseLearningTier1Trigger(spouseCharacterModifiers: Modifier[], spouseTraits: Trait[], spouseLearningSkill: number, spouseIsPerformingPatronageTask: boolean): boolean {
  const _condition: Condition = new ConditionOr([
    new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning1)", spouseCharacterModifiers.includes(Modifier.Learning1)),
    new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning2)", spouseCharacterModifiers.includes(Modifier.Learning2)),
    new ConditionText("spouseTraits.includes(Trait.Erudite)", spouseTraits.includes(Trait.Erudite)),
    new ConditionText("spouseLearningSkill >= mediocreSkillRating", spouseLearningSkill >= mediocreSkillRating),
    new ConditionText("spouseIsPerformingPatronageTask", spouseIsPerformingPatronageTask),
  ]);

  return spouseCharacterModifiers.includes(Modifier.Learning1) ||
    spouseCharacterModifiers.includes(Modifier.Learning2) ||
    spouseTraits.includes(Trait.Erudite) ||
    spouseLearningSkill >= mediocreSkillRating ||
    spouseIsPerformingPatronageTask;
}

/*
spouse_learning_tier_2_trigger = {
  scope:councillor = {
    opinion = {
      target = liege
      value > 30
    }
    OR = {
      has_character_modifier = councillor_spouse_learning_2_modifier
      has_trait = erudite
      learning >= spouse_skill_rating_3
      AND = {
        is_performing_council_task = task_patronage
        OR = {
          learning >= spouse_skill_rating_2
          has_character_modifier = councillor_spouse_learning_2_modifier
          has_character_modifier = councillor_spouse_learning_1_modifier
          has_trait = erudite
        }
      }
    }
  }
}
*/
function spouseLearningTier2Trigger(spouseOpinionOfLiege: number, spouseCharacterModifiers: Modifier[], spouseTraits: Trait[], spouseLearningSkill: number, spouseIsPerformingPatronageTask: boolean): boolean {
  const _condition: Condition = new ConditionAnd([
    new ConditionText("spouseOpinionOfLiege > 30", spouseOpinionOfLiege > 30),
    new ConditionOr([
      new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning2)", spouseCharacterModifiers.includes(Modifier.Learning2)),
      new ConditionText("spouseTraits.includes(Trait.Erudite)", spouseTraits.includes(Trait.Erudite)),
      new ConditionText("spouseLearningSkill >= decentSkillRating", spouseLearningSkill >= decentSkillRating),
      new ConditionAnd([
        new ConditionText("spouseIsPerformingPatronageTask", spouseIsPerformingPatronageTask),
        new ConditionOr([
          new ConditionText("spouseLearningSkill >= mediumSkillRating", spouseLearningSkill >= mediumSkillRating),
          new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning1)", spouseCharacterModifiers.includes(Modifier.Learning1)),
          new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning2)", spouseCharacterModifiers.includes(Modifier.Learning2)),
          new ConditionText("spouseTraits.includes(Trait.Erudite)", spouseTraits.includes(Trait.Erudite)),
        ])
      ])
    ])
  ]);

  return spouseOpinionOfLiege > 30 &&
    (
      spouseCharacterModifiers.includes(Modifier.Learning2) ||
      spouseTraits.includes(Trait.Erudite) ||
      spouseLearningSkill >= decentSkillRating ||
      (
        spouseIsPerformingPatronageTask &&
        (
          spouseLearningSkill >= mediumSkillRating ||
          spouseCharacterModifiers.includes(Modifier.Learning1) ||
          spouseCharacterModifiers.includes(Modifier.Learning2) ||
          spouseTraits.includes(Trait.Erudite)
        )
      )
    );
}

export function spouseLearningTier2Condition(spouseOpinionOfLiege: number, spouseCharacterModifiers: Modifier[], spouseTraits: Trait[], spouseLearningSkill: number, spouseIsPerformingPatronageTask: boolean): Condition {
  const condition: Condition = new ConditionAnd([
    new ConditionText("spouseOpinionOfLiege > 30", spouseOpinionOfLiege > 30),
    new ConditionOr([
      new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning2)", spouseCharacterModifiers.includes(Modifier.Learning2)),
      new ConditionText("spouseTraits.includes(Trait.Erudite)", spouseTraits.includes(Trait.Erudite)),
      new ConditionText("spouseLearningSkill >= decentSkillRating", spouseLearningSkill >= decentSkillRating),
      new ConditionAnd([
        new ConditionText("spouseIsPerformingPatronageTask", spouseIsPerformingPatronageTask),
        new ConditionOr([
          new ConditionText("spouseLearningSkill >= mediumSkillRating", spouseLearningSkill >= mediumSkillRating),
          new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning1)", spouseCharacterModifiers.includes(Modifier.Learning1)),
          new ConditionText("spouseCharacterModifiers.includes(Modifier.Learning2)", spouseCharacterModifiers.includes(Modifier.Learning2)),
          new ConditionText("spouseTraits.includes(Trait.Erudite)", spouseTraits.includes(Trait.Erudite)),
        ])
      ])
    ])
  ]);

  return condition;
}

/*
spouse_learning_tier_3_trigger = {
  scope:councillor = {
    opinion = {
      target = liege
      value > 50
    }
    OR = {
      has_trait = erudite
      learning >= spouse_skill_rating_4
      AND = {
        is_performing_council_task = task_patronage
        OR = {
          learning >= spouse_skill_rating_2
          has_character_modifier = councillor_spouse_learning_2_modifier
          has_trait = erudite
        }
      }
    }
  }
}
*/
function spouseLearningTier3Trigger(spouseOpinionOfLiege: number, spouseCharacterModifiers: Modifier[], spouseTraits: Trait[], spouseLearningSkill: number, spouseIsPerformingPatronageTask: boolean): boolean {
  return spouseOpinionOfLiege > 50 &&
    (
      spouseTraits.includes(Trait.Erudite) ||
      spouseLearningSkill >= veryHighSkillRating ||
      (
        spouseIsPerformingPatronageTask &&
        (
          spouseLearningSkill >= mediumSkillRating ||
          spouseCharacterModifiers.includes(Modifier.Learning2) ||
          spouseTraits.includes(Trait.Erudite)
        )
      )
    );
}

function childHasEducationFocusTrigger(): boolean {
  return true;
}

export function spousePatronage(
  spouseIsParentOfChild: boolean,
  spousesSpouseIsParentOfChild: boolean,
  spouseOpinionOfChild: number,
  spouseOpinionOfLiege: number,
  childTraits: Trait[],
  spouseTraits: Trait[],
  spouseCharacterModifiers: Modifier[],
  spouseLearningSkill: number,
  spouseIsPerformingPatronageTask: boolean
): ProbabilityMap {

  const hasLearningTier1Trigger = spouseLearningTier1Trigger(spouseCharacterModifiers, spouseTraits, spouseLearningSkill, spouseIsPerformingPatronageTask);
  if (!(hasLearningTier1Trigger && childHasEducationFocusTrigger())) {
    return PROBABILITY_MAP_IDENTITY;
  }

  let success = 7;

  const hasLearningTier2Trigger = spouseLearningTier2Trigger(spouseOpinionOfLiege, spouseCharacterModifiers, spouseTraits, spouseLearningSkill, spouseIsPerformingPatronageTask);
  if (hasLearningTier2Trigger) {
    success += 7;
  }

  const hasLearningTier3Trigger = spouseLearningTier3Trigger(spouseOpinionOfLiege, spouseCharacterModifiers, spouseTraits, spouseLearningSkill, spouseIsPerformingPatronageTask);
  if (hasLearningTier3Trigger) {
    success += 7;
  }

  if (!spouseIsParentOfChild && spouseOpinionOfChild < 25) {
    success -= 5;
  }

  if (spouseOpinionOfChild >= 50) {
    success += 5;
  }

  const childHasBastardTrait = (childTraits.includes(Trait.Bastard) || childTraits.includes(Trait.LegitimizedBastard));
  if (!spouseIsParentOfChild && spousesSpouseIsParentOfChild && childHasBastardTrait && spouseOpinionOfChild < 50) {
    success -= 20;
  }

  // FIXME: Ensure success/failure chance >= 0 everywhere
  success = Math.max(0, success);

  // FIXME: Why divide by 100? How does the game handle random rolls with a single weight?
  const successChance = success / 100;

  const result = probabilityMapOfGettingExactlyAfterNTries(NUMBER_OF_ROLLS, successChance, i => i);

  return result;
}
