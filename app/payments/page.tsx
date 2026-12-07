'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Segmented, Progress, Avatar, LineChart, Sparkline, Donut, Toggle, Select } from '@/components/ui'
import {
  Page, Section, HeroStats, Stat, sparkOf, MerchantIcon, TxRow, TxList, BillList, CategoryBreakdown,
  BankCard, Tabs, Modal, Toast, Empty, Bars, Ring, Tips, whole, total,
} from '@/components/shared'
import { SendMoneyForm, acctOptions } from '@/components/send-money-form'
import { LoanCard } from '@/components/loan-card'

const { fmt } = D

/* =====================================================================
   5. Payments  (send · scheduled · loans · payoff)
   ===================================================================== */
export default function PaymentsPage() {
  const [pay, setPay] = useState<D.Loan | null>(null)
  const [payFrom, setPayFrom] = useState('chk')
  const [amt, setAmt] = useState('')
  const [toast, setToast] = useState('')
  return (
    <Page id="payments" eyebrow="Move money" title="Payments" subtitle="Send money, pay bills and keep your loans on track."
      actions={<button className="btn glass"><Icon name="receipt" size={15} />Pay a bill</button>}
      hero={<HeroStats items={[['Sent this month', fmt(4210.55)], ['Received', fmt(10093.66)], ['Bills due this week', fmt(193.4)], ['Loan balance', fmt(409640.65)]]} />}>

      {/* 1 · Send + 2 · Scheduled */}
      <div className="grid main-split">
        <SendMoneyForm />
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
          {D.loans.map((l) => <LoanCard key={l.id} loan={l} onPay={(x) => { setPay(x); setAmt(x.payment.toFixed(2)) }} />)}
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
