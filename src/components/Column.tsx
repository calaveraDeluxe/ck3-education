import { ReactNode } from "react"
import cl from 'classnames';

type ColumnParams = {
  children?: ReactNode;
  sticky?: boolean;
}

export default function Column({ children, sticky }: ColumnParams) {
  return <div className={cl("Column", { 'Column--sticky': !!sticky })}>
    {children}
  </div>
}
