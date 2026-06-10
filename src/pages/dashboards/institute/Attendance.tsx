import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, UserCheck, Users, TrendingUp, Search, PlusCircle, Check, X } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface StudentAttendance {
  id: string;
  name: string;
  class: string;
  status: 'present' | 'absent' | 'excused';
}

const initialAttendance: StudentAttendance[] = [
  { id: 'S001', name: 'Aditya Sharma', class: 'Class 11 — Science', status: 'present' },
  { id: 'S002', name: 'Priya Verma', class: 'Class 12 — Commerce', status: 'present' },
  { id: 'S003', name: 'Rahul Mehta', class: 'Class 11 — Science', status: 'absent' },
  { id: 'S004', name: 'Ananya Nair', class: 'Class 10', status: 'present' },
  { id: 'S005', name: 'Vivek Kumar', class: 'Class 12 — Science', status: 'excused' },
];

export default function InstituteAttendance() {
  const [attendanceDate, setAttendanceDate] = useState('2026-06-09');
  const [registry, setRegistry] = useState<StudentAttendance[]>(initialAttendance);
  const [search, setSearch] = useState('');

  const filteredRegistry = registry.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.class.toLowerCase().includes(search.toLowerCase())
  );

  const toggleAttendanceStatus = (id: string, status: 'present' | 'absent' | 'excused') => {
    setRegistry(prev => prev.map(s => s.id === id ? { ...s, status } : s));
    toast.success(`Attendance updated for student.`);
  };

  const presentCount = registry.filter(s => s.status === 'present').length;
  const absentCount = registry.filter(s => s.status === 'absent').length;
  const rate = Math.round((presentCount / registry.length) * 100) || 0;

  return (
    <DashboardLayout title="Attendance Registry">
      <div className="space-y-6">
        {/* Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-card border border-border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Attendance Rate</p>
              <h3 className="text-2xl font-bold mt-1 text-primary">{rate}%</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Average overall today</p>
            </div>
            <div className="w-10 h-10 bg-primary/10 text-primary rounded-xl flex items-center justify-center">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Present Count</p>
              <h3 className="text-2xl font-bold mt-1 text-emerald-600">{presentCount} students</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Marked present</p>
            </div>
            <div className="w-10 h-10 bg-emerald-500/10 text-emerald-600 rounded-xl flex items-center justify-center">
              <UserCheck className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl p-4 flex items-center justify-between">
            <div>
              <p className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">Absent Count</p>
              <h3 className="text-2xl font-bold mt-1 text-red-500">{absentCount} students</h3>
              <p className="text-[10px] text-muted-foreground mt-0.5">Currently absent</p>
            </div>
            <div className="w-10 h-10 bg-red-500/10 text-red-500 rounded-xl flex items-center justify-center">
              <Users className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* Date Selector and Search */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-card border border-border p-4 rounded-xl">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            <Calendar className="w-4 h-4 text-muted-foreground" />
            <input
              type="date"
              className="bg-muted border border-border text-xs rounded-lg p-2 text-foreground focus:outline-none focus:ring-1 focus:ring-primary h-9"
              value={attendanceDate}
              onChange={e => setAttendanceDate(e.target.value)}
            />
          </div>
          <div className="relative w-full sm:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              className="pl-9 h-9 text-xs"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Attendance Table */}
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold text-sm mb-4">Registry Sheet</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Student ID</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Student Name</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Class Batch</th>
                  <th className="text-left py-2 px-3 text-xs font-medium text-muted-foreground">Attendance Status</th>
                  <th className="text-right py-2 px-3 text-xs font-medium text-muted-foreground">Toggle Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredRegistry.map((student) => (
                  <tr key={student.id} className="hover:bg-muted/30 transition-colors">
                    <td className="py-3 px-3 text-xs font-semibold">{student.id}</td>
                    <td className="py-3 px-3">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[9px] font-bold">
                          {student.name.charAt(0)}
                        </div>
                        <span className="text-xs font-medium">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-xs text-muted-foreground">{student.class}</td>
                    <td className="py-3 px-3">
                      <Badge className={`text-[9px] border-0 font-medium capitalize ${
                        student.status === 'present' ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' :
                        student.status === 'absent' ? 'bg-red-500/10 text-red-600 dark:bg-red-500/20 dark:text-red-400' :
                        'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400'
                      }`}>
                        {student.status}
                      </Badge>
                    </td>
                    <td className="py-3 px-3 text-right">
                      <div className="inline-flex rounded-lg border border-border p-0.5 gap-0.5 bg-muted/40">
                        <button
                          onClick={() => toggleAttendanceStatus(student.id, 'present')}
                          className={`p-1.5 rounded-md transition-colors ${student.status === 'present' ? 'bg-emerald-600 text-white shadow-sm' : 'text-muted-foreground hover:bg-muted'}`}
                          title="Present"
                        >
                          <Check className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => toggleAttendanceStatus(student.id, 'absent')}
                          className={`p-1.5 rounded-md transition-colors ${student.status === 'absent' ? 'bg-red-500 text-white shadow-sm' : 'text-muted-foreground hover:bg-muted'}`}
                          title="Absent"
                        >
                          <X className="w-3.5 h-3.5" />
                        </button>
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
