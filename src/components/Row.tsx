import { ReactNode } from "react"

type RowParams = {
  children?: ReactNode
}

export default function Row({ children }: RowParams) {
  return <div className="Row">
    {children}
  </div>
}
