'use client'

import * as D from '@/lib/data'
import { Card, Delta, Progress, Sparkline } from '@/components/ui'

const { fmt } = D
export const allocColors = ['var(--brand)', 'var(--brand-2)', 'var(--accent-3)', '#a8a29e', '#d6d3d1']

export function HoldingsTable({ holdings = D.holdings }: { holdings?: typeof D.holdings }) {
  const totalInv = holdings.reduce((s, h) => s + h.value, 0)
  return (
    <Card title="Holdings" className="flush">
      <table className="table">
        <thead><tr><th>Asset</th><th>Allocation</th><th>12-month trend</th><th className="r">Value</th><th className="r">Today</th></tr></thead>
        <tbody>
          {holdings.map((h, i) => (
            <tr key={h.ticker}>
              <td><div className="row gap"><span className="ticker">{h.ticker}</span><div className="tx-main"><b>{h.name}</b><span>{(h.value / 180).toFixed(2)} shares</span></div></div></td>
              <td style={{ width: 200 }}><div className="row gap-s"><Progress value={h.value / totalInv} color={allocColors[i]} /><span className="muted sm">{Math.round((h.value / totalInv) * 100) + '%'}</span></div></td>
              <td><Sparkline values={D.portfolio.map((p, j) => p.value + Math.sin(j * (i + 1)) * 4000)} color={h.change >= 0 ? '#2f9e5b' : '#e5484d'} /></td>
              <td className="r num"><b>{fmt(h.value)}</b></td>
              <td className="r"><Delta value={h.change} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}
