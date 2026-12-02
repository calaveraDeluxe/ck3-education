import { Atom, atom, getDefaultStore } from "jotai";
import { courtTutor } from "../education/courtTutor";
import { culturalTraditionAgrarian } from "../education/culturalTraditionAgrarian";
import { culturalTraditionBeaconOfLearning } from "../education/culturalTraditionBeaconOfLearning";
import { culturalTraditionCharismatic } from "../education/culturalTraditionCharismatic";
import { dynastyLegacyStudiousYouth } from "../education/dynastyLegacyStudiousYouth";
import { sumEducationPointsProbabilitiesByLevel } from "../education/education";
import { educationLevel5 } from "../education/educationLevel5";
import { monasticEducation } from "../education/monasticEducation";
import { spousePatronage } from "../education/spousePatronage";
import { university } from "../education/university";
import { wardEducation } from "../education/wardEducation";
import { Affinity, IntellectTrait, Skill } from "../lib/ck3Info";
import { applyProbabilityMapPointsFn, merge, PROBABILITY_MAP_IDENTITY } from "../lib/probability";
import { debouncedSaveSettingsToFragment, loadSettingsFromFragment, Settings } from "../lib/settings";


export type TabName = "child-settings" | "educator-settings" | "court-tutor-settings" | "host-spouse-settings";
export const $selectedTab = atom<TabName>("child-settings");

const store = getDefaultStore();

const loadedSettings = loadSettingsFromFragment();

function cleanList<T>(list: (T | undefined)[]): T[] {
  return list.filter((entry): entry is T => !!entry);
}

function atomCleanList<T>(list: Atom<T | undefined>[]): Atom<T[]> {
  return atom(get => cleanList(list.map(get)));
}

// === Child ===
export const $childEducationFocusSkill = atom<Skill>(loadedSettings.childEducationFocusSkill);
export const $childEducationAffinity = atom<Affinity>(loadedSettings.childEducationAffinity);
export const $childIntellectTrait = atom(loadedSettings.childIntellectTrait);
export const $childWisdomTrait = atom(loadedSettings.childWisdomTrait);
export const $childInbredTrait = atom(loadedSettings.childInbredTrait);
export const $childBastardTrait = atom(loadedSettings.childBastardTrait);
export const $childModifierSpecialTutelage = atom(loadedSettings.childModifierSpecialTutelage);
export const $childModifierStudyingAtUniversity = atom(loadedSettings.childModifierStudyingAtUniversity);
export const $childCultureHasTraditionCharismatic = atom(loadedSettings.childCultureHasTraditionCharismatic);
export const $childCultureHasTraditionAgrarian = atom(loadedSettings.childCultureHasTraditionAgrarian);
export const $childCultureHasTraditionFamilyEntrepreneurship = atom(loadedSettings.childCultureHasTraditionFamilyEntrepreneurship);
export const $childReligionHasSpecialDoctrineAhimsa = atom(loadedSettings.childReligionHasSpecialDoctrineAhimsa);
export const $childDynastyHasKinLegacyStudiousYouth = atom(loadedSettings.childDynastyHasKinLegacyStudiousYouth);
export const $childDynastyHasLegitimacyLegacyDieuEtMonDroit = atom(loadedSettings.childDynastyHasLegitimacyLegacyDieuEtMonDroit);
export const $childCourtHasGovernmentMonasticHolyOrder = atom(loadedSettings.childCourtHasGovernmentMonasticHolyOrder);
export const $childEstateHasEducationHall = atom(loadedSettings.childEstateHasEducationHall);
export const $childTraits = atomCleanList([$childIntellectTrait, $childWisdomTrait, $childInbredTrait, $childBastardTrait]);
export const $childCharacterModifiers = atomCleanList([$childModifierSpecialTutelage, $childModifierStudyingAtUniversity]);
export const $childCultureHasFlagBetterStewardshipEducation = atom(get =>
  get($childCultureHasTraditionFamilyEntrepreneurship)
  || get($childReligionHasSpecialDoctrineAhimsa)
);


// === Educator ===
export const $hasEducator = atom(loadedSettings.hasEducator);
export const $educatorIntellectTrait = atom(loadedSettings.educatorIntellectTrait);
export const $educatorWisdomTrait = atom(loadedSettings.educatorWisdomTrait);
export const $educatorTrainingSkillValue = atom(loadedSettings.educatorTrainingSkillValue);
export const $educatorLearningSkillValue = atom(loadedSettings.educatorLearningSkillValue);
export const $educatorCultureHasTraditionStoryteller = atom(loadedSettings.educatorCultureHasTraditionStoryteller);
export const $educatorCultureHasTraditionNobleAdoption = atom(loadedSettings.educatorCultureHasTraditionNobleAdoption);
export const $educatorCultureHasTraditionDynasticPragmatism = atom(loadedSettings.educatorCultureHasTraditionDynasticPragmatism);
export const $educatorCultureHasTraditionNorthernStories = atom(loadedSettings.educatorCultureHasTraditionNorthernStories);
export const $guardianCultureHasTraditionBeaconOfLearning = atom(loadedSettings.guardianCultureHasTraditionBeaconOfLearning);
export const $educatorHouseHasAttributeService = atom(loadedSettings.educatorHouseHasAttributeService);

export const $educatorTraits = atomCleanList([$educatorIntellectTrait, $educatorWisdomTrait]);
export const $educatorCultureHasFlagBetterWardEducation = atom(get =>
  get($educatorCultureHasTraditionStoryteller)
  || get($educatorCultureHasTraditionNobleAdoption)
  || get($educatorCultureHasTraditionDynasticPragmatism)
  || get($educatorCultureHasTraditionNorthernStories));


// === Court Tutor ===
export const $hasCourtTutor = atom(loadedSettings.hasCourtTutor);
export const $courtTutorAptitude = atom(loadedSettings.courtTutorAptitude);
export const $courtTutorConfucianEducationTrait = atom(loadedSettings.courtTutorConfucianEducationTrait);

export const $courtTutorTraits = atomCleanList([$courtTutorConfucianEducationTrait]);


// === Hosts Spouse ===
export const $hostHasSpouse = atom(loadedSettings.hostHasSpouse);
export const $hostSpouseIsParentOfChild = atom(loadedSettings.hostSpouseIsParentOfChild);
export const $hostSpousesSpouseIsParentOfChild = atom(loadedSettings.hostSpousesSpouseIsParentOfChild);
export const $hostSpouseOpinionOfChild = atom(loadedSettings.hostSpouseOpinionOfChild);
export const $hostSpouseOpinionOfLiege = atom(loadedSettings.hostSpouseOpinionOfLiege);
export const $hostSpouseEruditeTrait = atom(loadedSettings.hostSpouseEruditeTrait);
export const $hostSpouseLearningSkillValue = atom(loadedSettings.hostSpouseLearningSkillValue);
export const $hostSpouseIsPerformingPatronageTask = atom(loadedSettings.hostSpouseIsPerformingPatronageTask);
export const $hostSpouseModifierLearning = atom(loadedSettings.hostSpouseModifierLearning);

export const $spouseTraits = atomCleanList([$hostSpouseEruditeTrait]);
export const $spouseCharacterModifiers = atomCleanList([$hostSpouseModifierLearning]);


// === Computed ===
export const $wardEducationResult = atom(get => {
  return wardEducation(
    get($childEducationFocusSkill),
    get($childTraits),
    get($childEducationAffinity),
    get($childCultureHasFlagBetterStewardshipEducation),
    get($hasEducator),
    get($educatorTraits),
    get($educatorTrainingSkillValue),
    get($educatorLearningSkillValue),
    get($educatorCultureHasFlagBetterWardEducation),
    get($educatorHouseHasAttributeService),
  );
});

export const $universityResult = atom(get => {
  return get($childModifierStudyingAtUniversity) ? university() : PROBABILITY_MAP_IDENTITY;
});

export const $dynastyLegacyStudiousYouthResult = atom(get => {
  return get($childDynastyHasKinLegacyStudiousYouth) ? dynastyLegacyStudiousYouth() : PROBABILITY_MAP_IDENTITY;
});

export const $culturalTraditionBeaconOfLearningResult = atom(get => {
  return get($hasEducator) && get($guardianCultureHasTraditionBeaconOfLearning) ? culturalTraditionBeaconOfLearning() : PROBABILITY_MAP_IDENTITY;
});

export const $culturalTraditionBeaconOfLearningPoints = atom(get => {
  const result = get($culturalTraditionBeaconOfLearningResult);
  const probabilities = [
    get($wardEducationResult),
    get($childModifierStudyingAtUniversity) ? university() : PROBABILITY_MAP_IDENTITY,
    get($childDynastyHasKinLegacyStudiousYouth) ? dynastyLegacyStudiousYouth() : PROBABILITY_MAP_IDENTITY
  ].reduce(merge, PROBABILITY_MAP_IDENTITY);

  return applyProbabilityMapPointsFn(probabilities, result);
});

export const $culturalTraditionCharismaticResult = atom(get => {
  return get($childCultureHasTraditionCharismatic) ? culturalTraditionCharismatic(get($childEducationFocusSkill)) : PROBABILITY_MAP_IDENTITY;
});

export const $culturalTraditionAgrarianResult = atom(get => {
  return get($childCultureHasTraditionAgrarian) ? culturalTraditionAgrarian(get($childEducationFocusSkill)) : PROBABILITY_MAP_IDENTITY;
});

export const $courtTutorResult = atom(get => {
  return get($hasCourtTutor) ? courtTutor(get($childEducationFocusSkill), get($courtTutorAptitude), get($courtTutorTraits), get($childCharacterModifiers)) : PROBABILITY_MAP_IDENTITY;
});

export const $monasticEducationResult = atom(get => {
  return get($childCourtHasGovernmentMonasticHolyOrder) ? monasticEducation(get($childEducationFocusSkill)) : PROBABILITY_MAP_IDENTITY;
});

export const $spousePatrongeResult = atom(get => {
  return get($hostHasSpouse) ?
    spousePatronage(
      get($hostSpouseIsParentOfChild),
      get($hostSpousesSpouseIsParentOfChild),
      get($hostSpouseOpinionOfChild),
      get($hostSpouseOpinionOfLiege),
      get($childTraits),
      get($spouseTraits),
      get($spouseCharacterModifiers),
      get($hostSpouseLearningSkillValue),
      get($hostSpouseIsPerformingPatronageTask)
    )
    : PROBABILITY_MAP_IDENTITY;
});


export const $probabilities = atom(get => {
  const probabilities = [
    get($wardEducationResult),
    get($childModifierStudyingAtUniversity) ? university() : PROBABILITY_MAP_IDENTITY,
    get($childDynastyHasKinLegacyStudiousYouth) ? dynastyLegacyStudiousYouth() : PROBABILITY_MAP_IDENTITY,
    get($hasEducator) && get($guardianCultureHasTraditionBeaconOfLearning) ? culturalTraditionBeaconOfLearning() : PROBABILITY_MAP_IDENTITY,
    get($childCultureHasTraditionCharismatic) ? culturalTraditionCharismatic(get($childEducationFocusSkill)) : PROBABILITY_MAP_IDENTITY,
    get($childCultureHasTraditionAgrarian) ? culturalTraditionAgrarian(get($childEducationFocusSkill)) : PROBABILITY_MAP_IDENTITY,
    get($hasCourtTutor) ? courtTutor(get($childEducationFocusSkill), get($courtTutorAptitude), get($courtTutorTraits), get($childCharacterModifiers)) : PROBABILITY_MAP_IDENTITY,
    get($childCourtHasGovernmentMonasticHolyOrder) ? monasticEducation(get($childEducationFocusSkill)) : PROBABILITY_MAP_IDENTITY,
    // FIXME: results_of_patronage_spouse_education_points_effect
    get($spousePatrongeResult),
  ].reduce(merge, PROBABILITY_MAP_IDENTITY);

  return probabilities;
});

export const $quantizedProbabilities = atom(get => {
  const quantizedProbabilities = sumEducationPointsProbabilitiesByLevel(get($probabilities));
  return educationLevel5(quantizedProbabilities, get($childEstateHasEducationHall), get($childDynastyHasLegitimacyLegacyDieuEtMonDroit));
});

const $settings = atom<Settings>(get => {
  return {
    childEducationFocusSkill: get($childEducationFocusSkill),
    childIntellectTrait: get($childIntellectTrait),
    childWisdomTrait: get($childWisdomTrait),
    childInbredTrait: get($childInbredTrait),
    childBastardTrait: get($childBastardTrait),
    childModifierSpecialTutelage: get($childModifierSpecialTutelage),
    childCultureHasTraditionCharismatic: get($childCultureHasTraditionCharismatic),
    childCultureHasTraditionAgrarian: get($childCultureHasTraditionAgrarian),
    childCultureHasTraditionFamilyEntrepreneurship: get($childCultureHasTraditionFamilyEntrepreneurship),
    childReligionHasSpecialDoctrineAhimsa: get($childReligionHasSpecialDoctrineAhimsa),
    childDynastyHasKinLegacyStudiousYouth: get($childDynastyHasKinLegacyStudiousYouth),
    childEducationAffinity: get($childEducationAffinity),
    childModifierStudyingAtUniversity: get($childModifierStudyingAtUniversity),
    childEstateHasEducationHall: get($childEstateHasEducationHall),
    childDynastyHasLegitimacyLegacyDieuEtMonDroit: get($childDynastyHasLegitimacyLegacyDieuEtMonDroit),
    childCourtHasGovernmentMonasticHolyOrder: get($childCourtHasGovernmentMonasticHolyOrder),
    hasEducator: get($hasEducator),
    educatorIntellectTrait: get($educatorIntellectTrait),
    educatorWisdomTrait: get($educatorWisdomTrait),
    educatorTrainingSkillValue: get($educatorTrainingSkillValue),
    educatorLearningSkillValue: get($educatorLearningSkillValue),
    educatorCultureHasTraditionStoryteller: get($educatorCultureHasTraditionStoryteller),
    educatorCultureHasTraditionNobleAdoption: get($educatorCultureHasTraditionNobleAdoption),
    educatorCultureHasTraditionDynasticPragmatism: get($educatorCultureHasTraditionDynasticPragmatism),
    educatorCultureHasTraditionNorthernStories: get($educatorCultureHasTraditionNorthernStories),
    guardianCultureHasTraditionBeaconOfLearning: get($guardianCultureHasTraditionBeaconOfLearning),
    educatorHouseHasAttributeService: get($educatorHouseHasAttributeService),
    hasCourtTutor: get($hasCourtTutor),
    courtTutorAptitude: get($courtTutorAptitude),
    courtTutorConfucianEducationTrait: get($courtTutorConfucianEducationTrait),
    hostHasSpouse: get($hostHasSpouse),
    hostSpouseIsParentOfChild: get($hostSpouseIsParentOfChild),
    hostSpouseOpinionOfChild: get($hostSpouseOpinionOfChild),
    hostSpouseOpinionOfLiege: get($hostSpouseOpinionOfLiege),
    hostSpousesSpouseIsParentOfChild: get($hostSpousesSpouseIsParentOfChild),
    hostSpouseEruditeTrait: get($hostSpouseEruditeTrait),
    hostSpouseModifierLearning: get($hostSpouseModifierLearning),
    hostSpouseLearningSkillValue: get($hostSpouseLearningSkillValue),
    hostSpouseIsPerformingPatronageTask: get($hostSpouseIsPerformingPatronageTask),
  };
});

store.sub($probabilities, () => {
  debouncedSaveSettingsToFragment(store.get($settings));
});
