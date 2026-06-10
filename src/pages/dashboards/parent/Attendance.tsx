import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, TrendingUp, Users, AlertCircle, CheckCircle2 } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import AttendanceChart from '@/components/charts/AttendanceChart';
import { Badge } from '@/components/ui/badge';

const attendanceData = [
  { date: 'Mon, Jan 22', subject: 'Mathematics', status: 'present' as const },
  { date: 'Mon, Jan 22', subject: 'Physics', status: 'present' as const },
  { date: 'Mon, Jan 22', subject: 'Chemistry', status: 'absent' as const },
  { date: 'Tue, Jan 23', subject: 'Mathematics', status: 'present' as const },
  { date: 'Tue, Jan 23', subject: 'English', status: 'present' as const },
  { date: 'Wed, Jan 24', subject: 'Physics', status: 'present' as const },
  { date: 'Wed, Jan 24', subject: 'Biology', status: 'present' as const },
];

const subjectAttendance = [
  { subject: 'Mathematics', present: 42, total: 46, percentage: 91 },
  { subject: 'Physics', present: 38, total: 44, percentage: 86 },
  { subject: 'Chemistry', present: 36, total: 44, percentage: 82 },
  { subject: 'Biology', present: 44, total: 46, percentage: 96 },
  { subject: 'English', present: 40, total: 42, percentage: 95 },
];

export default function ParentAttendance() {
  return (
    <DashboardLayout title="Attendance">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">Attendance Tracking</h2>
          <p className="text-sm text-muted-foreground">Monitor Aryan's attendance across subjects</p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Overall Attendance', value: '91%', color: 'text-emerald-600' },
            { label: 'Days Present', value: '200', color: 'text-blue-600' },
            { label: 'Days Absent', value: '19', color: 'text-red-500' },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4">Weekly Attendance Trend</h3>
          <AttendanceChart />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Subject-wise Attendance</h3>
            <div className="space-y-3">
              {subjectAttendance.map((s) => (
                <div key={s.subject}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium">{s.subject}</span>
                    <span className={`text-xs font-semibold ${s.percentage >= 90 ? 'text-emerald-600' : s.percentage >= 75 ? 'text-amber-600' : 'text-red-500'}`}>
                      {s.percentage}%
                    </span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div
                      className={`h-2 rounded-full ${s.percentage >= 90 ? 'bg-emerald-500' : s.percentage >= 75 ? 'bg-amber-500' : 'bg-red-500'}`}
                      style={{ width: `${s.percentage}%` }}
                    />
                  </div>
                  <p className="text-xs text-muted-foreground mt-0.5">{s.present}/{s.total} classes</p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Recent Attendance Log</h3>
            <div className="space-y-2">
              {attendanceData.map((record, i) => (
                <div key={i} className="flex items-center justify-between p-2.5 bg-muted/30 rounded-lg">
                  <div>
                    <p className="text-xs font-medium">{record.subject}</p>
                    <p className="text-[10px] text-muted-foreground">{record.date}</p>
                  </div>
                  {record.status === 'present' ? (
                    <span className="flex items-center gap-1 text-xs text-emerald-600 bg-emerald-500/10 px-2 py-0.5 rounded-full">
                      <CheckCircle2 className="w-3 h-3" />Present
                    </span>
                  ) : (
                    <span className="flex items-center gap-1 text-xs text-red-500 bg-red-500/10 px-2 py-0.5 rounded-full">
                      <AlertCircle className="w-3 h-3" />Absent
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
