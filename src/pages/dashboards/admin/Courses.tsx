import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Search, Eye, CheckCircle2, XCircle, Star, Users, TrendingUp, Filter } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { courses } from '@/data/courses';
import { formatCurrency } from '@/lib/utils';
import { toast } from 'sonner';

type CourseStatus = 'published' | 'pending' | 'rejected';

const adminCourses = courses.map((c, i) => ({
  ...c,
  status: (i % 4 === 1 ? 'pending' : i % 7 === 0 ? 'rejected' : 'published') as CourseStatus,
  reportCount: i % 3 === 0 ? 0 : i % 3,
  submittedAt: `${i + 1}d ago`,
}));

const statusColors: Record<CourseStatus, string> = {
  published: 'bg-emerald-500/10 text-emerald-600',
  pending: 'bg-orange-500/10 text-orange-600',
  rejected: 'bg-red-500/10 text-red-600',
};

export default function AdminCourses() {
  const [courseList, setCourseList] = useState(adminCourses);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<CourseStatus | 'all'>('all');
  const [catFilter, setCatFilter] = useState('All');

  const categories = ['All', ...Array.from(new Set(courses.map(c => c.category)))];

  const updateStatus = (id: string, status: CourseStatus) => {
    setCourseList(prev => prev.map(c => c.id === id ? { ...c, status } : c));
    toast.success(`Course ${status === 'published' ? 'approved and published' : 'rejected'}.`);
  };

  const filtered = courseList.filter(c => {
    const q = search.toLowerCase();
    const matchQ = !search || c.title.toLowerCase().includes(q) || c.instructor.name.toLowerCase().includes(q);
    const matchS = statusFilter === 'all' || c.status === statusFilter;
    const matchC = catFilter === 'All' || c.category === catFilter;
    return matchQ && matchS && matchC;
  });

  return (
    <DashboardLayout title="Course Management">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
          <h2 className="text-xl font-heading font-bold mb-1">Course Management</h2>
          <p className="text-slate-300 text-sm">Review, approve, and manage all platform courses.</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Courses', value: courseList.length, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Published', value: courseList.filter(c => c.status === 'published').length, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'Pending Review', value: courseList.filter(c => c.status === 'pending').length, color: 'text-orange-600', bg: 'bg-orange-500/10' },
            { label: 'Total Students', value: courseList.reduce((a, c) => a + c.enrolledCount, 0).toLocaleString(), color: 'text-violet-600', bg: 'bg-violet-500/10' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="bg-card border border-border rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex flex-wrap gap-3 mb-5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder="Search courses or instructors..." className="pl-9 h-9 text-sm"
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {(['all', 'published', 'pending', 'rejected'] as const).map(s => (
                <button key={s} onClick={() => setStatusFilter(s)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all capitalize ${
                    statusFilter === s ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-primary/10'
                  }`}>{s === 'all' ? 'All Status' : s}</button>
              ))}
            </div>
          </div>

          <p className="text-xs text-muted-foreground mb-3">Showing {filtered.length} courses</p>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {['Course', 'Instructor', 'Category', 'Price', 'Students', 'Rating', 'Status', ''].map(h => (
                    <th key={h} className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.slice(0, 10).map((course) => (
                  <tr key={course.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <img src={course.thumbnail} alt={course.title} className="w-8 h-8 rounded-lg object-cover flex-shrink-0" />
                        <p className="text-xs font-medium line-clamp-1 max-w-[160px]">{course.title}</p>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{course.instructor.name}</td>
                    <td className="py-3 px-3">
                      <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 capitalize">{course.category}</span>
                    </td>
                    <td className="py-3 px-3 text-xs font-semibold text-primary">{formatCurrency(course.price)}</td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" />{course.enrolledCount.toLocaleString()}</span>
                    </td>
                    <td className="py-3 px-3 text-xs">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{course.rating}</span>
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[course.status as CourseStatus]}`}>
                        {course.status}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="h-6 text-xs text-primary"
                          onClick={() => toast.info(`Viewing "${course.title}"`)}>
                          <Eye className="w-3 h-3" />
                        </Button>
                        {course.status === 'pending' && (
                          <>
                            <Button size="sm" variant="ghost" className="h-6 text-xs text-emerald-600"
                              onClick={() => updateStatus(course.id, 'published')}>
                              <CheckCircle2 className="w-3 h-3" />
                            </Button>
                            <Button size="sm" variant="ghost" className="h-6 text-xs text-red-500"
                              onClick={() => updateStatus(course.id, 'rejected')}>
                              <XCircle className="w-3 h-3" />
                            </Button>
                          </>
                        )}
                      </div>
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
