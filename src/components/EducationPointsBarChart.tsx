import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { educationPointsToLevel } from "../education/education";
import BarChart from "./BarChart";

export default function EducationPointsBarChart({ probabilityMap }: { probabilityMap: ProbabilityMap }) {
  const styleFn = (points: number) => educationLevelColors.get(educationPointsToLevel(points).level) || {};
  return <BarChart probabilityMap={probabilityMap} title="Education points at 16th birthday" styleFn={styleFn}></BarChart>;
}
