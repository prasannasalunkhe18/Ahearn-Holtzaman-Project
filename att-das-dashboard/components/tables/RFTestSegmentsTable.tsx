'use client'

import { useMemo } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  flexRender,
  createColumnHelper,
} from '@tanstack/react-table'

type RFTestSegment = {
  segment: string
  approxLength: number | null
  status: string
  notes: string
}

const STATUS_COLORS: Record<string, string> = {
  completed: 'bg-brand-green/20 text-brand-green border-brand-green',
  in_progress: 'bg-brand-amber/20 text-brand-amber border-brand-amber',
}

const STATUS_LABELS: Record<string, string> = {
  completed: 'Completed',
  in_progress: 'In Progress',
}

const columnHelper = createColumnHelper<RFTestSegment>()

export function RFTestSegmentsTable({ segments }: { segments: RFTestSegment[] }) {
  const columns = useMemo(
    () => [
      columnHelper.accessor('segment', {
        header: 'Segment',
        cell: (info) => (
          <span className="font-medium text-[#1A1A1A]">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor('approxLength', {
        header: 'Approx Length (ft)',
        cell: (info) => {
          const val = info.getValue()
          return val !== null ? val.toLocaleString() : '—'
        },
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: (info) => {
          const val = info.getValue()
          const colorClass = STATUS_COLORS[val] ?? 'bg-[#F5F4F0] text-[#8A8A8A] border-[#E8E5E0]'
          const label = STATUS_LABELS[val] ?? val
          return (
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-medium ${colorClass}`}
            >
              {label}
            </span>
          )
        },
      }),
      columnHelper.accessor('notes', {
        header: 'Notes',
        cell: (info) => (
          <span className="text-[#8A8A8A]">{info.getValue()}</span>
        ),
      }),
    ],
    [],
  )

  const table = useReactTable({
    data: segments,
    columns,
    getCoreRowModel: getCoreRowModel(),
  })

  return (
    <div className="overflow-x-auto rounded-lg border border-[#E8E5E0]">
      <table className="w-full text-left text-sm">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id} className="bg-[#F8F7F5]">
              {headerGroup.headers.map((header) => (
                <th
                  key={header.id}
                  className="whitespace-nowrap px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#8A8A8A]"
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody className="divide-y divide-[#E8E5E0]">
          {table.getRowModel().rows.map((row) => (
            <tr
              key={row.id}
              className="transition-colors hover:bg-[#F8F7F5]"
            >
              {row.getVisibleCells().map((cell) => (
                <td
                  key={cell.id}
                  className="whitespace-nowrap px-4 py-3 text-[#5A5A5A]"
                >
                  {flexRender(cell.column.columnDef.cell, cell.getContext())}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
