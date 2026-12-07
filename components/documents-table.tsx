'use client'

import { useState } from 'react'
import * as D from '@/lib/data'
import { Icon, Card } from '@/components/ui'
import { Tabs, Empty } from '@/components/shared'

export function DocumentsTable({ documents = D.documents }: { documents?: typeof D.documents }) {
  const [kind, setKind] = useState('All')
  const docs = documents.filter((d) => kind === 'All' || d.kind === kind)
  return (
    <Card className="flush" title="Statements & documents" action={<Tabs tabs={['All', 'Statements', 'Tax', 'Notices', 'Agreements']} value={kind} onChange={setKind} />}>
      {docs.length ? (
        <table className="table">
          <thead><tr><th>Name</th><th>Type</th><th>Account</th><th>Date</th><th className="r">Size</th><th /></tr></thead>
          <tbody>
            {docs.map((d) => (
              <tr key={d.name}>
                <td><div className="row gap"><span className="file-ic">PDF</span><b>{d.name}</b>{d.isNew && <span className="pill brand">New</span>}</div></td>
                <td><span className="pill">{d.kind}</span></td>
                <td className="muted">{d.account}</td>
                <td className="muted">{d.date}</td>
                <td className="r muted">{d.size}</td>
                <td className="r"><button className="icon-btn light" aria-label={`Download ${d.name}`}><Icon name="download" size={15} /></button></td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : <Empty icon="folder" title="No documents" text="Nothing of this type yet." />}
    </Card>
  )
}
