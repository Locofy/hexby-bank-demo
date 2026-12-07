'use client'

import type { CSSProperties } from 'react'
import { Icon } from '@/components/ui'
import { Section } from '@/components/shared'

const qaHue: Record<string, string> = {}
const quickActions = [
  ['plus', 'Add money', 'payments'], ['swap', 'Transfer', 'payments'], ['list', 'Statements', 'accounts'],
  ['card', 'Pay card', 'cards'], ['lock', 'Freeze card', 'cards'], ['receipt', 'Pay bills', 'payments'],
  ['globe', 'Send abroad', 'payments'], ['phone', 'Mobile top-up', 'payments'], ['chart', 'Invest', 'investments'],
]

export function QuickActions({ onSelect }: { onSelect?: (page: string) => void }) {
  return (
    <Section title="Quick actions" action={<button className="link sm">Customise</button>}>
      <div className="qa-grid">
        {quickActions.map(([i, l, p]) => (
          <button key={l} className="qa" style={{ '--qa': qaHue[l] ?? '#e5484d' } as CSSProperties} onClick={() => onSelect?.(p)}><span><Icon name={i} size={18} /></span>{l}</button>
        ))}
      </div>
    </Section>
  )
}
