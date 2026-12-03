import cl from "classnames";
import { ReactNode } from "react";

type ColumnParams = {
  children?: ReactNode;
  sticky?: boolean;
};

export function Column({ children, sticky }: ColumnParams): React.ReactNode {
  return <div className={cl("Column", { "Column--sticky": !!sticky })}>
    {children}
  </div>;
}
