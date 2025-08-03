"use client"

import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from "recharts"

interface ChartData {
  period: string
  value: number
  growth: number
}

interface PortfolioChartProps {
  data: ChartData[]
  tenure: string
}

export function PortfolioChart({ data, tenure }: PortfolioChartProps) {
  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload
      return (
        <div className="bg-slate-800/90 backdrop-blur-lg p-4 border border-white/20 rounded-lg shadow-2xl">
          <p className="font-medium text-white text-lg">{label}</p>
          <p className="text-cyan-400 font-semibold">Value: ${data.value.toLocaleString()}</p>
          <p className={`font-semibold ${data.growth >= 0 ? "text-green-400" : "text-red-400"}`}>
            Growth: {data.growth >= 0 ? "+" : ""}
            {data.growth.toFixed(2)}%
          </p>
        </div>
      )
    }
    return null
  }

  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
        <defs>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
        <XAxis
          dataKey="period"
          tick={{ fontSize: 12, fill: "#9CA3AF" }}
          angle={-45}
          textAnchor="end"
          height={60}
          stroke="#6B7280"
        />
        <YAxis
          tick={{ fontSize: 12, fill: "#9CA3AF" }}
          tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
          stroke="#6B7280"
        />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="value"
          stroke="#06b6d4"
          strokeWidth={3}
          fill="url(#colorValue)"
          dot={{ fill: "#06b6d4", strokeWidth: 2, r: 6 }}
          activeDot={{ r: 8, stroke: "#06b6d4", strokeWidth: 3, fill: "#0891b2" }}
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}
