import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine
} from 'recharts';

const data = [
  { month: 'Aug', score: 62, average: 68, rank: 45 },
  { month: 'Sep', score: 68, average: 70, rank: 38 },
  { month: 'Oct', score: 74, average: 69, rank: 28 },
  { month: 'Nov', score: 71, average: 71, rank: 32 },
  { month: 'Dec', score: 79, average: 72, rank: 18 },
  { month: 'Jan', score: 84, average: 73, rank: 12 },
  { month: 'Feb', score: 88, average: 74, rank: 8 },
  { month: 'Mar', score: 91, average: 75, rank: 5 },
];

interface PerformanceChartProps {
  compact?: boolean;
}

export default function PerformanceChart({ compact = false }: PerformanceChartProps) {
  return (
    <div className="w-full" style={{ height: compact ? 220 : 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            domain={[50, 100]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
            formatter={(value: number, name: string) => [
              name === 'score' ? `${value}%` : `${value}%`,
              name === 'score' ? 'Your Score' : 'Class Average',
            ]}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px' }}
            formatter={(value) => (value === 'score' ? 'Your Score' : 'Class Average')}
          />
          <ReferenceLine y={75} stroke="hsl(var(--border))" strokeDasharray="4 4" />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#2563EB"
            strokeWidth={2.5}
            dot={{ fill: '#2563EB', r: 4 }}
            activeDot={{ r: 6 }}
          />
          <Line
            type="monotone"
            dataKey="average"
            stroke="#7C3AED"
            strokeWidth={1.5}
            strokeDasharray="5 5"
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
