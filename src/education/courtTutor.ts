import { Aptitude, Modifier, Skill, Trait } from "../lib/ck3Info";
import { ProbabilityMap, probabilityMapFromWeights } from "../lib/probability";


// From 00_education_effects.txt court_tutor_education_boost_effect

function courtTutor(childEducationFocusSkill: Skill, aptitude: Aptitude, courtTutorTraits: Trait[], childCharacterModifiers: Modifier[]): ProbabilityMap {
  const hasConfucianEducationTrait = courtTutorTraits.includes(Trait.ConfucianEducation);
  const applyConfucianEducation =
    hasConfucianEducationTrait && (childEducationFocusSkill === Skill.Stewardship || childEducationFocusSkill === Skill.Learning);

  const childHasSpecialTutelageModifier = childCharacterModifiers.includes(Modifier.SpecialTutelage);

  let probabilityFor4Points = 0;

  if (aptitude === Aptitude.Excellent || childHasSpecialTutelageModifier || applyConfucianEducation) {
    probabilityFor4Points = 10;
  }

  let probabilityFor3Points = 40;

  if (applyConfucianEducation) {
    probabilityFor3Points += 20;
  }

  if (aptitude === Aptitude.Excellent) {
    probabilityFor3Points += 20;
  }

  if (aptitude === Aptitude.Good) {
    probabilityFor3Points += 10;
  }

  if (childHasSpecialTutelageModifier) {
    probabilityFor3Points += 10;
  }

  let probabilityFor2Points = 0;

  if (!applyConfucianEducation) {
    probabilityFor2Points += 40;

    if (aptitude === Aptitude.Average) {
      probabilityFor3Points += 10;
    }

    if (aptitude === Aptitude.Poor) {
      probabilityFor3Points += 20;
    }
  }

  return probabilityMapFromWeights(
    new Map([
      [4, probabilityFor4Points],
      [3, probabilityFor3Points],
      [2, probabilityFor2Points],
    ])
  );
}

export { courtTutor };
