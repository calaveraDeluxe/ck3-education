import _ from "lodash";
import LZUTF8 from "lzutf8";
import { Affinity, Aptitude, Modifier, Skill, Trait } from "./ck3Info";


export type Settings = {
  childEducationFocusSkill: Skill;
  childIntellectTrait: Trait | undefined;
  childWisdomTrait: Trait | undefined;
  childInbredTrait: Trait | undefined;
  childBastardTrait: Trait | undefined;
  childCultureHasTraditionCharismatic: boolean;
  childCultureHasTraditionAgrarian: boolean;
  childCultureHasTraditionFamilyEntrepreneurship: boolean;
  childReligionHasSpecialDoctrineAhimsa: boolean;
  childDynastyHasKinLegacyStudiousYouth: boolean;
  childEducationAffinity: Affinity;
  childModifierStudyingAtUniversity: Modifier | undefined;
  childEstateHasEducationHall: boolean;
  childDynastyHasLegitimacyLegacyDieuEtMonDroit: boolean;
  childCourtHasGovernmentMonasticHolyOrder: boolean;

  hasEducator: boolean;
  educatorIntellectTrait: Trait | undefined;
  educatorWisdomTrait: Trait | undefined;
  educatorTrainingSkillValue: number;
  educatorLearningSkillValue: number;
  educatorCultureHasTraditionStoryteller: boolean;
  educatorCultureHasTraditionNobleAdoption: boolean;
  educatorCultureHasTraditionDynasticPragmatism: boolean; // called tradition_tgp_japanese_houses
  educatorCultureHasTraditionNorthernStories: boolean;
  educatorCultureHasTraditionBeaconOfLearning: boolean;
  educatorHouseHasAttributeService: boolean;

  hasCourtTutor: boolean;
  courtTutorAptitude: Aptitude;
  courtTutorConfucianEducationTrait: Trait | undefined;
  childHasSpecialTutelageModifier: Modifier | undefined;

  hostHasSpouse: boolean;
  hostSpouseIsParentOfChild: boolean;
  hostSpouseOpinionOfChild: number;
  hostSpouseOpinionOfLiege: number;
  hostSpousesSpouseIsParentOfChild: boolean;
  hostSpouseScholarTrait: Trait | undefined;
  hostSpouseModifierLearning: Modifier | undefined;
  hostSpouseLearningSkillValue: number;
  hostSpouseIsPerformingPatronageTask: boolean;
};

const defaultSettings: Readonly<Settings> = {
  childEducationFocusSkill: Skill.Diplomacy,
  childIntellectTrait: undefined,
  childWisdomTrait: undefined,
  childInbredTrait: undefined,
  childBastardTrait: undefined,
  childCultureHasTraditionCharismatic: false,
  childCultureHasTraditionAgrarian: false,
  childCultureHasTraditionFamilyEntrepreneurship: false,
  childReligionHasSpecialDoctrineAhimsa: false,
  childDynastyHasKinLegacyStudiousYouth: false,
  childEducationAffinity: Affinity.Neutral,
  childModifierStudyingAtUniversity: undefined,
  childEstateHasEducationHall: false,
  childDynastyHasLegitimacyLegacyDieuEtMonDroit: false,
  childCourtHasGovernmentMonasticHolyOrder: false,

  hasEducator: false,
  educatorIntellectTrait: undefined,
  educatorWisdomTrait: undefined,
  educatorTrainingSkillValue: 0,
  educatorLearningSkillValue: 0,
  educatorCultureHasTraditionStoryteller: false,
  educatorCultureHasTraditionNobleAdoption: false,
  educatorCultureHasTraditionDynasticPragmatism: false,
  educatorCultureHasTraditionNorthernStories: false,
  educatorCultureHasTraditionBeaconOfLearning: false,
  educatorHouseHasAttributeService: false,

  hasCourtTutor: false,
  courtTutorAptitude: Aptitude.Terrible,
  courtTutorConfucianEducationTrait: undefined,
  childHasSpecialTutelageModifier: undefined,

  hostHasSpouse: false,
  hostSpouseIsParentOfChild: false,
  hostSpouseOpinionOfChild: 0,
  hostSpouseOpinionOfLiege: 0,
  hostSpousesSpouseIsParentOfChild: false,
  hostSpouseScholarTrait: undefined,
  hostSpouseModifierLearning: undefined,
  hostSpouseLearningSkillValue: 0,
  hostSpouseIsPerformingPatronageTask: false,
};

export function loadSettingsFromFragment(): Readonly<Settings> {
  const fragment = window.location.hash.substring(1);
  if (fragment.length === 0) {
    return defaultSettings;
  }
  try {
    const json = LZUTF8.decompress(fragment, { inputEncoding: "Base64" });
    const settings = JSON.parse(json) as Settings;
    return { ...defaultSettings, ...settings };
  } catch (e) {
    if (e instanceof DOMException) {
      console.error("error in loadSettingsFromFragment", e);
      return defaultSettings;
    } else {
      throw e;
    }
  }
}

export function saveSettingsToFragment(settings: Settings): void {
  const json = JSON.stringify(settings);
  const base64 = LZUTF8.compress(json, { outputEncoding: "Base64" });
  window.location.hash = base64;
}

export const debouncedSaveSettingsToFragment = _.debounce(saveSettingsToFragment, 50);
