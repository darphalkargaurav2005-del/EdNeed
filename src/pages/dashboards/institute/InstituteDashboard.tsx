import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, GraduationCap, DollarSign, Calendar, TrendingUp,
  ArrowRight, Plus, Search, CheckCircle2, AlertCircle, Building2, X
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import AttendanceChart from '@/components/charts/AttendanceChart';
import RevenueChart from '@/components/charts/RevenueChart';
import { toast } from 'sonner';

interface Student {
  id: string;
  name: string;
  class: string;
  fees: 'Paid' | 'Pending' | 'Overdue';
  attendance: number;
}

const initialStudents: Student[] = [
  { id: 'S001', name: 'Aditya Sharma', class: 'Class 11 — Science', fees: 'Paid', attendance: 94 },
  { id: 'S002', name: 'Priya Verma', class: 'Class 12 — Commerce', fees: 'Pending', attendance: 88 },
  { id: 'S003', name: 'Rahul Mehta', class: 'Class 11 — Science', fees: 'Paid', attendance: 76 },
  { id: 'S004', name: 'Ananya Nair', class: 'Class 10', fees: 'Paid', attendance: 97 },
  { id: 'S005', name: 'Vivek Kumar', class: 'Class 12 — Science', fees: 'Overdue', attendance: 68 },
];

const feeStatus = {
  Paid: 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400',
  Pending: 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400',
  Overdue: 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400',
};

export default function InstituteDashboard() {
  const { user } = useAuth();
  const [searchStudent, setSearchStudent] = useState('');
  const [studentsList, setStudentsList] = useState<Student[]>(initialStudents);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<Student | null>(null);

  // Form states
  const [newName, setNewName] = useState('');
  const [newClass, setNewClass] = useState('Class 11 — Science');
  const [newFees, setNewFees] = useState<'Paid' | 'Pending' | 'Overdue'>('Paid');
  const [newAttendance, setNewAttendance] = useState('90');

  const filteredStudents = studentsList.filter(s =>
    s.name.toLowerCase().includes(searchStudent.toLowerCase()) ||
    s.class.toLowerCase().includes(searchStudent.toLowerCase())
  );

  const handleAddStudentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    const newStudentObj: Student = {
      id: `S00${studentsList.length + 1}`,
      name: newName,
      class: newClass,
      fees: newFees,
      attendance: Math.min(100, Math.max(0, Number(newAttendance) || 0)),
    };

    setStudentsList(prev => [newStudentObj, ...prev]);
    toast.success(`Student "${newName}" has been registered successfully!`);
    setIsAddModalOpen(false);
    setNewName('');
    setNewAttendance('90');
  };

  const overdueCount = studentsList.filter(s => s.fees === 'Overdue').length;

  const stats = [
    { icon: Users, label: 'Total Students', value: String(studentsList.length + 1837), change: '+48 this month', bg: 'bg-blue-500/10', color: 'text-blue-600 dark:text-blue-400' },
    { icon: GraduationCap, label: 'Faculty Members', value: '94', change: '3 pending approval', bg: 'bg-violet-500/10', color: 'text-violet-600 dark:text-violet-400' },
    { icon: DollarSign, label: 'Fee Collected', value: '₹42.8L', change: '87% collection rate', bg: 'bg-emerald-500/10', color: 'text-emerald-600 dark:text-emerald-400' },
    { icon: TrendingUp, label: 'Avg Attendance', value: '88%', change: '+3% this month', bg: 'bg-amber-500/10', color: 'text-amber-600 dark:text-amber-400' },
  ];

  return (
    <DashboardLayout title="Institute Dashboard">
      <div className="space-y-6">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-6 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <Building2 className="w-4 h-4 text-blue-300" />
                <span className="text-blue-200 text-sm">Bright Future Academy</span>
                <Badge className="bg-white/20 text-white border-0 text-xs">Verified</Badge>
              </div>
              <h2 className="text-xl font-heading font-bold">Institute Overview</h2>
              <p className="text-blue-100 text-sm mt-1">
                Fee collection is at 87%. {overdueCount} student{overdueCount !== 1 ? 's have' : ' has'} overdue fees.
              </p>
            </div>
            <Button onClick={() => setIsAddModalOpen(true)} className="bg-white text-blue-700 hover:bg-blue-50 border-0 gap-2 flex-shrink-0">
              <Plus className="w-4 h-4" />
              Add Student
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

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Attendance Trends</h3>
            <p className="text-xs text-muted-foreground mb-4">Weekly present vs absent across all classes</p>
            <AttendanceChart compact />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Fee Collection</h3>
            <p className="text-xs text-muted-foreground mb-4">Monthly revenue from student fees</p>
            <RevenueChart compact />
          </div>
        </div>

        {/* Student Management */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h3 className="font-semibold text-sm">Student Management</h3>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input
                  placeholder="Search students..."
                  className="pl-9 h-8 text-xs w-40 sm:w-48"
                  value={searchStudent}
                  onChange={(e) => setSearchStudent(e.target.value)}
                />
              </div>
              <Button onClick={() => setIsAddModalOpen(true)} size="sm" className="h-8 text-xs gap-1 bg-primary text-white border-0">
                <Plus className="w-3 h-3" /> Add
              </Button>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Student</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Class</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Fee Status</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Attendance</th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredStudents.map((student) => (
                  <tr key={student.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                          {student.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-medium">{student.name}</p>
                          <p className="text-[10px] text-muted-foreground">{student.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{student.class}</td>
                    <td className="py-3 px-3">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${feeStatus[student.fees]}`}>
                        {student.fees}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-muted rounded-full h-1.5">
                          <div
                            className={`h-1.5 rounded-full ${student.attendance >= 90 ? 'bg-emerald-500' : student.attendance >= 75 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${student.attendance}%` }}
                          />
                        </div>
                        <span className="text-xs text-muted-foreground">{student.attendance}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <Button onClick={() => setSelectedStudent(student)} size="sm" variant="ghost" className="h-6 text-xs text-primary">View</Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Add Student Modal */}
      <AnimatePresence>
        {isAddModalOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setIsAddModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-heading font-bold text-lg flex items-center gap-1.5">
                  <Plus className="w-5 h-5 text-primary" /> Register New Student
                </h3>
                <button onClick={() => setIsAddModalOpen(false)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleAddStudentSubmit} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Student Full Name</label>
                  <Input
                    placeholder="e.g. Shruti Deshmukh"
                    className="text-xs"
                    value={newName}
                    onChange={e => setNewName(e.target.value)}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Class / Batch</label>
                    <select
                      className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      value={newClass}
                      onChange={e => setNewClass(e.target.value)}
                    >
                      <option value="Class 11 — Science">Class 11 — Science</option>
                      <option value="Class 12 — Science">Class 12 — Science</option>
                      <option value="Class 12 — Commerce">Class 12 — Commerce</option>
                      <option value="Class 10">Class 10</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Fees Status</label>
                    <select
                      className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
                      value={newFees}
                      onChange={e => setNewFees(e.target.value as any)}
                    >
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Attendance Percentage (%)</label>
                  <Input
                    type="number"
                    min="0"
                    max="100"
                    className="text-xs"
                    value={newAttendance}
                    onChange={e => setNewAttendance(e.target.value)}
                    required
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setIsAddModalOpen(false)} className="w-full text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">
                    Save Student
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Student Details Modal */}
      <AnimatePresence>
        {selectedStudent && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedStudent(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-heading font-bold text-lg flex items-center gap-1.5">
                  <Users className="w-5 h-5 text-primary" /> Student Profile File
                </h3>
                <button onClick={() => setSelectedStudent(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="flex gap-4 items-center">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-base font-bold flex-shrink-0">
                  {selectedStudent.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-foreground">{selectedStudent.name}</h4>
                  <p className="text-xs text-muted-foreground">Registration ID: {selectedStudent.id}</p>
                </div>
              </div>

              <div className="space-y-3 text-xs pt-2">
                <div className="grid grid-cols-3 py-1.5 border-b border-border">
                  <span className="text-muted-foreground font-medium">Class Stream</span>
                  <span className="col-span-2 text-foreground font-medium">{selectedStudent.class}</span>
                </div>
                <div className="grid grid-cols-3 py-1.5 border-b border-border">
                  <span className="text-muted-foreground font-medium">Term Fees</span>
                  <span className="col-span-2"><Badge className={`text-[10px] border-0 font-medium ${feeStatus[selectedStudent.fees]}`}>{selectedStudent.fees}</Badge></span>
                </div>
                <div className="grid grid-cols-3 py-1.5">
                  <span className="text-muted-foreground font-medium">Attendance</span>
                  <span className="col-span-2 text-foreground font-semibold">{selectedStudent.attendance}% (Overall present)</span>
                </div>
              </div>

              <div className="pt-2">
                <Button onClick={() => setSelectedStudent(null)} className="w-full text-xs">
                  Close Profile
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
