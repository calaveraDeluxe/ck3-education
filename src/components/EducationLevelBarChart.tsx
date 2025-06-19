import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import BarChart from "./BarChart";
import { type StyleFn } from "./common-types";

export default function EducationLevelBarChart({ probabilityMap }: { probabilityMap: ProbabilityMap; }): React.ReactNode {
  const styleFn: StyleFn = (level: number) => educationLevelColors.get(level) || {};
  const keyFn = (k: number): number => k + 1;
  return <BarChart probabilityMap={probabilityMap} title="Education level probability" styleFn={styleFn} keyFn={keyFn}></BarChart>;
}
