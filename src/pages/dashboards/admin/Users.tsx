import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search, Users, BookOpen, Building2, CheckCircle2, XCircle, Eye, Filter } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const users = [
  { id: 'U001', name: 'Aditya Sharma', email: 'aditya@email.com', role: 'student', joined: '2024-01-20', status: 'active' },
  { id: 'U002', name: 'Dr. Priya Kumar', email: 'priya@edu.com', role: 'teacher', joined: '2024-01-18', status: 'active' },
  { id: 'U003', name: 'Bright Future Academy', email: 'admin@bfa.edu', role: 'institute', joined: '2024-01-15', status: 'pending' },
  { id: 'U004', name: 'Sunita Kapoor', email: 'sunita@email.com', role: 'parent', joined: '2024-01-14', status: 'active' },
  { id: 'U005', name: 'Vivek Reddy', email: 'vivek@email.com', role: 'student', joined: '2024-01-12', status: 'suspended' },
];

const roleColors: Record<string, string> = {
  student: 'bg-blue-500/10 text-blue-600',
  teacher: 'bg-violet-500/10 text-violet-600',
  institute: 'bg-emerald-500/10 text-emerald-600',
  parent: 'bg-amber-500/10 text-amber-600',
  admin: 'bg-red-500/10 text-red-600',
};

const statusColors: Record<string, string> = {
  active: 'bg-emerald-500/10 text-emerald-600',
  pending: 'bg-orange-500/10 text-orange-600',
  suspended: 'bg-red-500/10 text-red-600',
};

export default function AdminUsers() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');
  const filtered = users.filter(u => {
    const matchSearch = !search || u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase());
    const matchRole = roleFilter === 'all' || u.role === roleFilter;
    return matchSearch && matchRole;
  });

  return (
    <DashboardLayout title="User Management">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">User Management</h2>
          <p className="text-sm text-muted-foreground">Manage all platform users across roles</p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: 'Students', value: '2.1M', color: 'text-blue-600', bg: 'bg-blue-500/10' },
            { label: 'Teachers', value: '15K', color: 'text-violet-600', bg: 'bg-violet-500/10' },
            { label: 'Parents', value: '480K', color: 'text-amber-600', bg: 'bg-amber-500/10' },
            { label: 'Institutes', value: '8.2K', color: 'text-emerald-600', bg: 'bg-emerald-500/10' },
          ].map((s) => (
            <div key={s.label} className={`${s.bg} rounded-xl p-4`}>
              <p className={`text-2xl font-bold ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3 flex-wrap">
          <div className="relative flex-1 max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search users..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="text-xs px-3 py-1.5 rounded-lg border border-input bg-background h-9"
          >
            <option value="all">All Roles</option>
            <option value="student">Students</option>
            <option value="teacher">Teachers</option>
            <option value="parent">Parents</option>
            <option value="institute">Institutes</option>
          </select>
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/30">
                <tr>
                  {['User', 'Role', 'Joined', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((user, i) => (
                  <motion.tr
                    key={user.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.05 }}
                    className="hover:bg-muted/20 transition-colors"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-2.5">
                        <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[10px] font-bold">
                          {user.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-xs font-medium">{user.name}</p>
                          <p className="text-[10px] text-muted-foreground">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${roleColors[user.role] || ''}`}>{user.role}</span>
                    </td>
                    <td className="py-3 px-4 text-xs text-muted-foreground">{user.joined}</td>
                    <td className="py-3 px-4">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${statusColors[user.status] || ''}`}>{user.status}</span>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex gap-1">
                        <Button size="sm" variant="ghost" className="h-6 w-6 p-0" onClick={() => toast.info(`Viewing ${user.name}`)}>
                          <Eye className="w-3 h-3" />
                        </Button>
                        {user.status === 'active' ? (
                          <Button size="sm" variant="ghost" className="h-6 text-xs text-orange-500" onClick={() => toast.success('User suspended')}>Suspend</Button>
                        ) : user.status === 'suspended' ? (
                          <Button size="sm" variant="ghost" className="h-6 text-xs text-emerald-500" onClick={() => toast.success('User activated')}>Activate</Button>
                        ) : (
                          <Button size="sm" variant="ghost" className="h-6 text-xs text-blue-500" onClick={() => toast.success('User approved')}>Approve</Button>
                        )}
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
