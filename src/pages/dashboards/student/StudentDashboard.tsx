import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, ClipboardCheck, TrendingUp, Award, Brain, Compass,
  Calendar, Clock, Star, ArrowRight, CheckCircle2, PlayCircle
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import ProgressChart from '@/components/charts/ProgressChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import { courses } from '@/data/courses';
import { toast } from 'sonner';

const initialAssignments = [
  { id: '1', title: 'Physics — Wave Motion Problems', subject: 'Physics', dueDate: '2024-01-25', status: 'pending' as const },
  { id: '2', title: 'Chemistry — Organic Reactions', subject: 'Chemistry', dueDate: '2024-01-22', status: 'submitted' as const },
  { id: '3', title: 'Mathematics — Integration Practice', subject: 'Maths', dueDate: '2024-01-20', status: 'overdue' as const },
];

const upcomingExams = [
  { id: '1', title: 'JEE Mock Test #14', subject: 'Full Syllabus', date: '2024-01-28', time: '10:00 AM' },
  { id: '2', title: 'Physics Chapter Test', subject: 'Thermodynamics', date: '2024-02-02', time: '2:00 PM' },
];

const statusColors = {
  pending: 'bg-orange-500/10 text-orange-600',
  submitted: 'bg-emerald-500/10 text-emerald-600',
  graded: 'bg-blue-500/10 text-blue-600',
  overdue: 'bg-red-500/10 text-red-600',
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [assignments, setAssignments] = useState(initialAssignments);

  const pendingCount = assignments.filter(a => a.status === 'pending').length;

  const handleAssignmentSubmit = (id: string) => {
    setAssignments(prev =>
      prev.map(a => (a.id === id ? { ...a, status: 'submitted' as const } : a))
    );
    toast.success('Assignment submitted successfully!');
  };

  const stats = [
    { icon: BookOpen, label: 'Enrolled Courses', value: '6', color: 'text-blue-600', bg: 'bg-blue-500/10' },
    { icon: TrendingUp, label: 'Avg Score', value: '84%', color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
    { icon: ClipboardCheck, label: 'Assignments Due', value: String(pendingCount), color: 'text-orange-600', bg: 'bg-orange-500/10' },
    { icon: Award, label: 'Certificates', value: '2', color: 'text-violet-600', bg: 'bg-violet-500/10' },
  ];

  return (
    <DashboardLayout title="Student Dashboard">
      <div className="space-y-6">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-600 to-violet-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm mb-1">Welcome back,</p>
              <h2 className="text-2xl font-heading font-bold">{user?.name || 'Student'}</h2>
              <p className="text-blue-100 text-sm mt-1">
                You have {pendingCount} pending assignment{pendingCount !== 1 ? 's' : ''} and {upcomingExams.length} upcoming exam{upcomingExams.length !== 1 ? 's' : ''}.
              </p>
            </div>
            <Button onClick={() => navigate('/ai-assistant')} className="bg-white text-blue-700 hover:bg-blue-50 border-0 gap-2 hidden sm:flex">
              <Brain className="w-4 h-4" />
              Ask AI
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-5 h-5 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Performance Chart */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Performance Trend</h3>
            <p className="text-xs text-muted-foreground mb-4">Your score vs class average over the past 8 months</p>
            <PerformanceChart compact />
          </div>

          {/* Upcoming Exams */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <ClipboardCheck className="w-4 h-4 text-primary" />
              Upcoming Exams
            </h3>
            <div className="space-y-3">
              {upcomingExams.map((exam) => (
                <div key={exam.id} className="p-3 bg-muted/50 rounded-xl">
                  <p className="text-sm font-medium">{exam.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{exam.subject}</p>
                  <div className="flex items-center gap-3 mt-2 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{exam.date}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{exam.time}</span>
                  </div>
                </div>
              ))}
              <Button onClick={() => navigate('/dashboard/student/assessments')} variant="outline" size="sm" className="w-full text-xs gap-1">
                View All Exams <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Assignments */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Pending Assignments</h3>
            <div className="space-y-3">
              {assignments.map((a) => (
                <div key={a.id} className="flex items-center justify-between p-3 bg-muted/30 rounded-xl border border-border/50">
                  <div>
                    <p className="text-sm font-medium">{a.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Due: {a.dueDate}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[a.status]}`}>
                      {a.status}
                    </span>
                    {a.status === 'pending' && (
                      <Button onClick={() => handleAssignmentSubmit(a.id)} size="sm" className="h-7 text-xs bg-primary text-white border-0">Submit</Button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Subject Progress */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-4">Subject Progress</h3>
            <ProgressChart compact />
          </div>
        </div>

        {/* Continue Learning */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Continue Learning</h3>
            <Button onClick={() => navigate('/dashboard/student/courses')} variant="ghost" size="sm" className="text-xs text-primary gap-1">
              All Courses <ArrowRight className="w-3 h-3" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.slice(0, 3).map((course) => (
              <div
                key={course.id}
                onClick={() => navigate(`/courses/${course.id}`)}
                className="flex gap-3 p-3 bg-muted/30 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors cursor-pointer"
              >
                <img src={course.thumbnail} alt={course.title} className="w-14 h-14 rounded-lg object-cover flex-shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-medium line-clamp-2 mb-1">{course.title}</p>
                  <div className="w-full bg-muted rounded-full h-1.5 mb-1">
                    <div className="bg-primary h-1.5 rounded-full" style={{ width: '45%' }} />
                  </div>
                  <p className="text-[10px] text-muted-foreground">45% complete</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
