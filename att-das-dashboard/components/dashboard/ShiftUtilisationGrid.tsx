'use client'

const SHIFT_TIERS = [
  {
    weeks: 21,
    label: 'Blackout (0/4 shifts)',
    bg: 'rgba(139,26,26,0.20)',
    border: 'rgba(139,26,26,0.40)',
  },
  {
    weeks: 17,
    label: '1 of 4 shifts',
    bg: 'rgba(212,139,48,0.20)',
    border: 'rgba(212,139,48,0.40)',
  },
  {
    weeks: 8,
    label: '2 of 4 shifts',
    bg: 'rgba(232,229,224,0.65)',
    border: 'rgba(232,229,224,0.95)',
  },
  {
    weeks: 8,
    label: '3 of 4 shifts',
    bg: 'rgba(232,229,224,0.65)',
    border: 'rgba(232,229,224,0.95)',
  },
  {
    weeks: 6,
    label: 'Full (4/4 shifts)',
    bg: 'rgba(45,106,45,0.20)',
    border: 'rgba(45,106,45,0.40)',
  },
] satisfies ReadonlyArray<{ weeks: number; label: string; bg: string; border: string }>

export function ShiftUtilisationGrid() {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
      {SHIFT_TIERS.map((tier) => (
        <div
          key={tier.label}
          className="flex flex-col items-center justify-center rounded-lg border px-4 py-5 text-center"
          style={{ backgroundColor: tier.bg, borderColor: tier.border }}
        >
          <span className="font-heading text-3xl text-[#1A1A1A]">{tier.weeks}</span>
          <span className="mt-1 text-xs leading-tight text-[#5A5A5A]">
            {tier.weeks === 1 ? 'week' : 'weeks'}
          </span>
          <span className="mt-2 text-[11px] leading-snug text-[#8A8A8A]">{tier.label}</span>
        </div>
      ))}
    </div>
  )
}
