'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'
import { AccountDetails } from '@/components/account-details'
import { DocumentsTable } from '@/components/documents-table'

const { fmt } = D

/* =====================================================================
   2. Accounts  (accounts · history · activity · documents)
   ===================================================================== */
export default function AccountsPage() {
  const [sel, setSel] = useState(D.accounts[1])
  const history = D.savingsGrowth.map((p) => ({ ...p, value: (p.value / 52000) * Math.abs(sel.balance) }))
  const acctTx = D.transactions.filter((t) => (sel.id === 'cc' ? t.account.includes('Card') : t.account === 'Everyday Checking')).slice(0, 5)
  return (
    <Page id="accounts" eyebrow={`${D.user.name} · Personal`} title="Accounts" subtitle="Balances, details and documents for every account you hold."
      actions={<button className="btn bright"><Icon name="plus" size={15} />Open an account</button>}>

      {/* 1 · Account tiles */}
      <div className="grid four">
        {D.accounts.map((a) => (
          <button key={a.id} className={`card acct-tile ${sel.id === a.id ? 'sel' : ''}`} onClick={() => setSel(a)}>
            <div className="row between"><span className="acct-type"><i style={{ background: a.color }} />{a.type.split(' ·')[0]}</span><Delta value={a.change} /></div>
            <b className="acct-name">{a.name}</b>
            <h2 className="money">{fmt(a.balance)}</h2>
            <span className="acct-no"><Icon name="bank" size={14} />{a.number}</span>
          </button>
        ))}
      </div>

      {/* 2 · History + details */}
      <div className="grid main-split">
        <Card title="Balance history" action={<span className="muted sm">Last 12 months</span>}>
          <div className="chart-kpi"><h2 className="money">{fmt(sel.balance)}</h2><Delta value={sel.change} /><span className="muted">{sel.name}</span></div>
          <LineChart data={history} series={[{ key: 'value', color: 'var(--brand-2)' }]} height={230} />
        </Card>
        <AccountDetails account={sel} />
      </div>

      {/* 3 · Activity */}
      <Card title="Recent activity" action={<span className="muted sm">{sel.name}</span>}>
        <TxList items={acctTx} />
      </Card>

      {/* 4 · Documents */}
      <DocumentsTable />
    </Page>
  )
}
