import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Plus, ClipboardCheck, Search, Filter, Eye, CheckCircle2,
  Clock, AlertCircle, Download, X
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const assignments = [
  {
    id: 'A001',
    title: 'Thermodynamics — Problem Set 4',
    subject: 'Physics',
    course: 'JEE Main & Advanced',
    dueDate: '2024-02-10',
    totalStudents: 124,
    submitted: 98,
    graded: 72,
    avgScore: 76,
    status: 'active',
  },
  {
    id: 'A002',
    title: 'Organic Chemistry — Reaction Mechanisms',
    subject: 'Chemistry',
    course: 'NEET Chemistry Masterclass',
    dueDate: '2024-02-08',
    totalStudents: 89,
    submitted: 89,
    graded: 89,
    avgScore: 81,
    status: 'graded',
  },
  {
    id: 'A003',
    title: 'Integral Calculus — Practice Sheet',
    subject: 'Mathematics',
    course: 'JEE Main & Advanced',
    dueDate: '2024-02-15',
    totalStudents: 124,
    submitted: 42,
    graded: 0,
    avgScore: 0,
    status: 'active',
  },
  {
    id: 'A004',
    title: 'Wave Optics — Conceptual Questions',
    subject: 'Physics',
    course: 'JEE Main & Advanced',
    dueDate: '2024-01-30',
    totalStudents: 124,
    submitted: 110,
    graded: 110,
    avgScore: 68,
    status: 'closed',
  },
];

const statusColors: Record<string, string> = {
  active: 'bg-blue-500/10 text-blue-600',
  graded: 'bg-emerald-500/10 text-emerald-600',
  closed: 'bg-muted text-muted-foreground',
};

export default function TeacherAssignments() {
  const [search, setSearch] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const [form, setForm] = useState({ title: '', subject: '', dueDate: '', instructions: '' });
  const [viewingAssignment, setViewingAssignment] = useState<any>(null);

  const filtered = assignments.filter(a =>
    a.title.toLowerCase().includes(search.toLowerCase()) ||
    a.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleCreate = () => {
    if (!form.title || !form.subject || !form.dueDate) {
      toast.error('Please fill all required fields.');
      return;
    }
    toast.success('Assignment created and sent to students!');
    setShowCreate(false);
    setForm({ title: '', subject: '', dueDate: '', instructions: '' });
  };

  return (
    <DashboardLayout title="Assignments">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-violet-600 to-blue-600 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1">Assignment Manager</h2>
              <p className="text-violet-100 text-sm">Create, track, and grade assignments across all your courses.</p>
            </div>
            <Button onClick={() => setShowCreate(true)}
              className="bg-white text-violet-700 hover:bg-violet-50 border-0 gap-2">
              <Plus className="w-4 h-4" /> New Assignment
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: ClipboardCheck, label: 'Total Assignments', value: assignments.length, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { icon: Clock, label: 'Active', value: assignments.filter(a => a.status === 'active').length, color: 'text-amber-600', bg: 'bg-amber-500/10' },
            { icon: CheckCircle2, label: 'Graded', value: assignments.filter(a => a.status === 'graded').length, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { icon: AlertCircle, label: 'Pending Review', value: assignments.reduce((acc, a) => acc + (a.submitted - a.graded), 0), color: 'text-orange-600', bg: 'bg-orange-500/10' },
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

        {/* Create Modal */}
        {showCreate && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Create New Assignment</h3>
              <button onClick={() => setShowCreate(false)}
                className="p-1.5 rounded-lg hover:bg-muted transition-colors"><X className="w-4 h-4" /></button>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-medium mb-1 block">Assignment Title *</label>
                <Input placeholder="e.g. Chapter 5 Problem Set" value={form.title}
                  onChange={e => setForm(f => ({ ...f, title: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Subject *</label>
                <Input placeholder="e.g. Physics" value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Due Date *</label>
                <Input type="date" value={form.dueDate}
                  onChange={e => setForm(f => ({ ...f, dueDate: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Instructions</label>
                <Input placeholder="Optional instructions..." value={form.instructions}
                  onChange={e => setForm(f => ({ ...f, instructions: e.target.value }))} />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" size="sm" onClick={() => setShowCreate(false)}>Cancel</Button>
              <Button size="sm" onClick={handleCreate}
                className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">
                Create & Send
              </Button>
            </div>
          </motion.div>
        )}

        {/* Assignments Table */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex items-center gap-3 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder="Search assignments..." className="pl-9 h-9 text-sm"
                value={search} onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  {['Assignment', 'Subject', 'Due Date', 'Submitted', 'Graded', 'Avg Score', 'Status', ''].map(h => (
                    <th key={h} className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((a) => (
                  <tr key={a.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3">
                      <p className="text-xs font-medium line-clamp-1 max-w-[180px]">{a.title}</p>
                      <p className="text-[10px] text-muted-foreground">{a.course}</p>
                    </td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{a.subject}</td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{a.dueDate}</td>
                    <td className="py-3 px-3 text-xs">
                      <span className="text-foreground font-medium">{a.submitted}</span>
                      <span className="text-muted-foreground">/{a.totalStudents}</span>
                    </td>
                    <td className="py-3 px-3 text-xs">
                      <span className={a.graded === a.submitted ? 'text-emerald-600 font-medium' : 'text-orange-500 font-medium'}>{a.graded}</span>
                      <span className="text-muted-foreground">/{a.submitted}</span>
                    </td>
                    <td className="py-3 px-3 text-xs font-semibold text-primary">
                      {a.avgScore > 0 ? `${a.avgScore}%` : '—'}
                    </td>
                    <td className="py-3 px-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[a.status]}`}>
                        {a.status}
                      </span>
                    </td>
                    <td className="py-3 px-3">
                      <Button size="sm" variant="ghost" className="h-6 text-xs text-primary gap-1"
                        onClick={() => setViewingAssignment(a)}>
                        <Eye className="w-3 h-3" /> View
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* View Assignment Modal */}
      <AnimatePresence>
        {viewingAssignment && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setViewingAssignment(null)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 text-xs">
              <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                  <ClipboardCheck className="w-4 h-4 text-primary" /> Assignment Details
                </h3>
                <button onClick={() => setViewingAssignment(null)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-[10px] text-muted-foreground uppercase">Title</p>
                  <p className="text-xs font-bold text-foreground">{viewingAssignment.title}</p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">{viewingAssignment.course}</p>
                </div>

                <div className="grid grid-cols-2 gap-3 bg-muted/30 p-3 rounded-lg border border-border">
                  <div>
                    <p className="text-muted-foreground text-[9px]">SUBJECT</p>
                    <p className="font-semibold text-foreground">{viewingAssignment.subject}</p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[9px]">DUE DATE</p>
                    <p className="font-semibold text-foreground flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-500" /> {viewingAssignment.dueDate}
                    </p>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[9px]">STATUS</p>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[viewingAssignment.status]}`}>
                      {viewingAssignment.status}
                    </span>
                  </div>
                  <div>
                    <p className="text-muted-foreground text-[9px]">AVG SCORE</p>
                    <p className="font-semibold text-primary">{viewingAssignment.avgScore > 0 ? `${viewingAssignment.avgScore}%` : '—'}</p>
                  </div>
                </div>

                <div className="space-y-2 border-t border-border pt-3">
                  <h4 className="font-semibold text-foreground mb-1">Submission Statistics</h4>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="bg-blue-500/5 border border-blue-500/10 p-2 rounded-lg">
                      <p className="text-xs font-bold text-blue-600">{viewingAssignment.totalStudents}</p>
                      <p className="text-[8px] text-muted-foreground">Total Students</p>
                    </div>
                    <div className="bg-orange-500/5 border border-orange-500/10 p-2 rounded-lg">
                      <p className="text-xs font-bold text-orange-600">{viewingAssignment.submitted}</p>
                      <p className="text-[8px] text-muted-foreground">Submitted</p>
                    </div>
                    <div className="bg-emerald-500/5 border border-emerald-500/10 p-2 rounded-lg">
                      <p className="text-xs font-bold text-emerald-600">{viewingAssignment.graded}</p>
                      <p className="text-[8px] text-muted-foreground">Graded</p>
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-2 gap-2 border-t border-border">
                  <Button variant="outline" size="sm" onClick={() => {
                    toast.success('Submission reports exported!');
                    setViewingAssignment(null);
                  }} className="text-xs gap-1">
                    <Download className="w-3.5 h-3.5" /> Export Report
                  </Button>
                  <Button size="sm" onClick={() => setViewingAssignment(null)} className="text-xs">
                    Close
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
