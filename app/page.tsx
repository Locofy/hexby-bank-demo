'use client'

import { useEffect, useState, type CSSProperties } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'
import { PromoCard } from '@/components/promo-card'
import { QuickActions } from '@/components/quick-actions'
import { AccountCard } from '@/components/account-card'

const { fmt } = D

/* =====================================================================
   1. Overview
   ===================================================================== */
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
          <AccountCard key={a.id} account={a} selected={acct === a.id} onSelect={() => setAcct(a.id)} />
        ))}
        <PromoCard onLearnMore={() => go('accounts')} />
      </div>

      {/* 2 · Quick actions */}
      <QuickActions onSelect={go} />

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
