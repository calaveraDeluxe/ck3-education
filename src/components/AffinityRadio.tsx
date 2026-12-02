import { Affinity } from "../lib/ck3Info";
import { Tooltip } from "./Tooltip";

type AffinityRadioProps = {
  childAffinity: Affinity;
  setChildAffinity: (affinity: Affinity) => void;
};

export function AffinityRadio({ childAffinity, setChildAffinity }: AffinityRadioProps): React.ReactNode {
  return <div className='Radio'>
    Affinity:
    <label className='Radio-Label'><input className='Radio-Input' name="childAffinity" type="radio" value={Affinity.Negative} checked={childAffinity === Affinity.Negative} onChange={() => setChildAffinity(Affinity.Negative)} /> Negative</label>
    <label className='Radio-Label'><input className='Radio-Input' name="childAffinity" type="radio" value={Affinity.Neutral} checked={childAffinity === Affinity.Neutral} onChange={() => setChildAffinity(Affinity.Neutral)} /> Neutral</label>
    <label className='Radio-Label'><input className='Radio-Input' name="childAffinity" type="radio" value={Affinity.Positive} checked={childAffinity === Affinity.Positive} onChange={() => setChildAffinity(Affinity.Positive)} /> Positive</label>
    <Tooltip>
      Whether or not the child has an affinity for the choosen Education Focus
    </Tooltip>
  </div>;
}
