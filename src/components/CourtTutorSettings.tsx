import { Aptitude } from '../lib/ck3Info';
import { ValueAndSetter } from './common-types';
import Tooltip from './Tooltip';

type CourtTutorSettingsProps = ValueAndSetter<'courtTutorAptitude', Aptitude>;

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
