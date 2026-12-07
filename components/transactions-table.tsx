'use client'

import { useState } from 'react'
import * as D from '@/lib/data'
import { Icon, Card } from '@/components/ui'
import { MerchantIcon, Empty } from '@/components/shared'

const { fmt } = D
const PAGE = 8
const cats = ['All', 'Income', 'Groceries', 'Dining', 'Shopping', 'Transport', 'Subscriptions']

export const filterTransactions = (list: D.Transaction[], q: string, cat: string) =>
  list.filter((t) => (cat === 'All' || t.category === cat) && t.name.toLowerCase().includes(q.toLowerCase()))

type Props = { transactions?: D.Transaction[]; q?: string; cat?: string; onSearch?: (q: string) => void; onCategory?: (c: string) => void }

export function TransactionsTable({ transactions = D.transactions, q: qProp, cat: catProp, onSearch, onCategory }: Props) {
  const [ownQ, setOwnQ] = useState('')
  const [ownCat, setOwnCat] = useState('All')
  const [pg, setPg] = useState(0)
  const q = qProp ?? ownQ
  const cat = catProp ?? ownCat
  const setQ = onSearch ?? setOwnQ
  const setCat = onCategory ?? setOwnCat
  const rows = filterTransactions(transactions, q, cat)
  const pages = Math.max(1, Math.ceil(rows.length / PAGE))
  const page = Math.min(pg, pages - 1)
  const shown = rows.slice(page * PAGE, page * PAGE + PAGE)
  const reset = (f: () => void) => { f(); setPg(0) }
  return (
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
  )
}
