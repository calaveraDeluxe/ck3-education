import { memo } from 'react';
import { Skill, skilltoName, skillToIcon } from '../lib/ck3Info';
import IconRadio from './IconRadio';

type SkillRadioParams = {
  options: Skill[];
  value: Skill | undefined;
  toggle: (skill: Skill) => void;
};

function SkillRadio({ options, value, toggle }: SkillRadioParams): React.ReactNode {
  return <IconRadio options={options} value={value} toggle={toggle} translations={skilltoName} icons={skillToIcon}></IconRadio>;
};

export default memo(SkillRadio);
