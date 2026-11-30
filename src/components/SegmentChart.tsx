import _ from "lodash";


export type SegmentChartEntry = [label: string, value: number, style?: Record<string, string>];

type SegmentChartParams = {
  entries: SegmentChartEntry[];
};
export function SegmentChart({ entries }: SegmentChartParams): React.ReactNode {
  return <div className="SegmentChart">
    <div className="SegmentChart-Segments">
      {entries.map(([label, value, style], i) => {
        const divStyle = { ...{ "--SegmentChart-width": `${value * 100}%` }, ...(style ?? {}) } as React.CSSProperties;
        const key = `${label}-${i}`;
        return <div
          className='SegmentChart-Segment'
          style={divStyle}
          key={key}
          title={`${label} - ${(_.round(value * 100, 2))}%`}
        >
          {label} ({`${_.round(value * 100, 2)}%`})
        </div>;
      })}
    </div>
  </div>;
}

