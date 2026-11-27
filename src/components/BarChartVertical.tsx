import _ from "lodash";

export type BarChartEntry = [label: string, value: number, style?: Record<string, string>];

type BarChartVerticalParams = {
  entries: BarChartEntry[];
  title: string;
};

function roundedValue(value: number): number {
  return _.round(value * 100, 2);
}

export function BarVerticalChart({ entries, title }: BarChartVerticalParams): React.ReactNode {
  const max = Math.max(...entries.map(e => e[1]));
  return <div className='BarChartVertical'>
    <div className="BarChartVertical-Title">{title}</div>
    <div className="BarChartVertical-Bars">
      {entries.map(([label, value, style], i) => {
        const divStyle = { ...{ "--BarChartVertical-height": value / max }, ...(style ?? {}) } as React.CSSProperties;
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
