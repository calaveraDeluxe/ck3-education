import { Trait, Skill } from '../lib/ck3Info';
import { Checkbox, CheckboxContentOutsideLabel } from './Checkbox';
import { ValueAndToggle, ValueAndSetter } from './common-types';
import Icon from './Icon';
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
  & ValueAndSetter<'educatorHasCultureTraditionBeaconOfLearning', boolean>
  & ValueAndSetter<'educatorHasCulturalTraditionNobleAdoption', boolean>
  & ValueAndSetter<'educatorHasCulturalTraditionDynasticPragmatism', boolean>
  & ValueAndSetter<'educatorHasCulturalTraditionNorthernStories', boolean>;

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
  educatorHasCulturalTraditionNobleAdoption,
  setEducatorHasCulturalTraditionNobleAdoption,
  educatorHasCulturalTraditionDynasticPragmatism,
  setEducatorHasCulturalTraditionDynasticPragmatism,
  educatorHasCulturalTraditionNorthernStories,
  setEducatorHasCulturalTraditionNorthernStories,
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
      Educator culture has the "Storytellers" tradition <Icon icon='Tradition_Social_Storytellers' size='lg' type='tradition' />
      <CheckboxContentOutsideLabel>
        <Tooltip>
          <div>Does the educators culture have the "Storytellers" tradition?</div>
          <a href="https://ck3.paradoxwikis.com/Traditions#Storytellers" target="_blank">Wiki</a>
        </Tooltip>
      </CheckboxContentOutsideLabel>
    </Checkbox>

    <Checkbox value={educatorHasCulturalTraditionNobleAdoption} setter={setEducatorHasCulturalTraditionNobleAdoption}>
      Educator culture has the "Noble Adoption" tradition <Icon icon='Tradition_Social_Noble_Adoption' size='lg' type='tradition' />
      <CheckboxContentOutsideLabel>
        <Tooltip>
          <div>Does the educators culture have the "Noble Adoption" tradition?</div>
          <a href="https://ck3.paradoxwikis.com/Traditions#Noble_Adoption" target="_blank">Wiki</a>
        </Tooltip>
      </CheckboxContentOutsideLabel>
    </Checkbox>

    <Checkbox value={educatorHasCulturalTraditionDynasticPragmatism} setter={setEducatorHasCulturalTraditionDynasticPragmatism}>
      Educator culture has the "Dynastic Pragmatism" tradition
      <CheckboxContentOutsideLabel>
        <Tooltip>
          <div>Does the educators culture have the "Dynastic Pragmatism" tradition?</div>
          <a href="https://ck3.paradoxwikis.com/Traditions#Dynastic_Pragmatism" target="_blank">Wiki</a>
        </Tooltip>
      </CheckboxContentOutsideLabel>
    </Checkbox>

    <Checkbox value={educatorHasCulturalTraditionNorthernStories} setter={setEducatorHasCulturalTraditionNorthernStories}>
      Educator culture has the "Northern Stories" tradition <Icon icon='Tradition_Social_Northern_Stories' size='lg' type='tradition' />
      <CheckboxContentOutsideLabel>
        <Tooltip>
          <div>Does the educators culture have the "Northern Stories" tradition?</div>
          <a href="https://ck3.paradoxwikis.com/Traditions#Northern_Stories" target="_blank">Wiki</a>
        </Tooltip>
      </CheckboxContentOutsideLabel>
    </Checkbox>

    <Checkbox value={educatorHasCultureTraditionBeaconOfLearning} setter={setEducatorHasCultureTraditionBeaconOfLearning}>
      Guardian culture has the "Beacon of Learning" tradition <Icon icon='Tradition_Social_Beacon_of_Learning' size='lg' type='tradition' />
      <CheckboxContentOutsideLabel>
        <Tooltip>
          <div>Does the guardians culture have the "Beacon of Learning" tradition?</div>
          <a href="https://ck3.paradoxwikis.com/Traditions#Beacon_of_Learning" target="_blank">Wiki</a>
        </Tooltip>
      </CheckboxContentOutsideLabel>
    </Checkbox>
  </div>;
}
