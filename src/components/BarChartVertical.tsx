import _ from "lodash";
import { createBlock } from "../lib/block";
import { ProbabilityMap } from "../lib/probability";
import { ChartEntry, ChartEntryType, prepareEntries } from "../lib/util";


const $BarChartVertical = createBlock("BarChartVertical");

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

  return <div className={$BarChartVertical({ type })} style={style}>
    <div className={$BarChartVertical.Title()}>{title}</div>
    <div className={$BarChartVertical.Chart()}>
      {entries.map(([label, value, percentOfMax, style], i) => {
        const entryStyle = { ...{ "--BarChartVertical-height": _.round(percentOfMax, 3) }, ...(style ?? {}) } as React.CSSProperties;
        const key = `${label}-${i}`;
        return <div key={key} className={$BarChartVertical.Bar()} style={entryStyle} title={`${label} - ${roundedValue(value)}%`}></div>;
      })}
      {entries.map(([label, value], i) => {
        const key = `${label}-${value}-${i}`;
        return <div key={key} className={$BarChartVertical.Legend()} title={`${label} - ${roundedValue(value)}%`}>{label}</div>;
      })}
    </div>
  </div>;
}

