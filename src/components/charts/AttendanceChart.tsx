import React from 'react';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';

const data = [
  { week: 'Week 1', present: 5, absent: 0, total: 5 },
  { week: 'Week 2', present: 4, absent: 1, total: 5 },
  { week: 'Week 3', present: 5, absent: 0, total: 5 },
  { week: 'Week 4', present: 3, absent: 2, total: 5 },
  { week: 'Week 5', present: 5, absent: 0, total: 5 },
  { week: 'Week 6', present: 4, absent: 1, total: 5 },
  { week: 'Week 7', present: 5, absent: 0, total: 5 },
  { week: 'Week 8', present: 5, absent: 0, total: 5 },
];

interface AttendanceChartProps {
  compact?: boolean;
}

export default function AttendanceChart({ compact = false }: AttendanceChartProps) {
  return (
    <div className="w-full" style={{ height: compact ? 220 : 280 }}>
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="presentGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#10B981" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#10B981" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="absentGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#EF4444" stopOpacity={0.3} />
              <stop offset="95%" stopColor="#EF4444" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
          <XAxis
            dataKey="week"
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'hsl(var(--muted-foreground))' }}
            domain={[0, 6]}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: 'hsl(var(--card))',
              border: '1px solid hsl(var(--border))',
              borderRadius: '8px',
              fontSize: '12px',
            }}
          />
          <Legend
            iconType="circle"
            iconSize={8}
            wrapperStyle={{ fontSize: '12px' }}
          />
          <Area
            type="monotone"
            dataKey="present"
            stroke="#10B981"
            strokeWidth={2}
            fill="url(#presentGrad)"
            name="Present"
          />
          <Area
            type="monotone"
            dataKey="absent"
            stroke="#EF4444"
            strokeWidth={2}
            fill="url(#absentGrad)"
            name="Absent"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
