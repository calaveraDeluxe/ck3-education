import { Trait, traitToIcon, traitToName } from "../lib/ck3Info";
import { IconRadio } from "./IconRadio";

type TraitRadioParams<T extends Trait> = {
  options: T[];
  value: T | undefined;
  toggle: (trait: T) => void;
};

export function TraitRadio<T extends Trait>({ options, value, toggle }: TraitRadioParams<T>): React.ReactNode {
  return <IconRadio options={options} value={value} toggle={toggle} translations={traitToName} icons={traitToIcon}></IconRadio>;
}
