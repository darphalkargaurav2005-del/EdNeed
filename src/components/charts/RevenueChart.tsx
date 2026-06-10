import React from 'react';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, Cell
} from 'recharts';

const data = [
  { month: 'Jul', revenue: 42000, students: 48 },
  { month: 'Aug', revenue: 58000, students: 62 },
  { month: 'Sep', revenue: 71000, students: 78 },
  { month: 'Oct', revenue: 65000, students: 71 },
  { month: 'Nov', revenue: 89000, students: 95 },
  { month: 'Dec', revenue: 94000, students: 103 },
  { month: 'Jan', revenue: 112000, students: 124 },
  { month: 'Feb', revenue: 128000, students: 141 },
];

interface RevenueChartProps {
  compact?: boolean;
}

export default function RevenueChart({ compact = false }: RevenueChartProps) {
  return (
    <div className="w-full" style={{ height: compact ? 220 : 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 5, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            tickFormatter={(v) => `₹${(v / 1000).toFixed(0)}k`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
            formatter={(value: number, name: string) => [
              name === 'revenue' ? `₹${(value / 1000).toFixed(1)}k` : value,
              name === 'revenue' ? 'Revenue' : 'Students',
            ]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px' }}
          />
          <Bar dataKey="revenue" name="Revenue" fill="#2563EB" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
