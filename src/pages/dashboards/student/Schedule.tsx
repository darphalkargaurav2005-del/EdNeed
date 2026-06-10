import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar as CalendarIcon, Clock, BookOpen, Plus, CheckCircle, Trash2, MapPin } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

interface ScheduleEvent {
  id: string;
  title: string;
  type: 'class' | 'exam' | 'study';
  time: string;
  subject: string;
  room?: string;
}

const initialEvents: ScheduleEvent[] = [
  { id: '1', title: 'Mathematics — Integral Calculus', type: 'class', time: '09:00 AM - 10:30 AM', subject: 'Maths', room: 'LCR-204' },
  { id: '2', title: 'Physics — Electromagnetic Waves', type: 'class', time: '11:00 AM - 12:30 PM', subject: 'Physics', room: 'LCR-101' },
  { id: '3', title: 'Chemistry MCQ Prep Quiz', type: 'study', time: '03:00 PM - 04:30 PM', subject: 'Chemistry' },
  { id: '4', title: 'JEE Physics Chapter Test', type: 'exam', time: '05:00 PM - 06:30 PM', subject: 'Physics', room: 'Exam Hall A' },
];

export default function StudentSchedule() {
  const [events, setEvents] = useState<ScheduleEvent[]>(initialEvents);
  const [todos, setTodos] = useState([
    { id: '1', text: 'Revise Wave Mechanics notes', completed: false },
    { id: '2', text: 'Submit math integration assignment', completed: true },
    { id: '3', text: 'Prepare organic reactions cheat sheet', completed: false },
  ]);

  const [newTodo, setNewTodo] = useState('');
  const [newEventTitle, setNewEventTitle] = useState('');
  const [newEventTime, setNewEventTime] = useState('10:00 AM');
  const [newEventSubject, setNewEventSubject] = useState('Maths');

  const handleAddTodo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.trim()) return;
    setTodos(prev => [...prev, { id: String(Date.now()), text: newTodo, completed: false }]);
    toast.success('Study task added!');
    setNewTodo('');
  };

  const toggleTodo = (id: string) => {
    setTodos(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTodo = (id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
    toast.error('Task deleted.');
  };

  const handleAddEvent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEventTitle.trim()) return;
    const newEvent: ScheduleEvent = {
      id: String(Date.now()),
      title: newEventTitle,
      type: 'study',
      time: newEventTime,
      subject: newEventSubject,
    };
    setEvents(prev => [...prev, newEvent]);
    toast.success(`Session "${newEventTitle}" added to schedule.`);
    setNewEventTitle('');
  };

  return (
    <DashboardLayout title="My Schedule">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today events list */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-base mb-1 flex items-center gap-2">
              <CalendarIcon className="w-5 h-5 text-primary" /> Today's Schedule
            </h3>
            <p className="text-xs text-muted-foreground mb-4">June 9, 2026</p>

            <div className="space-y-3">
              {events.map((event) => (
                <div key={event.id} className="flex items-start gap-4 p-4 bg-muted/40 rounded-xl border border-border/50 hover:bg-muted/70 transition-all">
                  <div className={`w-2 h-12 rounded-full ${
                    event.type === 'class' ? 'bg-blue-500' : event.type === 'exam' ? 'bg-red-500' : 'bg-violet-500'
                  }`} />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start gap-2">
                      <h4 className="text-xs font-semibold text-foreground line-clamp-1">{event.title}</h4>
                      <Badge className={`text-[9px] py-0 px-2 font-medium border-0 capitalize ${
                        event.type === 'class' ? 'bg-blue-500/10 text-blue-600' : event.type === 'exam' ? 'bg-red-500/10 text-red-600' : 'bg-violet-500/10 text-violet-600'
                      }`}>
                        {event.type}
                      </Badge>
                    </div>
                    <p className="text-[10px] text-muted-foreground mt-1">{event.subject}</p>
                    <div className="flex flex-wrap items-center gap-3 mt-2 text-[10px] text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {event.time}</span>
                      {event.room && <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {event.room}</span>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Quick Scheduler */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-xs mb-3">Add Study Slot</h3>
            <form onSubmit={handleAddEvent} className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-end">
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground">Study Title</label>
                <Input
                  placeholder="e.g. Physics Formula Revise"
                  className="text-xs h-9"
                  value={newEventTitle}
                  onChange={e => setNewEventTitle(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-semibold text-muted-foreground">Time Slot</label>
                <Input
                  placeholder="e.g. 08:00 PM - 09:00 PM"
                  className="text-xs h-9"
                  value={newEventTime}
                  onChange={e => setNewEventTime(e.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="text-xs h-9 bg-primary text-white border-0 gap-1">
                <Plus className="w-3.5 h-3.5" /> Add Slot
              </Button>
            </form>
          </div>
        </div>

        {/* Task Planner Sidebar */}
        <div className="bg-card border border-border rounded-xl p-5 h-fit">
          <h3 className="font-semibold text-base mb-1">Study Checklist</h3>
          <p className="text-xs text-muted-foreground mb-4">Track daily exam and course tasks</p>

          <form onSubmit={handleAddTodo} className="flex gap-2 mb-4">
            <Input
              placeholder="Add task..."
              className="text-xs h-9"
              value={newTodo}
              onChange={e => setNewTodo(e.target.value)}
              required
            />
            <Button type="submit" size="sm" className="h-9 w-9 p-0 bg-primary text-white border-0">
              <Plus className="w-4 h-4" />
            </Button>
          </form>

          <div className="space-y-2.5">
            {todos.map((todo) => (
              <div key={todo.id} className="flex items-center justify-between p-2.5 bg-muted/30 rounded-lg border border-border/50 group">
                <div className="flex items-center gap-2">
                  <button onClick={() => toggleTodo(todo.id)} className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                    todo.completed ? 'bg-emerald-500 border-emerald-500 text-white' : 'border-input hover:border-primary'
                  }`}>
                    {todo.completed && <CheckCircle className="w-3.5 h-3.5" />}
                  </button>
                  <span className={`text-xs ${todo.completed ? 'line-through text-muted-foreground' : 'text-foreground font-medium'}`}>
                    {todo.text}
                  </span>
                </div>
                <button onClick={() => deleteTodo(todo.id)} className="text-muted-foreground hover:text-destructive transition-colors opacity-0 group-hover:opacity-100 p-1">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
