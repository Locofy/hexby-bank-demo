'use client'

import { useState } from 'react'
import * as D from '@/lib/data'
import { Icon } from '@/components/ui'
import { MerchantIcon } from '@/components/shared'

export function RewardCard({ offer: o = D.offers[0] }: { offer?: (typeof D.offers)[number] }) {
  const [activated, setActivated] = useState(false)
  return (
    <div className="card offer">
      <div className="row between"><MerchantIcon category={o.category} size={42} /><span className="pill">Ends {o.ends}</span></div>
      <b>{o.name}</b>
      <h3 className="offer-val">{o.value}</h3>
      <p className="muted sm">{o.desc}</p>
      <button className={`btn sm ${activated ? 'ghost' : ''}`} onClick={() => setActivated(true)}>
        {activated ? <><Icon name="check" size={14} />Activated</> : 'Activate offer'}
      </button>
    </div>
  )
}
