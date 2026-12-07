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
  const style = { "--BarChartVertical-entry-count": entries.length } as React.CSSProperties;

  return <div className={cl("BarChartVertical", { [`BarChartVertical--type-${type}`]: true })} style={style}>
    <div className="BarChartVertical-Title">{title}</div>
    <div className="BarChartVertical-Chart">
      {entries.map(([label, value, percentOfMax, style], i) => {
        const divStyle = { ...{ "--BarChartVertical-height": _.round(percentOfMax, 3) }, ...(style ?? {}) } as React.CSSProperties;
        const key = `${label}-${i}`;
        return <div key={key} className='BarChartVertical-Bar' style={divStyle} title={`${label} - ${roundedValue(value)}%`}></div>;
      })}
      {entries.map(([label, value], i) => {
        const key = `${label}-${value}-${i}`;
        return <div key={key} className='BarChartVertical-Legend' title={`${label} - ${roundedValue(value)}%`}>{label}</div>;
      })}
    </div>
  </div>;
}

