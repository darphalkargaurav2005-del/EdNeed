import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ClipboardCheck, Calendar, Clock, BookOpen, CheckCircle2,
  AlertCircle, ArrowRight, Play
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const upcomingExams = [
  {
    id: '1', title: 'JEE Mock Test #14', subject: 'Full Syllabus',
    date: '2024-01-28', time: '10:00 AM', duration: '3 hours',
    status: 'upcoming' as const, maxScore: 300
  },
  {
    id: '2', title: 'Physics Chapter Test', subject: 'Thermodynamics',
    date: '2024-02-02', time: '2:00 PM', duration: '1 hour',
    status: 'upcoming' as const, maxScore: 100
  },
  {
    id: '3', title: 'Chemistry Mock #8', subject: 'Organic Chemistry',
    date: '2024-02-08', time: '11:00 AM', duration: '2 hours',
    status: 'upcoming' as const, maxScore: 120
  },
];

const completedExams = [
  { id: '4', title: 'JEE Mock Test #13', subject: 'Full Syllabus', date: '2024-01-15', score: 216, maxScore: 300, rank: 47 },
  { id: '5', title: 'Mathematics Test', subject: 'Calculus & Algebra', date: '2024-01-10', score: 88, maxScore: 100, rank: 12 },
  { id: '6', title: 'Physics Mock #7', subject: 'Mechanics & Optics', date: '2024-01-05', score: 74, maxScore: 120, rank: 28 },
];

const statusColors = {
  upcoming: 'bg-blue-500/10 text-blue-600',
  ongoing: 'bg-emerald-500/10 text-emerald-600',
  completed: 'bg-muted text-muted-foreground',
};

export default function StudentExams() {
  const [activeTab, setActiveTab] = useState<'upcoming' | 'completed'>('upcoming');

  return (
    <DashboardLayout title="Exams">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold">My Exams</h2>
            <p className="text-sm text-muted-foreground">Upcoming tests and past performance</p>
          </div>
        </motion.div>

        {/* Tabs */}
        <div className="flex bg-muted rounded-xl p-1 w-fit">
          {(['upcoming', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2 rounded-lg text-sm font-medium transition-all capitalize ${
                activeTab === tab ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 'upcoming' ? (
          <div className="space-y-4">
            {upcomingExams.map((exam, i) => (
              <motion.div
                key={exam.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                className="bg-card border border-border rounded-xl p-5"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold text-sm">{exam.title}</h3>
                      <Badge className="bg-blue-500/10 text-blue-600 border-0 text-xs">Upcoming</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground mb-3">{exam.subject}</p>
                    <div className="flex flex-wrap gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{exam.date}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" />{exam.time}</span>
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" />{exam.duration}</span>
                      <span className="flex items-center gap-1"><ClipboardCheck className="w-3.5 h-3.5" />Max: {exam.maxScore} marks</span>
                    </div>
                  </div>
                  <Button className="gap-2 bg-primary text-white border-0 flex-shrink-0">
                    <Play className="w-3.5 h-3.5 fill-white" />
                    Start Test
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="space-y-4">
            {completedExams.map((exam, i) => {
              const percentage = Math.round((exam.score / exam.maxScore) * 100);
              return (
                <motion.div
                  key={exam.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="bg-card border border-border rounded-xl p-5"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-sm mb-1">{exam.title}</h3>
                      <p className="text-xs text-muted-foreground mb-3">{exam.subject} · {exam.date}</p>
                      <div className="flex items-center gap-4">
                        <div>
                          <p className="text-2xl font-bold text-primary">{exam.score}<span className="text-sm text-muted-foreground">/{exam.maxScore}</span></p>
                          <p className="text-xs text-muted-foreground">Score</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold">{percentage}%</p>
                          <p className="text-xs text-muted-foreground">Percentage</p>
                        </div>
                        <div>
                          <p className="text-2xl font-bold text-violet-600">#{exam.rank}</p>
                          <p className="text-xs text-muted-foreground">Class Rank</p>
                        </div>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <div className={`w-14 h-14 rounded-full flex items-center justify-center text-sm font-bold border-2 ${
                        percentage >= 75 ? 'border-emerald-500 text-emerald-600 bg-emerald-500/10' :
                        percentage >= 50 ? 'border-amber-500 text-amber-600 bg-amber-500/10' :
                        'border-red-500 text-red-600 bg-red-500/10'
                      }`}>
                        {percentage}%
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
