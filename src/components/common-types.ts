export type StyleFn = (points: number, percentage: number) => Record<string, string>;
export type KeyFn = (n: number) => number;

/**
 * Helper type for use in components that get passed values and setters.
 * ValueAndSetter<'isChildOfSpouse', boolean> returns
 * {isChildOfSpouse: boolean, setIsChildOfSpouse: (value: boolean) => void}
 */
export type ValueAndSetter<N extends string, T, U = T> = {
  [P in N]: T;
} & {
  [P in `set${Capitalize<N>}`]: (value: U) => void;
};

/**
 * Helper type for use in components that get passed values and setters.
 * ValueAndToggle<'isChildOfSpouse', boolean> returns
 * {isChildOfSpouse: boolean, toggleIsChildOfSpouse: (value: boolean) => void}
 */
export type ValueAndToggle<N extends string, T, U = T> = {
  [P in N]: T;
} & {
  [P in `toggle${Capitalize<N>}`]: (value: U) => void;
};
