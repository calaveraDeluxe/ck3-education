import _ from "lodash";
import { ProbabilityMap } from "../lib/probability";
import { type StyleFn, KeyFn } from "./common-types";


type SegmentChartParams = {
  probabilityMap: ProbabilityMap;
  styleFn?: StyleFn;
  keyFn?: KeyFn;
};

const emptyStylFn: StyleFn = () => ({});
const emptyKeyFn: KeyFn = (k) => k;

export default function SegmentChart({ probabilityMap, keyFn, styleFn }: SegmentChartParams): React.ReactNode {
  styleFn = styleFn ?? emptyStylFn;
  keyFn = keyFn ?? emptyKeyFn;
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
