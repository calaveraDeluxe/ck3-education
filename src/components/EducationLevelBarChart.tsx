import { educationLevelColors } from '../lib/ck3Info';
import { ProbabilityMap } from '../lib/probability';
import BarVerticalChart from './BarChartVertical';
import { type StyleFn } from './common-types';

export default function EducationLevelBarChart({ probabilityMap }: { probabilityMap: ProbabilityMap; }): React.ReactNode {
  const styleFn: StyleFn = (level: number) => educationLevelColors.get(level) || {};
  const keyFn = (k: number): number => k + 1;
  return <BarVerticalChart probabilityMap={probabilityMap} title="Education level probability" styleFn={styleFn} keyFn={keyFn}></BarVerticalChart>;
}
