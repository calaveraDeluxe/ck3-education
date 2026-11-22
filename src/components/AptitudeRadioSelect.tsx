import { Aptitude } from "../lib/ck3Info";


type AptitudeRadioSelectProps = React.PropsWithChildren<{
  name: string;
  aptitude: Aptitude;
  onChange: (aptitude: Aptitude) => void;
}>;
export function AptitudeRadioSelect({ name, aptitude, onChange, children }: AptitudeRadioSelectProps): React.ReactElement {

  return <div className='Radio'>
    Aptitude:
    <label className="Radio-Label"><input className='Radio-Input' name={name} type="radio" value={Aptitude.Terrible} checked={aptitude === Aptitude.Terrible} onChange={() => onChange(Aptitude.Terrible)} /> Terrible</label>
    <label className="Radio-Label"><input className='Radio-Input' name={name} type="radio" value={Aptitude.Poor} checked={aptitude === Aptitude.Poor} onChange={() => onChange(Aptitude.Poor)} /> Poor</label>
    <label className="Radio-Label"><input className='Radio-Input' name={name} type="radio" value={Aptitude.Average} checked={aptitude === Aptitude.Average} onChange={() => onChange(Aptitude.Average)} /> Average</label>
    <label className="Radio-Label"><input className='Radio-Input' name={name} type="radio" value={Aptitude.Good} checked={aptitude === Aptitude.Good} onChange={() => onChange(Aptitude.Good)} /> Good</label>
    <label className="Radio-Label"><input className='Radio-Input' name={name} type="radio" value={Aptitude.Excellent} checked={aptitude === Aptitude.Excellent} onChange={() => onChange(Aptitude.Excellent)} /> Excellent</label>
    {children}
  </div>;
}
