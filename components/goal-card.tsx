'use client'

import * as D from '@/lib/data'
import { Icon } from '@/components/ui'
import { Ring, whole } from '@/components/shared'

const { fmt } = D

export function GoalCard({ goal: g = D.goals[0] }: { goal?: (typeof D.goals)[number] }) {
  return (
    <div className="card goal">
      <div className="row between"><span className="goal-ic"><Icon name={g.icon} size={18} /></span><Ring value={g.saved / g.target} /></div>
      <h3>{g.name}</h3>
      <h2 className="money">{fmt(g.saved, whole)}<small> / {fmt(g.target, whole)}</small></h2>
      <span className="muted sm">Target {g.due} · {fmt((g.target - g.saved) / 6, whole)}/mo to stay on track</span>
    </div>
  )
}
