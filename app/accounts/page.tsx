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
   2. Accounts  (accounts · history · activity · documents)
   ===================================================================== */
export default function AccountsPage() {
  const [sel, setSel] = useState(D.accounts[1])
  const [kind, setKind] = useState('All')
  const history = D.savingsGrowth.map((p) => ({ ...p, value: (p.value / 52000) * Math.abs(sel.balance) }))
  const acctTx = D.transactions.filter((t) => (sel.id === 'cc' ? t.account.includes('Card') : t.account === 'Everyday Checking')).slice(0, 5)
  const docs = D.documents.filter((d) => kind === 'All' || d.kind === kind)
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
        <Card title="Account details" action={<button className="link sm">Copy</button>}>
          <dl className="details">
            {[['Account holder', D.user.name], ['Account number', sel.number], ['Routing number', '•••• 0219'], ['Type', sel.type], ['Opened', 'March 14, 2021'], ['Statements', 'Monthly · e-delivery']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </Card>
      </div>

      {/* 3 · Activity */}
      <Card title="Recent activity" action={<span className="muted sm">{sel.name}</span>}>
        <TxList items={acctTx} />
      </Card>

      {/* 4 · Documents */}
      <Card className="flush" title="Statements & documents" action={<Tabs tabs={['All', 'Statements', 'Tax', 'Notices', 'Agreements']} value={kind} onChange={setKind} />}>
        {docs.length ? (
          <table className="table">
            <thead><tr><th>Name</th><th>Type</th><th>Account</th><th>Date</th><th className="r">Size</th><th /></tr></thead>
            <tbody>
              {docs.map((d) => (
                <tr key={d.name}>
                  <td><div className="row gap"><span className="file-ic">PDF</span><b>{d.name}</b>{d.isNew && <span className="pill brand">New</span>}</div></td>
                  <td><span className="pill">{d.kind}</span></td>
                  <td className="muted">{d.account}</td>
                  <td className="muted">{d.date}</td>
                  <td className="r muted">{d.size}</td>
                  <td className="r"><button className="icon-btn light" aria-label={`Download ${d.name}`}><Icon name="download" size={15} /></button></td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : <Empty icon="folder" title="No documents" text="Nothing of this type yet." />}
      </Card>
    </Page>
  )
}
