import { Aptitude } from "../lib/ck3Info";
import { AptitudeRadioSelect } from "./AptitudeRadioSelect";
import { Checkbox } from "./Checkbox";
import { ValueAndSetter } from "./common-types";
import Tooltip from "./Tooltip";
import cl from "classnames";

type CourtTutorSettingsProps =
  ValueAndSetter<"courtTutorAptitude", Aptitude>
  & ValueAndSetter<"hasCourtTutor", boolean>;

export function CourtTutorSettings({
  hasCourtTutor,
  setHasCourtTutor,
  courtTutorAptitude,
  setCourtTutorAptitude,
}: CourtTutorSettingsProps): React.ReactNode {
  return <div className={cl("SettingsSection", { "SettingsSection--open": hasCourtTutor })}>
    <div className='SettingsSection-Header'>
      <Checkbox value={hasCourtTutor} setter={setHasCourtTutor}>
        <span>Court Tutor</span>
      </Checkbox>
      <Tooltip>
        <div>Does the court the child is at have a tutor?</div>
        <div><em>(Requires the "Royal Court" DLC)</em></div>
        <a href="https://ck3.paradoxwikis.com/Court#Tutor" target="_blank">Wiki</a>
      </Tooltip>
    </div>

    {hasCourtTutor &&
      <div className="SettingsSection-Body">
        <AptitudeRadioSelect name="courtTutorAptitude" aptitude={courtTutorAptitude} onChange={setCourtTutorAptitude}>
          <Tooltip>
            ????
          </Tooltip>
        </AptitudeRadioSelect>
      </div>
    }
  </div>;
}
