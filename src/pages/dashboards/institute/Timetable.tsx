import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, Plus, ChevronLeft, ChevronRight, X } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const timeSlots = ['8:00 AM', '9:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '1:00 PM', '2:00 PM', '3:00 PM', '4:00 PM'];

type ClassEntry = { subject: string; teacher: string; room: string; color: string };
type TimetableData = Record<string, Record<string, ClassEntry>>;

const subjectColors: Record<string, string> = {
  Physics: 'bg-blue-500/15 text-blue-700 dark:text-blue-400 border-blue-200 dark:border-blue-900',
  Chemistry: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400 border-emerald-200 dark:border-emerald-900',
  Mathematics: 'bg-violet-500/15 text-violet-700 dark:text-violet-400 border-violet-200 dark:border-violet-900',
  Biology: 'bg-orange-500/15 text-orange-700 dark:text-orange-400 border-orange-200 dark:border-orange-900',
  English: 'bg-pink-500/15 text-pink-700 dark:text-pink-400 border-pink-200 dark:border-pink-900',
  'Computer Science': 'bg-teal-500/15 text-teal-700 dark:text-teal-400 border-teal-200 dark:border-teal-900',
};

const initialTimetable: TimetableData = {
  Monday: {
    '8:00 AM': { subject: 'Physics', teacher: 'Dr. Rajesh Kumar', room: 'Lab 1', color: subjectColors['Physics'] },
    '9:00 AM': { subject: 'Mathematics', teacher: 'Mr. Arjun Mehta', room: 'Room 201', color: subjectColors['Mathematics'] },
    '11:00 AM': { subject: 'Chemistry', teacher: 'Mrs. Priya Sharma', room: 'Lab 2', color: subjectColors['Chemistry'] },
    '2:00 PM': { subject: 'English', teacher: 'Ms. Ritu Singh', room: 'Room 101', color: subjectColors['English'] },
  },
  Tuesday: {
    '9:00 AM': { subject: 'Biology', teacher: 'Dr. Meena Patel', room: 'Lab 3', color: subjectColors['Biology'] },
    '10:00 AM': { subject: 'Mathematics', teacher: 'Mr. Arjun Mehta', room: 'Room 201', color: subjectColors['Mathematics'] },
    '2:00 PM': { subject: 'Physics', teacher: 'Dr. Rajesh Kumar', room: 'Lab 1', color: subjectColors['Physics'] },
    '3:00 PM': { subject: 'Computer Science', teacher: 'Mr. Suresh Dev', room: 'Computer Lab', color: subjectColors['Computer Science'] },
  },
  Wednesday: {
    '8:00 AM': { subject: 'Chemistry', teacher: 'Mrs. Priya Sharma', room: 'Lab 2', color: subjectColors['Chemistry'] },
    '10:00 AM': { subject: 'Physics', teacher: 'Dr. Rajesh Kumar', room: 'Lab 1', color: subjectColors['Physics'] },
    '1:00 PM': { subject: 'English', teacher: 'Ms. Ritu Singh', room: 'Room 101', color: subjectColors['English'] },
  },
  Thursday: {
    '9:00 AM': { subject: 'Mathematics', teacher: 'Mr. Arjun Mehta', room: 'Room 201', color: subjectColors['Mathematics'] },
    '11:00 AM': { subject: 'Biology', teacher: 'Dr. Meena Patel', room: 'Lab 3', color: subjectColors['Biology'] },
    '3:00 PM': { subject: 'Computer Science', teacher: 'Mr. Suresh Dev', room: 'Computer Lab', color: subjectColors['Computer Science'] },
  },
  Friday: {
    '8:00 AM': { subject: 'Physics', teacher: 'Dr. Rajesh Kumar', room: 'Lab 1', color: subjectColors['Physics'] },
    '10:00 AM': { subject: 'Chemistry', teacher: 'Mrs. Priya Sharma', room: 'Lab 2', color: subjectColors['Chemistry'] },
    '2:00 PM': { subject: 'Mathematics', teacher: 'Mr. Arjun Mehta', room: 'Room 201', color: subjectColors['Mathematics'] },
  },
  Saturday: {
    '9:00 AM': { subject: 'English', teacher: 'Ms. Ritu Singh', room: 'Room 101', color: subjectColors['English'] },
    '11:00 AM': { subject: 'Computer Science', teacher: 'Mr. Suresh Dev', room: 'Computer Lab', color: subjectColors['Computer Science'] },
  },
};

export default function Timetable() {
  const [timetable, setTimetable] = useState<TimetableData>(initialTimetable);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({ day: 'Monday', time: '8:00 AM', subject: '', teacher: '', room: '' });
  const [selectedClass, setSelectedClass] = useState('Class 11 — Science');

  const classes = ['Class 9', 'Class 10', 'Class 11 — Science', 'Class 11 — Commerce', 'Class 12 — Science', 'Class 12 — Commerce'];

  const handleAdd = () => {
    if (!form.subject || !form.teacher || !form.room) { toast.error('Please fill all fields.'); return; }
    const color = subjectColors[form.subject] || 'bg-muted text-foreground border-border';
    setTimetable(prev => ({
      ...prev,
      [form.day]: {
        ...prev[form.day],
        [form.time]: { subject: form.subject, teacher: form.teacher, room: form.room, color },
      },
    }));
    toast.success('Class added to timetable!');
    setShowAdd(false);
  };

  const handleRemove = (day: string, time: string) => {
    setTimetable(prev => {
      const updated = { ...prev, [day]: { ...prev[day] } };
      delete updated[day][time];
      return updated;
    });
    toast.success('Class removed from timetable.');
  };

  return (
    <DashboardLayout title="Timetable">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-blue-700 to-indigo-700 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1">Timetable Management</h2>
              <p className="text-blue-100 text-sm">Manage weekly class schedule for all classes and teachers.</p>
            </div>
            <Button onClick={() => setShowAdd(true)}
              className="bg-white text-blue-700 hover:bg-blue-50 border-0 gap-2">
              <Plus className="w-4 h-4" /> Add Class
            </Button>
          </div>
        </motion.div>

        {/* Class Selector */}
        <div className="flex gap-2 flex-wrap">
          {classes.map((cls) => (
            <button key={cls} onClick={() => setSelectedClass(cls)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all border ${
                selectedClass === cls ? 'border-primary bg-primary/5 text-primary' : 'border-border hover:border-primary/40'
              }`}>
              {cls}
            </button>
          ))}
        </div>

        {/* Add Form */}
        {showAdd && (
          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Add New Class</h3>
              <button onClick={() => setShowAdd(false)} className="p-1.5 rounded-lg hover:bg-muted">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid sm:grid-cols-3 gap-4 mb-4">
              <div>
                <label className="text-xs font-medium mb-1 block">Day</label>
                <select className="w-full h-9 text-sm rounded-md border border-input bg-background px-3"
                  value={form.day} onChange={e => setForm(f => ({ ...f, day: e.target.value }))}>
                  {days.map(d => <option key={d}>{d}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Time Slot</label>
                <select className="w-full h-9 text-sm rounded-md border border-input bg-background px-3"
                  value={form.time} onChange={e => setForm(f => ({ ...f, time: e.target.value }))}>
                  {timeSlots.map(t => <option key={t}>{t}</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Subject</label>
                <Input placeholder="e.g. Physics" value={form.subject}
                  onChange={e => setForm(f => ({ ...f, subject: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Teacher</label>
                <Input placeholder="Teacher name" value={form.teacher}
                  onChange={e => setForm(f => ({ ...f, teacher: e.target.value }))} />
              </div>
              <div>
                <label className="text-xs font-medium mb-1 block">Room</label>
                <Input placeholder="e.g. Room 201" value={form.room}
                  onChange={e => setForm(f => ({ ...f, room: e.target.value }))} />
              </div>
            </div>
            <div className="flex gap-2 justify-end">
              <Button variant="outline" size="sm" onClick={() => setShowAdd(false)}>Cancel</Button>
              <Button size="sm" onClick={handleAdd}
                className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">Add Class</Button>
            </div>
          </motion.div>
        )}

        {/* Timetable Grid */}
        <div className="bg-card border border-border rounded-xl p-5 overflow-x-auto">
          <h3 className="font-semibold mb-4 text-sm">{selectedClass} — Weekly Timetable</h3>
          <table className="w-full text-xs min-w-[700px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 text-muted-foreground w-20">Time</th>
                {days.map(day => (
                  <th key={day} className="text-left py-2 px-3 text-muted-foreground font-medium">{day}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {timeSlots.map(time => (
                <tr key={time} className="border-b border-border/50">
                  <td className="py-2 px-3 text-muted-foreground font-medium text-[11px]">{time}</td>
                  {days.map(day => {
                    const cls = timetable[day]?.[time];
                    return (
                      <td key={day} className="py-2 px-2">
                        {cls ? (
                          <div className={`rounded-lg p-2 border ${cls.color} relative group`}>
                            <p className="font-semibold leading-tight">{cls.subject}</p>
                            <p className="text-[10px] opacity-75 mt-0.5">{cls.teacher}</p>
                            <p className="text-[10px] opacity-60">{cls.room}</p>
                            <button onClick={() => handleRemove(day, time)}
                              className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity p-0.5 rounded hover:bg-black/10">
                              <X className="w-2.5 h-2.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="h-16 rounded-lg border border-dashed border-border/50 flex items-center justify-center cursor-pointer hover:border-primary/40 transition-colors"
                            onClick={() => { setForm(f => ({ ...f, day, time })); setShowAdd(true); }}>
                            <Plus className="w-3 h-3 text-muted-foreground/30" />
                          </div>
                        )}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </DashboardLayout>
  );
}
