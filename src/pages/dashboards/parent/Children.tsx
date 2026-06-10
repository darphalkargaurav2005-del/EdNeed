import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  User, BookOpen, TrendingUp, Calendar, ArrowRight, Search,
  MessageSquare, Award, BarChart2, CheckCircle2, AlertCircle
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import PerformanceChart from '@/components/charts/PerformanceChart';

const children = [
  {
    id: 'C001',
    name: 'Aryan Kumar',
    class: 'Class 11 — Science (JEE)',
    school: 'Delhi Public School, R.K. Puram',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=60&h=60&fit=crop&crop=face',
    overallScore: 82,
    attendance: 91,
    rank: 12,
    activeCourses: 4,
    subjects: [
      { name: 'Physics', score: 84, trend: 'up' },
      { name: 'Chemistry', score: 78, trend: 'up' },
      { name: 'Mathematics', score: 91, trend: 'up' },
      { name: 'English', score: 76, trend: 'stable' },
    ],
    recentActivity: [
      { message: 'Submitted Mathematics Assignment', type: 'success', time: '2h ago' },
      { message: 'Scored 84/100 in Physics Test', type: 'success', time: '1d ago' },
      { message: 'Absent from Chemistry lecture', type: 'warning', time: '2d ago' },
    ],
  },
];

export default function Children() {
  const [selected, setSelected] = useState(children[0]);

  return (
    <DashboardLayout title="My Children">
      <div className="space-y-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white">
          <h2 className="text-xl font-heading font-bold mb-1">Child Monitoring</h2>
          <p className="text-emerald-100 text-sm">Track academic progress, attendance, and activities of your children.</p>
        </motion.div>

        {/* Child Selector */}
        <div className="flex gap-3 flex-wrap">
          {children.map((child) => (
            <button key={child.id} onClick={() => setSelected(child)}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl border transition-all ${
                selected.id === child.id ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/40'
              }`}>
              <img src={child.avatar} alt={child.name} className="w-10 h-10 rounded-full object-cover" />
              <div className="text-left">
                <p className="text-sm font-semibold">{child.name}</p>
                <p className="text-xs text-muted-foreground">{child.class}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: TrendingUp, label: 'Overall Score', value: `${selected.overallScore}%`, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { icon: Calendar, label: 'Attendance', value: `${selected.attendance}%`, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { icon: BarChart2, label: 'Class Rank', value: `#${selected.rank}`, color: 'text-violet-600', bg: 'bg-violet-500/10' },
            { icon: BookOpen, label: 'Courses Active', value: `${selected.activeCourses}`, color: 'text-amber-600', bg: 'bg-amber-500/10' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="bg-card border border-border rounded-xl p-4">
              <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Performance */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Performance Trend</h3>
            <p className="text-xs text-muted-foreground mb-4">Score vs class average over 8 months</p>
            <PerformanceChart compact />
          </div>

          {/* Subject Scores */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Subject Scores</h3>
            <div className="space-y-3">
              {selected.subjects.map((sub) => (
                <div key={sub.name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium">{sub.name}</span>
                    <span className="text-primary font-semibold">{sub.score}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div className="bg-gradient-to-r from-blue-600 to-violet-600 h-1.5 rounded-full transition-all"
                      style={{ width: `${sub.score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {selected.recentActivity.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                {a.type === 'success'
                  ? <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  : <AlertCircle className="w-4 h-4 text-orange-500 flex-shrink-0" />}
                <p className="text-xs flex-1">{a.message}</p>
                <span className="text-[10px] text-muted-foreground">{a.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
