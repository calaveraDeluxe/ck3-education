import { educationLevelColors } from '../lib/ck3Info';
import { ProbabilityMap } from '../lib/probability';
import { educationPointsToLevel } from '../education/education';
import BarVerticalChart from './BarChartVertical';
import { type StyleFn } from './common-types';
import { useCallback } from 'react';

export default function EducationPointsBarChart({ probabilityMap }: { probabilityMap: ProbabilityMap; }): React.ReactNode {
  const styleFn: StyleFn = useCallback((points: number) => educationLevelColors.get(educationPointsToLevel(points).level) || {}, []);
  return <BarVerticalChart probabilityMap={probabilityMap} title="Education points at 16th birthday" styleFn={styleFn}></BarVerticalChart>;
}
