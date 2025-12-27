import './App.css';
import { PROBABILITY_MAP_IDENTITY, merge } from './lib/probability';
import { wardEducation } from './education/wardEducation';
import { courtTutor } from './education/courtTutor';
import { university } from './education/university';
import { dynastyLegacyStudiousYouth } from './education/dynastyLegacyStudiousYouth';
import { sumEducationPointsProbabilitiesByLevel } from './education/education';
import { useCallback, useMemo, useState } from 'react';
import _ from 'lodash';
import { Trait, Affinity, Aptitude, Skill, Modifier } from './lib/ck3Info';

import Tooltip from './components/Tooltip';
import EducationLevelSegmentChart from './components/EducationLevelSegmentChart';
import EducationPointsBarChart from './components/EducationPointsBarChart';
import EducationLevelBarChart from './components/EducationLevelBarChart';
import { culturalTraditionCharismatic } from './education/culturalTraditionCharismatic';
import { culturalTraditionAgrarian } from './education/culturalTraditionAgrarian';
import LZUTF8 from 'lzutf8';
import { spousePatronage } from './education/spousePatronage';
import InputRangeInt from './components/InputRangeInt';
import { Checkbox, CheckboxContentOutsideLabel } from './components/Checkbox';
import OpinionText from './components/OpinionText';
import InputRangeSkill from './components/InputRangeSkill';
import TraitRadio from './components/TraitRadio';
import ModifierRadio from './components/ModifierRadio';
import Row from './components/Row';
import Column from './components/Column';
import ChildSettings from './components/Settings/ChildSettings';
import { culturalTraditionBeaconOfLearning } from './education/culturalTraditionBeaconOfLearning';

type ReactSetter<T> = React.Dispatch<React.SetStateAction<T>>;

function useToggleState<T>(initialValue: T | undefined = undefined): readonly [T | undefined, (newValue: T) => void, ReactSetter<T | undefined>] {
  const [value, setter] = useState<T | undefined>(initialValue);
  const toggle = useCallback(
    (newValue: T): void => setter(value === newValue ? undefined : newValue),
    [value]
  );

  return [value, toggle, setter] as const;
}

function cleanList<T>(list: (T | undefined)[]): T[] {
  return list.filter((entry): entry is T => !!entry);
}

type Settings = {
  childEducationFocusSkill: Skill;
  childIntellectTrait: Trait | undefined;
  childWisdomTrait: Trait | undefined;
  childInbredTrait: Trait | undefined;
  childBastardTrait: Trait | undefined;
  hasCultureTraditionCharismatic: boolean;
  hasCultureTraditionAgrarian: boolean;
  hasKinLegacyStudiousYouth: boolean;
  childAffinity: Affinity;
  visitsUniversity: boolean;
  estateHasEducationHall: boolean;
  hasLegitimacyLegacyDieuEtMonDroit: boolean;
  hasEducator: boolean;
  educatorIntellectTrait: Trait | undefined;
  educatorWisdomTrait: Trait | undefined;
  educatorTrainingSkill: number;
  educatorLearningSkill: number;
  hasCulturalTraditionStoryTeller: boolean;
  hasCultureTraditionBeaconOfLearning: boolean;
  hasCourtTutor: boolean;
  courtTutorAptitude: Aptitude;
};

const defaultSettings: Readonly<Settings> = {
  childEducationFocusSkill: Skill.Diplomacy,
  childIntellectTrait: undefined,
  childWisdomTrait: undefined,
  childInbredTrait: undefined,
  childBastardTrait: undefined,
  hasCultureTraditionCharismatic: false,
  hasCultureTraditionAgrarian: false,
  hasKinLegacyStudiousYouth: false,
  childAffinity: Affinity.Neutral,
  visitsUniversity: false,
  estateHasEducationHall: false,
  hasLegitimacyLegacyDieuEtMonDroit: false,
  hasEducator: false,
  educatorIntellectTrait: undefined,
  educatorWisdomTrait: undefined,
  educatorTrainingSkill: 0,
  educatorLearningSkill: 0,
  hasCulturalTraditionStoryTeller: false,
  hasCultureTraditionBeaconOfLearning: false,
  hasCourtTutor: false,
  courtTutorAptitude: Aptitude.Terrible,
};

function loadSettingsFromFragment(): Readonly<Settings> {
  const fragment = window.location.hash.substring(1);
  if (fragment.length === 0) {
    return defaultSettings;
  }
  try {
    const json = LZUTF8.decompress(fragment, { inputEncoding: 'Base64' });
    const settings = JSON.parse(json) as Settings;
    return { ...defaultSettings, ...settings };
  } catch (e) {
    if (e instanceof DOMException) {
      console.error('error in loadSettingsFromFragment', e);
      return defaultSettings;
    } else {
      throw e;
    }
  }
}

function saveSettingsToFragment(settings: Settings): void {
  const json = JSON.stringify(settings);
  const base64 = LZUTF8.compress(json, { outputEncoding: 'Base64' });
  window.location.hash = base64;
}

const debouncedSaveSettingsToFragment = _.debounce(saveSettingsToFragment, 50);

const loadedSettings = loadSettingsFromFragment();

function App(): React.ReactNode {
  const [childEducationFocusSkill, setChildEducationFocusSkill] = useState<Skill>(loadedSettings.childEducationFocusSkill);
  const [childIntellectTrait, toggleChildIntellectTrait, _setChildIntellectTrait] = useToggleState<Trait>(loadedSettings.childIntellectTrait);
  const [childWisdomTrait, toggleChildWisdomTrait, _setChildWisdomTrait] = useToggleState<Trait>(loadedSettings.childWisdomTrait);
  const [childInbredTrait, toggleChildInbredTrait, _setChildInbredTrait] = useToggleState<Trait>(loadedSettings.childInbredTrait);
  const [childBastardTrait, toggleChildBastardTrait, _setChildBastardTrait] = useToggleState<Trait>(loadedSettings.childBastardTrait);
  const [hasCultureTraditionCharismatic, setHasCultureTraditionCharismatic] = useState(loadedSettings.hasCultureTraditionCharismatic);
  const [hasCultureTraditionAgrarian, setHasCultureTraditionAgrarian] = useState(loadedSettings.hasCultureTraditionAgrarian);
  const [hasKinLegacyStudiousYouth, setHasKinLegacyStudiousYouth] = useState(loadedSettings.hasKinLegacyStudiousYouth);
  const [childAffinity, setChildAffinity] = useState(loadedSettings.childAffinity);
  const [visitsUniversity, setVisitsUniversity] = useState(loadedSettings.visitsUniversity);
  const [estateHasEducationHall, setEstateHasEducationHall] = useState(loadedSettings.estateHasEducationHall);
  const [hasLegitimacyLegacyDieuEtMonDroit, setLegitimacyLegacyDieuEtMonDroit] = useState(loadedSettings.hasLegitimacyLegacyDieuEtMonDroit);

  const [hasEducator, setHasEducator] = useState(loadedSettings.hasEducator);
  const [educatorIntellectTrait, toggleEducatorIntellectTrait, _setEducatorIntellectTrait] = useToggleState<Trait>(loadedSettings.educatorIntellectTrait);
  const [educatorWisdomTrait, toggleEducatorWisdomTrait, _setEducatorWisdomTrait] = useToggleState<Trait>(loadedSettings.educatorWisdomTrait);
  const [educatorTrainingSkill, setEducatorTrainingSkill] = useState(loadedSettings.educatorTrainingSkill);
  const [educatorLearningSkill, setEducatorLearningSkill] = useState(loadedSettings.educatorLearningSkill);
  const [hasCulturalTraditionStoryTeller, setHasCulturalTraditionStoryTeller] = useState(loadedSettings.hasCulturalTraditionStoryTeller);
  const [hasCultureTraditionBeaconOfLearning, setHasCultureTraditionBeaconOfLearning] = useState(loadedSettings.hasCultureTraditionBeaconOfLearning);

  const [hasCourtTutor, setHasCourtTutor] = useState(loadedSettings.hasCourtTutor);
  const [courtTutorAptitude, setCourtTutorAptitude] = useState(loadedSettings.courtTutorAptitude);

  const [hostHasSpouse, setHostHasSpouse] = useState(true);
  const [isChildOfSpouse, setIsChildOfSpouse] = useState(true);
  const [spouseOpinionOfChild, setSpouseOpinionOfChild] = useState(0);
  const [spouseOpinionOfLiege, setSpouseOpinionOfLiege] = useState(0);
  const [playerCharacterIsParentOfChild, setPlayerCharacterIsParentOfChild] = useState(true);
  const [spouseScholarTrait, toggleSpouseScholarTrait, _setSpouseScholarTrait] = useToggleState<Trait>();
  const [spouseLeariningCharacterModifier, toggleSpouseLearningCharacterModifier, _setSpouseLearningCharacterModifier] = useToggleState<Modifier>();
  const [spouseLearningSkill, setSpouseLearningSkill] = useState(0);
  const [spouseIsPerformingPatronageTask, setSpouseIsPerformingPatronageTask] = useState(false);

  // FIXME: This should be wrapped in a useEffect
  debouncedSaveSettingsToFragment({ childEducationFocusSkill, childIntellectTrait, childWisdomTrait, childInbredTrait, childBastardTrait, hasCultureTraditionCharismatic, hasCultureTraditionAgrarian, hasKinLegacyStudiousYouth: hasKinLegacyStudiousYouth, childAffinity, visitsUniversity, estateHasEducationHall, hasLegitimacyLegacyDieuEtMonDroit, hasEducator, educatorIntellectTrait, educatorWisdomTrait, educatorTrainingSkill, educatorLearningSkill, hasCulturalTraditionStoryTeller, hasCultureTraditionBeaconOfLearning, hasCourtTutor, courtTutorAptitude });

  const childTraits = useMemo(() => cleanList([childIntellectTrait, childWisdomTrait, childInbredTrait, childBastardTrait]), [childBastardTrait, childInbredTrait, childIntellectTrait, childWisdomTrait]);
  const educatorTraits = useMemo(() => cleanList([educatorIntellectTrait, educatorWisdomTrait]), [educatorIntellectTrait, educatorWisdomTrait]);
  const spouseTraits = useMemo(() => cleanList([spouseScholarTrait]), [spouseScholarTrait]);
  const spouseCharacterModifiers = useMemo(() => cleanList([spouseLeariningCharacterModifier]), [spouseLeariningCharacterModifier]);

  function EducatorSettings(): React.ReactNode {
    return <div className="SettingsSection">
      <div className='SettingsSection-Header'>Educator</div>
      <TraitRadio options={[Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3]} value={educatorIntellectTrait} toggle={toggleEducatorIntellectTrait}></TraitRadio>
      <TraitRadio options={[Trait.Dull, Trait.Shrewd]} value={educatorWisdomTrait} toggle={toggleEducatorWisdomTrait}></TraitRadio>
      <InputRangeSkill skill={childEducationFocusSkill} skillValue={educatorTrainingSkill} setSkillValue={setEducatorTrainingSkill}>Training skill</InputRangeSkill>
      <InputRangeSkill skill={Skill.Learning} skillValue={educatorLearningSkill} setSkillValue={setEducatorLearningSkill}>Learning skill</InputRangeSkill>
      <Checkbox value={hasCulturalTraditionStoryTeller} setter={setHasCulturalTraditionStoryTeller}>
        Educator culture has the "Storytellers" tradition
        <CheckboxContentOutsideLabel>
          <Tooltip>
            <div>Does the educators culture have the "Storytellers" tradition?</div>
            <a href="https://ck3.paradoxwikis.com/Traditions#Storytellers" target="_blank">Wiki</a>
          </Tooltip>
        </CheckboxContentOutsideLabel>
      </Checkbox>
      <Checkbox value={hasCultureTraditionBeaconOfLearning} setter={setHasCultureTraditionBeaconOfLearning}>
        Guardian culture has the "Beacon of Learning" tradition
        <CheckboxContentOutsideLabel>
          <Tooltip>
            <div>Does the guardians culture have the "Beacon of Learning" tradition?</div>
            <a href="https://ck3.paradoxwikis.com/Traditions#Beacon_of_Learning" target="_blank">Wiki</a>
          </Tooltip>
        </CheckboxContentOutsideLabel>
      </Checkbox>
    </div>;
  }

  function CourtTutorSettings(): React.ReactNode {
    return <div className="SettingsSection">
      <div className='SettingsSection-Header'>
        Court Tutor
        <Tooltip>
          <div>Does the court the child is at have a tutor?</div>
          <div><em>(Requires the "Royal Court" DLC)</em></div>
          <a href="https://ck3.paradoxwikis.com/Court#Tutor" target="_blank">Wiki</a>
        </Tooltip>
      </div>
      <div className='Radio'>
        Aptitude:
        <label className="Radio-Label"><input className='Radio-Input' name="courtTutorAptitude" type="radio" value={Aptitude.Terrible} checked={courtTutorAptitude === Aptitude.Terrible} onChange={() => setCourtTutorAptitude(Aptitude.Terrible)} /> Terrible</label>
        <label className="Radio-Label"><input className='Radio-Input' name="courtTutorAptitude" type="radio" value={Aptitude.Poor} checked={courtTutorAptitude === Aptitude.Poor} onChange={() => setCourtTutorAptitude(Aptitude.Poor)} /> Poor</label>
        <label className="Radio-Label"><input className='Radio-Input' name="courtTutorAptitude" type="radio" value={Aptitude.Average} checked={courtTutorAptitude === Aptitude.Average} onChange={() => setCourtTutorAptitude(Aptitude.Average)} /> Average</label>
        <label className="Radio-Label"><input className='Radio-Input' name="courtTutorAptitude" type="radio" value={Aptitude.Good} checked={courtTutorAptitude === Aptitude.Good} onChange={() => setCourtTutorAptitude(Aptitude.Good)} /> Good</label>
        <label className="Radio-Label"><input className='Radio-Input' name="courtTutorAptitude" type="radio" value={Aptitude.Excellent} checked={courtTutorAptitude === Aptitude.Excellent} onChange={() => setCourtTutorAptitude(Aptitude.Excellent)} /> Excellent</label>
        <Tooltip>
          ????
        </Tooltip>
      </div>
    </div>;
  }

  function HostSpouseSettings(): React.ReactNode {
    return <div className="SettingsSection">
      <div className='SettingsSection-Header'>
        Host Spouse
        <Tooltip>
          The Spouse of the host of the court the child is at
        </Tooltip>
      </div>
      <Checkbox value={isChildOfSpouse} setter={setIsChildOfSpouse}>Child is of Spouse</Checkbox>
      <InputRangeInt value={spouseOpinionOfChild} setter={setSpouseOpinionOfChild} min={-100} max={100}><OpinionText value={spouseOpinionOfChild} /> Spouse opinion of child</InputRangeInt>
      <InputRangeInt value={spouseOpinionOfLiege} setter={setSpouseOpinionOfLiege} min={-100} max={100}><OpinionText value={spouseOpinionOfLiege} /> Spouse opinion of liege</InputRangeInt>
      <Checkbox value={playerCharacterIsParentOfChild} setter={setPlayerCharacterIsParentOfChild}>Player character is parent of child</Checkbox>
      Traits:
      <TraitRadio options={[Trait.Scholar]} value={spouseScholarTrait} toggle={toggleSpouseScholarTrait}></TraitRadio>
      Character Modifiers:
      <ModifierRadio options={[Modifier.Learning1, Modifier.Learning2]} value={spouseLeariningCharacterModifier} toggle={toggleSpouseLearningCharacterModifier}></ModifierRadio>
      <InputRangeSkill skill={Skill.Learning} setSkillValue={setSpouseLearningSkill} skillValue={spouseLearningSkill}>Spouse learning skill</InputRangeSkill>
      <Checkbox value={spouseIsPerformingPatronageTask} setter={setSpouseIsPerformingPatronageTask}>Spouse is performing patronage task</Checkbox>
    </div>;
  }

  const spousePatrongeResult = useMemo(() => {
    return hostHasSpouse ? spousePatronage(isChildOfSpouse, spouseOpinionOfChild, spouseOpinionOfLiege, playerCharacterIsParentOfChild, childTraits, spouseTraits, spouseCharacterModifiers, spouseLearningSkill, spouseIsPerformingPatronageTask) : PROBABILITY_MAP_IDENTITY;
  }, [childTraits, hostHasSpouse, isChildOfSpouse, playerCharacterIsParentOfChild, spouseCharacterModifiers, spouseIsPerformingPatronageTask, spouseLearningSkill, spouseOpinionOfChild, spouseOpinionOfLiege, spouseTraits]);

  const [probabilities, quantizedProbabilities] = useMemo(() => {
    const probabilities = [
      wardEducation(
        childTraits,
        childAffinity,
        hasEducator,
        educatorTraits,
        educatorTrainingSkill,
        educatorLearningSkill,
        hasCulturalTraditionStoryTeller,
      ),
      // FIXME: results_of_patronage_spouse_education_points_effect
      visitsUniversity ? university() : PROBABILITY_MAP_IDENTITY,
      hasKinLegacyStudiousYouth ? dynastyLegacyStudiousYouth() : PROBABILITY_MAP_IDENTITY,
      hasEducator && hasCultureTraditionBeaconOfLearning ? culturalTraditionBeaconOfLearning() : PROBABILITY_MAP_IDENTITY,
      hasCultureTraditionCharismatic ? culturalTraditionCharismatic(childEducationFocusSkill) : PROBABILITY_MAP_IDENTITY,
      hasCultureTraditionAgrarian ? culturalTraditionAgrarian(childEducationFocusSkill) : PROBABILITY_MAP_IDENTITY,
      hasCourtTutor ? courtTutor(courtTutorAptitude) : PROBABILITY_MAP_IDENTITY,
      spousePatrongeResult
    ].reduce(merge, PROBABILITY_MAP_IDENTITY);

    const quantizedProbabilities = sumEducationPointsProbabilitiesByLevel(probabilities);

    // FIXME: This should probably be a function in its own file
    if (estateHasEducationHall || hasLegitimacyLegacyDieuEtMonDroit) {
      // FIXME: Maybe it makes more sense to number the levels starting at 1
      // FIXME: This should not modify quantizedProbabilities in-place
      const level3Probability = quantizedProbabilities.get(3);
      if (level3Probability) {
        quantizedProbabilities.set(3, level3Probability / 2);
        quantizedProbabilities.set(4, level3Probability / 2);
      }
    }

    return [probabilities, quantizedProbabilities];
  }, [childAffinity, childEducationFocusSkill, childTraits, courtTutorAptitude, educatorLearningSkill, educatorTrainingSkill, educatorTraits, estateHasEducationHall, hasCourtTutor, hasCulturalTraditionStoryTeller, hasCultureTraditionAgrarian, hasCultureTraditionBeaconOfLearning, hasCultureTraditionCharismatic, hasEducator, hasKinLegacyStudiousYouth, hasLegitimacyLegacyDieuEtMonDroit, spousePatrongeResult, visitsUniversity]);


  return (
    <Row>
      <Column sticky>
        <Row>
          <Column>
            <EducationPointsBarChart probabilityMap={probabilities}></EducationPointsBarChart>
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationLevelBarChart probabilityMap={quantizedProbabilities}></EducationLevelBarChart>
          </Column>
        </Row>
        <Row>
          <Column>
            <EducationLevelSegmentChart probabilityMap={quantizedProbabilities}></EducationLevelSegmentChart>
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
          hasKinLegacyStudiousYouth={hasKinLegacyStudiousYouth}
          setHasKinLegacyStudiousYouth={setHasKinLegacyStudiousYouth}
          childAffinity={childAffinity}
          setChildAffinity={setChildAffinity}
          visitsUniversity={visitsUniversity}
          setVisitsUniversity={setVisitsUniversity}
          estateHasEducationHall={estateHasEducationHall}
          setEstateHasEducationHall={setEstateHasEducationHall}
          hasLegitimacyLegacyDieuEtMonDroit={hasLegitimacyLegacyDieuEtMonDroit}
          setLegitimacyLegacyDieuEtMonDroit={setLegitimacyLegacyDieuEtMonDroit}
        />

        <Checkbox value={hasEducator} setter={setHasEducator}>Has Educator</Checkbox>
        {hasEducator && <EducatorSettings />}

        <Checkbox value={hasCourtTutor} setter={setHasCourtTutor}>Has Court Tutor</Checkbox>
        {hasCourtTutor && <CourtTutorSettings />}

        <Checkbox value={hostHasSpouse} setter={setHostHasSpouse}>Host has Spouse</Checkbox>
        {hostHasSpouse && <HostSpouseSettings />}
      </Column>
    </Row>
  );
}

export default App;
