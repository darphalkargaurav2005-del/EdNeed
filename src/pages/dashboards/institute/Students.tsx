import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users, Search, Plus, Filter, Download, Eye, Edit2,
  Trash2, CheckCircle2, AlertCircle, X, Calendar, Phone, Award
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const allStudents = [
  { id: 'S001', name: 'Aditya Sharma', class: 'Class 11 — Science', fees: 'Paid', attendance: 94, roll: 'R-101', parent: 'Mr. Vikram Sharma', phone: '9876543210', admYear: '2023' },
  { id: 'S002', name: 'Priya Verma', class: 'Class 12 — Commerce', fees: 'Pending', attendance: 88, roll: 'R-102', parent: 'Mrs. Sunita Verma', phone: '9876543211', admYear: '2022' },
  { id: 'S003', name: 'Rahul Mehta', class: 'Class 11 — Science', fees: 'Paid', attendance: 76, roll: 'R-103', parent: 'Mr. Suresh Mehta', phone: '9876543212', admYear: '2023' },
  { id: 'S004', name: 'Ananya Nair', class: 'Class 10', fees: 'Paid', attendance: 97, roll: 'R-104', parent: 'Mr. Ajith Nair', phone: '9876543213', admYear: '2023' },
  { id: 'S005', name: 'Vivek Kumar', class: 'Class 12 — Science', fees: 'Overdue', attendance: 68, roll: 'R-105', parent: 'Mr. Ramesh Kumar', phone: '9876543214', admYear: '2022' },
  { id: 'S006', name: 'Kavya Reddy', class: 'Class 9', fees: 'Paid', attendance: 92, roll: 'R-106', parent: 'Mrs. Laxmi Reddy', phone: '9876543215', admYear: '2024' },
  { id: 'S007', name: 'Arjun Patel', class: 'Class 11 — Commerce', fees: 'Paid', attendance: 85, roll: 'R-107', parent: 'Mr. Dinesh Patel', phone: '9876543216', admYear: '2023' },
  { id: 'S008', name: 'Sneha Joshi', class: 'Class 12 — Science', fees: 'Pending', attendance: 79, roll: 'R-108', parent: 'Mrs. Rekha Joshi', phone: '9876543217', admYear: '2022' },
];

const feeColors: Record<string, string> = {
  Paid: 'bg-emerald-500/10 text-emerald-600',
  Pending: 'bg-orange-500/10 text-orange-600',
  Overdue: 'bg-red-500/10 text-red-600',
};

export default function InstituteStudents() {
  const [search, setSearch] = useState('');
  const [feeFilter, setFeeFilter] = useState('All');
  const [classFilter, setClassFilter] = useState('All');
  
  // Modals state
  const [showAdd, setShowAdd] = useState(false);
  const [viewingStudent, setViewingStudent] = useState<any>(null);
  const [editingStudent, setEditingStudent] = useState<any>(null);
  
  // Forms state
  const [newStudent, setNewStudent] = useState({ name: '', class: '', phone: '' });
  const [editForm, setEditForm] = useState({ name: '', class: '', roll: '', parent: '', phone: '', fees: 'Paid', attendance: 80 });
  const [students, setStudents] = useState(allStudents);

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    const matchQ = !search || s.name.toLowerCase().includes(q) || s.id.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q);
    const matchFee = feeFilter === 'All' || s.fees === feeFilter;
    const matchClass = classFilter === 'All' || s.class === classFilter;
    return matchQ && matchFee && matchClass;
  });

  const handleAdd = () => {
    if (!newStudent.name || !newStudent.class) { toast.error('Name and class are required.'); return; }
    const id = `S${String(students.length + 1).padStart(3, '0')}`;
    setStudents(prev => [...prev, { id, name: newStudent.name, class: newStudent.class, fees: 'Pending', attendance: 0, roll: `R-${students.length + 101}`, parent: '', phone: newStudent.phone, admYear: '2024' }]);
    toast.success(`${newStudent.name} added successfully!`);
    setShowAdd(false);
    setNewStudent({ name: '', class: '', phone: '' });
  };

  const handleEditClick = (student: any) => {
    setEditingStudent(student);
    setEditForm({
      name: student.name,
      class: student.class,
      roll: student.roll,
      parent: student.parent,
      phone: student.phone,
      fees: student.fees,
      attendance: student.attendance,
    });
  };

  const handleUpdateStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.name || !editForm.class) {
      toast.error('Name and class are required.');
      return;
    }
    setStudents(prev => prev.map(s => s.id === editingStudent.id ? { ...s, ...editForm } : s));
    toast.success(`Profile for ${editForm.name} updated!`);
    setEditingStudent(null);
  };

  const handleRemove = (id: string) => {
    setStudents(prev => prev.filter(s => s.id !== id));
    toast.success('Student record removed.');
  };

  return (
    <DashboardLayout title="Students">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1">Student Management</h2>
              <p className="text-blue-100 text-sm">{students.length} enrolled students across all classes.</p>
            </div>
            <div className="flex gap-2">
              <Button onClick={() => toast.success('Report downloaded!')}
                variant="ghost" className="border border-white/30 text-white hover:bg-white/10 hover:text-white gap-2 text-sm shadow-none">
                <Download className="w-4 h-4" /> Export
              </Button>
              <Button onClick={() => setShowAdd(true)}
                className="bg-white text-blue-700 hover:bg-blue-50 border-0 gap-2">
                <Plus className="w-4 h-4" /> Add Student
              </Button>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Students', value: students.length, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Fee Paid', value: students.filter(s => s.fees === 'Paid').length, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'Fee Pending', value: students.filter(s => s.fees === 'Pending').length, color: 'text-orange-600', bg: 'bg-orange-500/10' },
            { label: 'Avg Attendance', value: students.length > 0 ? `${Math.round(students.reduce((a, s) => a + s.attendance, 0) / students.length)}%` : '0%', color: 'text-violet-600', bg: 'bg-violet-500/10' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="bg-card border border-border rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Add Modal */}
        {showAdd && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Add New Student</h3>
              <button onClick={() => setShowAdd(false)} className="p-1.5 rounded-lg hover:bg-muted">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-xs font-medium mb-1 block">Full Name *</label>
                <Input placeholder="Student name" value={newStudent.name}
                  onChange={e => setNewStudent(f => ({ ...f, name: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Class *</label>
                <Input placeholder="e.g. Class 11 — Science" value={newStudent.class}
                  onChange={e => setNewStudent(f => ({ ...f, class: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Parent Phone</label>
                <Input placeholder="10-digit number" value={newStudent.phone}
                  onChange={e => setNewStudent(f => ({ ...f, phone: e.target.value }))} />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
              <Button size="sm" onClick={handleAdd}
                className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">Add Student</Button>
            </div>
          </motion.div>
        )}

        {/* Filters + Table */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex flex-wrap items-center gap-3 mb-4">
            <div className="relative flex-1 min-w-[180px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder="Search by name, ID, roll..." className="pl-9 h-9 text-sm"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {['All', 'Paid', 'Pending', 'Overdue'].map(f => (
                <button key={f} onClick={() => setFeeFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${feeFilter === f ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-primary/10'}`}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <p className="text-xs text-muted-foreground mb-3">Showing {filtered.length} of {students.length} students</p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {['Student', 'Roll No', 'Class', 'Fee Status', 'Attendance', 'Actions'].map(h => (
                    <th key={h} className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((s) => (
                  <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[10px] font-bold flex-shrink-0">
                          {s.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-medium">{s.name}</p>
                          <p className="text-[10px] text-muted-foreground">{s.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{s.roll}</td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{s.class}</td>
                    <td className="py-3 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${feeColors[s.fees]}`}>{s.fees}</span>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-muted rounded-full h-1.5">
                          <div className={`h-1.5 rounded-full ${s.attendance >= 90 ? 'bg-emerald-500' : s.attendance >= 75 ? 'bg-amber-500' : 'bg-red-500'}`}
                            style={{ width: `${s.attendance}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{s.attendance}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-1.5">
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-primary hover:bg-primary/10 border-border"
                          onClick={() => setViewingStudent(s)}>
                          <Eye className="w-3.5 h-3.5" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-muted-foreground hover:bg-muted border-border"
                          onClick={() => handleEditClick(s)}>
                          <Edit2 className="w-3.5 h-3.5" />
                        </Button>
                        <Button size="sm" variant="outline" className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10 border-border"
                          onClick={() => handleRemove(s.id)}>
                          <Trash2 className="w-3.5 h-3.5" />
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* View Modal */}
      <AnimatePresence>
        {viewingStudent && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setViewingStudent(null)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 text-xs">
              <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-primary" /> Student Details
                </h3>
                <button onClick={() => setViewingStudent(null)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-base font-bold">
                    {viewingStudent.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-bold">{viewingStudent.name}</p>
                    <p className="text-xs text-muted-foreground">ID: {viewingStudent.id} | Roll: {viewingStudent.roll}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-muted/30 p-3 rounded-lg border border-border">
                  <div>
                    <p className="text-muted-foreground text-[10px]">CLASS</p>
                    <p className="font-semibold">{viewingStudent.class}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[10px]">ADMISSION YEAR</p>
                    <p className="font-semibold">{viewingStudent.admYear || '2023'}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[10px]">FEE STATUS</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium ${feeColors[viewingStudent.fees]}`}>{viewingStudent.fees}</span>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[10px]">ATTENDANCE</p>
                    <p className="font-semibold text-violet-600">{viewingStudent.attendance}%</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-semibold text-foreground border-b border-border pb-1">Parent Information</h4>
                  <div className="space-y-1.5">
                    <p className="flex items-center gap-1.5"><Users className="w-3.5 h-3.5 text-muted-foreground" /> <span><strong>Parent Name:</strong> {viewingStudent.parent || 'N/A'}</span></p>
                    <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-muted-foreground" /> <span><strong>Contact Phone:</strong> {viewingStudent.phone || 'N/A'}</span></p>
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <Button size="sm" onClick={() => setViewingStudent(null)}>Close</Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {editingStudent && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setEditingStudent(null)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 text-xs">
              <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                  <Edit2 className="w-4 h-4 text-primary" /> Edit Student Details
                </h3>
                <button onClick={() => setEditingStudent(null)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form onSubmit={handleUpdateStudent} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Full Name *</label>
                  <Input placeholder="Full Name" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} required />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Class *</label>
                    <Input placeholder="Class" value={editForm.class} onChange={e => setEditForm({...editForm, class: e.target.value})} required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Roll Number</label>
                    <Input placeholder="Roll Number" value={editForm.roll} onChange={e => setEditForm({...editForm, roll: e.target.value})} />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Fee Status</label>
                    <select value={editForm.fees} onChange={e => setEditForm({...editForm, fees: e.target.value})}
                      className="w-full bg-background border border-input rounded-md h-9 px-3 focus:outline-none">
                      <option value="Paid">Paid</option>
                      <option value="Pending">Pending</option>
                      <option value="Overdue">Overdue</option>
                    </select>
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Attendance (%)</label>
                    <Input type="number" min="0" max="100" placeholder="Attendance" value={editForm.attendance} onChange={e => setEditForm({...editForm, attendance: Number(e.target.value)})} />
                  </div>
                </div>

                <div className="space-y-2 border-t border-border pt-3">
                  <h4 className="font-semibold text-foreground mb-1">Parent Information</h4>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <label className="font-semibold text-foreground">Parent Name</label>
                      <Input placeholder="Parent Name" value={editForm.parent} onChange={e => setEditForm({...editForm, parent: e.target.value})} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="font-semibold text-foreground">Contact Phone</label>
                      <Input placeholder="Phone Number" value={editForm.phone} onChange={e => setEditForm({...editForm, phone: e.target.value})} />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 justify-end pt-2 border-t border-border">
                  <Button type="button" variant="ghost" onClick={() => setEditingStudent(null)}>Cancel</Button>
                  <Button type="submit" className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">Save Changes</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
