import cl from "classnames";
import _ from "lodash";
import { ProbabilityMap } from "../lib/probability";
import { ChartEntry, ChartEntryType, prepareEntries } from "../lib/util";


export type SegmentChartEntry = [label: string, value: number, style?: Record<string, string>];

type SegmentChartParams = {
  entriesOrProbabilityMap: ChartEntry[] | ProbabilityMap;
  type: ChartEntryType;
};
export function SegmentChart({ entriesOrProbabilityMap, type }: SegmentChartParams): React.ReactNode {
  const entries = prepareEntries(entriesOrProbabilityMap, type);

  return <div className={cl("SegmentChart", { [`SegmentChart--type-${type}`]: true })}>
    <div className="SegmentChart-Segments">
      {entries.map(([label, value, _percentOfMax, style], i) => {
        const divStyle = { ...{ "--SegmentChart-width": `${value * 100}%` }, ...(style ?? {}) } as React.CSSProperties;
        const key = `${label}-${i}`;
        return <div
          className='SegmentChart-Segment'
          style={divStyle}
          key={key}
          title={`${label} - ${(_.round(value * 100, 2))}%`}
        >
        </div>;
      })}
    </div>
  </div>;
}
