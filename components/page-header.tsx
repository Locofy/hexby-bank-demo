'use client'

import type { ReactNode } from 'react'
import * as D from '@/lib/data'
import { Icon } from '@/components/ui'

type Props = { eyebrow?: ReactNode; title?: ReactNode; subtitle?: ReactNode; actions?: ReactNode; hero?: ReactNode }

export function PageHeader({
  eyebrow = `Good morning, ${D.user.name.split(' ')[0]}`,
  title = D.fmt(D.accounts.reduce((s, a) => s + a.balance, 0)),
  subtitle = `Total balance across ${D.accounts.length} accounts`,
  actions = <><button className="btn soft"><Icon name="arrowUp" size={15} />Send money</button><button className="btn glass"><Icon name="arrowDown" size={15} />Request payment</button></>,
  hero,
}: Props) {
  return (
    <header className="page-hero">
      <div className="page-in">
        <div className="page-head">
          <div>
            {eyebrow && <span style={{ fontSize: '13px' }} className="eyebrow">{eyebrow}</span>}
            <h1 className="display">{title}</h1>
            {subtitle && <p className="hero-subtitle">{subtitle}</p>}
          </div>
          {actions && <div className="row gap-s">{actions}</div>}
        </div>
        {hero}
      </div>
    </header>
  )
}
