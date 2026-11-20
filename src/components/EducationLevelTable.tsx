import { ProbabilityMap } from "../lib/probability";
import { educationLevelColors, Skill, skillToEducationTraitIcon } from "../lib/ck3Info";
import { type StyleFn } from "./common-types";
import _ from "lodash";
import { traitIcons } from "../assets/icons";

type EducationLevelTableProps = {
  probabilityMap: ProbabilityMap;
  childEducationFocusSkill: Skill;
};

export default function EducationLevelTable({ probabilityMap, childEducationFocusSkill }: EducationLevelTableProps): React.ReactNode {
  const styleFn: StyleFn = (level: number) => educationLevelColors.get(level) || {};
  const entries = _.sortBy(Array.from(probabilityMap.entries()), ([k, _v]) => k);
  return <table className='EducationLevelTable'>
    <tbody>
      {entries.map(([k, v], i) => {
        const style = { ...styleFn(k, v) } as React.CSSProperties;
        const key = `${k}-${i}`;
        return <tr key={key} style={style} className='EducationLevelTable-Row'>
          <td>
            <img className="Icon" src={traitIcons[skillToEducationTraitIcon(childEducationFocusSkill, k + 1)]} ></img>
          </td>
          <td className='EducationLevelTable-LevelName'>Level {k + 1}</td>
          <td className='EducationLevelTable-LevelValue'>{(_.round(v * 100, 2))}%</td>
        </tr>;
      })}
    </tbody>
  </table>;
}
