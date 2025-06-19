import { Trait, traitToIcon, traitToName } from '../lib/ck3Info';
import IconRadio from './IconRadio';

type TraitRadioParams = {
  options: Trait[];
  value: Trait | undefined;
  toggle: (trait: Trait) => void;
};

export default function TraitRadio({ options, value, toggle }: TraitRadioParams): React.ReactNode {
  return <IconRadio options={options} value={value} toggle={toggle} translations={traitToName} icons={traitToIcon}></IconRadio>;
}
