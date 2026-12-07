'use client'

import * as D from '@/lib/data'
import { Icon, Card, Toggle } from '@/components/ui'

const controls: [string, string, string, 'frozen' | 'online' | 'intl' | 'nfc', boolean][] = [
  ['lock', 'Freeze card', 'Temporarily block all transactions', 'frozen', false],
  ['globe', 'Online payments', 'Allow card-not-present purchases', 'online', true],
  ['plane', 'International use', 'Transactions outside the US', 'intl', false],
  ['card', 'Contactless', 'Tap to pay up to $250', 'nfc', true],
]

export function CardControls({ card: c = D.cards[0], onChange }: { card?: D.BankCardData; onChange?: (patch: Partial<D.BankCardData>) => void }) {
  return (
    <Card title="Card controls">
      <div className="settings-list">
        {controls.map(([ic, l, d, key, def]) => (
          <div key={key}><span className="set-ic"><Icon name={ic} size={16} /></span><div><b>{l}</b><span>{d}</span></div><Toggle on={c[key] ?? def} onChange={(v) => onChange?.({ [key]: v })} /></div>
        ))}
      </div>
      <div className="card-actions">
        {[['eye', 'Details'], ['lock', 'Change PIN'], ['receipt', 'Statement'], ['shield', 'Report lost']].map(([i, l]) => (
          <button key={l}><span><Icon name={i} size={16} /></span>{l}</button>
        ))}
      </div>
    </Card>
  )
}
