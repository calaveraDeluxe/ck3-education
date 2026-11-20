import { Trait, Modifier, Skill } from '../lib/ck3Info';
import { Checkbox } from './Checkbox';
import { ValueAndSetter, ValueAndToggle } from './common-types';
import InputRangeInt from './InputRangeInt';
import InputRangeSkill from './InputRangeSkill';
import ModifierRadio from './ModifierRadio';
import OpinionText from './OpinionText';
import Tooltip from './Tooltip';
import TraitRadio from './TraitRadio';

type HostSpouseSettingsProps =
  ValueAndSetter<'isChildOfSpouse', boolean> &
  ValueAndSetter<'spouseOpinionOfChild', number> &
  ValueAndSetter<'spouseOpinionOfLiege', number> &
  ValueAndSetter<'spouseOpinionOfLiege', number> &
  ValueAndSetter<'playerCharacterIsParentOfChild', boolean> &
  ValueAndToggle<'spouseScholarTrait', Trait | undefined, Trait> &
  ValueAndToggle<'spouseLearningCharacterModifier', Modifier | undefined, Modifier> &
  ValueAndSetter<'spouseLearningSkill', number> &
  ValueAndSetter<'spouseIsPerformingPatronageTask', boolean>;

export function HostSpouseSettings({
  isChildOfSpouse,
  setIsChildOfSpouse,
  spouseOpinionOfChild,
  setSpouseOpinionOfChild,
  spouseOpinionOfLiege,
  setSpouseOpinionOfLiege,
  playerCharacterIsParentOfChild,
  setPlayerCharacterIsParentOfChild,
  spouseScholarTrait,
  toggleSpouseScholarTrait,
  spouseLearningCharacterModifier,
  toggleSpouseLearningCharacterModifier,
  spouseLearningSkill,
  setSpouseLearningSkill,
  spouseIsPerformingPatronageTask,
  setSpouseIsPerformingPatronageTask
}: HostSpouseSettingsProps): React.ReactNode {
  return <div className="SettingsSection">
    <div className='SettingsSection-Header'>
      <span>Host Spouse</span>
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
    <ModifierRadio options={[Modifier.Learning1, Modifier.Learning2]} value={spouseLearningCharacterModifier} toggle={toggleSpouseLearningCharacterModifier}></ModifierRadio>
    <InputRangeSkill skill={Skill.Learning} setSkillValue={setSpouseLearningSkill} skillValue={spouseLearningSkill}>Spouse learning skill</InputRangeSkill>
    <Checkbox value={spouseIsPerformingPatronageTask} setter={setSpouseIsPerformingPatronageTask}>Spouse is performing patronage task</Checkbox>
  </div>;
}
