'use client'

import { useEffect, useState, type ReactNode, type CSSProperties } from 'react'
import * as D from '@/lib/data'
import { Icon, Card, Delta, Progress, LineChart, Sparkline, Donut } from '@/components/ui'
import { Logo } from '@/components/logo'

const { fmt } = D
export const whole: Intl.NumberFormatOptions = { maximumFractionDigits: 0 }
export const total = D.accounts.reduce((s, a) => s + a.balance, 0)

/* =====================================================================
   Shared components
   ===================================================================== */

// Every page is self-contained: its own background, accent colour and header,
// so it renders correctly on its own (e.g. in Hexby) without the app shell.
type PageProps = { id: string; eyebrow?: ReactNode; title: ReactNode; subtitle?: ReactNode; actions?: ReactNode; hero?: ReactNode; children?: ReactNode }

export function Page({ id, eyebrow, title, subtitle, actions, hero, children }: PageProps) {
  return (
    <div className={`page page-${id}`}>
      <header className="page-hero">
        <div className="page-in">
          <div className="page-head">
            <div>
              {eyebrow && <span style={{ fontSize: '28px', fontWeight: '700' }} className="eyebrow">{eyebrow}</span>}
              <h1 className="display">{title}</h1>
              {subtitle && <p className="hero-subtitle">{subtitle}</p>}
            </div>
            {actions && <div className="row gap-s">{actions}</div>}
          </div>
          {hero}
        </div>
      </header>
      <div className="page-in page-body">{children}</div>
    </div>
  )
}

export function Section({ title, action, children }: { title?: ReactNode; action?: ReactNode; children?: ReactNode }) {
  return (
    <section className="section">
      {(title || action) && <div className="section-head"><h3>{title}</h3>{action}</div>}
      {children}
    </section>
  )
}

export function HeroStats({ items }: { items: [string, ReactNode, (number | null)?][] }) {
  return (
    <div className="hero-stats">
      {items.map(([label, value, delta]) => (
        <div key={label}><span>{label}</span><b className="money">{value}</b>{delta != null && <Delta value={delta} />}</div>
      ))}
    </div>
  )
}

type StatProps = { icon: string; label: ReactNode; value: ReactNode; delta?: number | null; tone?: string; spark?: number[]; sub?: ReactNode }

export function Stat({ icon, label, value, delta, tone, spark, sub }: StatProps) {
  return (
    <div className="card stat2">
      <div className="row between">
        <span className={`stat-ic ${tone || ''}`}><Icon name={icon} size={18} /></span>
        {delta != null && <Delta value={delta} />}
      </div>
      <span className="stat-label">{label}</span>
      <h2 className={`money stat-value ${tone === 'green' ? 'pos' : ''}`}>{value}</h2>
      {sub && <span className="muted sm">{sub}</span>}
      {spark && <Sparkline values={spark} color={tone === 'green' ? '#2f9e5b' : tone === 'red' ? '#e5484d' : 'var(--brand-2)'} width={260} height={30} />}
    </div>
  )
}
export const sparkOf = (seed: number, n = 14) => Array.from({ length: n }, (_, i) => 50 + Math.sin(i / 2 + seed) * 12 + i * (seed % 3))

export const merchantStyle: Record<string, [string, string]> = {
  Groceries: ['#15803d', 'cart'], Income: ['#0f766e', 'bank'], Dining: ['#b45309', 'cup'], Transport: ['#1d4ed8', 'car'],
  Subscriptions: ['#be123c', 'play'], Utilities: ['#a16207', 'bolt'], Shopping: ['#7c3aed', 'bag'], Transfer: ['#0f766e', 'swap'],
  Travel: ['#0369a1', 'plane'], Health: ['#db2777', 'heart'], Housing: ['#44403c', 'home'], Entertainment: ['#be123c', 'play'],
}
export function MerchantIcon({ category, size = 36 }: { category: string; size?: number }) {
  const [c, i] = merchantStyle[category] || ['#57534e', 'list']
  return <span className="m-icon" style={{ width: size, height: size, background: c + '14', color: c }}><Icon name={i} size={size * 0.46} /></span>
}

export function TxRow({ t }: { t: D.Transaction }) {
  const pos = t.amount > 0
  return (
    <div className="tx">
      <MerchantIcon category={t.category} />
      <div className="tx-main"><b>{t.name}</b><span>{t.category}{t.status === 'Pending' && <em className="pill warn">Pending</em>}</span></div>
      <div className="tx-amt"><b className={pos ? 'pos' : ''}>{pos ? '+' : '−'}{fmt(Math.abs(t.amount))}</b><span>{t.date}</span></div>
    </div>
  )
}

export function TxList({ items }: { items: D.Transaction[] }) {
  return <>{items.map((t) => <TxRow key={t.id} t={t} />)}</>
}

export function BillList({ bills = D.bills }: { bills?: D.Bill[] }) {
  return <>{bills.map((b) => (
    <div key={b.name} className="tx">
      <div className="date-chip"><small>Dec</small>{b.due.split(' ')[1]}</div>
      <div className="tx-main"><b>{b.name}</b><span>{b.auto ? <span className="status-ok"><i />Autopay on</span> : 'Pay manually'}</span></div>
      <b className="money-s">{fmt(b.amount)}</b>
    </div>
  ))}</>
}

export function CategoryBreakdown({ data = D.categories, label, limit }: { data?: D.Category[]; label?: string; limit?: number }) {
  return (
    <>
      <div className="donut-wrap"><Donut data={data} label={label} /></div>
      <ul className="cat-list">{data.slice(0, limit).map((c) => <li key={c.name}><i style={{ background: c.color }} />{c.name}<b>{c.pct ?? fmt(c.value, whole)}</b></li>)}</ul>
    </>
  )
}

/* Spending this month: leads with what is left to spend, a daily allowance and one stacked bar with today marked. */
const budgetTone = (name: string) => D.categories.find((c) => c.name === name)?.color ?? '#d6c7c2'

export function BudgetPaceCard({ budgets = D.budgets, spentTotal, period = D.budgetPeriod, onEditBudgets, onViewAll }: {
  budgets?: D.Budget[]; spentTotal?: number; period?: D.BudgetPeriod; onEditBudgets?: () => void; onViewAll?: () => void
}) {
  const spent = budgets.reduce((s, b) => s + b.spent, 0)
  const limit = budgets.reduce((s, b) => s + b.limit, 0)
  const left = limit - spent
  const daysLeft = Math.max(1, period.days - period.day)
  const scale = Math.max(limit, spent)
  const over = budgets.filter((b) => b.spent > b.limit).sort((a, b) => (b.spent - b.limit) - (a.spent - a.limit))
  const all = spentTotal ?? D.categories.reduce((s, c) => s + c.value, 0)
  return (
    <section className="card pace-card">
      <header className="pace-head">
        <h3>Spending this month</h3>
        {onEditBudgets && <button className="link sm" onClick={onEditBudgets}>Edit budgets</button>}
      </header>
      <div className="pace-lead">
        <h2 className={`money ${left < 0 ? 'neg' : ''}`}>{fmt(Math.abs(left), whole)} {left < 0 ? 'over' : 'left'}</h2>
        <p>
          {left > 0
            ? <>About <b>{fmt(left / daysLeft, whole)} a day</b> for the {daysLeft} days left. {fmt(spent, whole)} of {fmt(limit, whole)} spent.</>
            : <>{fmt(spent, whole)} spent of {fmt(limit, whole)} with {daysLeft} days to go.</>}
        </p>
      </div>
      <div className="pace-bar">
        <div className="pace-track" role="img" aria-label={`${fmt(spent, whole)} of ${fmt(limit, whole)} budget used`}>
          {budgets.map((b) => <i key={b.name} title={`${b.name} ${fmt(b.spent, whole)}`} style={{ width: `${(b.spent / scale) * 100}%`, background: budgetTone(b.name) }} />)}
        </div>
        <div className="pace-today" style={{ left: `${(period.day / period.days) * (limit / scale) * 100}%` }}><span>{period.month} {period.day}</span></div>
      </div>
      {over.length ? (
        <div className="pace-alert">
          <Icon name="bell" size={16} />
          <span>{over.length === 1
            ? <><b>{over[0].name}</b> is {fmt(over[0].spent - over[0].limit, whole)} over its {fmt(over[0].limit, whole)} budget</>
            : <><b>{over.map((o) => o.name).join(', ')}</b> are {fmt(over.reduce((s, o) => s + o.spent - o.limit, 0), whole)} over in total</>}</span>
        </div>
      ) : (
        <div className="pace-alert ok"><Icon name="check" size={16} /><span>Every category is inside its budget</span></div>
      )}
      <ul className="pace-keys">
        {budgets.map((b) => {
          const o = b.spent > b.limit
          return (
            <li key={b.name} className={o ? 'over' : ''}>
              <i style={{ background: budgetTone(b.name) }} />
              <span>{b.name}</span>
              <b>{o ? `${fmt(b.spent - b.limit, whole)} over` : `${fmt(b.limit - b.spent, whole)} left`}</b>
            </li>
          )
        })}
      </ul>
      <footer className="pace-foot">
        <span>With housing <b>{fmt(all, whole)}</b> spent</span>
        {onViewAll && <button className="link sm" onClick={onViewAll}>View transactions</button>}
      </footer>
    </section>
  )
}

export function CardPattern() {
  return (
    <svg className="card-pattern" viewBox="0 0 300 180" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx="300" cy="0" r={40 + i * 28} fill="none" stroke="#fff" strokeOpacity={0.09 - i * 0.01} />)}
    </svg>
  )
}

export function BankCard({ card, selected, onClick }: { card: D.BankCardData; selected?: boolean; onClick?: () => void }) {
  return (
    <button className={`bank-card ${card.theme} ${selected ? 'sel' : ''} ${card.frozen ? 'frozen' : ''}`} onClick={onClick}>
      <CardPattern />
      <div className="row between"><span className="card-brand"><Logo size={20} mono />LSG</span><span>{card.type}</span></div>
      <div className="chip-ic" />
      <div className="pan">•••• •••• •••• {card.last4}</div>
      <div className="row between"><span>{D.user.name}</span><span>{card.exp}</span></div>
      {card.frozen && <div className="frozen-tag"><Icon name="lock" size={14} />Frozen</div>}
    </button>
  )
}

type TabDef = string | [string, ReactNode, (number | null)?]

export function Tabs({ tabs, value, onChange }: { tabs: TabDef[]; value: string; onChange: (id: string) => void }) {
  return (
    <div className="tabs" role="tablist">
      {tabs.map((t) => {
        const [id, label, count]: [string, ReactNode, (number | null)?] = Array.isArray(t) ? t : [t, t]
        return (
          <button key={id} role="tab" aria-selected={value === id} className={value === id ? 'on' : ''} onClick={() => onChange(id)}>
            {label}{count != null && <span className="tab-count">{count}</span>}
          </button>
        )
      })}
    </div>
  )
}

export function Modal({ title, onClose, children, footer }: { title: string; onClose: () => void; children?: ReactNode; footer?: ReactNode }) {
  return (
    <div className="modal-back" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={title} onClick={(e) => e.stopPropagation()}>
        <header><h3>{title}</h3><button className="icon-btn light" aria-label="Close" onClick={onClose}><Icon name="close" size={16} /></button></header>
        <div className="modal-body">{children}</div>
        {footer && <footer>{footer}</footer>}
      </div>
    </div>
  )
}

export function Toast({ text, onDone }: { text: ReactNode; onDone: () => void }) {
  useEffect(() => { const t = setTimeout(onDone, 2600); return () => clearTimeout(t) }, [onDone])
  return <div className="toast" role="status"><Icon name="check" size={16} />{text}</div>
}

export function Empty({ icon, title, text }: { icon: string; title: ReactNode; text?: ReactNode }) {
  return <div className="empty-state"><span><Icon name={icon} size={22} /></span><b>{title}</b><p>{text}</p></div>
}

export function Bars({ data, height = 180 }: { data: D.Point[]; height?: number }) {
  const max = Math.max(...data.map((d) => d.value))
  return (
    <div className="bars" style={{ height }}>
      {data.map((d, i) => (
        <div key={d.label} className="bar-col">
          <div className="bar-track"><div className={`bar ${i === data.length - 1 ? 'now' : ''}`} style={{ height: `${(d.value / max) * 100}%` }} title={fmt(d.value)} /></div>
          <span>{d.label}</span>
        </div>
      ))}
    </div>
  )
}

export function Ring({ value, size = 64 }: { value: number; size?: number }) {
  const r = 26, c = 2 * Math.PI * r
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" className="ring">
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--line)" strokeWidth="6" />
      <circle cx="32" cy="32" r={r} fill="none" stroke="var(--brand-2)" strokeWidth="6" strokeLinecap="round" strokeDasharray={`${c * value} ${c}`} transform="rotate(-90 32 32)" />
      <text x="32" y="36" textAnchor="middle">{Math.round(value * 100)}%</text>
    </svg>
  )
}

export function Tips({ items }: { items: [string, string, ReactNode, string?][] }) {
  return (
    <div className="insight-cards">
      {items.map(([ic, t, d, tone]) => (
        <div key={t} className={`insight ${tone}`}><span><Icon name={ic} size={18} /></span><div><b>{t}</b><p>{d}</p></div></div>
      ))}
    </div>
  )
}

