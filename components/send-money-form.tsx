'use client'

import { useState } from 'react'
import * as D from '@/lib/data'
import { Icon, Card, Avatar, Select } from '@/components/ui'

const { fmt } = D
export const acctOptions = D.accounts.filter((a) => a.balance > 0).map((a) => ({ value: a.id, label: a.name, sub: `•••• ${a.number.slice(-4)}`, meta: fmt(a.balance), color: a.color }))

export function SendMoneyForm() {
  const [to, setTo] = useState(D.contacts[0])
  const [amount, setAmount] = useState('250')
  const [from, setFrom] = useState(D.accounts[0].id)
  const [sent, setSent] = useState(false)
  const src = D.accounts.find((a) => a.id === from)
  return (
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
  )
}
