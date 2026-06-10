import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, Send, Search } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

const teachers = [
  {
    id: '1',
    name: 'Dr. Rajesh Kumar',
    subject: 'Physics',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Aryan performed well in the recent test.',
    lastTime: '2d ago',
    unread: 1,
    messages: [
      { from: 'teacher', text: 'Good afternoon! Aryan performed really well in the recent thermodynamics test.', time: '2d ago' },
      { from: 'parent', text: 'Thank you for letting me know! We have been practicing daily.', time: '2d ago' },
      { from: 'teacher', text: 'That shows. Keep encouraging him to solve more numerical problems.', time: '2d ago' },
    ],
  },
  {
    id: '2',
    name: 'Mrs. Priya Sharma',
    subject: 'Chemistry',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Please ensure Aryan completes the organic reactions assignment.',
    lastTime: '5d ago',
    unread: 0,
    messages: [
      { from: 'teacher', text: 'Hello, I wanted to mention that Aryan missed the organic chemistry class last week.', time: '6d ago' },
      { from: 'parent', text: 'We apologize, he was unwell. He will cover it this weekend.', time: '5d ago' },
      { from: 'teacher', text: 'Please ensure Aryan completes the organic reactions assignment by Friday.', time: '5d ago' },
    ],
  },
  {
    id: '3',
    name: 'Mr. Arjun Mehta',
    subject: 'Mathematics',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=40&h=40&fit=crop&crop=face',
    lastMessage: 'Calculus score improved significantly!',
    lastTime: '1w ago',
    unread: 0,
    messages: [
      { from: 'teacher', text: 'Aryan has shown remarkable improvement in calculus this month!', time: '1w ago' },
    ],
  },
];

export default function Messages() {
  const [selectedTeacher, setSelectedTeacher] = useState(teachers[0]);
  const [newMsg, setNewMsg] = useState('');
  const [messageList, setMessageList] = useState<Record<string, typeof teachers[0]['messages']>>(
    teachers.reduce((acc, t) => ({ ...acc, [t.id]: t.messages }), {})
  );

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    const updated = [...(messageList[selectedTeacher.id] || []), { from: 'parent', text: newMsg, time: 'just now' }];
    setMessageList(prev => ({ ...prev, [selectedTeacher.id]: updated }));
    setNewMsg('');
    toast.success('Message sent!');
  };

  return (
    <DashboardLayout title="Messages">
      <div className="space-y-4">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-5 text-white">
          <h2 className="text-lg font-heading font-bold">Teacher Communication</h2>
          <p className="text-emerald-100 text-sm mt-1">Message your child's teachers directly.</p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-4 h-[calc(100vh-260px)]">
          {/* Teacher List */}
          <div className="bg-card border border-border rounded-xl overflow-hidden flex flex-col">
            <div className="p-3 border-b border-border">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
                <Input placeholder="Search teachers..." className="pl-9 h-8 text-xs" />
              </div>
            </div>
            <div className="flex-1 overflow-y-auto">
              {teachers.map((teacher) => (
                <button key={teacher.id} onClick={() => setSelectedTeacher(teacher)}
                  className={`w-full flex items-center gap-3 p-3 text-left hover:bg-muted/50 transition-colors border-b border-border/50 ${
                    selectedTeacher.id === teacher.id ? 'bg-primary/5 border-l-2 border-l-primary' : ''
                  }`}>
                  <img src={teacher.avatar} alt={teacher.name} className="w-9 h-9 rounded-full object-cover flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-center">
                      <p className="text-xs font-semibold truncate">{teacher.name}</p>
                      <span className="text-[10px] text-muted-foreground flex-shrink-0">{teacher.lastTime}</span>
                    </div>
                    <p className="text-[10px] text-primary">{teacher.subject}</p>
                    <p className="text-[10px] text-muted-foreground truncate">{teacher.lastMessage}</p>
                  </div>
                  {teacher.unread > 0 && (
                    <span className="w-4 h-4 bg-primary text-white text-[9px] rounded-full flex items-center justify-center flex-shrink-0">
                      {teacher.unread}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          <div className="lg:col-span-2 bg-card border border-border rounded-xl flex flex-col overflow-hidden">
            {/* Header */}
            <div className="p-4 border-b border-border flex items-center gap-3">
              <img src={selectedTeacher.avatar} alt={selectedTeacher.name} className="w-9 h-9 rounded-full object-cover" />
              <div>
                <p className="text-sm font-semibold">{selectedTeacher.name}</p>
                <p className="text-xs text-primary">{selectedTeacher.subject} Teacher</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messageList[selectedTeacher.id]?.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === 'parent' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-xs px-3 py-2 rounded-xl text-xs ${
                    msg.from === 'parent'
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
                      : 'bg-muted text-foreground'
                  }`}>
                    <p>{msg.text}</p>
                    <p className={`text-[10px] mt-1 ${msg.from === 'parent' ? 'text-white/60' : 'text-muted-foreground'}`}>{msg.time}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 border-t border-border flex gap-2">
              <Input placeholder="Type a message..." className="h-9 text-sm flex-1" value={newMsg}
                onChange={(e) => setNewMsg(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && sendMessage()} />
              <Button onClick={sendMessage} disabled={!newMsg.trim()}
                className="h-9 w-9 p-0 bg-gradient-to-r from-blue-600 to-violet-600 border-0">
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
