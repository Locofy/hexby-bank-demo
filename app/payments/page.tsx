'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle, Select } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'

const { fmt } = D

/* =====================================================================
   5. Payments  (send · scheduled · loans · payoff)
   ===================================================================== */
export default function PaymentsPage() {
  const [to, setTo] = useState(D.contacts[0])
  const [amount, setAmount] = useState('250')
  const [from, setFrom] = useState(D.accounts[0].id)
  const [sent, setSent] = useState(false)
  const [pay, setPay] = useState<D.Loan | null>(null)
  const [payFrom, setPayFrom] = useState('chk')
  const acctOptions = D.accounts.filter((a) => a.balance > 0).map((a) => ({ value: a.id, label: a.name, sub: `•••• ${a.number.slice(-4)}`, meta: fmt(a.balance), color: a.color }))
  const [amt, setAmt] = useState('')
  const [toast, setToast] = useState('')
  const src = D.accounts.find((a) => a.id === from)
  return (
    <Page id="payments" eyebrow="Move money" title="Payments" subtitle="Send money, pay bills and keep your loans on track."
      actions={<button className="btn glass"><Icon name="receipt" size={15} />Pay a bill</button>}
      hero={<HeroStats items={[['Sent this month', fmt(4210.55)], ['Received', fmt(10093.66)], ['Bills due this week', fmt(193.4)], ['Loan balance', fmt(409640.65)]]} />}>

      {/* 1 · Send + 2 · Scheduled */}
      <div className="grid main-split">
        <Card title="Send money">
          {sent ? (
            <div className="success">
              <span><Icon name="check" size={28} /></span>
              <h2 className="money">{fmt(Number(amount))} sent</h2>
              <p className="muted">to {to.name} · arrives instantly · Ref LSG-48213</p>
              <button className="btn" onClick={() => setSent(false)}>Make another payment</button>
            </div>
          ) : (
            <>
              <label className="lbl">Recipient</label>
              <div className="contacts">
                <button className="qs-add"><span><Icon name="plus" size={18} /></span>New</button>
                {D.contacts.map((p) => (
                  <button key={p.name} className={to.name === p.name ? 'on' : ''} aria-pressed={to.name === p.name} onClick={() => setTo(p)}>
                    <span className="contact-av"><Avatar name={p.name} color={p.color} size={44} />{to.name === p.name && <i className="contact-check"><Icon name="check" size={11} /></i>}</span>
                    <span>{p.name.split(' ')[0]}</span>
                  </button>
                ))}
              </div>
              <div className="amount-box">
                <div className="row between"><label className="lbl">Amount</label><span className="amount-to">to <b>{to.name}</b> · {to.handle}</span></div>
                <div className="amount"><span>$</span><input value={amount} onChange={(e) => setAmount(e.target.value.replace(/[^\d.]/g, ''))} aria-label="Amount" /></div>
                <div className="chips">{['50', '100', '250', '500'].map((v) => <button key={v} className={`chip ${amount === v ? 'on' : ''}`} onClick={() => setAmount(v)}>${v}</button>)}</div>
              </div>
              <div className="grid two form-row">
                <div>
                  <label className="lbl">From</label>
                  <Select label="From account" value={from} onChange={setFrom} options={acctOptions} />
                </div>
                <div><label className="lbl">Note</label><div className="note-field"><Icon name="edit" size={16} /><input placeholder="What's it for?" defaultValue="Dinner" aria-label="Note" /></div></div>
              </div>
              <div className="summary">
                <div><span>Transfer fee</span><b className="free-tag">Free</b></div>
                <div><span>Arrives</span><b>Instantly</b></div>
                <div><span>Balance after</span><b>{fmt((src?.balance ?? 0) - (Number(amount) || 0))}</b></div>
                <div className="summary-total"><span>{to.name} receives</span><b className="money">{fmt(Number(amount) || 0)}</b></div>
              </div>
              <button className="btn full" disabled={!Number(amount)} onClick={() => setSent(true)}>Send {amount ? fmt(Number(amount)) : ''} to {to.name.split(' ')[0]}</button>
            </>
          )}
        </Card>
        <div className="stack">
          <Card title="Scheduled payments" action={<button className="link sm">Manage</button>}><BillList /></Card>
          <Card title="Recent transfers">
            <TxList items={D.transactions.filter((t) => t.category === 'Transfer' || t.category === 'Income').slice(0, 3)} />
          </Card>
        </div>
      </div>

      {/* 3 · Loans */}
      <Section title="Loans" action={<button className="link sm">Check your rate</button>}>
        <div className="grid three">
          {D.loans.map((l) => (
            <div key={l.id} className="card loan">
              <div className="row between"><span className="stat-ic"><Icon name={l.icon} size={18} /></span><span className={`pill ${l.status === 'On track' ? 'ok' : 'warn'}`}>{l.status}</span></div>
              <span className="stat-label">{l.name}</span>
              <h2 className="money stat-value">{fmt(l.balance)}</h2>
              <span className="muted sm">of {fmt(l.original, whole)} · {l.apr}% APR</span>
              <Progress value={1 - l.balance / l.original} />
              <div className="loan-foot">
                <div><span>Next payment</span><b>{fmt(l.payment)}</b></div>
                <div><span>Due</span><b>{l.due}</b></div>
                <button className="btn sm" onClick={() => { setPay(l); setAmt(l.payment.toFixed(2)) }}>Pay now</button>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* 4 · Loan payoff */}
      <Card title="Loan payoff progress" action={<span className="muted sm">All loans · 2026</span>}>
        <LineChart data={D.loanPayoff} series={[{ key: 'value', color: 'var(--brand-2)' }]} height={200} />
      </Card>

      {pay && (
        <Modal title={`Pay ${pay.name.toLowerCase()}`} onClose={() => setPay(null)}
          footer={<><button className="btn ghost" onClick={() => setPay(null)}>Cancel</button><button className="btn" disabled={!Number(amt)} onClick={() => { setPay(null); setToast(`Payment of ${fmt(Number(amt))} scheduled`) }}>Confirm payment</button></>}>
          <div className="chips">
            {([['Minimum', pay.payment], ['Statement', pay.payment * 1.5], ['Payoff', pay.balance]] as [string, number][]).map(([l, v]) => (
              <button key={l} className={`chip ${amt === v.toFixed(2) ? 'on' : ''}`} onClick={() => setAmt(v.toFixed(2))}>{l} · {fmt(v, whole)}</button>
            ))}
          </div>
          <div className="amount"><span>$</span><input value={amt} onChange={(e) => setAmt(e.target.value.replace(/[^\d.]/g, ''))} aria-label="Payment amount" /></div>
          <label className="lbl">Pay from</label>
          <Select label="Pay from" value={payFrom} onChange={setPayFrom} options={acctOptions} />
        </Modal>
      )}
      {toast && <Toast text={toast} onDone={() => setToast('')} />}
    </Page>
  )
}
