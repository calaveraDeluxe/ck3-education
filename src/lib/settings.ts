import LZUTF8 from "lzutf8";
import { Skill, Trait, Affinity, Aptitude, Modifier } from "./ck3Info";
import _ from "lodash";

type Settings = {
  childEducationFocusSkill: Skill;
  childIntellectTrait: Trait | undefined;
  childWisdomTrait: Trait | undefined;
  childInbredTrait: Trait | undefined;
  childBastardTrait: Trait | undefined;
  hasCultureTraditionCharismatic: boolean;
  hasCultureTraditionAgrarian: boolean;
  childHasCultureTraditionFamilyEntrepreneurship: boolean;
  childReligionHasSpecialDoctrineAhimsa: boolean;
  hasKinLegacyStudiousYouth: boolean;
  childAffinity: Affinity;
  visitsUniversity: boolean;
  estateHasEducationHall: boolean;
  hasLegitimacyLegacyDieuEtMonDroit: boolean;
  hasCourtGovernmentMonasticHolyOrder: boolean;

  hasEducator: boolean;
  educatorIntellectTrait: Trait | undefined;
  educatorWisdomTrait: Trait | undefined;
  educatorTrainingSkill: number;
  educatorLearningSkill: number;
  educatorHasCulturalTraditionStoryteller: boolean;
  educatorHasCulturalTraditionNobleAdoption: boolean;
  educatorHasCulturalTraditionDynasticPragmatism: boolean; // called tradition_tgp_japanese_houses
  educatorHasCulturalTraditionNorthernStories: boolean;
  educatorHasCultureTraditionBeaconOfLearning: boolean;
  educatorHouseHasAttributeService: boolean;

  hasCourtTutor: boolean;
  courtTutorAptitude: Aptitude;
  courtTutorConfucianEducationTrait: Trait | undefined;
  childHasSpecialTutelageModifier: Modifier | undefined;

  hostHasSpouse: boolean;
  spouseIsParentOfChild: boolean;
  spouseOpinionOfChild: number;
  spouseOpinionOfLiege: number;
  playerCharacterIsParentOfChild: boolean;
  spouseScholarTrait: Trait | undefined;
  spouseLearningCharacterModifier: Modifier | undefined;
  spouseLearningSkill: number;
  spouseIsPerformingPatronageTask: boolean;
};

const defaultSettings: Readonly<Settings> = {
  childEducationFocusSkill: Skill.Diplomacy,
  childIntellectTrait: undefined,
  childWisdomTrait: undefined,
  childInbredTrait: undefined,
  childBastardTrait: undefined,
  hasCultureTraditionCharismatic: false,
  hasCultureTraditionAgrarian: false,
  childHasCultureTraditionFamilyEntrepreneurship: false,
  childReligionHasSpecialDoctrineAhimsa: false,
  hasKinLegacyStudiousYouth: false,
  childAffinity: Affinity.Neutral,
  visitsUniversity: false,
  estateHasEducationHall: false,
  hasLegitimacyLegacyDieuEtMonDroit: false,
  hasCourtGovernmentMonasticHolyOrder: false,

  hasEducator: false,
  educatorIntellectTrait: undefined,
  educatorWisdomTrait: undefined,
  educatorTrainingSkill: 0,
  educatorLearningSkill: 0,
  educatorHasCulturalTraditionStoryteller: false,
  educatorHasCulturalTraditionNobleAdoption: false,
  educatorHasCulturalTraditionDynasticPragmatism: false,
  educatorHasCulturalTraditionNorthernStories: false,
  educatorHasCultureTraditionBeaconOfLearning: false,
  educatorHouseHasAttributeService: false,

  hasCourtTutor: false,
  courtTutorAptitude: Aptitude.Terrible,
  courtTutorConfucianEducationTrait: undefined,
  childHasSpecialTutelageModifier: undefined,

  hostHasSpouse: false,
  spouseIsParentOfChild: false,
  spouseOpinionOfChild: 0,
  spouseOpinionOfLiege: 0,
  playerCharacterIsParentOfChild: false,
  spouseScholarTrait: undefined,
  spouseLearningCharacterModifier: undefined,
  spouseLearningSkill: 0,
  spouseIsPerformingPatronageTask: false,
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
