import _ from "lodash";
import { educationLevelColors } from "../lib/ck3Info";
import { ProbabilityMap } from "../lib/probability";
import { SegmentChart, SegmentChartEntry } from "./SegmentChart";


function probabilityMapToEntries(probabilityMap: ProbabilityMap): SegmentChartEntry[] {
  return _.orderBy([...probabilityMap.entries()], ([points]) => points).map(([points, probability]) => {
    return [`${points}`, probability, educationLevelColors.get(points)];
  });
}

type ProbabilityMapSegmentChartProps = { probabilityMap: ProbabilityMap; };
export function ProbabilityMapSegmentChart({ probabilityMap }: ProbabilityMapSegmentChartProps): React.ReactNode {
  const entries = probabilityMapToEntries(probabilityMap);

  return <SegmentChart entries={entries} />;
}
