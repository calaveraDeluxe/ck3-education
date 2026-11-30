import _ from "lodash";
import { useMemo } from "react";
import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { SegmentChart, SegmentChartEntry } from "./SegmentChart";


function probabilityMapToEntries(probabilityMap: ProbabilityMap): SegmentChartEntry[] {
  return _.orderBy([...probabilityMap.entries()], ([level]) => level).map(([level, probability]) => {
    return [String(level + 1), probability, educationLevelColors.get(level)];
  });
}

type EducationLevelSegmentChartParams = {
  probabilityMap: ProbabilityMap;
};

export default function EducationLevelSegmentChart({ probabilityMap }: EducationLevelSegmentChartParams): React.ReactNode {
  const entries = useMemo(() => probabilityMapToEntries(probabilityMap), [probabilityMap]);

  return <SegmentChart entries={entries}></SegmentChart>;
}
