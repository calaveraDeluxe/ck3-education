import _ from "lodash";
import LZUTF8 from "lzutf8";
import { Affinity, Aptitude, Modifier, Skill, Trait } from "./ck3Info";
import { z } from "zod";


const TraitParser = z.enum(Trait);
const SkillParser = z.enum(Object.values(Skill));
const AffinityParser = z.enum(Object.values(Affinity));
const ModifierParser = z.enum(Object.values(Modifier));
const AptitudeParser = z.enum(Object.values(Aptitude));

const OptionalBool = z.boolean().optional().default(false);

const SettingsParser = z.object({
  childEducationFocusSkill: SkillParser.default(Skill.Diplomacy),
  childIntellectTrait: TraitParser.optional(),
  childWisdomTrait: TraitParser.optional(),
  childInbredTrait: TraitParser.optional(),
  childBastardTrait: TraitParser.optional(),
  childCultureHasTraditionCharismatic: OptionalBool,
  childCultureHasTraditionAgrarian: OptionalBool,
  childCultureHasTraditionFamilyEntrepreneurship: OptionalBool,
  childReligionHasSpecialDoctrineAhimsa: OptionalBool,
  childDynastyHasKinLegacyStudiousYouth: OptionalBool,
  childEducationAffinity: AffinityParser.optional().default(Affinity.Neutral),
  childModifierStudyingAtUniversity: ModifierParser.optional(),
  childEstateHasEducationHall: OptionalBool,
  childDynastyHasLegitimacyLegacyDieuEtMonDroit: OptionalBool,
  childCourtHasGovernmentMonasticHolyOrder: OptionalBool,

  hasEducator: OptionalBool,
  educatorIntellectTrait: TraitParser.optional(),
  educatorWisdomTrait: TraitParser.optional(),
  educatorTrainingSkillValue: z.number().optional().default(0),
  educatorLearningSkillValue: z.number().optional().default(0),
  educatorCultureHasTraditionStoryteller: OptionalBool,
  educatorCultureHasTraditionNobleAdoption: OptionalBool,
  educatorCultureHasTraditionDynasticPragmatism: OptionalBool,
  educatorCultureHasTraditionNorthernStories: OptionalBool,
  guardianCultureHasTraditionBeaconOfLearning: OptionalBool,
  educatorHouseHasAttributeService: OptionalBool,

  hasCourtTutor: OptionalBool,
  courtTutorAptitude: AptitudeParser.optional().default(Aptitude.Average),
  courtTutorConfucianEducationTrait: TraitParser.optional(),
  childModifierSpecialTutelage: ModifierParser.optional(),

  hostHasSpouse: OptionalBool,
  hostSpouseIsParentOfChild: OptionalBool,
  hostSpouseOpinionOfChild: z.number().optional().default(0),
  hostSpouseOpinionOfLiege: z.number().optional().default(0),
  hostSpousesSpouseIsParentOfChild: OptionalBool,
  hostSpouseScholarTrait: TraitParser.optional(),
  hostSpouseModifierLearning: ModifierParser.optional(),
  hostSpouseLearningSkillValue: z.number().optional().default(0),
  hostSpouseIsPerformingPatronageTask: OptionalBool,
});
export type Settings = z.infer<typeof SettingsParser>;

const defaultSettings = SettingsParser.parse({});


export function loadSettingsFromFragment(): Readonly<Settings> {
  const fragment = window.location.hash.substring(1);
  let rawSettings: unknown = {};

  if (fragment.length > 0) {
    try {
      const json = LZUTF8.decompress(fragment, { inputEncoding: "Base64" });
      rawSettings = JSON.parse(json);
    } catch (e) {
      if (e instanceof DOMException) {
        console.error("error in loadSettingsFromFragment", e);
      } else {
        throw e;
      }
    }
  }

  const settings: Settings = SettingsParser.parse(rawSettings);
  return settings;
}

function isSettingsKey(key: string): key is keyof typeof defaultSettings {
  return key in defaultSettings;
}

export function saveSettingsToFragment(settings: Settings): void {
  const json = JSON.stringify(Object.fromEntries(Object.entries(settings).filter(([key, value]) => isSettingsKey(key) && value !== defaultSettings[key])));
  const base64 = LZUTF8.compress(json, { outputEncoding: "Base64" });
  window.location.hash = base64;
}

export const debouncedSaveSettingsToFragment = _.debounce(saveSettingsToFragment, 50);
