import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, DollarSign, CheckCircle2, AlertCircle, Clock, MessageSquare, Send, X } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const feeRecords = [
  { id: 'F001', student: 'Aditya Sharma', class: 'Class 11 — Science', amount: 45000, paid: 45000, status: 'Paid', dueDate: '2024-01-15' },
  { id: 'F002', student: 'Priya Verma', class: 'Class 12 — Commerce', amount: 42000, paid: 0, status: 'Pending', dueDate: '2024-01-20' },
  { id: 'F003', student: 'Rahul Mehta', class: 'Class 11 — Science', amount: 45000, paid: 45000, status: 'Paid', dueDate: '2024-01-15' },
  { id: 'F004', student: 'Ananya Nair', class: 'Class 10', amount: 38000, paid: 38000, status: 'Paid', dueDate: '2024-01-10' },
  { id: 'F005', student: 'Vivek Kumar', class: 'Class 12 — Science', amount: 45000, paid: 15000, status: 'Overdue', dueDate: '2024-01-05' },
];

const statusConfig = {
  Paid: { color: 'text-emerald-600 bg-emerald-500/10', icon: CheckCircle2 },
  Pending: { color: 'text-orange-600 bg-orange-500/10', icon: Clock },
  Overdue: { color: 'text-red-600 bg-red-500/10', icon: AlertCircle },
};

export default function InstituteFees() {
  const [search, setSearch] = useState('');
  const [selectedRecord, setSelectedRecord] = useState<any>(null);
  const [smsModalOpen, setSmsModalOpen] = useState(false);
  const [smsMessage, setSmsMessage] = useState('');

  const filtered = feeRecords.filter(r => r.student.toLowerCase().includes(search.toLowerCase()));

  const totalRevenue = feeRecords.reduce((sum, r) => sum + r.paid, 0);
  const pending = feeRecords.reduce((sum, r) => sum + (r.amount - r.paid), 0);

  return (
    <DashboardLayout title="Fee Tracking">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <h2 className="text-xl font-heading font-bold">Fee Management</h2>
          <p className="text-sm text-muted-foreground">Track and manage student fee payments</p>
        </motion.div>

        <div className="grid grid-cols-3 gap-4">
          <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-4">
            <p className="text-xs text-emerald-700 dark:text-emerald-400 mb-1">Collected</p>
            <p className="text-2xl font-bold text-emerald-700 dark:text-emerald-400">₹{(totalRevenue / 1000).toFixed(0)}K</p>
          </div>
          <div className="bg-orange-500/10 border border-orange-500/20 rounded-xl p-4">
            <p className="text-xs text-orange-700 dark:text-orange-400 mb-1">Pending</p>
            <p className="text-2xl font-bold text-orange-700 dark:text-orange-400">₹{(pending / 1000).toFixed(0)}K</p>
          </div>
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-xl p-4">
            <p className="text-xs text-blue-700 dark:text-blue-400 mb-1">Collection Rate</p>
            <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">
              {Math.round((totalRevenue / (totalRevenue + pending)) * 100)}%
            </p>
          </div>
        </div>

        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search students..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-border bg-muted/30">
                <tr>
                  {['Student', 'Class', 'Total Fee', 'Paid Amount', 'Remaining Balance', 'Status', 'Due Date', 'Action'].map(h => (
                    <th key={h} className="text-left py-3 px-4 text-xs font-medium text-muted-foreground">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filtered.map((record, i) => {
                  const config = statusConfig[record.status as keyof typeof statusConfig];
                  const StatusIcon = config.icon;
                  const balance = record.amount - record.paid;
                  return (
                    <tr key={record.id} className="hover:bg-muted/20 transition-colors">
                      <td className="py-3 px-4">
                        <p className="text-xs font-medium">{record.student}</p>
                        <p className="text-[10px] text-muted-foreground">{record.id}</p>
                      </td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">{record.class}</td>
                      <td className="py-3 px-4 text-xs font-semibold">₹{record.amount.toLocaleString()}</td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">₹{record.paid.toLocaleString()}</td>
                      <td className={`py-3 px-4 text-xs font-semibold ${balance > 0 ? 'text-red-500 font-bold' : 'text-emerald-500'}`}>
                        ₹{balance.toLocaleString()}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`flex items-center gap-1 w-fit text-xs px-2 py-0.5 rounded-full font-medium ${config.color}`}>
                          <StatusIcon className="w-3 h-3" />
                          {record.status}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-xs text-muted-foreground">{record.dueDate}</td>
                      <td className="py-3 px-4">
                        <Button
                          size="sm"
                          variant="outline"
                          className="h-7 text-xs flex items-center gap-1 hover:bg-primary/10 hover:text-primary"
                          onClick={() => {
                            setSelectedRecord(record);
                            setSmsMessage(`Dear parent of ${record.student}, this is a reminder that a balance fee of ₹${balance.toLocaleString()} is pending for their enrollment in ${record.class}. Please pay by the due date (${record.dueDate}). - Bright Future Institute`);
                            setSmsModalOpen(true);
                          }}
                        >
                          <MessageSquare className="w-3 h-3" />
                          Send SMS
                        </Button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* SMS Modal */}
      <AnimatePresence>
        {smsModalOpen && selectedRecord && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setSmsModalOpen(false)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg flex items-center gap-1.5">
                  <MessageSquare className="w-5 h-5 text-primary" /> Send Fee Reminder SMS
                </h3>
                <button
                  onClick={() => setSmsModalOpen(false)}
                  className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="space-y-4">
                <div className="bg-muted/30 p-3 rounded-lg border border-border text-xs space-y-1">
                  <p><strong>Student:</strong> {selectedRecord.student} ({selectedRecord.id})</p>
                  <p><strong>Class:</strong> {selectedRecord.class}</p>
                  <p><strong>Remaining Balance:</strong> <span className="text-red-500 font-semibold">₹{(selectedRecord.amount - selectedRecord.paid).toLocaleString()}</span></p>
                  <p><strong>Due Date:</strong> {selectedRecord.dueDate}</p>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Message Preview</label>
                  <textarea
                    rows={4}
                    value={smsMessage}
                    onChange={(e) => setSmsMessage(e.target.value)}
                    className="w-full bg-muted/50 rounded-xl px-3 py-2 text-xs resize-none border border-border focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                  />
                  <p className="text-[10px] text-muted-foreground text-right">{smsMessage.length} characters</p>
                </div>

                <div className="flex gap-2 justify-end">
                  <Button variant="ghost" size="sm" onClick={() => setSmsModalOpen(false)} className="text-xs">
                    Cancel
                  </Button>
                  <Button
                    size="sm"
                    className="text-xs bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0 gap-1.5 shadow-glow"
                    onClick={() => {
                      toast.success(`SMS reminder sent successfully to ${selectedRecord.student}!`);
                      setSmsModalOpen(false);
                    }}
                  >
                    <Send className="w-3.5 h-3.5" />
                    Send SMS
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
