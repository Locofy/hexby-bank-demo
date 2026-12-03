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
   3. Transactions  (summary · insights · table · breakdown)
   ===================================================================== */
const PAGE = 8
export default function TransactionsPage() {
  const [q, setQ] = useState('')
  const [cat, setCat] = useState('All')
  const [pg, setPg] = useState(0)
  const cats = ['All', 'Income', 'Groceries', 'Dining', 'Shopping', 'Transport', 'Subscriptions']
  const rows = D.transactions.filter((t) => (cat === 'All' || t.category === cat) && t.name.toLowerCase().includes(q.toLowerCase()))
  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const page = Math.min(pg, pages - 1)
  const shown = rows.slice(page * PAGE, page * PAGE + PAGE)
  const inflow = rows.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0)
  const outflow = rows.filter((t) => t.amount < 0).reduce((s, t) => s + t.amount, 0)
  const reset = (f: () => void) => { f(); setPg(0) }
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
      <Card className="flush">
        <div className="toolbar">
          <label className="search"><Icon name="search" size={16} /><input placeholder="Search merchants" value={q} onChange={(e) => reset(() => setQ(e.target.value))} /></label>
          <div className="chips">{cats.map((c) => <button key={c} className={`chip ${c === cat ? 'on' : ''}`} onClick={() => reset(() => setCat(c))}>{c}</button>)}</div>
        </div>
        <table className="table">
          <thead><tr><th>Merchant</th><th>Category</th><th>Account</th><th>Date</th><th>Status</th><th className="r">Amount</th></tr></thead>
          <tbody>
            {shown.map((t) => (
              <tr key={t.id}>
                <td><div className="row gap"><MerchantIcon category={t.category} size={34} /><b>{t.name}</b></div></td>
                <td><span className="pill">{t.category}</span></td>
                <td className="muted">{t.account}</td>
                <td className="muted">{t.date}</td>
                <td>{t.status === 'Pending' ? <span className="pill warn">Pending</span> : <span className="status-ok"><i />Posted</span>}</td>
                <td className={`r num ${t.amount > 0 ? 'pos' : ''}`}>{t.amount > 0 ? '+' : ''}{fmt(t.amount)}</td>
              </tr>
            ))}
            {!rows.length && <tr><td colSpan={6}><Empty icon="search" title="No matches" text="Try another search or category." /></td></tr>}
          </tbody>
        </table>
        <div className="pager">
          <span className="muted sm">Showing {rows.length ? page * PAGE + 1 : 0}–{Math.min(rows.length, (page + 1) * PAGE)} of {rows.length}</span>
          <div className="row gap-s">
            <button className="btn ghost sm" disabled={page === 0} onClick={() => setPg(page - 1)}>Previous</button>
            {Array.from({ length: pages }, (_, i) => <button key={i} className={`page-n ${i === page ? 'on' : ''}`} onClick={() => setPg(i)}>{i + 1}</button>)}
            <button className="btn ghost sm" disabled={page >= pages - 1} onClick={() => setPg(page + 1)}>Next</button>
          </div>
        </div>
      </Card>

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
