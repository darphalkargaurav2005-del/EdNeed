import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { DollarSign, TrendingUp, Users, Download, ArrowUpRight } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import RevenueChart from '@/components/charts/RevenueChart';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

const earnings = [
  { course: 'JEE Main & Advanced Complete Course', students: 2841, revenue: 852300, growth: '+18%', trend: 'up' },
  { course: 'NEET Chemistry Masterclass', students: 1240, revenue: 372000, growth: '+12%', trend: 'up' },
  { course: 'Mathematics for JEE Advanced', students: 890, revenue: 267000, growth: '+8%', trend: 'up' },
  { course: 'Physics from Scratch to Advanced', students: 456, revenue: 136800, growth: '+5%', trend: 'up' },
];

const transactions = [
  { student: 'Aditya Sharma', course: 'JEE Main & Advanced', amount: 2999, date: '2024-02-01', type: 'Enrollment' },
  { student: 'Priya Verma', course: 'NEET Chemistry', amount: 1999, date: '2024-02-01', type: 'Enrollment' },
  { student: 'Rahul Nair', course: 'JEE Main & Advanced', amount: 2999, date: '2024-01-31', type: 'Enrollment' },
  { student: 'Ananya Singh', course: 'Mathematics for JEE', amount: 1499, date: '2024-01-31', type: 'Enrollment' },
  { student: 'Vikram Kumar', course: 'JEE Main & Advanced', amount: 2999, date: '2024-01-30', type: 'Enrollment' },
];

export default function Revenue() {
  const totalRevenue = earnings.reduce((acc, e) => acc + e.revenue, 0);

  return (
    <DashboardLayout title="Revenue">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1">Revenue Overview</h2>
              <p className="text-emerald-100 text-sm">Total lifetime earnings and monthly breakdown.</p>
            </div>
            <Button onClick={() => toast.success('Report downloaded!')}
              className="bg-white text-emerald-700 hover:bg-emerald-50 border-0 gap-2">
              <Download className="w-4 h-4" /> Export
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: DollarSign, label: 'Total Earnings', value: formatCurrency(totalRevenue), color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { icon: TrendingUp, label: 'This Month', value: '₹1.28L', color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { icon: Users, label: 'Total Students', value: '5,427', color: 'text-violet-600', bg: 'bg-violet-500/10' },
            { icon: ArrowUpRight, label: 'MoM Growth', value: '+18%', color: 'text-amber-600', bg: 'bg-amber-500/10' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="bg-card border border-border rounded-xl p-4">
              <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Revenue Chart */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-1">Monthly Revenue Trend</h3>
          <p className="text-xs text-muted-foreground mb-4">Revenue and student enrollment over 8 months</p>
          <RevenueChart />
        </div>

        {/* Per Course Breakdown */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4">Revenue by Course</h3>
          <div className="space-y-3">
            {earnings.map((e, i) => (
              <div key={i} className="flex items-center gap-4 p-3 bg-muted/30 rounded-xl">
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium line-clamp-1">{e.course}</p>
                  <p className="text-[10px] text-muted-foreground">{e.students.toLocaleString()} students</p>
                </div>
                <div className="text-right flex-shrink-0">
                  <p className="text-sm font-bold text-primary">{formatCurrency(e.revenue)}</p>
                  <Badge className="text-[10px] bg-emerald-500/10 text-emerald-600 border-0">{e.growth}</Badge>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recent Transactions</h3>
            <Button variant="ghost" size="sm" className="text-xs text-primary" onClick={() => toast.info('Full transaction history')}>
              View All
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border">
                  {['Student', 'Course', 'Amount', 'Date', 'Type'].map(h => (
                    <th key={h} className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {transactions.map((t, i) => (
                  <tr key={i} className="hover:bg-muted/30 transition-colors">
                    <td className="py-2.5 px-3 text-xs font-medium">{t.student}</td>
                    <td className="py-2.5 px-3 text-xs text-muted-foreground line-clamp-1 max-w-[160px]">{t.course}</td>
                    <td className="py-2.5 px-3 text-xs font-semibold text-emerald-600">+{formatCurrency(t.amount)}</td>
                    <td className="py-2.5 px-3 text-xs text-muted-foreground">{t.date}</td>
                    <td className="py-2.5 px-3">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600">{t.type}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
