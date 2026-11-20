import { useMemo } from "react";
import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { BarVerticalChart, BarChartEnty } from "./BarChartVertical";
import _ from "lodash";


function probabilityMapToEntries(probabilityMap: ProbabilityMap): BarChartEnty[] {
  const sortedEntries = _.sortBy([...probabilityMap.entries()], ([k]) => k);

  return sortedEntries.map(([level, probability]) => {
    return [String(level + 1), probability, educationLevelColors.get(level) || {}];
  });
}

export default function EducationLevelBarChart({ probabilityMap }: { probabilityMap: ProbabilityMap; }): React.ReactNode {
  const entries: BarChartEnty[] = useMemo(() => probabilityMapToEntries(probabilityMap), [probabilityMap]);

  return <BarVerticalChart entries={entries} title="Education level probability"></BarVerticalChart>;
}
