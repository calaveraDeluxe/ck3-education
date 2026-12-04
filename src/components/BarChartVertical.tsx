import cl from "classnames";
import _ from "lodash";
import { ProbabilityMap } from "../lib/probability";
import { ChartEntry, ChartEntryType, prepareEntries } from "../lib/util";


function roundedValue(value: number): number {
  return _.round(value * 100, 2);
}

type BarChartVerticalParams = {
  entriesOrProbabilityMap: ChartEntry[] | ProbabilityMap;
  title: string;
  type: ChartEntryType;
};

export function BarChartVertical({ entriesOrProbabilityMap, title, type }: BarChartVerticalParams): React.ReactNode {
  const entries = prepareEntries(entriesOrProbabilityMap, type);
  return <div className={cl("BarChartVertical", { [`BarChartVertical--type-${type}`]: true })}>
    <div className="BarChartVertical-Title">{title}</div>
    <div className="BarChartVertical-Bars">
      {entries.map(([label, value, percentOfMax, style], i) => {
        const divStyle = { ...{ "--BarChartVertical-height": percentOfMax }, ...(style ?? {}) } as React.CSSProperties;
        const key = `${label}-${i}`;
        return <div className='BarChartVertical-Bar' style={divStyle} key={key} title={`${label} - ${roundedValue(value)}%`}></div>;
      })}
    </div>
    <div className="BarChartVertical-Legends">
      {entries.map(([label, value], i) => {
        const key = `${label}-${value}-${i}`;
        return <div className='BarChartVertical-Legend' key={key} title={`${label} - ${roundedValue(value)}%`}>{label}</div>;
      })}
    </div>
  </div>;
}
