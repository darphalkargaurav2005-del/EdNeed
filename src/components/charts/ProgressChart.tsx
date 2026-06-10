import React from 'react';
import {
  RadialBarChart, RadialBar, ResponsiveContainer, Tooltip, Legend,
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Cell
} from 'recharts';

const data = [
  { subject: 'Mathematics', score: 88, fill: '#2563EB' },
  { subject: 'Physics', score: 76, fill: '#7C3AED' },
  { subject: 'Chemistry', score: 82, fill: '#10B981' },
  { subject: 'Biology', score: 91, fill: '#F59E0B' },
  { subject: 'English', score: 94, fill: '#EF4444' },
];

interface ProgressChartProps {
  compact?: boolean;
}

export default function ProgressChart({ compact = false }: ProgressChartProps) {
  return (
    <div className="w-full" style={{ height: compact ? 220 : 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} layout="vertical" margin={{ left: 10, right: 20, top: 5, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="hsl(var(--border))" />
          <XAxis
            type="number"
            domain={[0, 100]}
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            tickFormatter={(v) => `${v}%`}
          />
          <YAxis
            type="category"
            dataKey="subject"
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            width={75}
          />
          <Tooltip
            formatter={(value: number) => [`${value}%`, 'Score']}
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Bar dataKey="score" radius={[0, 4, 4, 0]}>
            {data.map((entry, index) => (
              <Cell key={index} fill={entry.fill} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
