import { useState, useCallback } from "react";

type ReactSetter<T> = React.Dispatch<React.SetStateAction<T>>;

export function useToggleState<T>(initialValue: T | undefined = undefined): readonly [T | undefined, (newValue: T) => void, ReactSetter<T | undefined>] {
  const [value, setter] = useState<T | undefined>(initialValue);
  const toggle = useCallback(
    (newValue: T): void => setter(value === newValue ? undefined : newValue),
    [value]
  );

  return [value, toggle, setter] as const;
}
