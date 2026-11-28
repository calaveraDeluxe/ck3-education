import { skillIcons, traitIcons, modifierIcons } from "../assets/icons";

/* Its not clear if the number of times the education is applied is 9 or 10.
  The code suggests 10, but in a discussion here it is claimed that it is
  only 9.
  https://ck3.paradoxwikis.com/Talk:Attributes#Odds_of_recieving_each_education_level
*/
export const NUMBER_OF_ROLLS = 10;


const educationLevelColors = new Map<number, { [key: string]: string; }>();
educationLevelColors.set(0, { "--EducationLevel-color": "red" });
educationLevelColors.set(1, { "--EducationLevel-color": "orange" });
educationLevelColors.set(2, { "--EducationLevel-color": "yellow" });
educationLevelColors.set(3, { "--EducationLevel-color": "green" });
educationLevelColors.set(4, { "--EducationLevel-color": "#00ff10" });

export { educationLevelColors };

export enum Trait {
  Shrewd = 1,
  GoodIntellect1,
  GoodIntellect2,
  GoodIntellect3,
  Dull,
  BadIntellect1,
  BadIntellect2,
  BadIntellect3,
  Inbred,
  Bastard,
  LegitimizedBastard,
  Erudite,
  ConfucianEducation,
}

export enum Affinity {
  Positive = 1,
  Neutral,
  Negative
}

export enum Aptitude {
  Terrible = 1,
  Poor,
  Average,
  Good,
  Excellent
}

export enum Skill {
  Diplomacy = 1,
  Martial,
  Stewardship,
  Intrigue,
  Learning,
  Prowess
}

export enum Modifier {
  Learning1 = 1,
  Learning2,
  SpecialTutelage,
  StudyingAtUniversity,
}

export const modifierToIcon = new Map<Modifier, string>();
modifierToIcon.set(Modifier.Learning1, modifierIcons.learning_positive);
modifierToIcon.set(Modifier.Learning2, modifierIcons.learning_positive);
modifierToIcon.set(Modifier.SpecialTutelage, modifierIcons.learning_positive);
modifierToIcon.set(Modifier.StudyingAtUniversity, modifierIcons.learning_positive);

export const modifierToName = new Map<Modifier, string>();
modifierToName.set(Modifier.Learning1, "Learning 1");
modifierToName.set(Modifier.Learning2, "Learning 2");
modifierToName.set(Modifier.SpecialTutelage, "Special Tutelage");
modifierToName.set(Modifier.StudyingAtUniversity, "Studying At University");

export const traitToIcon = new Map<Trait, string>();
traitToIcon.set(Trait.BadIntellect1, traitIcons.Trait_intellect_bad_1);
traitToIcon.set(Trait.BadIntellect2, traitIcons.Trait_intellect_bad_2);
traitToIcon.set(Trait.BadIntellect3, traitIcons.Trait_intellect_bad_3);
traitToIcon.set(Trait.GoodIntellect1, traitIcons.Trait_intellect_good_1);
traitToIcon.set(Trait.GoodIntellect2, traitIcons.Trait_intellect_good_2);
traitToIcon.set(Trait.GoodIntellect3, traitIcons.Trait_intellect_good_3);
traitToIcon.set(Trait.Dull, traitIcons.Trait_dull);
traitToIcon.set(Trait.Shrewd, traitIcons.Trait_shrewd);
traitToIcon.set(Trait.Inbred, traitIcons.Trait_inbred);
traitToIcon.set(Trait.Bastard, traitIcons.Trait_bastard);
traitToIcon.set(Trait.LegitimizedBastard, traitIcons.Trait_legitimized_bastard);
traitToIcon.set(Trait.Erudite, traitIcons.Trait_scholar);
traitToIcon.set(Trait.ConfucianEducation, traitIcons.Trait_confucian_education);

export const traitToName = new Map<Trait, string>();
traitToName.set(Trait.BadIntellect1, "Slow");
traitToName.set(Trait.BadIntellect2, "Stupid");
traitToName.set(Trait.BadIntellect3, "Imbecile");
traitToName.set(Trait.GoodIntellect1, "Quick");
traitToName.set(Trait.GoodIntellect2, "Intelligent");
traitToName.set(Trait.GoodIntellect3, "Genius");
traitToName.set(Trait.Dull, "Dull");
traitToName.set(Trait.Shrewd, "Shrewd");
traitToName.set(Trait.Inbred, "Inbred");
traitToName.set(Trait.Bastard, "Bastard");
traitToName.set(Trait.LegitimizedBastard, "Legitimized Bastard");
traitToName.set(Trait.Erudite, "Erudite");
traitToName.set(Trait.ConfucianEducation, "Confucian Education");

export const skillToIcon = new Map<Skill, string>();
skillToIcon.set(Skill.Diplomacy, skillIcons.Diplomacy);
skillToIcon.set(Skill.Martial, skillIcons.Martial);
skillToIcon.set(Skill.Stewardship, skillIcons.Stewardship);
skillToIcon.set(Skill.Intrigue, skillIcons.Intrigue);
skillToIcon.set(Skill.Learning, skillIcons.Learning);
skillToIcon.set(Skill.Prowess, skillIcons.Prowess);

export const skilltoName = new Map<Skill, string>();
skilltoName.set(Skill.Diplomacy, "Diplomacy");
skilltoName.set(Skill.Martial, "Martial");
skilltoName.set(Skill.Stewardship, "Stewardship");
skilltoName.set(Skill.Intrigue, "Intrigue");
skilltoName.set(Skill.Learning, "Learning");
skilltoName.set(Skill.Prowess, "Prowess");

type TraitIconBaseName =
  | "Trait_education_diplomacy"
  | "Trait_education_martial"
  | "Trait_education_stewardship"
  | "Trait_education_intrigue"
  | "Trait_education_learning";

type TraitLevelMin = 1;
type TraitLevelMax = 5;
type TraitLevel = TraitLevelMin | 2 | 3 | TraitLevelMax;

type EducationTraitIconName = `${TraitIconBaseName}_${TraitLevel}`;

const traitLevelMin: TraitLevelMin = 1;
const traitLevelMax: TraitLevelMax = 5;

function assertValidLevel(level: number): asserts level is TraitLevel {
  if (level < traitLevelMin || level > traitLevelMax) { throw new Error(`invalid level ${level}`); }
}

const skillToEducationTraitIconBaseName = new Map<Skill, TraitIconBaseName>();
skillToEducationTraitIconBaseName.set(Skill.Diplomacy, "Trait_education_diplomacy");
skillToEducationTraitIconBaseName.set(Skill.Martial, "Trait_education_martial");
skillToEducationTraitIconBaseName.set(Skill.Stewardship, "Trait_education_stewardship");
skillToEducationTraitIconBaseName.set(Skill.Intrigue, "Trait_education_intrigue");
skillToEducationTraitIconBaseName.set(Skill.Learning, "Trait_education_learning");


export function skillToEducationTraitIcon(skill: Skill, level: number): EducationTraitIconName {
  assertValidLevel(level);
  const baseName = skillToEducationTraitIconBaseName.get(skill);
  if (!baseName) { throw new Error(`no education trait base name for skill '${skill}'`); }

  return `${baseName}_${level}`;
}
