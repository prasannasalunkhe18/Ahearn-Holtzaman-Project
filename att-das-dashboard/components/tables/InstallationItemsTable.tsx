'use client'

import { useMemo, useCallback } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table'
import { useState } from 'react'
import { StatusPill } from '@/components/dashboard/StatusPill'

type InstallationItem = {
  category: string
  unit: string
  totalScope: number | null
  installed: number | null
  balance: number
  pct: number
  status: 'complete' | 'in_progress' | 'pending_access' | 'not_started'
  notes?: string
}

const STATUS_ORDER: Record<InstallationItem['status'], number> = {
  pending_access: 0,
  in_progress: 1,
  not_started: 2,
  complete: 3,
}

const columnHelper = createColumnHelper<InstallationItem>()

function fmt(val: number | null): string {
  return val === null ? '—' : val.toLocaleString()
}

export function InstallationItemsTable({ items }: { items: InstallationItem[] }) {
  const [sorting, setSorting] = useState<SortingState>([
    { id: 'status', desc: false },
  ])

  const columns = useMemo(
    () => [
      columnHelper.accessor('category', {
        header: 'Item',
        cell: (info) => (
          <span className="font-medium text-[#1A1A1A]">{info.getValue()}</span>
        ),
      }),
      columnHelper.accessor('totalScope', {
        header: 'Total Scope',
        cell: (info) => <span className="tabular-nums">{fmt(info.getValue())}</span>,
      }),
      columnHelper.accessor('installed', {
        header: 'Installed',
        cell: (info) => <span className="tabular-nums">{fmt(info.getValue())}</span>,
      }),
      columnHelper.accessor('balance', {
        header: 'Balance',
        cell: (info) => {
          const val = info.getValue()
          return (
            <span className={`tabular-nums font-medium ${val > 0 ? 'text-brand-amber' : 'text-[#8A8A8A]'}`}>
              {val.toLocaleString()}
            </span>
          )
        },
      }),
      columnHelper.accessor('unit', {
        header: 'Unit',
        enableSorting: false,
      }),
      columnHelper.accessor('pct', {
        header: '% Complete',
        cell: (info) => {
          const val = info.getValue()
          const barColor = val === 100 ? '#2D6A2D' : val > 0 ? '#D48B30' : '#E8E5E0'
          return (
            <div className="flex items-center gap-2">
              <div className="h-1.5 w-16 overflow-hidden rounded-full bg-[#E8E5E0]">
                <div
                  className="h-1.5 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(val, 100)}%`, backgroundColor: barColor }}
                />
              </div>
              <span className="text-xs tabular-nums text-[#5A5A5A]">{val}%</span>
            </div>
          )
        },
      }),
      columnHelper.accessor('status', {
        header: 'Status',
        cell: (info) => <StatusPill status={info.getValue()} />,
        sortingFn: (rowA, rowB) =>
          STATUS_ORDER[rowA.original.status] - STATUS_ORDER[rowB.original.status],
      }),
      columnHelper.accessor('notes', {
        header: 'Notes',
        enableSorting: false,
        cell: (info) => (
          <span className="text-[#8A8A8A]">{info.getValue() ?? ''}</span>
        ),
      }),
    ],
    [],
  )

  const table = useReactTable({
    data: items,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const exportCSV = useCallback(() => {
    const headers = ['Item', 'Total Scope', 'Installed', 'Balance', 'Unit', '% Complete', 'Status', 'Notes']
    const rows = items.map((item) => [
      item.category,
      item.totalScope ?? '',
      item.installed ?? '',
      item.balance,
      item.unit,
      item.pct,
      item.status.replace(/_/g, ' '),
      item.notes ?? '',
    ])

    const csvContent = [headers, ...rows]
      .map((row) =>
        row.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','),
      )
      .join('\n')

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'installation-items.csv'
    link.click()
    URL.revokeObjectURL(url)
  }, [items])

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <p className="text-sm text-[#8A8A8A]">
          {items.length} items &middot;{' '}
          <span className="text-brand-green font-medium">{items.filter((i) => i.status === 'complete').length} complete</span>
        </p>
        <button
          onClick={exportCSV}
          className="flex items-center gap-2 rounded-lg border border-[#E8E5E0] bg-gradient-to-b from-white to-[#F8F7F5] px-3 py-1.5 text-xs font-medium text-[#5A5A5A] shadow-sm transition-all hover:border-[#D5D0C8] hover:shadow-md hover:text-brand-red active:scale-[0.98]"
        >
          <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 16V4m0 12-4-4m4 4 4-4M4 20h16" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Export CSV
        </button>
      </div>

      <div className="overflow-x-auto rounded-2xl border border-[#E8E5E0] shadow-sm">
        <table className="modern-table w-full text-left text-sm">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    onClick={header.column.getToggleSortingHandler()}
                    style={{ cursor: header.column.getCanSort() ? 'pointer' : 'default' }}
                  >
                    <div className="flex items-center gap-1">
                      {flexRender(header.column.columnDef.header, header.getContext())}
                      {header.column.getIsSorted() === 'asc' && (
                        <span className="text-brand-amber">&#9650;</span>
                      )}
                      {header.column.getIsSorted() === 'desc' && (
                        <span className="text-brand-amber">&#9660;</span>
                      )}
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id}>
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="whitespace-nowrap">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
