import { quantize } from "../education/education";
import { ProbabilityMap } from "../lib/probability";
import SegmentChart from "./SegmentChart";
import { educationLevelColors } from "../lib/ck3Info";
import { type StyleFn, KeyFn } from "./common-types";

type EducationLevelSegmentChartParams = {
  probabilityMap: ProbabilityMap;
  keyFn?: KeyFn;
};

export default function EducationLevelSegmentChart({ probabilityMap }: EducationLevelSegmentChartParams): React.ReactNode {
  const styleFn: StyleFn = (level: number) => educationLevelColors.get(level) || {};
  const keyFn = (k: number): number => k + 1;
  return <SegmentChart probabilityMap={quantize(probabilityMap)} styleFn={styleFn} keyFn={keyFn}></SegmentChart>;
}
