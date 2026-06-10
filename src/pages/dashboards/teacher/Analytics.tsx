import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, Users, DollarSign } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import RevenueChart from '@/components/charts/RevenueChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import ProgressChart from '@/components/charts/ProgressChart';

export default function TeacherAnalytics() {
  return (
    <DashboardLayout title="Analytics">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">Teaching Analytics</h2>
          <p className="text-sm text-muted-foreground">Performance and engagement metrics for your courses</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Revenue', value: '₹8.4L', change: '+18%', icon: DollarSign, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'Enrolled Students', value: '2,841', change: '+124', icon: Users, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Avg Completion', value: '68%', change: '+5%', icon: TrendingUp, color: 'text-violet-600', bg: 'bg-violet-500/10' },
            { label: 'Avg Quiz Score', value: '74%', change: '+3%', icon: BarChart2, color: 'text-amber-600', bg: 'bg-amber-500/10' },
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
              <p className="text-xs text-emerald-600 font-medium mt-0.5">{s.change} this month</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Revenue Trend</h3>
            <p className="text-xs text-muted-foreground mb-4">Monthly earnings</p>
            <RevenueChart />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Student Performance</h3>
            <p className="text-xs text-muted-foreground mb-4">Average scores by subject</p>
            <ProgressChart />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
