'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'

const { fmt } = D

/* =====================================================================
   6. Investments  (performance · holdings · goals · budgets)
   ===================================================================== */
const allocColors = ['var(--brand)', 'var(--brand-2)', 'var(--accent-3)', '#a8a29e', '#d6d3d1']
export default function InvestmentsPage() {
  const totalInv = D.holdings.reduce((s, h) => s + h.value, 0)
  const alloc = D.holdings.map((h, i) => ({ name: h.ticker, value: h.value, color: allocColors[i], pct: Math.round((h.value / totalInv) * 100) + '%' }))
  return (
    <Page id="investments" eyebrow="LSG Invest · •••• 1174" title="Investments" subtitle="Your portfolio, performance and savings goals."
      actions={<><button className="btn glass">Transfer in</button><button className="btn bright"><Icon name="plus" size={15} />Buy</button></>}
      hero={<HeroStats items={[['Portfolio value', fmt(totalInv), 5.6], ['Total return', '+' + fmt(12480.33), 18.2], ['Dividends YTD', fmt(1124.5), 3.1], ['Cash available', fmt(2140.0)]]} />}>

      {/* 1 · Performance + allocation */}
      <div className="grid main-split">
        <Card title="Performance" action={<div className="legend"><i style={{ background: 'var(--brand-2)' }} />Portfolio<i style={{ background: '#a8a29e' }} />S&amp;P 500</div>}>
          <LineChart data={D.portfolio.map((p, i) => ({ ...p, bench: 64000 + i * 1100 + Math.cos(i) * 1500 }))}
            series={[{ key: 'value', color: 'var(--brand-2)', label: 'Portfolio' }, { key: 'bench', color: '#a8a29e', label: 'S&P 500' }]} height={260} area={false} />
        </Card>
        <Card title="Allocation"><CategoryBreakdown data={alloc} label="Invested" /></Card>
      </div>

      {/* 2 · Holdings */}
      <Card title="Holdings" className="flush">
        <table className="table">
          <thead><tr><th>Asset</th><th>Allocation</th><th>12-month trend</th><th className="r">Value</th><th className="r">Today</th></tr></thead>
          <tbody>
            {D.holdings.map((h, i) => (
              <tr key={h.ticker}>
                <td><div className="row gap"><span className="ticker">{h.ticker}</span><div className="tx-main"><b>{h.name}</b><span>{(h.value / 180).toFixed(2)} shares</span></div></div></td>
                <td style={{ width: 200 }}><div className="row gap-s"><Progress value={h.value / totalInv} color={allocColors[i]} /><span className="muted sm">{alloc[i].pct}</span></div></td>
                <td><Sparkline values={D.portfolio.map((p, j) => p.value + Math.sin(j * (i + 1)) * 4000)} color={h.change >= 0 ? '#2f9e5b' : '#e5484d'} /></td>
                <td className="r num"><b>{fmt(h.value)}</b></td>
                <td className="r"><Delta value={h.change} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>

      {/* 3 · Goals */}
      <Section title="Savings goals" action={<button className="link sm"><Icon name="plus" size={13} />New goal</button>}>
        <div className="grid three">
          {D.goals.map((g) => (
            <div key={g.name} className="card goal">
              <div className="row between"><span className="goal-ic"><Icon name={g.icon} size={18} /></span><Ring value={g.saved / g.target} /></div>
              <h3>{g.name}</h3>
              <h2 className="money">{fmt(g.saved, whole)}<small> / {fmt(g.target, whole)}</small></h2>
              <span className="muted sm">Target {g.due} · {fmt((g.target - g.saved) / 6, whole)}/mo to stay on track</span>
            </div>
          ))}
        </div>
      </Section>

      {/* 4 · Budgets */}
      <Card title="Monthly budgets" action={<span className="muted sm">December</span>}>
        <div className="budget-grid">
          {D.budgets.map((b) => (
            <div key={b.name} className="budget">
              <MerchantIcon category={b.name} size={36} />
              <div className="budget-main">
                <div className="row between"><b>{b.name}</b><span className={b.spent > b.limit ? 'neg' : ''}><b className="money-s">{fmt(b.spent, whole)}</b><span className="muted"> of {fmt(b.limit, whole)}</span></span></div>
                <Progress value={b.spent / b.limit} over={b.spent > b.limit} color={b.spent / b.limit > 0.85 ? 'var(--amber)' : 'var(--brand-2)'} />
                <span className="budget-note">{b.spent > b.limit ? fmt(b.spent - b.limit, whole) + ' over budget' : fmt(b.limit - b.spent, whole) + ' left · 28 days to go'}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </Page>
  )
}
