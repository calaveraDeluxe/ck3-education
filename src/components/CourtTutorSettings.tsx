import { Aptitude } from "../lib/ck3Info";
import { AptitudeRadioSelect } from "./AptitudeRadioSelect";
import { ValueAndSetter } from "./common-types";
import Tooltip from "./Tooltip";

type CourtTutorSettingsProps = ValueAndSetter<"courtTutorAptitude", Aptitude>;

export function CourtTutorSettings({
  courtTutorAptitude,
  setCourtTutorAptitude
}: CourtTutorSettingsProps): React.ReactNode {
  return <div className="SettingsSection">
    <div className='SettingsSection-Header'>
      <span>Court Tutor</span>
      <Tooltip>
        <div>Does the court the child is at have a tutor?</div>
        <div><em>(Requires the "Royal Court" DLC)</em></div>
        <a href="https://ck3.paradoxwikis.com/Court#Tutor" target="_blank">Wiki</a>
      </Tooltip>
    </div>
    <AptitudeRadioSelect name="courtTutorAptitude" aptitude={courtTutorAptitude} onChange={setCourtTutorAptitude}>
      <Tooltip>
        ????
      </Tooltip>
    </AptitudeRadioSelect>
  </div>;
}
