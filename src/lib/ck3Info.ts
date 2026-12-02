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

export const IntellectTrait = {
  BadIntellect1: "BadIntellect1",
  BadIntellect2: "BadIntellect2",
  BadIntellect3: "BadIntellect3",
  GoodIntellect1: "GoodIntellect1",
  GoodIntellect2: "GoodIntellect2",
  GoodIntellect3: "GoodIntellect3",
} as const;
export type IntellectTrait = keyof typeof IntellectTrait;

export const WisdomTrait = { Dull: "Dull", Shrewd: "Shrewd" } as const;
export type WisdomTrait = keyof typeof WisdomTrait;

export const BastardTrait = { Bastard: "Bastard", LegitimizedBastard: "LegitimizedBastard" } as const;
export type BastardTrait = keyof typeof BastardTrait;

export const InbredTrait = { Inbred: "Inbred" } as const;
export type InbredTrait = keyof typeof InbredTrait;

export const EruditeTrait = { Erudite: "Erudite" } as const;
export type EruditeTrait = keyof typeof EruditeTrait;

export const ConfucianEducationTrait = { ConfucianEducation: "ConfucianEducation" } as const;
export type ConfucianEducationTrait = keyof typeof ConfucianEducationTrait;

export const Trait = {
  ...IntellectTrait,
  ...WisdomTrait,
  ...BastardTrait,
  ...InbredTrait,
  ...EruditeTrait,
  ...ConfucianEducationTrait,
} as const;
export type Trait = keyof typeof Trait;

export const Affinity = {
  Positive: "Positive",
  Neutral: "Neutral",
  Negative: "Negative",
} as const;
export type Affinity = keyof typeof Affinity;

export const Aptitude = {
  Terrible: "Terrible",
  Poor: "Poor",
  Average: "Average",
  Good: "Good",
  Excellent: "Excellent",
} as const;
export type Aptitude = keyof typeof Aptitude;

export const Skill = {
  Diplomacy: "Diplomacy",
  Martial: "Martial",
  Stewardship: "Stewardship",
  Intrigue: "Intrigue",
  Learning: "Learning",
  Prowess: "Prowess",
} as const;
export type Skill = keyof typeof Skill;

export const Modifier = {
  Learning1: "Learning1",
  Learning2: "Learning2",
  SpecialTutelage: "SpecialTutelage",
  StudyingAtUniversity: "StudyingAtUniversity",
} as const;
export type Modifier = keyof typeof Modifier;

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
traitToIcon.set("BadIntellect1", traitIcons.Trait_intellect_bad_1);
traitToIcon.set("BadIntellect2", traitIcons.Trait_intellect_bad_2);
traitToIcon.set("BadIntellect3", traitIcons.Trait_intellect_bad_3);
traitToIcon.set("GoodIntellect1", traitIcons.Trait_intellect_good_1);
traitToIcon.set("GoodIntellect2", traitIcons.Trait_intellect_good_2);
traitToIcon.set("GoodIntellect3", traitIcons.Trait_intellect_good_3);
traitToIcon.set("Dull", traitIcons.Trait_dull);
traitToIcon.set("Shrewd", traitIcons.Trait_shrewd);
traitToIcon.set("Inbred", traitIcons.Trait_inbred);
traitToIcon.set("Bastard", traitIcons.Trait_bastard);
traitToIcon.set("LegitimizedBastard", traitIcons.Trait_legitimized_bastard);
traitToIcon.set("Erudite", traitIcons.Trait_scholar);
traitToIcon.set("ConfucianEducation", traitIcons.Trait_confucian_education);

export const traitToName = new Map<Trait, string>();
traitToName.set("BadIntellect1", "Slow");
traitToName.set("BadIntellect2", "Stupid");
traitToName.set("BadIntellect3", "Imbecile");
traitToName.set("GoodIntellect1", "Quick");
traitToName.set("GoodIntellect2", "Intelligent");
traitToName.set("GoodIntellect3", "Genius");
traitToName.set("Dull", "Dull");
traitToName.set("Shrewd", "Shrewd");
traitToName.set("Inbred", "Inbred");
traitToName.set("Bastard", "Bastard");
traitToName.set("LegitimizedBastard", "Legitimized Bastard");
traitToName.set("Erudite", "Erudite");
traitToName.set("ConfucianEducation", "Confucian Education");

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
