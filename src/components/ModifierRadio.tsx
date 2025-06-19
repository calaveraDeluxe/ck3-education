import { Modifier, modifierToName, modifierToIcon } from '../lib/ck3Info';
import IconRadio from './IconRadio';

type ModifierRadioParams = {
  options: Modifier[];
  value: Modifier | undefined;
  toggle: (skill: Modifier) => void;
};

export default function ModifierRadio({ options, value, toggle }: ModifierRadioParams): React.ReactNode {
  return <IconRadio options={options} value={value} toggle={toggle} translations={modifierToName} icons={modifierToIcon}></IconRadio>;
}
