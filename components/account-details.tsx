'use client'

import * as D from '@/lib/data'
import { Card } from '@/components/ui'

export function AccountDetails({ account: sel = D.accounts[0] }: { account?: (typeof D.accounts)[number] }) {
  return (
    <Card title="Account details" action={<button className="link sm">Copy</button>}>
      <dl className="details">
        {[['Account holder', D.user.name], ['Account number', sel.number], ['Routing number', '•••• 0219'], ['Type', sel.type], ['Opened', 'March 14, 2021'], ['Statements', 'Monthly · e-delivery']].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
      </dl>
    </Card>
  )
}
