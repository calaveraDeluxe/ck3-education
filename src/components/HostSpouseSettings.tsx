import { Trait, Modifier, Skill } from "../lib/ck3Info";
import { Checkbox } from "./Checkbox";
import { ValueAndSetter, ValueAndToggle } from "./common-types";
import InputRangeInt from "./InputRangeInt";
import InputRangeSkill from "./InputRangeSkill";
import ModifierRadio from "./ModifierRadio";
import OpinionText from "./OpinionText";
import Tooltip from "./Tooltip";
import TraitRadio from "./TraitRadio";
import cl from "classnames";


type HostSpouseSettingsProps =
  & ValueAndSetter<"hostHasSpouse", boolean>
  & ValueAndSetter<"isChildOfSpouse", boolean>
  & ValueAndSetter<"isChildOfSpouse", boolean>
  & ValueAndSetter<"spouseOpinionOfChild", number>
  & ValueAndSetter<"spouseOpinionOfLiege", number>
  & ValueAndSetter<"spouseOpinionOfLiege", number>
  & ValueAndSetter<"playerCharacterIsParentOfChild", boolean>
  & ValueAndToggle<"spouseScholarTrait", Trait | undefined, Trait>
  & ValueAndToggle<"spouseLearningCharacterModifier", Modifier | undefined, Modifier>
  & ValueAndSetter<"spouseLearningSkill", number>
  & ValueAndSetter<"spouseIsPerformingPatronageTask", boolean>;

export function HostSpouseSettings({
  hostHasSpouse,
  setHostHasSpouse,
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
  return <div className={cl("SettingsSection", { "SettingsSection--open": hostHasSpouse })}>
    <div className='SettingsSection-Header'>
      <Checkbox value={hostHasSpouse} setter={setHostHasSpouse}>
        <span>Host Spouse</span>
      </Checkbox>
      <Tooltip>
        The Spouse of the host of the court the child is at
      </Tooltip>
    </div>
    {hostHasSpouse &&
      <div className="SettingsSection-Body">
        <Checkbox value={isChildOfSpouse} setter={setIsChildOfSpouse}>Spouse is parent of child</Checkbox>
        <Checkbox value={playerCharacterIsParentOfChild} setter={setPlayerCharacterIsParentOfChild}>Spouse's spouse is parent of child</Checkbox>
        <InputRangeInt value={spouseOpinionOfChild} setter={setSpouseOpinionOfChild} min={-100} max={100}><OpinionText value={spouseOpinionOfChild} /> Spouse opinion of child</InputRangeInt>
        <InputRangeInt value={spouseOpinionOfLiege} setter={setSpouseOpinionOfLiege} min={-100} max={100}><OpinionText value={spouseOpinionOfLiege} /> Spouse opinion of liege</InputRangeInt>
        Traits:
        <TraitRadio options={[Trait.Scholar]} value={spouseScholarTrait} toggle={toggleSpouseScholarTrait}></TraitRadio>
        Character Modifiers:
        <ModifierRadio options={[Modifier.Learning1, Modifier.Learning2]} value={spouseLearningCharacterModifier} toggle={toggleSpouseLearningCharacterModifier}></ModifierRadio>
        <InputRangeSkill skill={Skill.Learning} setSkillValue={setSpouseLearningSkill} skillValue={spouseLearningSkill}>Spouse learning skill</InputRangeSkill>
        <Checkbox value={spouseIsPerformingPatronageTask} setter={setSpouseIsPerformingPatronageTask}>Spouse is performing patronage task</Checkbox>
      </div>
    }
  </div>;
}
