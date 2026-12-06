import cl from "classnames";

type ColumnParams = React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>> & {
  sticky?: boolean;
};

export function Column({ children, className, sticky }: ColumnParams): React.ReactNode {
  return <div className={cl("Column", { "Column--sticky": !!sticky }, className)}>
    {children}
  </div>;
}
