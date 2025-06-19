import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import BarChart from "./BarChart";

export default function EducationLevelBarChart({ probabilityMap }: { probabilityMap: ProbabilityMap }) {
  const styleFn = (level: number) => educationLevelColors.get(level) || {};
  const keyFn = (k: number) => k + 1;
  return <BarChart probabilityMap={probabilityMap} title="Education level probability" styleFn={styleFn} keyFn={keyFn}></BarChart>;
}
