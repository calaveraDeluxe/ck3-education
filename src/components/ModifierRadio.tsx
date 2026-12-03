import { Modifier, modifierToIcon, modifierToName } from "../lib/ck3Info";
import { IconRadio } from "./IconRadio";

type ModifierRadioParams = {
  options: Modifier[];
  value: Modifier | undefined;
  toggle: (skill: Modifier) => void;
};

export function ModifierRadio({ options, value, toggle }: ModifierRadioParams): React.ReactNode {
  return <IconRadio options={options} value={value} toggle={toggle} translations={modifierToName} icons={modifierToIcon}></IconRadio>;
}
