import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Download, TrendingUp, Users, Calendar, FileText } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import AttendanceChart from '@/components/charts/AttendanceChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import RevenueChart from '@/components/charts/RevenueChart';
import { toast } from 'sonner';

const reportTypes = [
  { id: 'attendance', label: 'Attendance Report', icon: Calendar, description: 'Daily, weekly and monthly attendance summary' },
  { id: 'performance', label: 'Academic Performance', icon: TrendingUp, description: 'Subject-wise scores and class averages' },
  { id: 'fee', label: 'Fee Collection', icon: BarChart2, description: 'Revenue breakdown and pending dues' },
  { id: 'enrollment', label: 'Enrollment Report', icon: Users, description: 'New admissions and departures' },
];

export default function InstituteReports() {
  const [activeTab, setActiveTab] = useState('attendance');

  const renderChart = () => {
    switch (activeTab) {
      case 'performance': return <PerformanceChart />;
      case 'fee': return <RevenueChart />;
      default: return <AttendanceChart />;
    }
  };

  return (
    <DashboardLayout title="Reports">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1">Institute Reports</h2>
              <p className="text-blue-100 text-sm">Comprehensive analytics for student performance, attendance, and finances.</p>
            </div>
            <Button onClick={() => toast.success('Report exported as PDF!')}
              className="bg-white text-blue-700 hover:bg-blue-50 border-0 gap-2">
              <Download className="w-4 h-4" /> Export PDF
            </Button>
          </div>
        </motion.div>

        {/* Report Type Selector */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {reportTypes.map((r) => (
            <button key={r.id} onClick={() => setActiveTab(r.id)}
              className={`p-4 rounded-xl border text-left transition-all ${
                activeTab === r.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40 bg-card'
              }`}>
              <r.icon className={`w-5 h-5 mb-2 ${activeTab === r.id ? 'text-primary' : 'text-muted-foreground'}`} />
              <p className="text-xs font-semibold">{r.label}</p>
              <p className="text-[10px] text-muted-foreground mt-0.5">{r.description}</p>
            </button>
          ))}
        </div>

        {/* Active Chart */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold">
                {reportTypes.find(r => r.id === activeTab)?.label}
              </h3>
              <p className="text-xs text-muted-foreground mt-0.5">
                {reportTypes.find(r => r.id === activeTab)?.description}
              </p>
            </div>
            <Button size="sm" variant="outline" className="gap-1.5 text-xs"
              onClick={() => toast.success('Chart data downloaded!')}>
              <Download className="w-3.5 h-3.5" /> Download
            </Button>
          </div>
          {renderChart()}
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { label: 'Overall Pass Rate', value: '94.2%', trend: '+2.1% vs last year', positive: true },
            { label: 'Avg Attendance', value: '88.4%', trend: '+3% this month', positive: true },
            { label: 'Fee Collection Rate', value: '87%', trend: '-2% vs last month', positive: false },
          ].map((stat) => (
            <div key={stat.label} className="bg-card border border-border rounded-xl p-4">
              <p className="text-xs text-muted-foreground mb-1">{stat.label}</p>
              <p className="text-2xl font-bold text-primary">{stat.value}</p>
              <p className={`text-xs mt-1 font-medium ${stat.positive ? 'text-emerald-600' : 'text-red-500'}`}>{stat.trend}</p>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
