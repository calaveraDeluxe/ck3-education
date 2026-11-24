import "./App.css";

import { useEffect, useMemo, useState } from "react";

import { wardEducation } from "./education/wardEducation";
import { courtTutor } from "./education/courtTutor";
import { university } from "./education/university";
import { dynastyLegacyStudiousYouth } from "./education/dynastyLegacyStudiousYouth";
import { culturalTraditionBeaconOfLearning } from "./education/culturalTraditionBeaconOfLearning";
import { sumEducationPointsProbabilitiesByLevel } from "./education/education";
import { culturalTraditionCharismatic } from "./education/culturalTraditionCharismatic";
import { culturalTraditionAgrarian } from "./education/culturalTraditionAgrarian";
import { educationLevel5 } from "./education/educationLevel5";

import { Trait, Skill, Modifier } from "./lib/ck3Info";
import { PROBABILITY_MAP_IDENTITY, merge } from "./lib/probability";
import { loadSettingsFromFragment, debouncedSaveSettingsToFragment } from "./lib/settings";
import { useToggleState } from "./lib/useToggleState";

import EducationLevelSegmentChart from "./components/EducationLevelSegmentChart";
import EducationPointsBarChart from "./components/EducationPointsBarChart";
import EducationLevelBarChart from "./components/EducationLevelBarChart";
import { spousePatronage } from "./education/spousePatronage";
import Row from "./components/Row";
import Column from "./components/Column";
import { ChildSettings } from "./components/Settings/ChildSettings";
import { EducatorSettings } from "./components/EducatorSettings";
import { CourtTutorSettings } from "./components/CourtTutorSettings";
import { HostSpouseSettings } from "./components/HostSpouseSettings";
import EducationLevelTable from "./components/EducationLevelTable";
import { monasticEducation } from "./education/monasticEducation";


function cleanList<T>(list: (T | undefined)[]): T[] {
  return list.filter((entry): entry is T => !!entry);
}

const loadedSettings = loadSettingsFromFragment();

function App(): React.ReactNode {
  const [childEducationFocusSkill, setChildEducationFocusSkill] = useState<Skill>(loadedSettings.childEducationFocusSkill);
  const [childIntellectTrait, toggleChildIntellectTrait, _setChildIntellectTrait] = useToggleState<Trait>(loadedSettings.childIntellectTrait);
  const [childWisdomTrait, toggleChildWisdomTrait, _setChildWisdomTrait] = useToggleState<Trait>(loadedSettings.childWisdomTrait);
  const [childInbredTrait, toggleChildInbredTrait, _setChildInbredTrait] = useToggleState<Trait>(loadedSettings.childInbredTrait);
  const [childBastardTrait, toggleChildBastardTrait, _setChildBastardTrait] = useToggleState<Trait>(loadedSettings.childBastardTrait);
  // TODO: Rename all to pattern: ChildTraditionHas*
  const [hasCultureTraditionCharismatic, setHasCultureTraditionCharismatic] = useState(loadedSettings.hasCultureTraditionCharismatic);
  const [hasCultureTraditionAgrarian, setHasCultureTraditionAgrarian] = useState(loadedSettings.hasCultureTraditionAgrarian);
  // TODO: Should this be called Realm Tradition instead of culture tradition?
  const [childHasCultureTraditionFamilyEntrepreneurship, setChildHasCultureTraditionFamilyEntrepreneurship] = useState(loadedSettings.childHasCultureTraditionFamilyEntrepreneurship);
  const [childReligionHasSpecialDoctrineAhimsa, setChildReligionHasSpecialDoctrineAhimsa] = useState(loadedSettings.childReligionHasSpecialDoctrineAhimsa);
  const [hasKinLegacyStudiousYouth, setHasKinLegacyStudiousYouth] = useState(loadedSettings.hasKinLegacyStudiousYouth);
  const [childAffinity, setChildAffinity] = useState(loadedSettings.childAffinity);
  const [visitsUniversity, setVisitsUniversity] = useState(loadedSettings.visitsUniversity);
  const [estateHasEducationHall, setEstateHasEducationHall] = useState(loadedSettings.estateHasEducationHall);
  const [hasLegitimacyLegacyDieuEtMonDroit, setHasLegitimacyLegacyDieuEtMonDroit] = useState(loadedSettings.hasLegitimacyLegacyDieuEtMonDroit);
  const [hasCourtGovernmentMonasticHolyOrder, setHasCourtGovernmentMonasticHolyOrder] = useState(loadedSettings.hasCourtGovernmentMonasticHolyOrder);

  const [hasEducator, setHasEducator] = useState(loadedSettings.hasEducator);
  const [educatorIntellectTrait, toggleEducatorIntellectTrait, _setEducatorIntellectTrait] = useToggleState<Trait>(loadedSettings.educatorIntellectTrait);
  const [educatorWisdomTrait, toggleEducatorWisdomTrait, _setEducatorWisdomTrait] = useToggleState<Trait>(loadedSettings.educatorWisdomTrait);
  const [educatorTrainingSkill, setEducatorTrainingSkill] = useState(loadedSettings.educatorTrainingSkill);
  const [educatorLearningSkill, setEducatorLearningSkill] = useState(loadedSettings.educatorLearningSkill);
  const [educatorHasCulturalTraditionStoryteller, setEducatorHasCulturalTraditionStoryteller] = useState(loadedSettings.educatorHasCulturalTraditionStoryteller);
  const [educatorHasCulturalTraditionNobleAdoption, setEducatorHasCulturalTraditionNobleAdoption] = useState(loadedSettings.educatorHasCulturalTraditionNobleAdoption);
  const [educatorHasCulturalTraditionDynasticPragmatism, setEducatorHasCulturalTraditionDynasticPragmatism] = useState(loadedSettings.educatorHasCulturalTraditionDynasticPragmatism);
  const [educatorHasCulturalTraditionNorthernStories, setEducatorHasCulturalTraditionNorthernStories] = useState(loadedSettings.educatorHasCulturalTraditionNorthernStories);
  const [educatorHasCultureTraditionBeaconOfLearning, setEducatorHasCultureTraditionBeaconOfLearning] = useState(loadedSettings.educatorHasCultureTraditionBeaconOfLearning);
  const [educatorHouseHasAttributeService, setEducatorHouseHasAttributeService] = useState(loadedSettings.educatorHouseHasAttributeService);

  const [hasCourtTutor, setHasCourtTutor] = useState(loadedSettings.hasCourtTutor);
  const [courtTutorAptitude, setCourtTutorAptitude] = useState(loadedSettings.courtTutorAptitude);
  const [courtTutorConfucianEducationTrait, toggleCourtTutorConfucianEducationTrait] = useToggleState<Trait>(loadedSettings.courtTutorConfucianEducationTrait);
  const [childHasSpecialTutelageModifier, toggleChildHasSpecialTutelageModifier] = useToggleState<Modifier>(loadedSettings.childHasSpecialTutelageModifier);

  const [hostHasSpouse, setHostHasSpouse] = useState(loadedSettings.hostHasSpouse);
  const [spouseIsParentOfChild, setSpouseIsParentOfChild] = useState(loadedSettings.spouseIsParentOfChild);
  const [spousesSpouseIsParentOfChild, setSpousesSpouseIsParentOfChild] = useState(loadedSettings.spousesSpouseIsParentOfChild);
  const [spouseOpinionOfChild, setSpouseOpinionOfChild] = useState(loadedSettings.spouseOpinionOfChild);
  const [spouseOpinionOfLiege, setSpouseOpinionOfLiege] = useState(loadedSettings.spouseOpinionOfLiege);
  const [spouseScholarTrait, toggleSpouseScholarTrait, _setSpouseScholarTrait] = useToggleState<Trait>(loadedSettings.spouseScholarTrait);
  const [spouseLearningCharacterModifier, toggleSpouseLearningCharacterModifier] = useToggleState<Modifier>(loadedSettings.spouseLearningCharacterModifier);
  const [spouseLearningSkill, setSpouseLearningSkill] = useState(loadedSettings.spouseLearningSkill);
  const [spouseIsPerformingPatronageTask, setSpouseIsPerformingPatronageTask] = useState(loadedSettings.spouseIsPerformingPatronageTask);

  useEffect(() => {
    debouncedSaveSettingsToFragment({
      childEducationFocusSkill,
      childIntellectTrait,
      childWisdomTrait,
      childInbredTrait,
      childBastardTrait,
      childHasSpecialTutelageModifier,
      hasCultureTraditionCharismatic,
      hasCultureTraditionAgrarian,
      childHasCultureTraditionFamilyEntrepreneurship,
      childReligionHasSpecialDoctrineAhimsa,
      hasKinLegacyStudiousYouth,
      childAffinity,
      visitsUniversity,
      estateHasEducationHall,
      hasLegitimacyLegacyDieuEtMonDroit,
      hasCourtGovernmentMonasticHolyOrder,

      hasEducator,
      educatorIntellectTrait,
      educatorWisdomTrait,
      educatorTrainingSkill,
      educatorLearningSkill,
      educatorHasCulturalTraditionStoryteller,
      educatorHasCulturalTraditionNobleAdoption,
      educatorHasCulturalTraditionDynasticPragmatism,
      educatorHasCulturalTraditionNorthernStories,
      educatorHasCultureTraditionBeaconOfLearning,
      educatorHouseHasAttributeService,

      hasCourtTutor,
      courtTutorAptitude,
      courtTutorConfucianEducationTrait,

      hostHasSpouse,
      spouseIsParentOfChild,
      spouseOpinionOfChild,
      spouseOpinionOfLiege,
      spousesSpouseIsParentOfChild,
      spouseScholarTrait,
      spouseLearningCharacterModifier,
      spouseLearningSkill,
      spouseIsPerformingPatronageTask,
    });
  }, [childAffinity, childBastardTrait, childEducationFocusSkill, childInbredTrait, childIntellectTrait, childWisdomTrait, courtTutorAptitude, educatorIntellectTrait, educatorLearningSkill, educatorTrainingSkill, educatorWisdomTrait, estateHasEducationHall, hasCourtTutor, educatorHasCulturalTraditionStoryteller, hasCultureTraditionAgrarian, educatorHasCultureTraditionBeaconOfLearning, hasCultureTraditionCharismatic, hasEducator, hasKinLegacyStudiousYouth, hasLegitimacyLegacyDieuEtMonDroit, hostHasSpouse, spouseIsParentOfChild, spousesSpouseIsParentOfChild, spouseIsPerformingPatronageTask, spouseLearningCharacterModifier, spouseLearningSkill, spouseOpinionOfChild, spouseOpinionOfLiege, spouseScholarTrait, visitsUniversity, educatorHasCulturalTraditionNobleAdoption, educatorHasCulturalTraditionDynasticPragmatism, educatorHasCulturalTraditionNorthernStories, educatorHouseHasAttributeService, childHasCultureTraditionFamilyEntrepreneurship, childReligionHasSpecialDoctrineAhimsa, courtTutorConfucianEducationTrait, childHasSpecialTutelageModifier, hasCourtGovernmentMonasticHolyOrder]);

  const childTraits = useMemo(() => cleanList([childIntellectTrait, childWisdomTrait, childInbredTrait, childBastardTrait]), [childBastardTrait, childInbredTrait, childIntellectTrait, childWisdomTrait]);
  const childCharacterModifiers = useMemo(() => cleanList([childHasSpecialTutelageModifier]), [childHasSpecialTutelageModifier]);
  const educatorTraits = useMemo(() => cleanList([educatorIntellectTrait, educatorWisdomTrait]), [educatorIntellectTrait, educatorWisdomTrait]);
  const courtTutorTraits = useMemo(() => cleanList([courtTutorConfucianEducationTrait]), [courtTutorConfucianEducationTrait]);
  const spouseTraits = useMemo(() => cleanList([spouseScholarTrait]), [spouseScholarTrait]);
  const spouseCharacterModifiers = useMemo(() => cleanList([spouseLearningCharacterModifier]), [spouseLearningCharacterModifier]);

  const educatorCultureHasFlagBetterWardEducation =
    educatorHasCulturalTraditionStoryteller
    || educatorHasCulturalTraditionNobleAdoption
    || educatorHasCulturalTraditionDynasticPragmatism
    || educatorHasCulturalTraditionNorthernStories;

  const childCultureHasFlagBetterStewardshipEducation =
    childHasCultureTraditionFamilyEntrepreneurship
    || childReligionHasSpecialDoctrineAhimsa;

  const wardEducationResult = useMemo(() => {
    return wardEducation(
      childEducationFocusSkill,
      childTraits,
      childAffinity,
      childCultureHasFlagBetterStewardshipEducation,
      hasEducator,
      educatorTraits,
      educatorTrainingSkill,
      educatorLearningSkill,
      educatorCultureHasFlagBetterWardEducation,
      educatorHouseHasAttributeService,
    );
  }, [childAffinity, childCultureHasFlagBetterStewardshipEducation, childEducationFocusSkill, childTraits, educatorCultureHasFlagBetterWardEducation, educatorHouseHasAttributeService, educatorLearningSkill, educatorTrainingSkill, educatorTraits, hasEducator]);

  const cultureTraditionBeaconOfLearningResult = useMemo(() => {
    return hasEducator && educatorHasCultureTraditionBeaconOfLearning ? culturalTraditionBeaconOfLearning() : PROBABILITY_MAP_IDENTITY;
  }, [educatorHasCultureTraditionBeaconOfLearning, hasEducator]);

  const spousePatrongeResult = useMemo(() => {
    return hostHasSpouse ? spousePatronage(spouseIsParentOfChild, spousesSpouseIsParentOfChild, spouseOpinionOfChild, spouseOpinionOfLiege, childTraits, spouseTraits, spouseCharacterModifiers, spouseLearningSkill, spouseIsPerformingPatronageTask) : PROBABILITY_MAP_IDENTITY;
  }, [childTraits, hostHasSpouse, spouseIsParentOfChild, spousesSpouseIsParentOfChild, spouseCharacterModifiers, spouseIsPerformingPatronageTask, spouseLearningSkill, spouseOpinionOfChild, spouseOpinionOfLiege, spouseTraits]);

  const [probabilities, quantizedProbabilities] = useMemo(() => {
    const probabilities = [
      wardEducationResult,
      visitsUniversity ? university() : PROBABILITY_MAP_IDENTITY,
      hasKinLegacyStudiousYouth ? dynastyLegacyStudiousYouth() : PROBABILITY_MAP_IDENTITY,
      cultureTraditionBeaconOfLearningResult,
      hasCultureTraditionCharismatic ? culturalTraditionCharismatic(childEducationFocusSkill) : PROBABILITY_MAP_IDENTITY,
      hasCultureTraditionAgrarian ? culturalTraditionAgrarian(childEducationFocusSkill) : PROBABILITY_MAP_IDENTITY,
      hasCourtTutor ? courtTutor(childEducationFocusSkill, courtTutorAptitude, courtTutorTraits, childCharacterModifiers) : PROBABILITY_MAP_IDENTITY,
      hasCourtGovernmentMonasticHolyOrder ? monasticEducation(childEducationFocusSkill) : PROBABILITY_MAP_IDENTITY,
      // FIXME: results_of_patronage_spouse_education_points_effect
      spousePatrongeResult,
    ].reduce(merge, PROBABILITY_MAP_IDENTITY);

    let quantizedProbabilities = sumEducationPointsProbabilitiesByLevel(probabilities);
    quantizedProbabilities = educationLevel5(quantizedProbabilities, estateHasEducationHall, hasLegitimacyLegacyDieuEtMonDroit);

    return [probabilities, quantizedProbabilities];
  }, [wardEducationResult, visitsUniversity, hasKinLegacyStudiousYouth, cultureTraditionBeaconOfLearningResult, hasCultureTraditionCharismatic, childEducationFocusSkill, hasCultureTraditionAgrarian, hasCourtTutor, courtTutorAptitude, courtTutorTraits, childCharacterModifiers, hasCourtGovernmentMonasticHolyOrder, spousePatrongeResult, estateHasEducationHall, hasLegitimacyLegacyDieuEtMonDroit]);

  return (
    <Row>
      <Column sticky>
        <Row>
          <Column>
            <EducationLevelTable probabilityMap={quantizedProbabilities} childEducationFocusSkill={childEducationFocusSkill} />
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationLevelBarChart probabilityMap={quantizedProbabilities} />
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationLevelSegmentChart probabilityMap={quantizedProbabilities} />
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationPointsBarChart probabilityMap={probabilities} title="Education points at 16th birthday" />
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationPointsBarChart probabilityMap={wardEducationResult} title="Ward Education Result" />
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationPointsBarChart probabilityMap={spousePatrongeResult} title="Spouse Patronge Result" />
          </Column>
        </Row>
      </Column>
      <Column>
        <ChildSettings
          childEducationFocusSkill={childEducationFocusSkill}
          setChildEducationFocusSkill={setChildEducationFocusSkill}
          childIntellectTrait={childIntellectTrait}
          toggleChildIntellectTrait={toggleChildIntellectTrait}
          childWisdomTrait={childWisdomTrait}
          toggleChildWisdomTrait={toggleChildWisdomTrait}
          childInbredTrait={childInbredTrait}
          toggleChildInbredTrait={toggleChildInbredTrait}
          childBastardTrait={childBastardTrait}
          toggleChildBastardTrait={toggleChildBastardTrait}
          hasCultureTraditionCharismatic={hasCultureTraditionCharismatic}
          setHasCultureTraditionCharismatic={setHasCultureTraditionCharismatic}
          hasCultureTraditionAgrarian={hasCultureTraditionAgrarian}
          setHasCultureTraditionAgrarian={setHasCultureTraditionAgrarian}
          childHasCultureTraditionFamilyEntrepreneurship={childHasCultureTraditionFamilyEntrepreneurship}
          setChildHasCultureTraditionFamilyEntrepreneurship={setChildHasCultureTraditionFamilyEntrepreneurship}
          childReligionHasSpecialDoctrineAhimsa={childReligionHasSpecialDoctrineAhimsa}
          setChildReligionHasSpecialDoctrineAhimsa={setChildReligionHasSpecialDoctrineAhimsa}
          hasKinLegacyStudiousYouth={hasKinLegacyStudiousYouth}
          setHasKinLegacyStudiousYouth={setHasKinLegacyStudiousYouth}
          childAffinity={childAffinity}
          setChildAffinity={setChildAffinity}
          visitsUniversity={visitsUniversity}
          setVisitsUniversity={setVisitsUniversity}
          estateHasEducationHall={estateHasEducationHall}
          setEstateHasEducationHall={setEstateHasEducationHall}
          hasLegitimacyLegacyDieuEtMonDroit={hasLegitimacyLegacyDieuEtMonDroit}
          setHasLegitimacyLegacyDieuEtMonDroit={setHasLegitimacyLegacyDieuEtMonDroit}
          childHasSpecialTutelageModifier={childHasSpecialTutelageModifier}
          toggleChildHasSpecialTutelageModifier={toggleChildHasSpecialTutelageModifier}
          hasCourtGovernmentMonasticHolyOrder={hasCourtGovernmentMonasticHolyOrder}
          setHasCourtGovernmentMonasticHolyOrder={setHasCourtGovernmentMonasticHolyOrder}
        />

        <EducatorSettings
          hasEducator={hasEducator}
          setHasEducator={setHasEducator}
          educatorIntellectTrait={educatorIntellectTrait}
          toggleEducatorIntellectTrait={toggleEducatorIntellectTrait}
          educatorWisdomTrait={educatorWisdomTrait}
          toggleEducatorWisdomTrait={toggleEducatorWisdomTrait}
          childEducationFocusSkill={childEducationFocusSkill}
          educatorTrainingSkill={educatorTrainingSkill}
          setEducatorTrainingSkill={setEducatorTrainingSkill}
          educatorLearningSkill={educatorLearningSkill}
          setEducatorLearningSkill={setEducatorLearningSkill}
          educatorHasCulturalTraditionStoryteller={educatorHasCulturalTraditionStoryteller}
          setEducatorHasCulturalTraditionStoryteller={setEducatorHasCulturalTraditionStoryteller}
          educatorHasCulturalTraditionNobleAdoption={educatorHasCulturalTraditionNobleAdoption}
          setEducatorHasCulturalTraditionNobleAdoption={setEducatorHasCulturalTraditionNobleAdoption}
          educatorHasCulturalTraditionDynasticPragmatism={educatorHasCulturalTraditionDynasticPragmatism}
          setEducatorHasCulturalTraditionDynasticPragmatism={setEducatorHasCulturalTraditionDynasticPragmatism}
          educatorHasCulturalTraditionNorthernStories={educatorHasCulturalTraditionNorthernStories}
          setEducatorHasCulturalTraditionNorthernStories={setEducatorHasCulturalTraditionNorthernStories}
          educatorHasCultureTraditionBeaconOfLearning={educatorHasCultureTraditionBeaconOfLearning}
          setEducatorHasCultureTraditionBeaconOfLearning={setEducatorHasCultureTraditionBeaconOfLearning}
          educatorHouseHasAttributeService={educatorHouseHasAttributeService}
          setEducatorHouseHasAttributeService={setEducatorHouseHasAttributeService}
        />

        <CourtTutorSettings
          hasCourtTutor={hasCourtTutor}
          setHasCourtTutor={setHasCourtTutor}
          courtTutorAptitude={courtTutorAptitude}
          setCourtTutorAptitude={setCourtTutorAptitude}
          courtTutorConfucianEducationTrait={courtTutorConfucianEducationTrait}
          toggleCourtTutorConfucianEducationTrait={toggleCourtTutorConfucianEducationTrait}
        />

        <HostSpouseSettings
          hostHasSpouse={hostHasSpouse}
          setHostHasSpouse={setHostHasSpouse}
          spouseIsParentOfChild={spouseIsParentOfChild}
          setSpouseIsParentOfChild={setSpouseIsParentOfChild}
          spouseOpinionOfChild={spouseOpinionOfChild}
          setSpouseOpinionOfChild={setSpouseOpinionOfChild}
          spouseOpinionOfLiege={spouseOpinionOfLiege}
          setSpouseOpinionOfLiege={setSpouseOpinionOfLiege}
          spousesSpouseIsParentOfChild={spousesSpouseIsParentOfChild}
          setSpousesSpouseIsParentOfChild={setSpousesSpouseIsParentOfChild}
          spouseScholarTrait={spouseScholarTrait}
          toggleSpouseScholarTrait={toggleSpouseScholarTrait}
          spouseLearningCharacterModifier={spouseLearningCharacterModifier}
          toggleSpouseLearningCharacterModifier={toggleSpouseLearningCharacterModifier}
          spouseLearningSkill={spouseLearningSkill}
          setSpouseLearningSkill={setSpouseLearningSkill}
          spouseIsPerformingPatronageTask={spouseIsPerformingPatronageTask}
          setSpouseIsPerformingPatronageTask={setSpouseIsPerformingPatronageTask}
        />
      </Column>
    </Row>
  );
}

export default App;
