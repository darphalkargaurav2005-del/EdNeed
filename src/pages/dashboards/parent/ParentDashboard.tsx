import React from 'react';
import { motion } from 'framer-motion';
import {
  User, TrendingUp, Calendar, MessageSquare, ArrowRight,
  CheckCircle2, AlertCircle, BarChart2, BookOpen
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import AttendanceChart from '@/components/charts/AttendanceChart';
import PerformanceChart from '@/components/charts/PerformanceChart';

import { useNavigate } from 'react-router-dom';

const childStats = [
  { icon: TrendingUp, label: 'Overall Score', value: '82%', change: '+6%', positive: true, bg: 'bg-emerald-500/10', color: 'text-emerald-600' },
  { icon: Calendar, label: 'Attendance', value: '91%', change: '+2%', positive: true, bg: 'bg-blue-500/10', color: 'text-blue-600' },
  { icon: BookOpen, label: 'Courses Active', value: '4', bg: 'bg-violet-500/10', color: 'text-violet-600' },
  { icon: BarChart2, label: 'Class Rank', value: '#12', change: '+5', positive: true, bg: 'bg-orange-500/10', color: 'text-orange-600' },
];

const recentActivity = [
  { type: 'test', message: 'Completed Physics Mock Test — Score: 78/100', time: '2 hours ago', positive: true },
  { type: 'assignment', message: 'Mathematics Assignment submitted on time', time: '1 day ago', positive: true },
  { type: 'attendance', message: 'Absent from Chemistry class', time: '2 days ago', positive: false },
  { type: 'test', message: 'Chemistry Chapter Test — Score: 85/100', time: '3 days ago', positive: true },
];

const teachers = [
  { name: 'Dr. Rajesh Kumar', subject: 'Physics', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=36&h=36&fit=crop&crop=face', lastMessage: '2d ago' },
  { name: 'Mrs. Priya Sharma', subject: 'Chemistry', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=36&h=36&fit=crop&crop=face', lastMessage: '5d ago' },
  { name: 'Mr. Arjun Mehta', subject: 'Mathematics', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=36&h=36&fit=crop&crop=face', lastMessage: '1w ago' },
];

export default function ParentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <DashboardLayout title="Parent Dashboard">
      <div className="space-y-6">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-6 text-white"
        >
          <h2 className="text-xl font-heading font-bold mb-1">Welcome, {user?.name?.split(' ')[0] || 'Parent'}</h2>
          <p className="text-emerald-100 text-sm">Your child Aryan is performing well. Attendance improved by 2% this month.</p>
        </motion.div>

        {/* Child Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {childStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              {s.change && (
                <p className={`text-xs font-medium mt-1 ${s.positive ? 'text-emerald-600' : 'text-red-500'}`}>{s.change} this month</p>
              )}
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Attendance Chart */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Attendance Overview</h3>
            <p className="text-xs text-muted-foreground mb-4">Present vs absent days by week</p>
            <AttendanceChart compact />
          </div>

          {/* Performance Chart */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Academic Performance</h3>
            <p className="text-xs text-muted-foreground mb-4">Score trend vs class average</p>
            <PerformanceChart compact />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Recent Activity */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivity.map((activity, i) => (
                <div key={i} className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl">
                  <div className={`mt-0.5 flex-shrink-0 ${activity.positive ? 'text-emerald-500' : 'text-red-500'}`}>
                    {activity.positive ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
                  </div>
                  <div>
                    <p className="text-xs font-medium">{activity.message}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Teacher Communication */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-primary" />
              Teachers
            </h3>
            <div className="space-y-3">
              {teachers.map((teacher) => (
                <div key={teacher.name} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <img src={teacher.avatar} alt={teacher.name} className="w-8 h-8 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-medium">{teacher.name}</p>
                      <p className="text-[10px] text-muted-foreground">{teacher.subject}</p>
                    </div>
                  </div>
                  <Button onClick={() => navigate('/dashboard/parent/messages')} size="sm" variant="outline" className="h-7 text-xs">
                    Message
                  </Button>
                </div>
              ))}
            </div>
            <Button onClick={() => navigate('/dashboard/parent/messages')} variant="ghost" className="w-full mt-3 text-xs gap-1 text-primary">
              View All Messages <ArrowRight className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
