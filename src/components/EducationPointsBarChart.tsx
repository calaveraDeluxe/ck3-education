import _ from "lodash";
import { useMemo } from "react";
import { educationPointsToLevel } from "../education/education";
import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { BarChartEnty, BarVerticalChart } from "./BarChartVertical";


function probabilityMapToEntries(probabilityMap: ProbabilityMap): BarChartEnty[] {
  const maxPoints = _.max([...probabilityMap.keys()].map(points => points)) || 0;

  const entries: [number, number][] = [];
  for (let points = 0; points <= maxPoints; points++) {
    const probability = probabilityMap.get(points) || 0;

    entries.push([points, probability]);
  }

  return entries.map(([points, probability]) => {
    return [String(points), probability, educationLevelColors.get(educationPointsToLevel(points).level) || {}];
  });
}

type EducationPointsBarChartProps = {
  probabilityMap: ProbabilityMap;
  title: string;
};

export default function EducationPointsBarChart({ probabilityMap, title }: EducationPointsBarChartProps): React.ReactNode {
  const entries: BarChartEnty[] = useMemo(() => probabilityMapToEntries(probabilityMap), [probabilityMap]);

  return <BarVerticalChart entries={entries} title={title}></BarVerticalChart>;
}
