import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Star, Users, BookOpen, Clock, AlertCircle, Edit, Trash2, X, PlusCircle } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Course {
  id: string;
  title: string;
  category: string;
  enrolled: number;
  rating: number;
  price: number;
  status: 'active' | 'draft' | 'archived';
  instructor: string;
}

const initialCourses: Course[] = [
  { id: 'C001', title: 'Class 11 Physics — Wave Motion & Acoustics', category: 'Science', enrolled: 142, rating: 4.8, price: 1500, status: 'active', instructor: 'Dr. Anand Raman' },
  { id: 'C002', title: 'Class 12 Chemistry — Organic Reaction Mechanism', category: 'Science', enrolled: 98, rating: 4.7, price: 1200, status: 'active', instructor: 'Mrs. Shalini Iyer' },
  { id: 'C003', title: 'Class 12 Accountancy — Partnership Accounts', category: 'Commerce', enrolled: 64, rating: 4.9, price: 1800, status: 'active', instructor: 'Mr. Arjun Mehta' },
  { id: 'C004', title: 'Class 10 Mathematics — Board Revision Crash Course', category: 'Maths', enrolled: 310, rating: 4.6, price: 800, status: 'active', instructor: 'Dr. Rajesh Kumar' },
  { id: 'C005', title: 'Introductory Python & Scratch for Kids', category: 'Coding', enrolled: 0, rating: 0, price: 500, status: 'draft', instructor: 'Mr. Rohan Dev' },
];

export default function InstituteCourses() {
  const [courses, setCourses] = useState<Course[]>(initialCourses);
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('Science');
  const [newPrice, setNewPrice] = useState('1500');
  const [newInstructor, setNewInstructor] = useState('Dr. Rajesh Kumar');

  const filteredCourses = courses.filter(c =>
    c.title.toLowerCase().includes(search.toLowerCase()) ||
    c.category.toLowerCase().includes(search.toLowerCase()) ||
    c.instructor.toLowerCase().includes(search.toLowerCase())
  );

  const toggleStatus = (id: string, currentStatus: string) => {
    const nextStatus = currentStatus === 'active' ? 'draft' as const : 'active' as const;
    setCourses(prev => prev.map(c => c.id === id ? { ...c, status: nextStatus } : c));
    toast.success(`Course status updated to ${nextStatus}.`);
  };

  const handleCreateCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newCourseObj: Course = {
      id: `C00${courses.length + 1}`,
      title: newTitle,
      category: newCategory,
      enrolled: 0,
      rating: 0,
      price: Number(newPrice),
      status: 'draft',
      instructor: newInstructor,
    };

    setCourses(prev => [newCourseObj, ...prev]);
    toast.success(`Course "${newTitle}" registered in draft portfolio.`);
    setIsModalOpen(false);
    setNewTitle('');
  };

  return (
    <DashboardLayout title="Institute Courses">
      <div className="space-y-6">
        {/* Controls */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card border border-border p-4 rounded-xl">
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search courses by name or instructor..."
              className="pl-9 h-10 text-xs"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
          <Button onClick={() => setIsModalOpen(true)} className="w-full sm:w-auto text-xs gap-1 bg-primary text-white border-0">
            <Plus className="w-4 h-4" /> Add Course
          </Button>
        </div>

        {/* Courses List */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredCourses.map((course) => (
            <div key={course.id} className="bg-card border border-border rounded-xl p-5 hover:shadow-card transition-all duration-300 flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-3">
                  <Badge variant="secondary" className="text-[10px] py-0.5 px-2 bg-primary/5 text-primary border-0 font-medium">
                    {course.category}
                  </Badge>
                  <Badge className={`text-[10px] border-0 capitalize font-medium ${
                    course.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-orange-500/10 text-orange-600'
                  }`}>
                    {course.status}
                  </Badge>
                </div>
                <h4 className="font-heading font-bold text-sm text-foreground line-clamp-2 min-h-[40px] mb-2">
                  {course.title}
                </h4>
                <p className="text-[10px] text-muted-foreground mb-4">Instructor: {course.instructor}</p>

                <div className="flex gap-4 mb-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-primary" /> {course.enrolled} Enrolled</span>
                  {course.rating > 0 && (
                    <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" /> {course.rating}</span>
                  )}
                </div>
              </div>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-muted-foreground">Course Fee</p>
                  <p className="text-sm font-bold text-foreground">₹{course.price}</p>
                </div>
                <div className="flex gap-1.5">
                  <Button
                    onClick={() => toggleStatus(course.id, course.status)}
                    size="sm"
                    variant="outline"
                    className="h-7 text-[10px] font-medium"
                  >
                    {course.status === 'active' ? 'Disable' : 'Enable'}
                  </Button>
                  <Button
                    onClick={() => toast.info('Edit functionality is under preparation.')}
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs p-2 text-muted-foreground hover:text-primary"
                  >
                    <Edit className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Course Modal */}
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
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-heading font-bold text-lg flex items-center gap-1.5">
                  <PlusCircle className="w-5 h-5 text-primary" /> Add Institutional Course
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleCreateCourse} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Course Title</label>
                  <Input
                    placeholder="e.g. Class 12 Biology - Genetics Module"
                    className="text-xs"
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Category / Stream</label>
                    <select
                      className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      value={newCategory}
                      onChange={e => setNewCategory(e.target.value)}
                    >
                      <option value="Science">Science</option>
                      <option value="Commerce">Commerce</option>
                      <option value="Arts">Arts</option>
                      <option value="Coding">Coding</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Term Price (₹)</label>
                    <Input
                      type="number"
                      className="text-xs"
                      value={newPrice}
                      onChange={e => setNewPrice(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Instructor In-charge</label>
                  <select
                    className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                    value={newInstructor}
                    onChange={e => setNewInstructor(e.target.value)}
                  >
                    <option value="Dr. Anand Raman">Dr. Anand Raman</option>
                    <option value="Mrs. Shalini Iyer">Mrs. Shalini Iyer</option>
                    <option value="Mr. Arjun Mehta">Mr. Arjun Mehta</option>
                    <option value="Dr. Rajesh Kumar">Dr. Rajesh Kumar</option>
                    <option value="Mr. Rohan Dev">Mr. Rohan Dev</option>
                  </select>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setIsModalOpen(false)} className="w-full text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">
                    Save Course Draft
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
