import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, Filter, Users, TrendingUp, Star, Mail, X, Send } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const students = [
  { id: 'S1', name: 'Aditya Sharma', email: 'aditya@email.com', course: 'JEE Main & Advanced', progress: 45, lastActive: '2h ago', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face' },
  { id: 'S2', name: 'Priya Verma', email: 'priya@email.com', course: 'JEE Main & Advanced', progress: 62, lastActive: '1d ago', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=32&h=32&fit=crop&crop=face' },
  { id: 'S3', name: 'Rahul Mehta', email: 'rahul@email.com', course: 'JEE Main & Advanced', progress: 78, lastActive: '3h ago', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' },
  { id: 'S4', name: 'Ananya Nair', email: 'ananya@email.com', course: 'JEE Main & Advanced', progress: 35, lastActive: '5h ago', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face' },
  { id: 'S5', name: 'Vivek Kumar', email: 'vivek@email.com', course: 'JEE Main & Advanced', progress: 91, lastActive: '30m ago', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face' },
];

export default function TeacherStudents() {
  const [search, setSearch] = useState('');
  const [messagingStudent, setMessagingStudent] = useState<any>(null);
  const [msgText, setMsgText] = useState('');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    toast.success(`Message sent successfully to ${messagingStudent.name}!`);
    setMessagingStudent(null);
    setMsgText('');
  };

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout title="Students">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold">My Students</h2>
            <p className="text-sm text-muted-foreground">2,841 students across all courses</p>
          </div>
        </motion.div>

        <div className="flex gap-3">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search students..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/30">
                <tr>
                  {['Student', 'Course', 'Progress', 'Last Active', 'Action'].map((h) => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((student, i) => (
                  <motion.tr
                    key={student.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <img src={student.avatar} alt={student.name} className="w-7 h-7 rounded-full object-cover" />
                        <div>
                          <p className="text-xs font-medium">{student.name}</p>
                          <p className="text-[10px] text-muted-foreground">{student.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{student.course}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 bg-muted rounded-full h-1.5">
                          <div className="bg-primary h-1.5 rounded-full" style={{ width: `${student.progress}%` }} />
                        </div>
                        <span className="text-xs text-muted-foreground">{student.progress}%</span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{student.lastActive}</td>
                    <td className="py-3 px-4">
                      <Button size="sm" variant="ghost" className="h-6 text-xs text-primary" onClick={() => setMessagingStudent(student)}>Message</Button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Message Modal */}
      <AnimatePresence>
        {messagingStudent && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setMessagingStudent(null)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 text-xs">
              <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
                <h3 className="font-heading font-bold text-sm flex items-center gap-1.5">
                  <Mail className="w-4 h-4 text-primary" /> Send Message to {messagingStudent.name}
                </h3>
                <button onClick={() => setMessagingStudent(null)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSendMessage} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Write Message</label>
                  <textarea
                    rows={4}
                    placeholder={`Type your message for ${messagingStudent.name}...`}
                    value={msgText}
                    onChange={e => setMsgText(e.target.value)}
                    className="w-full bg-muted/50 rounded-xl px-3 py-2 text-xs resize-none border border-border focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    required
                  />
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setMessagingStudent(null)} className="text-xs">Cancel</Button>
                  <Button type="submit" size="sm" disabled={!msgText.trim()} className="text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow gap-1.5">
                    <Send className="w-3.5 h-3.5" /> Send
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
