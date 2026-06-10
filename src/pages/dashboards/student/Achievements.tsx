import React from 'react';
import { Award, ShieldAlert, Trophy, Star, Target, CheckCircle2, ChevronRight, Download } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface BadgeItem {
  id: string;
  name: string;
  desc: string;
  icon: any;
  unlocked: boolean;
  date?: string;
  color: string;
}

const badgesList: BadgeItem[] = [
  { id: 'b1', name: 'Top Scorer', desc: 'Scored 90%+ in JEE Mock Exam', icon: Trophy, unlocked: true, date: '2026-05-24', color: 'from-amber-500/20 to-amber-500/5 text-amber-600 border-amber-500/20' },
  { id: 'b2', name: 'Doubt Solver', desc: 'Submit 20 doubts to AI Assistant', icon: Target, unlocked: true, date: '2026-06-01', color: 'from-blue-500/20 to-blue-500/5 text-blue-600 border-blue-500/20' },
  { id: 'b3', name: 'Revision Ninja', desc: 'Revised Wave mechanics checklist', icon: Star, unlocked: true, date: '2026-06-07', color: 'from-violet-500/20 to-violet-500/5 text-violet-600 border-violet-500/20' },
  { id: 'b4', name: 'Streak Master', desc: 'Active on dashboard for 7 consecutive days', icon: Award, unlocked: false, color: 'from-slate-500/10 to-slate-500/5 text-muted-foreground border-border' },
];

const leaderboards = [
  { rank: 1, name: 'Anik Dutta', score: '982 pts', avatar: 'A' },
  { rank: 2, name: 'Aryan Kapoor (You)', score: '942 pts', avatar: 'AK', isCurrentUser: true },
  { rank: 3, name: 'Prachi Roy', score: '910 pts', avatar: 'PR' },
  { rank: 4, name: 'Sagar Sen', score: '884 pts', avatar: 'SS' },
];

export default function StudentAchievements() {
  const handleDownloadCertificate = (name: string) => {
    toast.success(`Certificate of achievement for "${name}" downloaded successfully!`);
  };

  return (
    <DashboardLayout title="My Achievements">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Achievements list */}
        <div className="lg:col-span-2 space-y-6">
          {/* Certificate Board */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-base mb-1">Earned Certificates</h3>
            <p className="text-xs text-muted-foreground mb-4">Official completions issued by EdNeed verified educators</p>

            <div className="space-y-3">
              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/50 hover:bg-muted/60 transition-colors">
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-foreground">Advanced Web Design - React.js Core</h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Issued: May 12, 2026 · Instructor: Mr. Rohan Dev</p>
                  </div>
                </div>
                <Button onClick={() => handleDownloadCertificate('React.js Core')} size="sm" variant="ghost" className="h-8 text-primary p-2">
                  <Download className="w-4 h-4" />
                </Button>
              </div>

              <div className="flex items-center justify-between p-4 bg-muted/30 rounded-xl border border-border/50 hover:bg-muted/60 transition-colors">
                <div className="flex gap-3 items-center">
                  <div className="w-9 h-9 bg-emerald-500/10 text-emerald-600 rounded-lg flex items-center justify-center">
                    <Award className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-semibold text-foreground">General Physics — Newtonian Mechanics</h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Issued: June 01, 2026 · Instructor: Dr. Anand Raman</p>
                  </div>
                </div>
                <Button onClick={() => handleDownloadCertificate('Newtonian Mechanics')} size="sm" variant="ghost" className="h-8 text-primary p-2">
                  <Download className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>

          {/* Badges board */}
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold text-base mb-1">Badges Catalog</h3>
            <p className="text-xs text-muted-foreground mb-4">Milestone rewards earned by active study routines</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {badgesList.map((badge) => {
                const Icon = badge.icon;
                return (
                  <div key={badge.id} className={`p-4 border rounded-xl bg-gradient-to-b ${badge.color} flex gap-3.5 items-start`}>
                    <div className="w-9 h-9 rounded-lg bg-background flex items-center justify-center flex-shrink-0 border border-border shadow-sm">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5">
                        <h4 className="text-xs font-bold text-foreground">{badge.name}</h4>
                        {!badge.unlocked && <Badge className="text-[8px] bg-muted text-muted-foreground border-0 py-0 px-1 font-medium">Locked</Badge>}
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5 leading-snug">{badge.desc}</p>
                      {badge.unlocked && badge.date && <p className="text-[9px] text-muted-foreground/60 mt-1.5">Unlocked: {badge.date}</p>}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Leaderboard sidebar */}
        <div className="bg-card border border-border rounded-xl p-5 h-fit">
          <h3 className="font-semibold text-base mb-1 flex items-center gap-1.5">
            <Trophy className="w-5 h-5 text-amber-500" /> Class Leaderboard
          </h3>
          <p className="text-xs text-muted-foreground mb-4">Compete with your peers based on mock scoring and study check logs</p>

          <div className="space-y-3">
            {leaderboards.map((user) => (
              <div key={user.rank} className={`flex items-center justify-between p-3 rounded-xl border transition-colors ${
                user.isCurrentUser ? 'bg-primary/5 border-primary/20 shadow-sm' : 'bg-muted/20 border-border/50'
              }`}>
                <div className="flex items-center gap-3">
                  <span className={`text-xs font-bold w-4 text-center ${user.rank === 1 ? 'text-amber-500' : 'text-muted-foreground'}`}>{user.rank}</span>
                  <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[10px] font-bold">
                    {user.avatar}
                  </div>
                  <span className={`text-xs font-medium ${user.isCurrentUser ? 'text-primary font-bold' : 'text-foreground'}`}>
                    {user.name}
                  </span>
                </div>
                <span className="text-xs font-bold text-foreground">{user.score}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
