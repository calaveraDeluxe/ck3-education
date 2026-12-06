import cl from "classnames";

type RowParams = React.PropsWithChildren<React.HTMLAttributes<HTMLDivElement>>;

export function Row({ children, className, ...rest }: RowParams): React.ReactNode {
  return <div className={cl("Row", className)} {...rest}>
    {children}
  </div>;
}
