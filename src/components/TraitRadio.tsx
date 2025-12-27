import { memo } from 'react';
import { Trait, traitToIcon, traitToName } from '../lib/ck3Info';
import IconRadio from './IconRadio';

type TraitRadioParams = {
  options: Trait[];
  value: Trait | undefined;
  toggle: (trait: Trait) => void;
};

const TraitRadio = memo(function ({ options, value, toggle }: TraitRadioParams): React.ReactNode {
  return <IconRadio options={options} value={value} toggle={toggle} translations={traitToName} icons={traitToIcon}></IconRadio>;
});

export default TraitRadio;
