import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Building2, CheckCircle2, XCircle, Eye, MapPin, Users } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const institutions = [
  { id: 'I001', name: 'Delhi Public School R.K. Puram', type: 'School', city: 'Delhi', students: 4200, status: 'verified', since: '2023-06-01' },
  { id: 'I002', name: 'FIITJEE — Pitampura Centre', type: 'Coaching', city: 'Delhi', students: 1840, status: 'verified', since: '2023-08-15' },
  { id: 'I003', name: 'Excel Academy', type: 'Coaching', city: 'Pune', students: 840, status: 'pending', since: '2024-01-18' },
  { id: 'I004', name: 'Sunrise Public School', type: 'School', city: 'Mumbai', students: 1240, status: 'pending', since: '2024-01-20' },
  { id: 'I005', name: 'IMS Learning Resources', type: 'Coaching', city: 'Bangalore', students: 620, status: 'verified', since: '2023-11-01' },
];

const statusColors = {
  verified: 'bg-emerald-500/10 text-emerald-600',
  pending: 'bg-orange-500/10 text-orange-600',
  rejected: 'bg-red-500/10 text-red-600',
};

export default function AdminInstitutions() {
  const [search, setSearch] = useState('');
  const [list, setList] = useState(institutions);

  const filtered = list.filter(i =>
    i.name.toLowerCase().includes(search.toLowerCase()) ||
    i.city.toLowerCase().includes(search.toLowerCase())
  );

  const approve = (id: string) => {
    setList(prev => prev.map(i => i.id === id ? { ...i, status: 'verified' } : i));
    toast.success('Institution verified successfully!');
  };

  return (
    <DashboardLayout title="Institutions">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">Institution Management</h2>
          <p className="text-sm text-muted-foreground">Manage and verify partner institutions</p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4">
          {[
            { label: 'Total Institutions', value: list.length },
            { label: 'Verified', value: list.filter(i => i.status === 'verified').length },
            { label: 'Pending Review', value: list.filter(i => i.status === 'pending').length },
          ].map((s) => (
            <div key={s.label} className="bg-card border border-border rounded-xl p-4 text-center">
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search institutions..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="space-y-3">
          {filtered.map((inst, i) => (
            <motion.div key={inst.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
              className="bg-card border border-border rounded-xl p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <p className="font-semibold text-sm">{inst.name}</p>
                  <Badge className={`text-xs border-0 capitalize ${statusColors[inst.status as keyof typeof statusColors]}`}>{inst.status}</Badge>
                </div>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span className="capitalize">{inst.type}</span>
                  <span className="flex items-center gap-1"><MapPin className="w-3 h-3" />{inst.city}</span>
                  <span className="flex items-center gap-1"><Users className="w-3 h-3" />{inst.students.toLocaleString()} students</span>
                </div>
              </div>
              <div className="flex gap-2 flex-shrink-0">
                {inst.status === 'pending' && (
                  <>
                    <Button size="sm" onClick={() => approve(inst.id)} className="h-8 text-xs bg-emerald-600 hover:bg-emerald-700 text-white border-0 gap-1">
                      <CheckCircle2 className="w-3 h-3" />Approve
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 text-xs text-red-500 border-red-200" onClick={() => toast.success('Institution rejected')}>
                      <XCircle className="w-3 h-3" />
                    </Button>
                  </>
                )}
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0">
                  <Eye className="w-3.5 h-3.5" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
