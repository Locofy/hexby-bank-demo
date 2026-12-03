// LSG Bank mark: a rounded tile with a stacked-bar "S" made of three offset strokes.
export function Logo({ size = 28, mono = false }: { size?: number; mono?: boolean }) {
  const fg = '#fff'
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      {!mono && <rect width="32" height="32" rx="9" fill="#e5484d" />}
      <rect x="9" y="8" width="14" height="4" rx="2" fill={fg} />
      <rect x="9" y="14" width="14" height="4" rx="2" fill={fg} fillOpacity={0.7} />
      <rect x="9" y="20" width="14" height="4" rx="2" fill={fg} fillOpacity={0.45} />
      <rect x="9" y="8" width="4" height="10" rx="2" fill={fg} />
      <rect x="19" y="14" width="4" height="10" rx="2" fill={fg} fillOpacity={0.7} />
    </svg>
  )
}
