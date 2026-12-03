'use client'

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type MouseEvent, type ReactNode } from 'react'
import { fmt } from '@/lib/data'

const icons: Record<string, string> = {
  home: 'M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
  wallet: 'M3 7a2 2 0 0 1 2-2h13v4M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2zm14 7h.01',
  list: 'M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01',
  card: 'M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zm0 3h20',
  send: 'M22 2 11 13M22 2l-7 20-4-9-9-4z',
  chart: 'M3 3v18h18M7 15l4-4 3 3 6-6',
  target: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zm0-4a6 6 0 1 0 0-12 6 6 0 0 0 0 12zm0-4a2 2 0 1 0 0-4 2 2 0 0 0 0 4z',
  settings: 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm7.4-3a7.4 7.4 0 0 0-.1-1.2l2-1.6-2-3.4-2.4 1a7.6 7.6 0 0 0-2-1.2L14.5 3h-5l-.4 2.6a7.6 7.6 0 0 0-2 1.2l-2.4-1-2 3.4 2 1.6a7.4 7.4 0 0 0 0 2.4l-2 1.6 2 3.4 2.4-1a7.6 7.6 0 0 0 2 1.2l.4 2.6h5l.4-2.6a7.6 7.6 0 0 0 2-1.2l2.4 1 2-3.4-2-1.6c.1-.4.1-.8.1-1.2z',
  bell: 'M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0',
  search: 'M11 19a8 8 0 1 0 0-16 8 8 0 0 0 0 16zm10 2-4.3-4.3',
  plus: 'M12 5v14M5 12h14',
  arrowUp: 'M7 17 17 7M7 7h10v10',
  arrowDown: 'M17 7 7 17M17 17H7V7',
  swap: 'M7 16V4M3 8l4-4 4 4M17 8v12M21 16l-4 4-4-4',
  lock: 'M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4',
  check: 'M20 6 9 17l-5-5',
  edit: 'M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z',
  filter: 'M22 3H2l8 9.5V19l4 2v-8.5z',
  bank: 'M3 21h18M4 10h16M5 10v8M9.5 10v8M14.5 10v8M19 10v8M12 3l9 5H3z',
  shield: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4',
  arrowRight: 'M5 12h14M13 6l6 6-6 6',
  chevron: 'M9 6l6 6-6 6',
  mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  globe: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM2 12h20M12 2a15 15 0 0 1 0 20M12 2a15 15 0 0 0 0 20',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zM11 18h2',
  receipt: 'M5 2v20l3-2 2 2 2-2 2 2 2-2 3 2V2l-3 2-2-2-2 2-2-2-2 2zM9 8h6M9 12h6',
  cart: 'M3 3h2l2.4 12h11l2-8H6.2M9 21a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm9 0a1 1 0 1 0 0-2 1 1 0 0 0 0 2z',
  cup: 'M4 8h13v5a6 6 0 0 1-6 6H10a6 6 0 0 1-6-6zM17 9h2a2 2 0 0 1 0 4h-2M8 2v3M12 2v3',
  car: 'M5 16h14M3 16v-4l2-5h14l2 5v4h-2M7 16v2M17 16v2M3 12h18',
  play: 'M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zM10 9l5 3-5 3z',
  bolt: 'M13 2 4 14h7l-1 8 9-12h-7z',
  bag: 'M5 7h14l-1 14H6zM9 7a3 3 0 0 1 6 0',
  plane: 'M2 16l20-6-3-2-6 2-5-6H6l3 7-5 1-2-2H1z',
  heart: 'M12 21s-8-5-8-11a5 5 0 0 1 8-4 5 5 0 0 1 8 4c0 6-8 11-8 11z',
  hex: 'M12 2l8.5 5v10L12 22l-8.5-5V7zM9 9v6M15 9v6M9 12h6',
  eye: 'M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12zm10 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6z',
  close: 'M6 6l12 12M18 6 6 18',
  menu: 'M4 7h16M4 12h16M4 17h16',
  gift: 'M3 8h18v4H3zM5 12v9h14v-9M12 8v13M12 8S10 3 7.5 4 9 8 12 8zm0 0s2-5 4.5-4S15 8 12 8',
  folder: 'M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z',
  help: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20zM9.1 9a3 3 0 0 1 5.8 1c0 2-3 3-3 3M12 17h.01',
  download: 'M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3',
}

export type IconName = keyof typeof icons | string

export const Icon = ({ name, size = 18 }: { name: IconName; size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d={icons[name]} />
  </svg>
)

type CardProps = { title?: ReactNode; action?: ReactNode; children?: ReactNode; className?: string }

export const Card = ({ title, action, children, className = '' }: CardProps) => (
  <section className={`card ${className}`}>
    {(title || action) && (
      <header className="card-head">
        <h3>{title}</h3>
        {action}
      </header>
    )}
    {children}
  </section>
)

export const Delta = ({ value }: { value: number }) => (
  <span className={`delta ${value >= 0 ? 'up' : 'down'}`}>
    <Icon name={value >= 0 ? 'arrowUp' : 'arrowDown'} size={12} />
    {Math.abs(value).toFixed(1)}%
  </span>
)

export const Segmented = ({ options, value, onChange }: { options: string[]; value: string; onChange: (v: string) => void }) => (
  <div className="segmented">
    {options.map((o) => (
      <button key={o} className={o === value ? 'on' : ''} onClick={() => onChange(o)}>{o}</button>
    ))}
  </div>
)

export const Progress = ({ value, color, over }: { value: number; color?: string; over?: boolean }) => (
  <div className="progress">
    <div style={{ width: `${Math.min(value, 1) * 100}%`, background: over ? 'var(--red)' : color || 'var(--brand)' }} />
  </div>
)

export const Avatar = ({ name, color = '#e5484d', size = 36 }: { name: string; color?: string; size?: number }) => (
  <span className="avatar" style={{ background: color + '1f', color, width: size, height: size, fontSize: size * 0.38 }}>
    {name.split(' ').filter((p) => /^[A-Za-z]/.test(p)).map((p) => p[0]).slice(0, 2).join('')}
  </span>
)

// Smooth line chart with gradient area, gridlines and hover tooltip.
// series: [{ key, color, label }]
const compact = (v: number) => (Math.abs(v) >= 1000 ? '$' + (v / 1000).toFixed(v >= 100000 ? 0 : 1) + 'k' : '$' + Math.round(v))

export type ChartDatum = { label: string } & Record<string, number | string>
export type ChartSeries = { key: string; color: string; label?: string }
type LineChartProps = { data: ChartDatum[]; series: ChartSeries[]; height?: number; format?: (v: number) => string; area?: boolean }

export function LineChart({ data, series, height = 240, format = (v) => fmt(v, { maximumFractionDigits: 0 }), area = true }: LineChartProps) {
  const val = (d: ChartDatum, key: string) => Number(d[key])
  const id = useId().replace(/:/g, '')
  const [hover, setHover] = useState<number | null>(null)
  const box = useRef<HTMLDivElement>(null)
  const [W, setW] = useState(720)
  useEffect(() => {
    const ro = new ResizeObserver(([e]) => setW(Math.max(240, Math.round(e.contentRect.width))))
    if (box.current) ro.observe(box.current)
    return () => ro.disconnect()
  }, [])
  const H = height, pad = { t: 16, r: 12, b: 28, l: 56 }
  const { min, max, ticks } = useMemo(() => {
    const vals = data.flatMap((d) => series.map((s) => val(d, s.key)))
    let lo = Math.min(...vals), hi = Math.max(...vals)
    const span = hi - lo || 1
    lo -= span * 0.12; hi += span * 0.08
    return { min: lo, max: hi, ticks: [0, 1, 2, 3].map((i) => lo + ((hi - lo) * i) / 3) }
  }, [data, series])
  const x = (i: number) => pad.l + (i / (data.length - 1)) * (W - pad.l - pad.r)
  const y = (v: number) => pad.t + (1 - (v - min) / (max - min)) * (H - pad.t - pad.b)
  const path = (key: string) => {
    const pts = data.map((d, i) => [x(i), y(val(d, key))])
    return pts.reduce((acc, [px, py], i) => {
      if (!i) return `M${px},${py}`
      const [qx, qy] = pts[i - 1]
      const cx = (qx + px) / 2
      return `${acc} C${cx},${qy} ${cx},${py} ${px},${py}`
    }, '')
  }
  const step = Math.ceil(data.length / Math.max(2, Math.floor(W / 90)))
  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - r.left) / r.width) * W
    const i = Math.round(((px - pad.l) / (W - pad.l - pad.r)) * (data.length - 1))
    setHover(Math.max(0, Math.min(data.length - 1, i)))
  }
  return (
    <div className="chart" ref={box}>
      <svg viewBox={`0 0 ${W} ${H}`} width={W} height={H} onMouseMove={onMove} onMouseLeave={() => setHover(null)}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`${id}-${s.key}`} x1="0" x2="0" y1="0" y2="1">
              <stop offset="0" stopColor={s.color} stopOpacity="0.10" />
              <stop offset="1" stopColor={s.color} stopOpacity="0" />
            </linearGradient>
          ))}
        </defs>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={pad.l} x2={W - pad.r} y1={y(t)} y2={y(t)} className="grid" />
            <text x={pad.l - 10} y={y(t) + 4} textAnchor="end" className="axis">{compact(t)}</text>
          </g>
        ))}
        {data.map((d, i) => i % step === 0 && (
          <text key={i} x={x(i)} y={H - 6} textAnchor="middle" className="axis">{d.label}</text>
        ))}
        {series.map((s) => (
          <g key={s.key}>
            {area && <path d={`${path(s.key)} L${x(data.length - 1)},${H - pad.b} L${pad.l},${H - pad.b} Z`} fill={`url(#${id}-${s.key})`} />}
            <path d={path(s.key)} fill="none" stroke={s.color} strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
          </g>
        ))}
        {hover != null && (
          <g>
            <line x1={x(hover)} x2={x(hover)} y1={pad.t} y2={H - pad.b} className="crosshair" />
            {series.map((s) => (
              <circle key={s.key} cx={x(hover)} cy={y(val(data[hover], s.key))} r="4.5" fill="var(--panel)" stroke={s.color} strokeWidth="1.75" vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        )}
      </svg>
      {hover != null && (
        <div className="tooltip" style={{ left: `${(x(hover) / W) * 100}%` }}>
          <div className="tt-label">{data[hover].label}</div>
          {series.map((s) => (
            <div key={s.key} className="tt-row">
              <i style={{ background: s.color }} />
              {s.label && <span>{s.label}</span>}
              <b>{format(val(data[hover], s.key))}</b>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export function Sparkline({ values, color = 'var(--brand)', width = 96, height = 32 }: { values: number[]; color?: string; width?: number; height?: number }) {
  const lo = Math.min(...values), hi = Math.max(...values)
  const pts = values.map((v, i) => `${(i / (values.length - 1)) * width},${height - 2 - ((v - lo) / (hi - lo || 1)) * (height - 4)}`)
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} preserveAspectRatio="none" className="spark">
      <polyline points={pts.join(' ')} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export type DonutSlice = { name: string; value: number; color: string }

export function Donut({ data, size = 168, label = 'Spent' }: { data: DonutSlice[]; size?: number; label?: string }) {
  const total = data.reduce((s, d) => s + d.value, 0)
  const r = 64, c = 2 * Math.PI * r
  let off = 0
  return (
    <svg className="donut" width={size} height={size} viewBox="0 0 168 168">
      <circle cx="84" cy="84" r={r} fill="none" stroke="var(--line)" strokeWidth="14" />
      {data.map((d) => {
        const len = (d.value / total) * c
        const el = (
          <circle key={d.name} cx="84" cy="84" r={r} fill="none" stroke={d.color} strokeWidth="14"
            strokeDasharray={`${Math.max(len - 2, 0)} ${c}`} strokeDashoffset={-off} transform="rotate(-90 84 84)" />
        )
        off += len
        return el
      })}
      <text x="84" y="80" textAnchor="middle" className="donut-sub">{label}</text>
      <text x="84" y="100" textAnchor="middle" className="donut-val">{fmt(total, { maximumFractionDigits: 0 })}</text>
    </svg>
  )
}

export function Toggle({ on, onChange }: { on: boolean; onChange: (v: boolean) => void }) {
  return <button className={`toggle ${on ? 'on' : ''}`} onClick={() => onChange(!on)} aria-pressed={on}><i /></button>
}

/* ---------- Select: custom dropdown (button + listbox) ---------- */
export type SelectOption = { value: string; label: string; sub?: string; meta?: string; color?: string }

export function Select({ value, options, onChange, label }: { value: string; options: SelectOption[]; onChange: (v: string) => void; label?: string }) {
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const listId = useId()
  const current = options.find((o) => o.value === value) ?? options[0]

  useEffect(() => {
    if (!open) return
    setActive(Math.max(0, options.findIndex((o) => o.value === value)))
    const close = (e: globalThis.MouseEvent) => { if (!ref.current?.contains(e.target as Node)) setOpen(false) }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [open, options, value])

  const pick = (v: string) => { onChange(v); setOpen(false) }
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') { setOpen(false); return }
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      if (!open) { setOpen(true); return }
      setActive((i) => (i + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length)
    }
    if ((e.key === 'Enter' || e.key === ' ') && open) { e.preventDefault(); pick(options[active].value) }
  }

  const Row = ({ o }: { o: SelectOption }) => (
    <>
      <span className="sel-dot" style={{ background: o.color || 'var(--brand-2)' }}>{o.label[0]}</span>
      <span className="sel-text"><b>{o.label}</b>{o.sub && <small>{o.sub}</small>}</span>
      {o.meta && <span className="sel-meta">{o.meta}</span>}
    </>
  )

  return (
    <div className={`select ${open ? 'open' : ''}`} ref={ref}>
      <button type="button" className="select-trigger" aria-haspopup="listbox" aria-expanded={open} aria-controls={listId} aria-label={label}
        onClick={() => setOpen(!open)} onKeyDown={onKey}>
        <Row o={current} />
        <span className="sel-chev"><Icon name="chevron" size={16} /></span>
      </button>
      {open && (
        <ul className="select-menu" role="listbox" id={listId}>
          {options.map((o, i) => (
            <li key={o.value} role="option" aria-selected={o.value === value} className={`${i === active ? 'active' : ''} ${o.value === value ? 'on' : ''}`}
              onMouseEnter={() => setActive(i)} onMouseDown={(e) => { e.preventDefault(); pick(o.value) }}>
              <Row o={o} />
              {o.value === value && <span className="sel-check"><Icon name="check" size={15} /></span>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
