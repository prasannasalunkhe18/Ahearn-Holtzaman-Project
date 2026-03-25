'use client'

import { useMemo, useCallback } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  type ColumnDef,
  type SortingState,
  flexRender,
} from '@tanstack/react-table'
import { useState } from 'react'

export interface WeeklyProductionRow {
  period: string
  scheduledHrs: number
  shiftsCompleted: number
  shiftsTotal: number
  lostTime: number
  production: number
  pct: number
  isBlackout: boolean
  isWeekend: boolean
  dateStart: string
  dateEnd: string
}

function fmt(n: number): string {
  return n % 1 === 0 ? n.toLocaleString() : n.toLocaleString(undefined, { minimumFractionDigits: 1, maximumFractionDigits: 2 })
}

function SortIcon({ direction }: { direction: false | 'asc' | 'desc' }) {
  if (!direction) {
    return (
      <svg className="ml-1 inline h-3 w-3 text-[#C0BDB8]" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
        <path d="M8 3l4 5H4l4-5zm0 10l-4-5h8l-4 5z" />
      </svg>
    )
  }
  return (
    <svg className="ml-1 inline h-3 w-3 text-brand-red" viewBox="0 0 16 16" fill="currentColor" aria-hidden>
      {direction === 'asc' ? <path d="M8 3l4 5H4l4-5z" /> : <path d="M8 13l-4-5h8l-4 5z" />}
    </svg>
  )
}

export function WeeklyProductionTable({ data }: { data: WeeklyProductionRow[] }) {
  const [sorting, setSorting] = useState<SortingState>([{ id: 'dateStart', desc: true }])

  const columns = useMemo<ColumnDef<WeeklyProductionRow, unknown>[]>(
    () => [
      {
        accessorKey: 'period',
        header: 'Period',
        cell: (info) => {
          const row = info.row.original
          return (
            <span className="flex items-center gap-2">
              <span className="text-sm text-[#5A5A5A]">{info.getValue() as string}</span>
              {row.isBlackout && (
                <span className="rounded-md bg-red-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-red-500 ring-1 ring-red-100">
                  Blackout
                </span>
              )}
              {row.isWeekend && (
                <span className="rounded-md bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-amber-600 ring-1 ring-amber-100">
                  55hr
                </span>
              )}
            </span>
          )
        },
        size: 340,
      },
      {
        accessorKey: 'scheduledHrs',
        header: 'Sched Hrs',
        cell: (info) => <span className="tabular-nums">{fmt(info.getValue() as number)}</span>,
        size: 100,
      },
      {
        id: 'shifts',
        header: 'Shifts',
        accessorFn: (row) => row.shiftsCompleted,
        cell: (info) => {
          const row = info.row.original
          return (
            <span className="tabular-nums">
              {row.shiftsCompleted}/{row.shiftsTotal}
            </span>
          )
        },
        size: 80,
      },
      {
        accessorKey: 'lostTime',
        header: 'Lost Time',
        cell: (info) => <span className="tabular-nums text-red-500 font-medium">{fmt(info.getValue() as number)}</span>,
        size: 100,
      },
      {
        accessorKey: 'production',
        header: 'Production',
        cell: (info) => {
          const val = info.getValue() as number
          return (
            <span className={`tabular-nums font-semibold ${val > 0 ? 'text-brand-green' : 'text-[#C0BDB8]'}`}>
              {fmt(val)}
            </span>
          )
        },
        size: 110,
      },
      {
        accessorKey: 'pct',
        header: '% Completed',
        cell: (info) => {
          const val = info.getValue() as number
          return (
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-12 overflow-hidden rounded-full bg-[#E8E5E0]">
                <div
                  className="h-1.5 rounded-full transition-all"
                  style={{
                    width: `${Math.min(val, 100)}%`,
                    backgroundColor: val > 30 ? '#2D6A2D' : val > 0 ? '#D48B30' : '#E8E5E0',
                  }}
                />
              </div>
              <span className="tabular-nums text-xs">{val.toFixed(1)}%</span>
            </div>
          )
        },
        size: 130,
      },
      {
        accessorKey: 'dateStart',
        header: 'Start Date',
        cell: () => null,
        enableHiding: true,
      },
    ],
    [],
  )

  const table = useReactTable({
    data,
    columns,
    state: { sorting, columnVisibility: { dateStart: false } },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const handleExportCSV = useCallback(() => {
    const headers = ['Period', 'Sched Hrs', 'Shifts Completed', 'Shifts Total', 'Lost Time', 'Production', '% Completed', 'Blackout', 'Weekend', 'Date Start', 'Date End']
    const rows = data.map((r) => [
      `"${r.period}"`,
      r.scheduledHrs,
      r.shiftsCompleted,
      r.shiftsTotal,
      r.lostTime,
      r.production,
      r.pct,
      r.isBlackout,
      r.isWeekend,
      r.dateStart,
      r.dateEnd,
    ])
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n')
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'weekly-production.csv'
    a.click()
    URL.revokeObjectURL(url)
  }, [data])

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <h2 className="font-heading text-xl font-bold text-[#1A1A1A]">Weekly Production Log</h2>
        <button
          onClick={handleExportCSV}
          className="flex items-center gap-2 rounded-lg border border-[#E8E5E0] bg-gradient-to-b from-white to-[#F8F7F5] px-3 py-1.5 text-xs font-medium text-[#5A5A5A] shadow-sm transition-all hover:border-[#D5D0C8] hover:shadow-md hover:text-brand-red active:scale-[0.98]"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="M12 16V4m0 12-4-4m4 4 4-4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Export CSV
        </button>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-[#E8E5E0] shadow-sm">
        <table className="modern-table w-full border-collapse text-sm">
          <thead>
            {table.getHeaderGroups().map((hg) => (
              <tr key={hg.id}>
                {hg.headers.map((header) => (
                  <th
                    key={header.id}
                    className="cursor-pointer select-none transition-colors hover:text-[#5A5A5A]"
                    onClick={header.column.getToggleSortingHandler()}
                    style={{ width: header.getSize() }}
                  >
                    {flexRender(header.column.columnDef.header, header.getContext())}
                    <SortIcon direction={header.column.getIsSorted()} />
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => {
              const isZero = row.original.production === 0
              return (
                <tr
                  key={row.id}
                  className={isZero ? 'bg-red-50/40' : ''}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id}>
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>
    </div>
  )
}
