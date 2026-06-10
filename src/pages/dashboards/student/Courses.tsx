import React from 'react';
import { motion } from 'framer-motion';
import {
  BookOpen, TrendingUp, Award, Calendar, ArrowRight,
  Clock, Target, CheckCircle2
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useAuth } from '@/context/AuthContext';
import ProgressChart from '@/components/charts/ProgressChart';
import { courses } from '@/data/courses';
import { formatCurrency } from '@/lib/utils';

const mockProgress = [
  { course: 'JEE Main & Advanced', progress: 45, totalLessons: 380, completedLessons: 171, thumbnail: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=60&h=60&fit=crop' },
  { course: 'Physics Chapter Tests', progress: 72, totalLessons: 48, completedLessons: 35, thumbnail: 'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=60&h=60&fit=crop' },
  { course: 'Spoken English Mastery', progress: 28, totalLessons: 90, completedLessons: 25, thumbnail: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=60&h=60&fit=crop' },
];

export default function StudentCourses() {
  const { user } = useAuth();

  return (
    <DashboardLayout title="My Courses">
      <div className="space-y-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center justify-between"
        >
          <div>
            <h2 className="text-xl font-heading font-bold">My Learning</h2>
            <p className="text-sm text-muted-foreground">Track progress across all enrolled courses</p>
          </div>
          <Button
            onClick={() => window.location.href = '/courses'}
            className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0"
          >
            <BookOpen className="w-4 h-4" />
            Browse Courses
          </Button>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Enrolled', value: '6', icon: BookOpen, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Completed', value: '2', icon: CheckCircle2, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'In Progress', value: '3', icon: Clock, color: 'text-orange-600', bg: 'bg-orange-500/10' },
            { label: 'Certificates', value: '2', icon: Award, color: 'text-violet-600', bg: 'bg-violet-500/10' },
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

        {/* In Progress */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-4">In Progress</h3>
          <div className="space-y-4">
            {mockProgress.map((item, i) => (
              <motion.div
                key={item.course}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-center gap-4 p-4 bg-muted/30 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors"
              >
                <img src={item.thumbnail} alt={item.course} className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold mb-1">{item.course}</p>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 bg-muted rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-blue-600 to-violet-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${item.progress}%` }}
                      />
                    </div>
                    <span className="text-xs font-medium text-primary">{item.progress}%</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {item.completedLessons} / {item.totalLessons} lessons completed
                  </p>
                </div>
                <Button size="sm" className="flex-shrink-0 bg-primary text-white border-0">
                  Continue
                </Button>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Subject-wise Progress */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold mb-1">Subject Performance</h3>
          <p className="text-xs text-muted-foreground mb-4">Your scores across subjects</p>
          <ProgressChart />
        </div>

        {/* Recommended Courses */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold">Recommended for You</h3>
            <Button variant="ghost" size="sm" className="text-xs text-primary gap-1" onClick={() => window.location.href = '/courses'}>
              View All <ArrowRight className="w-3 h-3" />
            </Button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {courses.slice(2, 5).map((course) => (
              <div key={course.id} className="border border-border rounded-xl overflow-hidden hover:shadow-card transition-all cursor-pointer" onClick={() => window.location.href = `/courses/${course.id}`}>
                <img src={course.thumbnail} alt={course.title} className="w-full h-32 object-cover" />
                <div className="p-3">
                  <p className="text-xs font-semibold line-clamp-2 mb-1">{course.title}</p>
                  <p className="text-xs text-muted-foreground mb-2">{course.instructor}</p>
                  <p className="text-sm font-bold text-primary">{formatCurrency(course.price)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
