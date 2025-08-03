// components/TransactionBarChart.tsx
import React from 'react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

type Props = {
  data: { label: string; value: number }[]
}

export default function TransactionBarChart({ data }: Props) {
  return (
    <div className="w-full h-[300px] bg-white p-4">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <XAxis
            dataKey="label"
            tick={{ fill: '#2E5FFF', fontSize: 14 }}
            tickLine={false}
            axisLine={false}
          />
          <YAxis
            scale="log"
            domain={[1, 'auto']}
            tick={{ fill: '#2E5FFF', fontSize: 14 }}
            tickFormatter={(v) => {
              if (v >= 1_000_000) return `${v / 1_000_000}000K`
              if (v >= 1_000) return `${v / 1_000}K`
              return `${v}`
            }}
          />
          <Tooltip />
          <Bar dataKey="value" fill="#2E5FFF" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
