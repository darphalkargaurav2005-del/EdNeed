import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShieldCheck, Search, Eye, CheckCircle2, XCircle, AlertTriangle,
  MessageSquare, BookOpen, Flag, Filter
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

type ContentItem = {
  id: string;
  type: 'course' | 'post' | 'review';
  title: string;
  author: string;
  reportCount: number;
  reason: string;
  submittedAt: string;
  status: 'pending' | 'approved' | 'rejected';
};

const initialItems: ContentItem[] = [
  { id: 'M001', type: 'course', title: 'JEE Chemistry Crash Course — Updated 2024', author: 'Dr. Priya Sharma', reportCount: 3, reason: 'Misleading content claims', submittedAt: '2h ago', status: 'pending' },
  { id: 'M002', type: 'post', title: 'Best hacks to crack NEET without studying...', author: 'anon_user_99', reportCount: 14, reason: 'Spam / Misleading advice', submittedAt: '5h ago', status: 'pending' },
  { id: 'M003', type: 'review', title: '1-star review with inappropriate language', author: 'user_xyz', reportCount: 2, reason: 'Abusive language', submittedAt: '1d ago', status: 'pending' },
  { id: 'M004', type: 'course', title: 'Full Stack Development Bootcamp', author: 'Tech Gurus', reportCount: 1, reason: 'Outdated content flagged', submittedAt: '2d ago', status: 'approved' },
  { id: 'M005', type: 'post', title: 'FREE NOTES — Click link in bio', author: 'promo_bot', reportCount: 28, reason: 'Spam link / Bot activity', submittedAt: '3d ago', status: 'rejected' },
];

const typeConfig = {
  course: { icon: BookOpen, color: 'bg-blue-500/10 text-blue-600' },
  post: { icon: MessageSquare, color: 'bg-violet-500/10 text-violet-600' },
  review: { icon: Flag, color: 'bg-orange-500/10 text-orange-600' },
};

const statusColors = {
  pending: 'bg-orange-500/10 text-orange-600',
  approved: 'bg-emerald-500/10 text-emerald-600',
  rejected: 'bg-red-500/10 text-red-600',
};

export default function Moderation() {
  const [items, setItems] = useState<ContentItem[]>(initialItems);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'pending' | 'approved' | 'rejected'>('pending');

  const updateStatus = (id: string, status: 'approved' | 'rejected') => {
    setItems(prev => prev.map(item => item.id === id ? { ...item, status } : item));
    toast.success(status === 'approved' ? 'Content approved.' : 'Content rejected and removed.');
  };

  const filtered = items.filter(item => {
    const q = search.toLowerCase();
    const matchQ = !search || item.title.toLowerCase().includes(q) || item.author.toLowerCase().includes(q);
    const matchF = filter === 'all' || item.status === filter;
    return matchQ && matchF;
  });

  const pendingCount = items.filter(i => i.status === 'pending').length;

  return (
    <DashboardLayout title="Content Moderation">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 text-white">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-xl font-heading font-bold mb-1 flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-400" />
                Content Moderation
              </h2>
              <p className="text-slate-300 text-sm">Review flagged courses, community posts, and reviews.</p>
            </div>
            {pendingCount > 0 && (
              <Badge className="bg-orange-500 text-white border-0 text-sm px-3 py-1">
                {pendingCount} pending
              </Badge>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Total Reports', value: items.length, color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Pending Review', value: items.filter(i => i.status === 'pending').length, color: 'text-orange-600', bg: 'bg-orange-500/10' },
            { label: 'Approved', value: items.filter(i => i.status === 'approved').length, color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
            { label: 'Rejected', value: items.filter(i => i.status === 'rejected').length, color: 'text-red-600', bg: 'bg-red-500/10' },
          ].map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }} className="bg-card border border-border rounded-xl p-4">
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Filter + Table */}
        <div className="bg-card border border-border rounded-xl p-5">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
              <Input placeholder="Search by title or author..." className="pl-9 h-9 text-sm"
                value={search} onChange={e => setSearch(e.target.value)} />
            </div>
            <div className="flex gap-1.5">
              {(['all', 'pending', 'approved', 'rejected'] as const).map(f => (
                <button key={f} onClick={() => setFilter(f)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all capitalize ${
                    filter === f ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-primary/10'
                  }`}>
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            {filtered.length === 0 ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto mb-2" />
                <p className="text-sm font-medium">Queue cleared!</p>
                <p className="text-xs text-muted-foreground">No items match your filter.</p>
              </div>
            ) : filtered.map((item) => {
              const TypeIcon = typeConfig[item.type].icon;
              return (
                <motion.div key={item.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                  className="flex items-start gap-4 p-4 bg-muted/30 rounded-xl border border-border/50 hover:bg-muted/50 transition-colors">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${typeConfig[item.type].color}`}>
                    <TypeIcon className="w-4 h-4" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <p className="text-sm font-medium line-clamp-1">{item.title}</p>
                      <Badge className={`text-xs border-0 capitalize ${statusColors[item.status]}`}>{item.status}</Badge>
                    </div>
                    <div className="flex items-center gap-3 text-[11px] text-muted-foreground">
                      <span>By <strong className="text-foreground">{item.author}</strong></span>
                      <span className="capitalize">{item.type}</span>
                      <span className="text-orange-500 flex items-center gap-0.5">
                        <AlertTriangle className="w-3 h-3" />
                        {item.reportCount} reports
                      </span>
                      <span>{item.submittedAt}</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1 bg-orange-500/5 rounded px-2 py-0.5 inline-block">
                      Reason: {item.reason}
                    </p>
                  </div>
                  {item.status === 'pending' && (
                    <div className="flex gap-2 flex-shrink-0">
                      <Button size="sm" onClick={() => updateStatus(item.id, 'approved')}
                        className="h-7 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700 text-white border-0">
                        <CheckCircle2 className="w-3 h-3" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => updateStatus(item.id, 'rejected')}
                        className="h-7 text-xs gap-1 text-red-500 border-red-200 hover:bg-red-50">
                        <XCircle className="w-3 h-3" /> Reject
                      </Button>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
