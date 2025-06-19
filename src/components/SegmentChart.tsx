import _ from "lodash";
import { ProbabilityMap } from "../lib/probability";

export default function SegmentChart({ probabilityMap, keyFn, styleFn }: { probabilityMap: ProbabilityMap, keyFn?: (k: number) => number, styleFn?: (p: number, v: number) => { [key: string]: string; }; }): React.ReactNode {
  styleFn = styleFn ? styleFn : (): Record<string, string> => ({});
  keyFn = keyFn ? keyFn : (k): number => k;
  const entries = _.sortBy(Array.from(probabilityMap.entries()), ([k, _v]) => k);
  return <div className="SegmentChart">
    <div className="SegmentChart-Segments">
      {entries.map(([k, v], i) => {
        const style = { ...{ "--SegmentChart-width": `${v * 100}%` }, ...styleFn(k, v) } as React.CSSProperties;
        const key = `${k}-${i}`;
        return <div className='SegmentChart-Segment' style={style} key={key} title={`${keyFn(k)} - ${(_.round(v * 100, 2))}%`}></div>;
      })}
    </div>
  </div>;
}
