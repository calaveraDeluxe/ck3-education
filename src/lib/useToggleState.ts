import { PrimitiveAtom, useAtom } from "jotai";
import { useCallback, useState } from "react";


type ReactSetter<T> = React.Dispatch<React.SetStateAction<T>>;

export function useToggleState<T>(initialValue: T | undefined = undefined): readonly [T | undefined, (newValue: T) => void, ReactSetter<T | undefined>] {
  const [value, setter] = useState<T | undefined>(initialValue);
  const toggle = useCallback(
    (newValue: T): void => setter(value === newValue ? undefined : newValue),
    [value]
  );

  return [value, toggle, setter] as const;
}

export function useToggleAtom<T>(atom: PrimitiveAtom<T | undefined>): readonly [Awaited<T> | undefined, (newValue: T) => void, (args_0: T | ((prev: T | undefined) => T | undefined) | undefined) => void] {
  const [value, setter] = useAtom(atom);
  const toggle = useCallback(
    (newValue: T): void => {
      setter(value === newValue ? undefined : newValue);
    },
    [setter, value]
  );

  return [value, toggle, setter] as const;
}
