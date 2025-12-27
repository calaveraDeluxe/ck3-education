import _ from 'lodash';
import { ProbabilityMap } from '../lib/probability';
import { type StyleFn, KeyFn } from './common-types';
import { memo } from 'react';

type BarChartVerticalParams = {
  probabilityMap: ProbabilityMap;
  title: string;
  styleFn?: StyleFn;
  keyFn?: KeyFn;
};

const emptyStylFn: StyleFn = () => ({});
const emptyKeyFn: KeyFn = (k) => k;

function BarVerticalChart({ probabilityMap, title, styleFn, keyFn }: BarChartVerticalParams): React.ReactNode {
  const max = Math.max(...probabilityMap.values());
  styleFn = styleFn ?? emptyStylFn;
  keyFn = keyFn ?? emptyKeyFn;
  const entries = _.sortBy(Array.from(probabilityMap.entries()), ([k, _v]) => k);
  return <div className='BarChartVertical'>
    <div className="BarChartVertical-Title">{title}</div>
    <div className="BarChartVertical-Bars">
      {entries.map(([k, v], i) => {
        const style = { ...{ '--BarChartVertical-height': v / max }, ...styleFn(k, v) } as React.CSSProperties;
        const key = `${k}-${i}`;
        return <div className='BarChartVertical-Bar' style={style} key={key} title={`${keyFn(k)} - ${(_.round(v * 100, 2))}%`}></div>;
      })}
    </div>
    <div className="BarChartVertical-Legends">
      {entries.map(([k, v], i) => {
        const key = `${k}-${v}-${i}`;
        return <div className='BarChartVertical-Legend' key={key} title={`${keyFn(k)} - ${(_.round(v * 100, 2))}%`}>{keyFn(k)}</div>;
      })}
    </div>
  </div>;
}

export default memo(BarVerticalChart);
