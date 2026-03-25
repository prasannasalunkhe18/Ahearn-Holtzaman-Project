'use client'

import { useMemo } from 'react'
import ReactECharts from 'echarts-for-react'
import type { EChartsOption } from 'echarts'

interface DataRow {
  period: string
  scheduledHrs: number
  lostTime: number
  production: number
  pct: number
  isBlackout: boolean
  isWeekend: boolean
}

export type ProductionLostTimeChartProps = {
  data: DataRow[]
}

function extractWeekLabel(period: string): string {
  const match = period.match(/\((\d{2}\/\d{2})/)
  return match ? match[1] : period.slice(0, 5)
}

export function ProductionLostTimeChart({ data }: ProductionLostTimeChartProps) {
  const option = useMemo<EChartsOption>(() => {
    const labels = data.map((d) => extractWeekLabel(d.period))
    const productionValues = data.map((d) => d.production)
    const lostTimeValues = data.map((d) => d.lostTime)

    const blackoutIndices = new Set(
      data.map((d, i) => (d.isBlackout ? i : -1)).filter((i) => i >= 0)
    )

    return {
      backgroundColor: 'transparent',
      tooltip: {
        trigger: 'axis',
        backgroundColor: '#FFFFFF',
        borderColor: '#E8E5E0',
        textStyle: { color: '#1A1A1A', fontSize: 12 },
        formatter(params: unknown) {
          const items = params as Array<{
            dataIndex: number
            axisValueLabel: string
            marker: string
            seriesName: string
            value: number
          }>
          if (!items?.length) return ''
          const idx = items[0].dataIndex
          const row = data[idx]
          const header = `<div style="font-weight:600;margin-bottom:4px">${row.period}</div>`
          const lines = [
            `Scheduled: <b>${row.scheduledHrs} hrs</b>`,
            `Production: <b>${row.production} hrs</b>`,
            `Lost Time: <b>${row.lostTime} hrs</b>`,
            `Efficiency: <b>${row.pct.toFixed(1)}%</b>`,
          ]
          if (row.isBlackout) lines.push('<span style="color:#ff6b6b">⬤ Blackout Week</span>')
          if (row.isWeekend) lines.push('<span style="color:#D48B30">⬤ Weekend Outage</span>')
          return header + lines.join('<br/>')
        },
      },
      legend: {
        bottom: 0,
        textStyle: { color: '#5A5A5A', fontSize: 11 },
        data: ['Production Hrs', 'Lost Time'],
      },
      grid: {
        left: 50,
        right: 20,
        top: 20,
        bottom: 60,
      },
      xAxis: {
        type: 'category',
        data: labels,
        axisLabel: {
          color: '#5A5A5A',
          fontSize: 10,
          rotate: labels.length > 20 ? 45 : 0,
        },
        axisLine: { lineStyle: { color: '#E8E5E0' } },
        axisTick: { lineStyle: { color: '#E8E5E0' } },
      },
      yAxis: {
        type: 'value',
        name: 'Hours',
        nameTextStyle: { color: '#5A5A5A', fontSize: 11 },
        axisLabel: { color: '#5A5A5A', fontSize: 11 },
        splitLine: { lineStyle: { color: '#E8E5E0', type: 'dashed' } },
        axisLine: { show: false },
      },
      dataZoom: [
        {
          type: 'slider',
          show: data.length > 20,
          height: 18,
          bottom: 32,
          borderColor: '#E8E5E0',
          backgroundColor: '#F8F7F5',
          fillerColor: 'rgba(139,26,26,0.12)',
          handleStyle: { color: '#8B1A1A' },
          textStyle: { color: '#5A5A5A' },
          start: data.length > 20 ? Math.max(0, ((data.length - 20) / data.length) * 100) : 0,
          end: 100,
        },
      ],
      series: [
        {
          name: 'Production Hrs',
          type: 'bar',
          stack: 'total',
          data: productionValues.map((v, i) => ({
            value: v,
            itemStyle: blackoutIndices.has(i)
              ? {
                  color: '#8B1A1A',
                  decal: {
                    symbol: 'rect',
                    dashArrayX: [1, 0],
                    dashArrayY: [2, 5],
                    rotation: Math.PI / 4,
                    color: 'rgba(0,0,0,0.06)',
                  },
                }
              : { color: '#8B1A1A' },
          })),
          emphasis: { itemStyle: { color: '#A52A2A' } },
          barMaxWidth: 28,
        },
        {
          name: 'Lost Time',
          type: 'bar',
          stack: 'total',
          data: lostTimeValues.map((v, i) => ({
            value: v,
            itemStyle: blackoutIndices.has(i)
              ? {
                  color: '#D48B30',
                  decal: {
                    symbol: 'rect',
                    dashArrayX: [1, 0],
                    dashArrayY: [2, 5],
                    rotation: Math.PI / 4,
                    color: 'rgba(0,0,0,0.06)',
                  },
                }
              : { color: '#D48B30' },
          })),
          emphasis: { itemStyle: { color: '#E6A040' } },
          barMaxWidth: 28,
        },
      ],
    }
  }, [data])

  return (
    <ReactECharts
      option={option}
      style={{ height: 400, width: '100%' }}
      opts={{ renderer: 'canvas' }}
    />
  )
}
