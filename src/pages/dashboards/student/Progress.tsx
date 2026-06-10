import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, BarChart2, Target, Award } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import ProgressChart from '@/components/charts/ProgressChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import AttendanceChart from '@/components/charts/AttendanceChart';

const subjectScores = [
  { subject: 'Mathematics', score: 88, change: '+6', positive: true },
  { subject: 'Physics', score: 76, change: '+4', positive: true },
  { subject: 'Chemistry', score: 82, change: '-2', positive: false },
  { subject: 'Biology', score: 91, change: '+8', positive: true },
  { subject: 'English', score: 94, change: '+3', positive: true },
];

export default function StudentProgress() {
  return (
    <DashboardLayout title="Progress">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">Academic Progress</h2>
          <p className="text-sm text-muted-foreground">Track your performance trends and learning analytics</p>
        </motion.div>

        {/* Overview */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Overall Score', value: '84%', icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Class Rank', value: '#12', icon: Target, color: 'text-violet-600', bg: 'bg-violet-500/10' },
            { label: 'Tests Taken', value: '24', icon: BarChart2, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'Certificates', value: '2', icon: Award, color: 'text-amber-600', bg: 'bg-amber-500/10' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Performance Trend</h3>
            <p className="text-xs text-muted-foreground mb-4">Score vs class average</p>
            <PerformanceChart />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Attendance Overview</h3>
            <p className="text-xs text-muted-foreground mb-4">Weekly attendance pattern</p>
            <AttendanceChart />
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-1">Subject-wise Scores</h3>
          <p className="text-xs text-muted-foreground mb-4">Performance breakdown by subject</p>
          <ProgressChart />
        </div>

        {/* Subject Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {subjectScores.map((s, i) => (
            <motion.div
              key={s.subject}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.06 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-xl p-4 text-center"
            >
              <p className="text-sm font-semibold mb-2">{s.subject}</p>
              <p className="text-3xl font-bold text-primary mb-1">{s.score}%</p>
              <p className={`text-xs font-medium ${s.positive ? 'text-emerald-600' : 'text-red-500'}`}>
                {s.change} this month
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
