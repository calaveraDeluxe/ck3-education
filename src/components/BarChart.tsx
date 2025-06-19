import _ from "lodash";
import { ProbabilityMap } from "../lib/probability";
import { type StyleFn, KeyFn } from "./common-types";

type BarChartParams = {
  probabilityMap: ProbabilityMap;
  title: string;
  styleFn?: StyleFn;
  keyFn?: KeyFn;
};

const emptyStylFn: StyleFn = () => ({});
const emptyKeyFn: KeyFn = (k) => k;

export default function BarChart({ probabilityMap, title, styleFn, keyFn }: BarChartParams): React.ReactNode {
  const max = Math.max(...probabilityMap.values());
  styleFn = styleFn ?? emptyStylFn;
  keyFn = keyFn ?? emptyKeyFn;
  const entries = _.sortBy(Array.from(probabilityMap.entries()), ([k, _v]) => k);
  return <div className='BarChart'>
    <div className="BarChart-Title">{title}</div>
    <div className="BarChart-Bars">
      {entries.map(([k, v], i) => {
        const style = { ...{ "--BarChart-height": v / max }, ...styleFn(k, v) } as React.CSSProperties;
        const key = `${k}-${i}`;
        return <div className='BarChart-Bar' style={style} key={key} title={`${keyFn(k)} - ${(_.round(v * 100, 2))}%`}></div>;
      })}
    </div>
    <div className="BarChart-Legends">
      {entries.map(([k, v], i) => {
        const key = `${k}-${v}-${i}`;
        return <div className='BarChart-Legend' key={key} title={`${keyFn(k)} - ${(_.round(v * 100, 2))}%`}>{keyFn(k)}</div>;
      })}
    </div>
  </div>;
}
