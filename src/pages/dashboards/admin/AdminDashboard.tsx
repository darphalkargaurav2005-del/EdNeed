import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Users, BookOpen, Building2, ShieldCheck, TrendingUp, DollarSign,
  Search, CheckCircle2, XCircle, Eye, BarChart2, ArrowUpRight,
  AlertCircle, UserCheck, X
} from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { useAuth } from '@/context/AuthContext';
import RevenueChart from '@/components/charts/RevenueChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import { toast } from 'sonner';

interface Verification {
  id: string;
  name: string;
  type: string;
  city: string;
  students: number;
  applied: string;
}

const platformStats = [
  { icon: Users, label: 'Total Users', value: '2.4M+', change: '+124K this month', bg: 'bg-blue-500/10', color: 'text-blue-600' },
  { icon: BookOpen, label: 'Total Courses', value: '52,840', change: '+1,240 new', bg: 'bg-violet-500/10', color: 'text-violet-600' },
  { icon: Building2, label: 'Institutes', value: '8,240', change: '124 pending review', bg: 'bg-emerald-500/10', color: 'text-emerald-600' },
  { icon: DollarSign, label: 'Platform Revenue', value: '₹8.4Cr', change: '+22% this month', bg: 'bg-amber-500/10', color: 'text-amber-600' },
];

const pendingVerifications = [
  { id: 'I001', name: 'Excel Academy', type: 'Coaching Institute', city: 'Pune', students: 840, applied: '2d ago' },
  { id: 'I002', name: 'Sunrise Public School', type: 'School', city: 'Delhi', students: 1240, applied: '3d ago' },
  { id: 'I003', name: 'Dr. Raj Science Classes', type: 'Coaching', city: 'Mumbai', students: 320, applied: '5d ago' },
];

const recentUsers = [
  { name: 'Aditya S.', role: 'Student', email: 'aditya@email.com', joined: '1h ago', status: 'active' },
  { name: 'Dr. Priya M.', role: 'Teacher', email: 'priya@email.com', joined: '3h ago', status: 'active' },
  { name: 'Bright Academy', role: 'Institute', email: 'bright@school.edu', joined: '5h ago', status: 'pending' },
  { name: 'Rahul K.', role: 'Parent', email: 'rahul@email.com', joined: '1d ago', status: 'active' },
];

export default function AdminDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [verifications, setVerifications] = useState<Verification[]>(pendingVerifications);
  const [selectedVerification, setSelectedVerification] = useState<Verification | null>(null);

  const approveInstitute = (id: string, name: string) => {
    setVerifications(prev => prev.filter(v => v.id !== id));
    toast.success(`Institute "${name}" verification has been approved!`);
  };

  const rejectInstitute = (id: string, name: string) => {
    setVerifications(prev => prev.filter(v => v.id !== id));
    toast.error(`Institute "${name}" verification application rejected.`);
  };

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="space-y-6">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-slate-800 to-slate-900 rounded-2xl p-6 text-white"
        >
          <div className="flex items-start justify-between">
            <div>
              <Badge className="bg-white/10 text-white/80 border-white/20 text-xs mb-2">Super Admin</Badge>
              <h2 className="text-xl font-heading font-bold mb-1">Platform Overview</h2>
              <p className="text-slate-300 text-sm">124,000 new users this month. Revenue up 22% vs last month.</p>
            </div>
            <div className="text-right">
              <p className="text-slate-400 text-xs">Platform Health</p>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                <span className="text-sm font-semibold text-emerald-400">All Systems Operational</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Platform Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {platformStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-card border border-border rounded-xl p-4"
            >
              <div className={`w-9 h-9 ${s.bg} rounded-xl flex items-center justify-center mb-3`}>
                <s.icon className={`w-4 h-4 ${s.color}`} />
              </div>
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
              <p className="text-xs text-muted-foreground mt-0.5">{s.change}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Platform Revenue</h3>
            <p className="text-xs text-muted-foreground mb-4">Monthly revenue trend</p>
            <RevenueChart compact />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">User Growth & Engagement</h3>
            <p className="text-xs text-muted-foreground mb-4">Platform-wide performance metrics</p>
            <PerformanceChart compact />
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Pending Verifications */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-primary" />
                Pending Verifications
                {verifications.length > 0 && (
                  <Badge className="bg-orange-500 text-white border-0 text-xs">{verifications.length}</Badge>
                )}
              </h3>
            </div>
            {verifications.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                <CheckCircle2 className="w-8 h-8 mx-auto mb-2 text-emerald-500" />
                <p className="text-sm">All verifications cleared!</p>
              </div>
            ) : (
              <div className="space-y-3">
                {verifications.map((v) => (
                  <div key={v.id} className="p-3 bg-muted/30 rounded-xl">
                    <div className="flex items-center justify-between mb-2">
                      <div>
                        <p className="text-sm font-medium">{v.name}</p>
                        <p className="text-xs text-muted-foreground">{v.type} · {v.city} · {v.students} students</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{v.applied}</span>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        onClick={() => approveInstitute(v.id, v.name)}
                        className="h-7 text-xs gap-1 bg-emerald-600 hover:bg-emerald-700 text-white border-0 flex-1"
                      >
                        <CheckCircle2 className="w-3 h-3" />
                        Approve
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => rejectInstitute(v.id, v.name)}
                        className="h-7 text-xs gap-1 text-red-500 border-red-200 hover:bg-red-50 flex-1 animate-none hover:text-red-600 hover:border-red-400"
                      >
                        <XCircle className="w-3 h-3" />
                        Reject
                      </Button>
                      <Button size="sm" variant="ghost" className="h-7 text-xs" onClick={() => setSelectedVerification(v)}>
                        <Eye className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Users */}
          <div className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold flex items-center gap-2">
                <UserCheck className="w-4 h-4 text-primary" />
                Recent Registrations
              </h3>
              <Button onClick={() => navigate('/dashboard/admin/users')} variant="ghost" size="sm" className="text-xs text-primary gap-1">
                All Users <ArrowUpRight className="w-3 h-3" />
              </Button>
            </div>
            <div className="space-y-3">
              {recentUsers.map((u) => (
                <div key={u.email} className="flex items-center gap-3 p-2 rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                    {u.name.charAt(0)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium">{u.name}</p>
                    <p className="text-[10px] text-muted-foreground">{u.email}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <Badge className={`text-xs border-0 ${u.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-orange-500/10 text-orange-600'}`}>
                      {u.role}
                    </Badge>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{u.joined}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Verification Details Modal */}
      <AnimatePresence>
        {selectedVerification && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSelectedVerification(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-heading font-bold text-lg flex items-center gap-1.5">
                  <ShieldCheck className="w-5 h-5 text-primary" /> Application Details
                </h3>
                <button onClick={() => setSelectedVerification(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-3 py-1 border-b border-border">
                  <span className="text-muted-foreground font-medium">Institution</span>
                  <span className="col-span-2 text-foreground font-semibold">{selectedVerification.name}</span>
                </div>
                <div className="grid grid-cols-3 py-1 border-b border-border">
                  <span className="text-muted-foreground font-medium">Type</span>
                  <span className="col-span-2 text-foreground">{selectedVerification.type}</span>
                </div>
                <div className="grid grid-cols-3 py-1 border-b border-border">
                  <span className="text-muted-foreground font-medium">Location</span>
                  <span className="col-span-2 text-foreground">{selectedVerification.city}</span>
                </div>
                <div className="grid grid-cols-3 py-1 border-b border-border">
                  <span className="text-muted-foreground font-medium">Student Count</span>
                  <span className="col-span-2 text-foreground font-semibold">{selectedVerification.students.toLocaleString()} students</span>
                </div>
                <div className="grid grid-cols-3 py-1">
                  <span className="text-muted-foreground font-medium">Applied Date</span>
                  <span className="col-span-2 text-foreground">{selectedVerification.applied} (June 7, 2026)</span>
                </div>
              </div>

              <div className="pt-2 flex gap-2">
                <Button
                  onClick={() => {
                    approveInstitute(selectedVerification.id, selectedVerification.name);
                    setSelectedVerification(null);
                  }}
                  className="w-full text-xs bg-emerald-600 hover:bg-emerald-700 text-white border-0 shadow-sm"
                >
                  Approve Application
                </Button>
                <Button
                  onClick={() => {
                    rejectInstitute(selectedVerification.id, selectedVerification.name);
                    setSelectedVerification(null);
                  }}
                  variant="outline"
                  className="w-full text-xs text-red-500 border-red-200 hover:bg-red-50"
                >
                  Reject
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
