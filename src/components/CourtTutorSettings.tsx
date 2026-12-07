import { useAtom, useAtomValue } from "jotai";
import { createBlock } from "../lib/block";
import { Trait } from "../lib/ck3Info";
import { useToggleAtom } from "../lib/useToggleState";
import { $courtTutorAptitude, $courtTutorConfucianEducationTrait, $courtTutorResult, $hasCourtTutor } from "../store/store";
import { AptitudeRadioSelect } from "./AptitudeRadioSelect";
import { BarChartVertical } from "./BarChartVertical";
import { Checkbox } from "./Checkbox";
import { Tooltip } from "./Tooltip";
import { TraitRadio } from "./TraitRadio";


const $SettingsSection = createBlock("SettingsSection");

export function CourtTutorSettings(): React.ReactNode {
  const [hasCourtTutor, setHasCourtTutor] = useAtom($hasCourtTutor);
  const [courtTutorAptitude, setCourtTutorAptitude] = useAtom($courtTutorAptitude);
  const [courtTutorConfucianEducationTrait, toggleCourtTutorConfucianEducationTrait] = useToggleAtom($courtTutorConfucianEducationTrait);
  const courtTutorResult = useAtomValue($courtTutorResult);

  return <div className={$SettingsSection({ open: hasCourtTutor })}>
    <div className={$SettingsSection.Header()}>
      <Checkbox value={hasCourtTutor} onChange={setHasCourtTutor}>
        <span>Court Tutor / Guru</span>
      </Checkbox>
      <Tooltip>
        <div>If the court the child is at does not employ a court tutor, the game picks the employed guru instead.</div>
        <div><em>(Court Tutor requires the "Royal Court" DLC)</em></div>
        <div><em>(Guru requires the "All under Heaven" DLC)</em></div>
        <a href="https://ck3.paradoxwikis.com/Court#Tutor" target="_blank">Wiki</a>
      </Tooltip>
    </div>

    {hasCourtTutor &&
      <div className={$SettingsSection.Body()}>
        <AptitudeRadioSelect name="courtTutorAptitude" aptitude={courtTutorAptitude} onChange={setCourtTutorAptitude}>
          <Tooltip iconName="Warning">
            If no court tutor is employed and the Guru is picked instead, the game still considers the aptitude as a Court Tutor, not as Guru.
          </Tooltip>
        </AptitudeRadioSelect>
        Traits:
        <TraitRadio options={[Trait.ConfucianEducation]} value={courtTutorConfucianEducationTrait} toggle={toggleCourtTutorConfucianEducationTrait}></TraitRadio>
        <hr />
        <BarChartVertical entriesOrProbabilityMap={courtTutorResult} type="value-gradient" title="Court Tutor point distribution" />
      </div>
    }
  </div>;
}
