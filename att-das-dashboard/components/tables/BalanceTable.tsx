'use client'

import { useMemo } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getSortedRowModel,
  flexRender,
  createColumnHelper,
  type SortingState,
} from '@tanstack/react-table'
import { useState } from 'react'

type BalanceItem = {
  item: string
  pctComplete?: number
  shiftType?: string
  shift?: string
  hoursRequired: number
  shiftsRequired: number
}

const columnHelper = createColumnHelper<BalanceItem>()

export function BalanceTable({ items, showCompletion = true }: { items: BalanceItem[]; showCompletion?: boolean }) {
  const [sorting, setSorting] = useState<SortingState>([])

  const columns = useMemo(() => {
    const cols = [
      columnHelper.accessor('item', {
        header: 'Item',
        cell: (info) => <span className="font-medium text-[#1A1A1A]">{info.getValue()}</span>,
      }),
    ]

    if (showCompletion) {
      cols.push(
        columnHelper.accessor('pctComplete', {
          header: '% Complete',
          cell: (info) => {
            const val = info.getValue() ?? 0
            return (
              <div className="flex items-center gap-2">
                <div className="h-1.5 w-14 rounded-full bg-[#E8E5E0]">
                  <div
                    className="h-1.5 rounded-full"
                    style={{
                      width: `${Math.min(val, 100)}%`,
                      backgroundColor: val === 100 ? '#2D6A2D' : val > 0 ? '#D48B30' : '#E8E5E0',
                    }}
                  />
                </div>
                <span className="text-xs tabular-nums text-[#5A5A5A]">{val}%</span>
              </div>
            )
          },
        }) as never,
      )
    }

    cols.push(
      columnHelper.accessor((r) => r.shiftType ?? r.shift ?? '', {
        id: 'shiftType',
        header: 'Shift Type',
        cell: (info) => <span className="text-[#8A8A8A]">{info.getValue()}</span>,
      }) as never,
      columnHelper.accessor('hoursRequired', {
        header: 'Hours Req.',
        cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
      }) as never,
      columnHelper.accessor('shiftsRequired', {
        header: '# of 5-Hr Shifts',
        cell: (info) => <span className="tabular-nums">{info.getValue()}</span>,
      }) as never,
    )

    return cols
  }, [showCompletion])

  const table = useReactTable({
    data: items,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  return (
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
                  {flexRender(header.column.columnDef.header, header.getContext())}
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
  )
}
