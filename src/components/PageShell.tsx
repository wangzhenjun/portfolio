import type { ReactNode } from 'react'

export default function PageShell({
  children,
  wide,
}: {
  children: ReactNode
  wide?: boolean
}) {
  return (
    <div className={`mx-auto px-5 py-10 ${wide ? 'max-w-7xl' : 'max-w-6xl'}`}>
      {children}
    </div>
  )
}
