'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'

const { fmt } = D

/* =====================================================================
   1. Overview
   ===================================================================== */
const qaHue: Record<string, string> = {}
const quickActions = [
  ['plus', 'Add money', 'payments'], ['swap', 'Transfer', 'payments'], ['list', 'Statements', 'accounts'],
  ['card', 'Pay card', 'cards'], ['lock', 'Freeze card', 'cards'], ['receipt', 'Pay bills', 'payments'],
  ['globe', 'Send abroad', 'payments'], ['phone', 'Mobile top-up', 'payments'], ['chart', 'Invest', 'investments'],
]

export default function OverviewPage() {
  const router = useRouter()
  const go = (p: string) => router.push(p === 'overview' ? '/' : `/${p}`)
  const [range, setRange] = useState('30D')
  const [acct, setAcct] = useState('chk')
  return (
    <Page id="overview" eyebrow={`Good morning, ${D.user.name.split(' ')[0]}`} title={fmt(total)} subtitle={<><Delta value={4.2} /> this month · total balance across {D.accounts.length} accounts</>}
      actions={<><button className="btn soft" onClick={() => go('payments')}><Icon name="arrowUp" size={15} />Send money</button><button className="btn glass" onClick={() => go('payments')}><Icon name="arrowDown" size={15} />Request payment</button></>}>

      {/* 1 · Accounts */}
      <div className="grid acct-row">
        {D.accounts.filter((a) => a.id !== 'cc').map((a) => (
          <button key={a.id} className={`card acct-tile ${acct === a.id ? 'sel' : ''}`} onClick={() => setAcct(a.id)}>
            <div className="row between"><span className="muted">{a.name}</span><Delta value={a.change} /></div>
            <span className="acct-no"><Icon name="bank" size={14} />{a.number}</span>
            <h2 className="money">{fmt(a.balance)}</h2>
            <Sparkline values={D.savingsGrowth.map((p, j) => p.value * (1 + Math.sin(j * 1.3 + a.balance) * 0.025))} color={a.color} width={220} height={34} />
          </button>
        ))}
        <div className="card offer">
          <span className="offer-tag">For you</span>
          <b className="offer-title">LSG Business Checking</b>
          <p className="offer-text">Keep payroll and invoices separate. No monthly fee for 12 months.</p>
          <button className="btn ghost sm offer-btn" onClick={() => go('accounts')}>Learn more</button>
        </div>
      </div>

      {/* 2 · Quick actions */}
      <Section title="Quick actions" action={<button className="link sm">Customise</button>}>
        <div className="qa-grid">
          {quickActions.map(([i, l, p]) => (
            <button key={l} className="qa" style={{ '--qa': qaHue[l] ?? '#e5484d' } as CSSProperties} onClick={() => go(p)}><span><Icon name={i} size={18} /></span>{l}</button>
          ))}
        </div>
      </Section>

      {/* 3 · Money at a glance */}
      <div className="grid main-split">
        <Card title="Net worth" action={<Segmented options={['7D', '30D', '1Y']} value={range} onChange={setRange} />}>
          <div className="chart-kpi"><h2 className="money pos">+{fmt(6048.12)}</h2><Delta value={4.2} /><span className="muted">past {range === '1Y' ? 'year' : range === '7D' ? 'week' : 'month'}</span></div>
          <LineChart data={range === '1Y' ? D.portfolio.map((p) => ({ ...p, value: p.value + 70000 })) : range === '7D' ? D.balanceTrend.slice(-7) : D.balanceTrend}
            series={[{ key: 'value', color: 'var(--brand-2)' }]} height={220} />
        </Card>
        <Card title="Spending this month">
          <CategoryBreakdown limit={4} />
        </Card>
      </div>

      {/* 4 · Activity */}
      <div className="grid main-split">
        <Card title="Recent activity" action={<button className="link sm" onClick={() => go('transactions')}>View all</button>}>
          <TxList items={D.transactions.slice(0, 5)} />
        </Card>
        <Card title="Upcoming payments" action={<button className="link sm" onClick={() => go('payments')}>Manage</button>}>
          <BillList />
        </Card>
      </div>
    </Page>
  )
}
