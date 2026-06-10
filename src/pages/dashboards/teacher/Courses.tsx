import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Search, Users, BookOpen, Star, Filter, Book, X, DollarSign, TrendingUp, BarChart2, Award } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { courses } from '@/data/courses';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { toast } from 'sonner';

export default function TeacherCourses() {
  const [search, setSearch] = useState('');
  const [courseList, setCourseList] = useState<any[]>(() => {
    const stored = localStorage.getItem('edneed_teacher_courses');
    return stored ? JSON.parse(stored) : courses.slice(0, 4);
  });

  useEffect(() => {
    localStorage.setItem('edneed_teacher_courses', JSON.stringify(courseList));
  }, [courseList]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('science');
  const [newPrice, setNewPrice] = useState('1499');

  // Edit course state
  const [editingCourse, setEditingCourse] = useState<any | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('science');
  const [editPrice, setEditPrice] = useState('1499');

  // Analytics course state
  const [analyticsCourse, setAnalyticsCourse] = useState<any | null>(null);

  const handleStartEdit = (course: any) => {
    setEditingCourse(course);
    setEditTitle(course.title);
    setEditCategory(course.category || 'science');
    setEditPrice(String(course.price));
  };

  const handleUpdateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingCourse || !editTitle.trim()) return;

    setCourseList(prev => prev.map(c => {
      if (c.id === editingCourse.id) {
        return {
          ...c,
          title: editTitle,
          category: editCategory,
          price: Number(editPrice),
          tags: [editCategory]
        };
      }
      return c;
    }));

    toast.success(`Course updated successfully!`);
    setEditingCourse(null);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newCourseObj = {
      id: `c-${Date.now()}`,
      title: newTitle,
      instructor: 'Dr. Rajesh Kumar',
      category: newCategory,
      rating: 5.0,
      enrolledCount: 0,
      price: Number(newPrice),
      thumbnail: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=200&h=150&fit=crop',
      level: 'Beginner',
      tags: [newCategory],
      totalLessons: 12,
      lessonsCount: 12,
      duration: '15h 30m',
      about: 'A comprehensive study guide.',
      status: 'Published'
    };

    setCourseList(prev => [newCourseObj, ...prev]);
    toast.success(`Course "${newTitle}" created successfully!`);
    setIsModalOpen(false);
    setNewTitle('');
  };

  const filtered = courseList.filter(c => c.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <DashboardLayout title="My Courses">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold">Course Management</h2>
            <p className="text-sm text-muted-foreground">Manage and update your published courses</p>
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">
            <Plus className="w-4 h-4" />
            Create Course
          </Button>
        </motion.div>

        <div className="flex items-center gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search courses..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="grid gap-4">
          {filtered.map((course, i) => (
            <motion.div
              key={course.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <div className="flex gap-4 items-start">
                <img src={course.thumbnail} alt={course.title} className="w-20 h-20 rounded-xl object-cover flex-shrink-0" />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-semibold text-sm">{course.title}</h3>
                    <Badge className="bg-emerald-500/10 text-emerald-600 border-0 text-xs flex-shrink-0">Published</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1 mb-3 capitalize">{course.category.replace(/-/g, ' ')} · {course.level}</p>
                  <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                    <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-blue-500" />{formatNumber(course.enrolledCount)} students</span>
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />{course.rating}</span>
                    <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5 text-violet-500" />{course.totalLessons} lessons</span>
                    <span className="font-semibold text-primary">{formatCurrency(course.price)}</span>
                  </div>
                </div>
                <div className="flex flex-col gap-2 flex-shrink-0">
                  <Button size="sm" variant="outline" className="text-xs h-8" onClick={() => handleStartEdit(course)}>Edit</Button>
                  <Button size="sm" variant="ghost" className="text-xs h-8 text-muted-foreground" onClick={() => setAnalyticsCourse(course)}>Analytics</Button>
                </div>
              </div>
            </motion.div>
          ))}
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
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 text-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                  <Book className="w-5 h-5 text-primary" /> Create New Course
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground mb-4">Set up your draft course. It will go live after admin verification.</p>

              <form onSubmit={handleCreateCourse} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Course Title *</label>
                  <Input
                    placeholder="e.g. JEE Physics — Waves & Acoustics"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Category</label>
                    <select
                      className="w-full bg-background border border-input rounded-md h-9 px-3 focus:outline-none"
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
                    <label className="font-semibold text-foreground">Price (₹) *</label>
                    <Input
                      type="number"
                      value={newPrice}
                      onChange={e => setNewPrice(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)} className="w-full">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">
                    Create Course Draft
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Course Modal */}
      <AnimatePresence>
        {editingCourse && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setEditingCourse(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 text-xs"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                  <Book className="w-5 h-5 text-primary" /> Edit Course
                </h3>
                <button onClick={() => setEditingCourse(null)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground mb-4">Modify course details. Changes are saved immediately.</p>

              <form onSubmit={handleUpdateCourse} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Course Title *</label>
                  <Input
                    placeholder="e.g. JEE Physics — Waves & Acoustics"
                    value={editTitle}
                    onChange={e => setEditTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Category</label>
                    <select
                      className="w-full bg-background border border-input rounded-md h-9 px-3 focus:outline-none text-foreground"
                      value={editCategory}
                      onChange={e => setEditCategory(e.target.value)}
                    >
                      <option value="science">Science</option>
                      <option value="maths">Maths</option>
                      <option value="coding">Coding</option>
                      <option value="medical">Medical</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Price (₹) *</label>
                    <Input
                      type="number"
                      value={editPrice}
                      onChange={e => setEditPrice(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setEditingCourse(null)} className="w-full">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">
                    Save Changes
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Course Analytics Modal */}
      <AnimatePresence>
        {analyticsCourse && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setAnalyticsCourse(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-lg rounded-2xl p-6 shadow-2xl relative z-10 text-xs"
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                    <BarChart2 className="w-5 h-5 text-primary" /> Course Analytics
                  </h3>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{analyticsCourse.title}</p>
                </div>
                <button onClick={() => setAnalyticsCourse(null)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Stats Cards */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                <div className="bg-muted/30 border border-border/50 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-muted-foreground mb-1 text-[10px]">
                    <Users className="w-3.5 h-3.5 text-blue-500" />
                    Students
                  </div>
                  <p className="text-sm font-bold">{formatNumber(analyticsCourse.enrolledCount)}</p>
                  <p className="text-[9px] text-emerald-500 mt-0.5">+12% this week</p>
                </div>

                <div className="bg-muted/30 border border-border/50 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-muted-foreground mb-1 text-[10px]">
                    <DollarSign className="w-3.5 h-3.5 text-emerald-500" />
                    Revenue
                  </div>
                  <p className="text-sm font-bold">
                    {formatCurrency(analyticsCourse.price * analyticsCourse.enrolledCount * 0.8)}
                  </p>
                  <p className="text-[9px] text-muted-foreground mt-0.5">80% creator share</p>
                </div>

                <div className="bg-muted/30 border border-border/50 rounded-xl p-3">
                  <div className="flex items-center gap-1.5 text-muted-foreground mb-1 text-[10px]">
                    <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                    Rating
                  </div>
                  <p className="text-sm font-bold">{analyticsCourse.rating} / 5.0</p>
                  <p className="text-[9px] text-muted-foreground mt-0.5">Based on ratings</p>
                </div>
              </div>

              {/* Rating Breakdown / Activity */}
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-foreground mb-2 flex items-center justify-between text-[11px]">
                    <span>Rating Distribution</span>
                    <span className="text-[10px] text-muted-foreground">98% positive reviews</span>
                  </h4>
                  <div className="space-y-2 bg-muted/20 border border-border/40 p-3 rounded-xl">
                    {[
                      { stars: 5, pct: 88, count: 184 },
                      { stars: 4, pct: 10, count: 21 },
                      { stars: 3, pct: 2, count: 4 },
                      { stars: 2, pct: 0, count: 0 },
                      { stars: 1, pct: 0, count: 0 },
                    ].map((row) => (
                      <div key={row.stars} className="flex items-center gap-2 text-[10px]">
                        <span className="w-3 text-muted-foreground">{row.stars}★</span>
                        <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" style={{ width: `${row.pct}%` }} />
                        </div>
                        <span className="w-6 text-right text-muted-foreground">{row.pct}%</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Simulated Growth Chart Icon */}
                <div className="border border-border/60 rounded-xl p-3 flex items-center justify-between bg-gradient-to-r from-primary/5 to-violet-500/5">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                      <TrendingUp className="w-4 h-4 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold text-[10px]">Course Engagement</p>
                      <p className="text-[9px] text-muted-foreground">Average completion rate is 74%</p>
                    </div>
                  </div>
                  <Button size="sm" variant="outline" className="h-7 text-[10px] gap-1" onClick={() => toast.success('Detailed report exported!')}>
                    <Award className="w-3.5 h-3.5" /> Export Report
                  </Button>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-border flex justify-end">
                <Button size="sm" onClick={() => setAnalyticsCourse(null)} className="bg-primary text-white border-0">
                  Close Analytics
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
