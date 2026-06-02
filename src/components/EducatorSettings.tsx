import { Trait, Skill } from '../lib/ck3Info';
import { Checkbox, CheckboxContentOutsideLabel } from './Checkbox';
import { ValueAndToggle, ValueAndSetter } from './common-types';
import InputRangeSkill from './InputRangeSkill';
import Tooltip from './Tooltip';
import TraitRadio from './TraitRadio';

type EducatorSettingsProps = {
  childEducationFocusSkill: Skill;
} & ValueAndToggle<'educatorIntellectTrait', Trait | undefined, Trait>
  & ValueAndToggle<'educatorWisdomTrait', Trait | undefined, Trait>
  & ValueAndSetter<'educatorTrainingSkill', Skill>
  & ValueAndSetter<'educatorLearningSkill', Skill>
  & ValueAndSetter<'educatorHasCulturalTraditionStoryteller', boolean>
  & ValueAndSetter<'educatorHasCultureTraditionBeaconOfLearning', boolean>;

export function EducatorSettings({
  educatorIntellectTrait,
  toggleEducatorIntellectTrait,
  educatorWisdomTrait,
  toggleEducatorWisdomTrait,
  childEducationFocusSkill,
  educatorTrainingSkill,
  setEducatorTrainingSkill,
  educatorLearningSkill,
  setEducatorLearningSkill,
  educatorHasCulturalTraditionStoryteller,
  setEducatorHasCulturalTraditionStoryteller,
  educatorHasCultureTraditionBeaconOfLearning,
  setEducatorHasCultureTraditionBeaconOfLearning
}: EducatorSettingsProps): React.ReactNode {
  return <div className="SettingsSection">
    <div className='SettingsSection-Header'>Educator</div>
    <TraitRadio options={[Trait.BadIntellect3, Trait.BadIntellect2, Trait.BadIntellect1, Trait.GoodIntellect1, Trait.GoodIntellect2, Trait.GoodIntellect3]} value={educatorIntellectTrait} toggle={toggleEducatorIntellectTrait}></TraitRadio>
    <TraitRadio options={[Trait.Dull, Trait.Shrewd]} value={educatorWisdomTrait} toggle={toggleEducatorWisdomTrait}></TraitRadio>
    <InputRangeSkill skill={childEducationFocusSkill} skillValue={educatorTrainingSkill} setSkillValue={setEducatorTrainingSkill}>Training skill</InputRangeSkill>
    <InputRangeSkill skill={Skill.Learning} skillValue={educatorLearningSkill} setSkillValue={setEducatorLearningSkill}>Learning skill</InputRangeSkill>
    <Checkbox value={educatorHasCulturalTraditionStoryteller} setter={setEducatorHasCulturalTraditionStoryteller}>
      Educator culture has the "Storytellers" tradition
      <CheckboxContentOutsideLabel>
        <Tooltip>
          <div>Does the educators culture have the "Storytellers" tradition?</div>
          <a href="https://ck3.paradoxwikis.com/Traditions#Storytellers" target="_blank">Wiki</a>
        </Tooltip>
      </CheckboxContentOutsideLabel>
    </Checkbox>
    <Checkbox value={educatorHasCultureTraditionBeaconOfLearning} setter={setEducatorHasCultureTraditionBeaconOfLearning}>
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
