import { quantize } from "../education/education";
import { ProbabilityMap } from "../lib/probability";
import SegmentChart from "./SegmentChart";
import { educationLevelColors } from "../lib/ck3Info";

export default function EducationLevelSegmentChart({ probabilityMap }: { probabilityMap: ProbabilityMap, keyFn?: (k: number) => number }) {
  const styleFn = (level: number, _percentage: number) => educationLevelColors.get(level) || {};
  const keyFn = (k: number) => k + 1;
  return <SegmentChart probabilityMap={quantize(probabilityMap)} styleFn={styleFn} keyFn={keyFn}></SegmentChart>
}
