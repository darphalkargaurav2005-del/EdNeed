import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, TrendingUp, Users, DollarSign } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import RevenueChart from '@/components/charts/RevenueChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import AttendanceChart from '@/components/charts/AttendanceChart';

export default function AdminAnalytics() {
  return (
    <DashboardLayout title="Analytics">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">Platform Analytics</h2>
          <p className="text-sm text-muted-foreground">Comprehensive metrics across the entire EdNeed platform</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Monthly Revenue', value: '₹8.4Cr', change: '+22%', color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'Active Users', value: '2.4M', change: '+5.2%', color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'New Enrollments', value: '124K', change: '+18%', color: 'text-violet-600', bg: 'bg-violet-500/10' },
            { label: 'Course Completions', value: '48K', change: '+12%', color: 'text-amber-600', bg: 'bg-amber-500/10' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-xs text-emerald-600 font-medium mt-0.5">{s.change} this month</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Platform Revenue</h3>
            <p className="text-xs text-muted-foreground mb-4">Monthly revenue trend</p>
            <RevenueChart />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">User Engagement</h3>
            <p className="text-xs text-muted-foreground mb-4">Platform activity trends</p>
            <AttendanceChart />
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-1">Learning Outcomes</h3>
          <p className="text-xs text-muted-foreground mb-4">Average performance scores across categories</p>
          <PerformanceChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
