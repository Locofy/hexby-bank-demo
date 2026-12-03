'use client'

import * as D from '@/lib/data'
import { Icon, Delta, Sparkline } from '@/components/ui'

type Account = (typeof D.accounts)[number]

export function AccountCard({ account: a = D.accounts[0], selected = false, onSelect }: { account?: Account; selected?: boolean; onSelect?: () => void }) {
  return (
    <button className={`card acct-tile ${selected ? 'sel' : ''}`} onClick={onSelect}>
      <div className="row between"><span className="muted">{a.name}</span><Delta value={a.change} /></div>
      <span className="acct-no"><Icon name="bank" size={14} />{a.number}</span>
      <h2 className="money">{D.fmt(a.balance)}</h2>
      <Sparkline values={D.savingsGrowth.map((p, j) => p.value * (1 + Math.sin(j * 1.3 + a.balance) * 0.025))} color={a.color} width={220} height={34} />
    </button>
  )
}
