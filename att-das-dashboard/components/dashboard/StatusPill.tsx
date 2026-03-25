'use client'

const STATUS_LABELS: Record<
  'complete' | 'in_progress' | 'pending_access' | 'not_started',
  string
> = {
  complete: 'Complete',
  in_progress: 'In Progress',
  pending_access: 'Pending Access',
  not_started: 'Not Started',
}

const STATUS_STYLES: Record<
  'complete' | 'in_progress' | 'pending_access' | 'not_started',
  string
> = {
  complete:
    'bg-brand-green/10 text-brand-green ring-1 ring-brand-green/20',
  in_progress:
    'bg-brand-amber/10 text-brand-amber ring-1 ring-brand-amber/20',
  pending_access:
    'bg-brand-red/10 text-brand-red ring-1 ring-brand-red/20',
  not_started:
    'bg-[#F0EEEB] text-[#8A8A8A] ring-1 ring-[#E8E5E0]',
}

export type StatusPillProps = {
  status: 'complete' | 'in_progress' | 'pending_access' | 'not_started'
  className?: string
}

export function StatusPill({ status, className = '' }: StatusPillProps) {
  return (
    <span
      className={`inline-flex items-center rounded-md px-2.5 py-1 text-[11px] font-semibold ${STATUS_STYLES[status]} ${className}`.trim()}
    >
      <span
        className="mr-1.5 h-1.5 w-1.5 rounded-full"
        style={{
          backgroundColor: status === 'complete' ? '#2D6A2D' : status === 'in_progress' ? '#D48B30' : status === 'pending_access' ? '#8B1A1A' : '#8A8A8A',
        }}
      />
      {STATUS_LABELS[status]}
    </span>
  )
}
