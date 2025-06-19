import { quantize } from "../education/education";
import { ProbabilityMap } from "../lib/probability";
import SegmentChart from "./SegmentChart";
import { educationLevelColors } from "../lib/ck3Info";
import { type StyleFn } from "./common-types";

export default function EducationLevelSegmentChart({ probabilityMap }: { probabilityMap: ProbabilityMap, keyFn?: (k: number) => number; }): React.ReactNode {
  const styleFn: StyleFn = (level: number) => educationLevelColors.get(level) || {};
  const keyFn = (k: number): number => k + 1;
  return <SegmentChart probabilityMap={quantize(probabilityMap)} styleFn={styleFn} keyFn={keyFn}></SegmentChart>;
}
