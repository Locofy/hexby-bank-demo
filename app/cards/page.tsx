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
   4. Cards  (wallet · spending · controls · rewards)
   ===================================================================== */
export default function CardsPage() {
  const [cards, setCards] = useState(D.cards)
  const [sel, setSel] = useState(0)
  const [activated, setActivated] = useState<Record<string, boolean>>({})
  const c = cards[sel]
  const update = (patch: Partial<D.BankCardData>) => setCards(cards.map((x, i) => (i === sel ? { ...x, ...patch } : x)))
  const controls: [string, string, string, 'frozen' | 'online' | 'intl' | 'nfc', boolean][] = [
    ['lock', 'Freeze card', 'Temporarily block all transactions', 'frozen', false],
    ['globe', 'Online payments', 'Allow card-not-present purchases', 'online', true],
    ['plane', 'International use', 'Transactions outside the US', 'intl', false],
    ['card', 'Contactless', 'Tap to pay up to $250', 'nfc', true],
  ]
  return (
    <Page id="cards" eyebrow={`${cards.length} active cards`} title="Cards" subtitle="Manage your cards, limits and rewards in one place."
      actions={<button className="btn bright"><Icon name="plus" size={15} />Add a card</button>}
      hero={<HeroStats items={[['Spent this month', fmt(3745.4)], ['Available credit', fmt(12681.1)], ['Rewards points', '48,250'], ['Next statement', 'Dec 18']]} />}>

      {/* 1 · Wallet */}
      <div className="card-rail">
        {cards.map((k, i) => <BankCard key={k.id} card={k} selected={i === sel} onClick={() => setSel(i)} />)}
      </div>

      {/* 2 · Spending + 3 · Controls */}
      <div className="grid main-split">
        <Card title="Spending" action={<span className="muted sm">{c.name}</span>}>
          <div className="chart-kpi"><h2 className="money">{fmt(c.used)}</h2><span className="muted">of {fmt(c.limit, whole)} limit</span></div>
          <Progress value={c.used / c.limit} />
          <LineChart data={D.incomeVsSpend.map((d) => ({ label: d.label, value: d.spend * (c.limit / 15000) }))} series={[{ key: 'value', color: 'var(--brand-2)' }]} height={190} />
        </Card>
        <Card title="Card controls">
          <div className="settings-list">
            {controls.map(([ic, l, d, key, def]) => (
              <div key={key}><span className="set-ic"><Icon name={ic} size={16} /></span><div><b>{l}</b><span>{d}</span></div><Toggle on={c[key] ?? def} onChange={(v) => update({ [key]: v })} /></div>
            ))}
          </div>
          <div className="card-actions">
            {[['eye', 'Details'], ['lock', 'Change PIN'], ['receipt', 'Statement'], ['shield', 'Report lost']].map(([i, l]) => (
              <button key={l}><span><Icon name={i} size={16} /></span>{l}</button>
            ))}
          </div>
        </Card>
      </div>

      {/* 4 · Rewards */}
      <Section title="Rewards & offers" action={<span className="pill gold">Gold tier · 11,750 pts to Platinum</span>}>
        <div className="grid three">
          {D.offers.slice(0, 3).map((o) => (
            <div key={o.name} className="card offer">
              <div className="row between"><MerchantIcon category={o.category} size={42} /><span className="pill">Ends {o.ends}</span></div>
              <b>{o.name}</b>
              <h3 className="offer-val">{o.value}</h3>
              <p className="muted sm">{o.desc}</p>
              <button className={`btn sm ${activated[o.name] ? 'ghost' : ''}`} onClick={() => setActivated({ ...activated, [o.name]: true })}>
                {activated[o.name] ? <><Icon name="check" size={14} />Activated</> : 'Activate offer'}
              </button>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  )
}
