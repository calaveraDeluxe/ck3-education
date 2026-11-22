import { Aptitude, Trait } from "../lib/ck3Info";
import { AptitudeRadioSelect } from "./AptitudeRadioSelect";
import { Checkbox } from "./Checkbox";
import { ValueAndSetter, ValueAndToggle } from "./common-types";
import Tooltip from "./Tooltip";
import cl from "classnames";
import TraitRadio from "./TraitRadio";


type CourtTutorSettingsProps =
  ValueAndSetter<"hasCourtTutor", boolean>
  & ValueAndSetter<"courtTutorAptitude", Aptitude>
  & ValueAndToggle<"courtTutorConfucianEducationTrait", Trait | undefined, Trait>;

export function CourtTutorSettings({
  hasCourtTutor,
  setHasCourtTutor,
  courtTutorAptitude,
  setCourtTutorAptitude,
  courtTutorConfucianEducationTrait,
  toggleCourtTutorConfucianEducationTrait,
}: CourtTutorSettingsProps): React.ReactNode {
  return <div className={cl("SettingsSection", { "SettingsSection--open": hasCourtTutor })}>
    <div className='SettingsSection-Header'>
      <Checkbox value={hasCourtTutor} setter={setHasCourtTutor}>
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
      <div className="SettingsSection-Body">
        <AptitudeRadioSelect name="courtTutorAptitude" aptitude={courtTutorAptitude} onChange={setCourtTutorAptitude}>
          <Tooltip iconName="Warning">
            Even when no court tutor is employed and the Guru is picked instead, the game still considers the aptitude as a Court Tutor, not as Guru.
          </Tooltip>
        </AptitudeRadioSelect>
        Traits:
        <TraitRadio options={[Trait.ConfucianEducation]} value={courtTutorConfucianEducationTrait} toggle={toggleCourtTutorConfucianEducationTrait}></TraitRadio>
      </div>
    }
  </div>;
}
