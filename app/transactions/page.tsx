'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'
import { TransactionsTable, filterTransactions } from '@/components/transactions-table'

const { fmt } = D

/* =====================================================================
   3. Transactions  (summary · insights · table · breakdown)
   ===================================================================== */
export default function TransactionsPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const rows = filterTransactions(D.transactions, q, cat)
  const inflow = rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
  const outflow = rows.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)
  return (
    <Page id="transactions" eyebrow="November 2026" title="Transactions" subtitle="Everything that moved in and out of your accounts."
      actions={<button className="btn glass"><Icon name="download" size={15} />Export CSV</button>}>

      {/* 1 · Summary */}
      <div className="grid three">
        <Stat icon="arrowDown" tone="green" label="Money in" value={'+' + fmt(inflow)} delta={6.1} spark={sparkOf(1)} />
        <Stat icon="arrowUp" tone="red" label="Money out" value={fmt(outflow)} delta={-3.4} spark={sparkOf(2)} />
        <Stat icon="wallet" label="Net cash flow" value={fmt(inflow + outflow)} delta={12.8} spark={sparkOf(3)} />
      </div>

      {/* 2 · Insights */}
      <Tips items={[
        ['bolt', 'Utilities are down 12%', 'You spent $14 less on Con Edison than last month.', 'green'],
        ['cup', 'Dining is over budget', 'You’ve spent $438 of your $400 dining budget.', 'amber'],
        ['play', '3 subscriptions renew this week', 'Netflix, Spotify and Equinox total $232.48.', 'blue'],
      ]} />

      {/* 3 · Table */}
      <TransactionsTable q={q} cat={cat} onSearch={setQ} onCategory={setCat} />

      {/* 4 · Breakdown */}
      <div className="grid main-split">
        <Card title="Monthly spending" action={<span className="muted sm">Last 12 months</span>}>
          <Bars data={D.incomeVsSpend.map((m) => ({ label: m.label, value: m.spend }))} height={220} />
        </Card>
        <Card title="By category">
          <CategoryBreakdown limit={5} />
        </Card>
      </div>
    </Page>
  )
}
