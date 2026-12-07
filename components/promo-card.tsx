'use client'

export function PromoCard({ onLearnMore }: { onLearnMore?: () => void }) {
  return (
    <div className="card offer">
      <span className="offer-tag">For you</span>
      <b className="offer-title">LSG Business Checking</b>
      <p className="offer-text">Keep payroll and invoices separate. No monthly fee for 12 months.</p>
      <button className="btn ghost sm offer-btn" onClick={onLearnMore}>Learn more</button>
    </div>
  )
}
