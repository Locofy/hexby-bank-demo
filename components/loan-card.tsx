'use client'

import * as D from '@/lib/data'
import { Icon, Progress } from '@/components/ui'
import { whole } from '@/components/shared'

const { fmt } = D

export function LoanCard({ loan: l = D.loans[0], onPay }: { loan?: D.Loan; onPay?: (loan: D.Loan) => void }) {
  return (
    <div className="card loan">
      <div className="row between"><span className="stat-ic"><Icon name={l.icon} size={18} /></span><span className={`pill ${l.status === 'On track' ? 'ok' : 'warn'}`}>{l.status}</span></div>
      <span className="stat-label">{l.name}</span>
      <h2 className="money stat-value">{fmt(l.balance)}</h2>
      <span className="muted sm">of {fmt(l.original, whole)} · {l.apr}% APR</span>
      <Progress value={1 - l.balance / l.original} />
      <div className="loan-foot">
        <div><span>Next payment</span><b>{fmt(l.payment)}</b></div>
        <div><span>Due</span><b>{l.due}</b></div>
        <button className="btn sm" onClick={() => onPay?.(l)}>Pay now</button>
      </div>
    </div>
  )
}
