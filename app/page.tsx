'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total, BudgetPaceCard,
} from '@/components/shared'
import { AccountCard } from '@/components/account-card'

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

function QuickActions({ go }: { go: (p: string) => void }) {
  const track = useRef<HTMLDivElement>(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = () => {
    const el = track.current
    if (!el) return
    setEdge({ start: el.scrollLeft <= 1, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 })
  }
  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [])
  const page = (dir: 1 | -1) => track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.8, behavior: 'smooth' })
  return (
    <Section title="Quick actions" action={
      <div className="row qa-controls">
        <button className="link sm">Customise</button>
        <button className="icon-btn light qa-nav prev" aria-label="Previous quick actions" disabled={edge.start} onClick={() => page(-1)}><Icon name="chevron" size={16} /></button>
        <button className="icon-btn light qa-nav" aria-label="Next quick actions" disabled={edge.end} onClick={() => page(1)}><Icon name="chevron" size={16} /></button>
      </div>
    }>
      <div className="qa-carousel" ref={track} onScroll={update} role="region" aria-label="Quick actions">
        {quickActions.map(([i, l, p]) => (
          <button key={l} className="qa" style={{ '--qa': qaHue[l] ?? '#e5484d' } as CSSProperties} onClick={() => go(p)}><span><Icon name={i} size={18} /></span>{l}</button>
        ))}
      </div>
    </Section>
  )
}

export default function OverviewPage() {
  const router = useRouter()
  const go = (p: string) => router.push(p === 'overview' ? '/' : `/${p}`)
  const [range, setRange] = useState('30D')
  const [acct, setAcct] = useState('chk')
  return (
    <Page id="overview" eyebrow={`Good morning, ${D.user.name.split(' ')[0]}`} title={fmt(total)} subtitle={<><Delta value={4.2} /> this month · total balance across {D.accounts.length} accounts</>}
      actions={<><button className="btn glass" onClick={() => go('payments')}><Icon name="arrowDown" size={15} />Request payment</button><button className="btn soft" onClick={() => go('payments')}><Icon name="arrowUp" size={15} />Send money</button></>}>

      {/* 1 · Accounts */}
      <div className="grid acct-split">
        <Card title="Your accounts" className="acct-panel" action={<button className="link sm" onClick={() => go('accounts')}>View all</button>}>
          <div className="grid acct-row">
            {D.accounts.filter((a) => a.id !== 'cc').map((a) => (
              <AccountCard key={a.id} account={a} selected={acct === a.id} onSelect={() => setAcct(a.id)} />
            ))}
          </div>
        </Card>
        <div className="card offer">
          <span className="offer-tag">For you</span>
          <b className="offer-title">LSG Business Checking</b>
          <p className="offer-text">Keep payroll and invoices separate. No monthly fee for 12 months.</p>
          <button className="btn offer-btn" onClick={() => go('accounts')}>Learn more<Icon name="arrowRight" size={15} /></button>
        </div>
      </div>

      {/* 2 · Quick actions */}
      <QuickActions go={go} />

      {/* 3 · Money at a glance */}
      <div className="grid main-split">
        <Card title="Net worth" action={<Segmented options={['7D', '30D', '1Y']} value={range} onChange={setRange} />}>
          <div className="chart-kpi"><h2 className="money pos">+{fmt(6048.12)}</h2><Delta value={4.2} /><span className="muted">past {range === '1Y' ? 'year' : range === '7D' ? 'week' : 'month'}</span></div>
          <LineChart data={range === '1Y' ? D.portfolio.map((p) => ({ ...p, value: p.value + 70000 })) : range === '7D' ? D.balanceTrend.slice(-7) : D.balanceTrend}
            series={[{ key: 'value', color: 'var(--brand-2)' }]} height={220} />
        </Card>
        <BudgetPaceCard onEditBudgets={() => go('payments')} onViewAll={() => go('transactions')} />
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
