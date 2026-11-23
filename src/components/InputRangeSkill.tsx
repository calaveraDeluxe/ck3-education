import { Skill } from "../lib/ck3Info";
import InputRangeInt from "./InputRangeInt";
import { skillToIcon } from "../lib/ck3Info";
import { ReactNode } from "react";

type InputRangeSkillParams = {
  skillValue: number;
  setSkillValue: (v: number) => void;
  skill: Skill;
  children?: ReactNode;
};

export default function InputRangeSkill({ skill, skillValue, setSkillValue, children }: InputRangeSkillParams): React.ReactNode {
  return <InputRangeInt value={skillValue} onChange={setSkillValue} min={0} max={80}>
    <img className="Icon Icon--sm" src={skillToIcon.get(skill)}></img>{skillValue} {children}
  </InputRangeInt>;
}
