import { useAtom, useAtomValue } from "jotai";
import { createBlock } from "../lib/block";
import { Modifier, Skill, Trait } from "../lib/ck3Info";
import { useToggleAtom } from "../lib/useToggleState";
import { $hostHasSpouse, $hostSpouseEruditeTrait, $hostSpouseIsParentOfChild, $hostSpouseIsPerformingPatronageTask, $hostSpouseLearningSkillValue, $hostSpouseModifierLearning, $hostSpouseOpinionOfChild, $hostSpouseOpinionOfLiege, $hostSpousesSpouseIsParentOfChild, $spousePatrongeResult } from "../store/store";
import { BarChartVertical } from "./BarChartVertical";
import { Checkbox } from "./Checkbox";
import { InputRangeInt } from "./InputRangeInt";
import { InputRangeSkill } from "./InputRangeSkill";
import { ModifierRadio } from "./ModifierRadio";
import { OpinionText } from "./OpinionText";
import { Tooltip } from "./Tooltip";
import { TraitRadio } from "./TraitRadio";


const $SettingsSection = createBlock("SettingsSection");

export function HostSpouseSettings(): React.ReactNode {
  const [hostHasSpouse, setHostHasSpouse] = useAtom($hostHasSpouse);
  const [hostSpouseIsParentOfChild, setHostSpouseIsParentOfChild] = useAtom($hostSpouseIsParentOfChild);
  const [hostSpousesSpouseIsParentOfChild, setHostSpousesSpouseIsParentOfChild] = useAtom($hostSpousesSpouseIsParentOfChild);
  const [hostSpouseOpinionOfChild, setHostSpouseOpinionOfChild] = useAtom($hostSpouseOpinionOfChild);
  const [hostSpouseOpinionOfLiege, setHostSpouseOpinionOfLiege] = useAtom($hostSpouseOpinionOfLiege);
  const [hostSpouseEruditeTrait, toggleHostSpouseEruditeTrait] = useToggleAtom($hostSpouseEruditeTrait);
  const [hostSpouseLearningCharacterModifier, toggleHostSpouseLearningCharacterModifier] = useToggleAtom($hostSpouseModifierLearning);
  const [hostSpouseLearningSkillValue, setHostSpouseLearningSkillValue] = useAtom($hostSpouseLearningSkillValue);
  const [hostSpouseIsPerformingPatronageTask, setHostSpouseIsPerformingPatronageTask] = useAtom($hostSpouseIsPerformingPatronageTask);
  const spousePatrongeResult = useAtomValue($spousePatrongeResult);

  return <div className={$SettingsSection({ open: hostHasSpouse })}>
    <div className={$SettingsSection.Header()}>
      <Checkbox value={hostHasSpouse} onChange={setHostHasSpouse}>
        <span>Host Spouse</span>
      </Checkbox>
      <Tooltip>
        The Spouse of the host of the court the child is at
      </Tooltip>
    </div>
    {hostHasSpouse &&
      <div className={$SettingsSection.Body()}>
        <Checkbox value={hostSpouseIsParentOfChild} onChange={setHostSpouseIsParentOfChild}>Spouse is parent of child</Checkbox>
        <Checkbox value={hostSpousesSpouseIsParentOfChild} onChange={setHostSpousesSpouseIsParentOfChild}>Spouse's spouse is parent of child</Checkbox>
        <InputRangeInt value={hostSpouseOpinionOfChild} onChange={setHostSpouseOpinionOfChild} min={-100} max={100}><OpinionText value={hostSpouseOpinionOfChild} /> Spouse opinion of child</InputRangeInt>
        <InputRangeInt value={hostSpouseOpinionOfLiege} onChange={setHostSpouseOpinionOfLiege} min={-100} max={100}><OpinionText value={hostSpouseOpinionOfLiege} /> Spouse opinion of liege</InputRangeInt>
        Traits:
        <TraitRadio options={[Trait.Erudite]} value={hostSpouseEruditeTrait} toggle={toggleHostSpouseEruditeTrait}></TraitRadio>
        Character Modifiers:
        <ModifierRadio options={[Modifier.Learning1, Modifier.Learning2]} value={hostSpouseLearningCharacterModifier} toggle={toggleHostSpouseLearningCharacterModifier}></ModifierRadio>
        <InputRangeSkill skill={Skill.Learning} setSkillValue={setHostSpouseLearningSkillValue} skillValue={hostSpouseLearningSkillValue}>Spouse learning skill</InputRangeSkill>
        <Checkbox value={hostSpouseIsPerformingPatronageTask} onChange={setHostSpouseIsPerformingPatronageTask}>Spouse is performing patronage task</Checkbox>
        <hr />
        <BarChartVertical entriesOrProbabilityMap={spousePatrongeResult} type="value-gradient" title="Spouse Patronge point distribution" />
      </div>
    }
  </div>;
}
