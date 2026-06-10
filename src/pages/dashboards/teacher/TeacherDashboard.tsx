import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, Users, DollarSign, Star, TrendingUp, ArrowRight,
  Clock, CheckCircle2, Plus, BarChart2, Book, X
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import RevenueChart from '@/components/charts/RevenueChart';
import ProgressChart from '@/components/charts/ProgressChart';
import { courses as initialCourses } from '@/data/courses';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

const stats = [
  { icon: Users, label: 'Total Students', value: '2,841', change: '+124 this month', bg: 'bg-blue-500/10', color: 'text-blue-600' },
  { icon: BookOpen, label: 'Active Courses', value: '8', change: '2 pending review', bg: 'bg-violet-500/10', color: 'text-violet-600' },
  { icon: DollarSign, label: 'This Month', value: '₹1.28L', change: '+18% vs last month', bg: 'bg-emerald-500/10', color: 'text-emerald-600' },
  { icon: Star, label: 'Avg Rating', value: '4.9', change: '8,920 reviews', bg: 'bg-amber-500/10', color: 'text-amber-600' },
];

const recentStudents = [
  { name: 'Aditya Sharma', course: 'JEE Main & Advanced', enrolled: '2d ago', progress: 32, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
  { name: 'Priya Verma', course: 'JEE Main & Advanced', enrolled: '3d ago', progress: 18, avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=32&h=32&fit=crop&crop=face' },
  { name: 'Rahul Nair', course: 'JEE Main & Advanced', enrolled: '5d ago', progress: 64, avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' },
];

export default function TeacherDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<any[]>(() => {
    const stored = localStorage.getItem('edneed_teacher_courses');
    return stored ? JSON.parse(stored) : initialCourses.slice(0, 4);
  });

  useEffect(() => {
    localStorage.setItem('edneed_teacher_courses', JSON.stringify(courses));
  }, [courses]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('science');
  const [newPrice, setNewPrice] = useState('1499');

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newCourseObj = {
      id: `c-${Date.now()}`,
      title: newTitle,
      instructor: user?.name || 'Professor',
      category: newCategory,
      rating: 5.0,
      enrolledCount: 0,
      price: Number(newPrice),
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=150&fit=crop',
      level: 'beginner',
      tags: [newCategory],
      lessonsCount: 12,
      duration: '15h 30m',
      about: 'A comprehensive curriculum study guide.',
       syllabus: [],
      reviews: []
    };

    setCourses(prev => [newCourseObj, ...prev]);
    toast.success(`Course "${newTitle}" created successfully! It is currently in draft mode.`);
    setIsModalOpen(false);
    setNewTitle('');
  };

  return (
    <DashboardLayout title="Teacher Dashboard">
      <div className="space-y-6">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-violet-600 to-blue-600 rounded-2xl p-6 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1">Hello, {user?.name?.split(' ').slice(-1)[0] || 'Professor'}</h2>
              <p className="text-violet-100 text-sm">Your courses have 124 new enrollments this week. Revenue is up 18%.</p>
            </div>
            <Button onClick={() => setIsModalOpen(true)} className="bg-white text-violet-700 hover:bg-violet-50 border-0 gap-2 flex-shrink-0">
              <Plus className="w-4 h-4" />
              New Course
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
              <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.change}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="font-semibold">Revenue Overview</h3>
                <p className="text-xs text-muted-foreground">Monthly earnings from all courses</p>
              </div>
              <Badge className="bg-emerald-500/10 text-emerald-600 border-0">+18% MoM</Badge>
            </div>
            <RevenueChart compact />
          </div>

          {/* Student Analytics */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Student Performance</h3>
            <p className="text-xs text-muted-foreground mb-4">Avg scores by subject</p>
            <ProgressChart compact />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* My Courses */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">My Courses</h3>
              <Button onClick={() => navigate('/dashboard/teacher/courses')} variant="ghost" size="sm" className="text-xs text-primary gap-1">
                Manage <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
            <div className="space-y-3">
              {courses.slice(0, 3).map((course) => (
                <div key={course.id} className="flex gap-3 items-center p-3 bg-muted/30 rounded-xl">
                  <img src={course.thumbnail} alt={course.title} className="w-12 h-12 rounded-lg object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium line-clamp-1">{course.title}</p>
                    <div className="flex items-center gap-3 mt-1 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-0.5"><Users className="w-3 h-3" />{course.enrolledCount.toLocaleString()}</span>
                      <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{course.rating}</span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-primary">{formatCurrency(course.price)}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Students */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Recent Students</h3>
              <Button onClick={() => navigate('/dashboard/teacher/students')} variant="ghost" size="sm" className="text-xs text-primary gap-1">
                All Students <ArrowRight className="w-3 h-3" />
              </Button>
            </div>
            <div className="space-y-3">
              {recentStudents.map((student) => (
                <div key={student.name} className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                  <img src={student.avatar} alt={student.name} className="w-8 h-8 rounded-full object-cover" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{student.name}</p>
                    <p className="text-[10px] text-muted-foreground line-clamp-1">{student.course}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-muted rounded-full h-1.5">
                        <div className="bg-primary h-1.5 rounded-full" style={{ width: `${student.progress}%` }} />
                      </div>
                      <span className="text-[10px] text-muted-foreground">{student.progress}%</span>
                    </div>
                  </div>
                  <span className="text-[10px] text-muted-foreground flex-shrink-0">{student.enrolled}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Course Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10"
            >
              <h3 className="font-heading font-bold text-lg mb-1 flex items-center gap-1.5">
                <Book className="w-5 h-5 text-primary" /> Create New Course
              </h3>
              <p className="text-xs text-muted-foreground mb-4">Set up your draft course. It will go live after admin verification.</p>

              <form onSubmit={handleCreateCourse} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Course Title</label>
                  <Input
                    placeholder="e.g. JEE Physics — Waves & Acoustics"
                    className="text-xs"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Category</label>
                    <select
                      className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      value={newCategory}
                      onChange={e => setNewCategory(e.target.value)}
                    >
                      <option value="science">Science</option>
                      <option value="maths">Maths</option>
                      <option value="coding">Coding</option>
                      <option value="medical">Medical</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Price (₹)</label>
                    <Input
                      type="number"
                      className="text-xs"
                      value={newPrice}
                      onChange={e => setNewPrice(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)} className="w-full text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">
                    Create Course Draft
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
