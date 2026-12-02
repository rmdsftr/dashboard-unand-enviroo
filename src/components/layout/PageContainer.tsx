import type { ReactNode } from 'react'
import './PageContainer.css'

type Props = {
  children: ReactNode
}

export function PageContainer({ children }: Props) {
  return (
    <main className="page__body">
      <div className="page__inner">{children}</div>
    </main>
  )
}
