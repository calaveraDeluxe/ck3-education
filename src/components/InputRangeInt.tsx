import { ReactNode } from "react";

type InputRangeIntParams = {
  value: number;
  setter: (n: number) => void;
  min: number;
  max: number;
  children?: ReactNode;
};

export default function InputRangeInt({ value, setter, min, max, children }: InputRangeIntParams): React.ReactNode {
  return <label className='InputRange'>
    <input type="range" className="InputRange-Input" min={min} max={max} value={value} onChange={(event) => setter(parseInt(event.target.value))} />
    {children}
  </label>;
}
