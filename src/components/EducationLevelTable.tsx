import _ from "lodash";
import { traitIcons } from "../assets/icons";
import { Skill, skillToEducationTraitIcon } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { educationLevelColors } from "../lib/util";


type EducationLevelTableProps = {
  probabilityMap: ProbabilityMap;
  childEducationFocusSkill: Skill;
};

export function EducationLevelTable({ probabilityMap, childEducationFocusSkill }: EducationLevelTableProps): React.ReactNode {
  const styleFn = (level: number): Record<string, string> => ({ "--EducationLevel-color": educationLevelColors.get(level) || "#ff00ff" });
  const entries = _.sortBy(Array.from(probabilityMap.entries()), ([k, _v]) => k);
  return <table className='EducationLevelTable'>
    <tbody>
      {entries.map(([k, v], i) => {
        const style = { ...styleFn(k) } as React.CSSProperties;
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
