import { ReactNode } from "react";

export default function InputRangeInt({ value, setter, min, max, children }: { value: number, setter: (n: number) => void, min: number, max: number, children?: ReactNode; }): React.ReactNode {
  return <label className='InputRange'><input type="range" min={min} max={max} value={value} onChange={(event) => setter(parseInt(event.target.value))} /> {children} </label>;
}
