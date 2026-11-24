import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { educationPointsToLevel } from "../education/education";
import { BarChartEnty, BarVerticalChart } from "./BarChartVertical";
import { useMemo } from "react";
import _ from "lodash";


function probabilityMapToEntries(probabilityMap: ProbabilityMap): BarChartEnty[] {
  const sortedEntries = _.sortBy([...probabilityMap.entries()], ([k]) => k);

  return sortedEntries.map(([level, probability]) => {
    return [String(level + 1), probability, educationLevelColors.get(educationPointsToLevel(level).level) || {}];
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
