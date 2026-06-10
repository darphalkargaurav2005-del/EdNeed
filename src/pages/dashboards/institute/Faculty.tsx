import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Plus, GraduationCap, Star, Mail, Edit2, Trash2, X, Send } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const initialFaculty = [
  { id: 'T1', name: 'Dr. Rajesh Kumar', subject: 'Physics', classes: 'Class 11-12', students: 148, rating: 4.9, status: 'active', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face' },
  { id: 'T2', name: 'Mrs. Priya Sharma', subject: 'Chemistry', classes: 'Class 11-12', students: 124, rating: 4.8, status: 'active', avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=32&h=32&fit=crop&crop=face' },
  { id: 'T3', name: 'Mr. Arjun Mehta', subject: 'Mathematics', classes: 'Class 10-12', students: 186, rating: 4.7, status: 'active', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=32&h=32&fit=crop&crop=face' },
  { id: 'T4', name: 'Ms. Ananya Patel', subject: 'Biology', classes: 'Class 11-12', students: 112, rating: 4.9, status: 'on-leave', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face' },
];

const LOCAL_STORAGE_KEY = 'edneed_institute_faculty';

export default function InstituteFaculty() {
  const [search, setSearch] = useState('');
  const [facultyList, setFacultyList] = useState<any[]>(() => {
    const stored = localStorage.getItem(LOCAL_STORAGE_KEY);
    return stored ? JSON.parse(stored) : initialFaculty;
  });

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(facultyList));
  }, [facultyList]);

  // Modal states
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isMsgOpen, setIsMsgOpen] = useState(false);

  // Form states
  const [selectedFaculty, setSelectedFaculty] = useState<any>(null);
  const [newFaculty, setNewFaculty] = useState({ name: '', subject: '', classes: '', status: 'active', avatar: '' });
  const [editForm, setEditForm] = useState({ name: '', subject: '', classes: '', status: 'active', avatar: '' });
  const [msgText, setMsgText] = useState('');

  const handleAddImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewFaculty(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleEditImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setEditForm(prev => ({ ...prev, avatar: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const filtered = facultyList.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) ||
    f.subject.toLowerCase().includes(search.toLowerCase())
  );

  const handleAddFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFaculty.name || !newFaculty.subject || !newFaculty.classes) {
      toast.error('Please fill in all required fields.');
      return;
    }
    const newId = `T${Date.now()}`;
    const newEntry = {
      id: newId,
      name: newFaculty.name,
      subject: newFaculty.subject,
      classes: newFaculty.classes,
      status: newFaculty.status,
      students: 0,
      rating: 5.0,
      avatar: newFaculty.avatar || `https://images.unsplash.com/photo-${1500000000000 + Math.floor(Math.random()*1000000)}?w=32&h=32&fit=crop&crop=face`
    };
    setFacultyList([...facultyList, newEntry]);
    toast.success(`${newFaculty.name} has been added to the faculty registry.`);
    setIsAddOpen(false);
    setNewFaculty({ name: '', subject: '', classes: '', status: 'active', avatar: '' });
  };

  const handleEditClick = (member: any) => {
    setSelectedFaculty(member);
    setEditForm({
      name: member.name,
      subject: member.subject,
      classes: member.classes,
      status: member.status,
      avatar: member.avatar || ''
    });
    setIsEditOpen(true);
  };

  const handleUpdateFaculty = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editForm.name || !editForm.subject || !editForm.classes) {
      toast.error('Please fill in all required fields.');
      return;
    }
    setFacultyList(prev => prev.map(f => f.id === selectedFaculty.id ? { ...f, ...editForm } : f));
    toast.success(`Faculty registry updated for ${editForm.name}.`);
    setIsEditOpen(false);
    setSelectedFaculty(null);
  };

  const handleDeleteFaculty = (id: string, name: string) => {
    setFacultyList(prev => prev.filter(f => f.id !== id));
    toast.success(`${name} has been removed from faculty.`);
  };

  const handleMsgClick = (member: any) => {
    setSelectedFaculty(member);
    setMsgText('');
    setIsMsgOpen(true);
  };

  const handleSendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!msgText.trim()) return;
    toast.success(`Message sent successfully to ${selectedFaculty.name}!`);
    setIsMsgOpen(false);
    setSelectedFaculty(null);
    setMsgText('');
  };

  return (
    <DashboardLayout title="Faculty">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold">Faculty Management</h2>
            <p className="text-sm text-muted-foreground">Manage your institute's teaching staff</p>
          </div>
          <Button
            onClick={() => setIsAddOpen(true)}
            className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Add Faculty
          </Button>
        </motion.div>

        <div className="relative max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search faculty..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
        </div>

        <div className="grid gap-4">
          {filtered.map((member, i) => (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:shadow-sm transition-all"
            >
              <div className="flex items-center gap-4">
                <img src={member.avatar} alt={member.name} className="w-12 h-12 rounded-xl object-cover flex-shrink-0" />
                <div className="min-w-0">
                  <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                    <p className="font-semibold text-sm">{member.name}</p>
                    <Badge className={`text-xs border-0 ${member.status === 'active' ? 'bg-emerald-500/10 text-emerald-600' : 'bg-orange-500/10 text-orange-600'}`}>
                      {member.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{member.subject} · {member.classes}</p>
                  <div className="flex gap-4 mt-1 text-xs text-muted-foreground">
                    <span>{member.students} students</span>
                    <span className="flex items-center gap-0.5"><Star className="w-3 h-3 fill-amber-400 text-amber-400" />{member.rating}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                <Button size="sm" variant="outline" className="h-8 text-xs gap-1" onClick={() => handleMsgClick(member)}>
                  <Mail className="w-3.5 h-3.5" />Message
                </Button>
                <Button size="sm" variant="outline" className="h-8 text-xs gap-1 hover:text-primary" onClick={() => handleEditClick(member)}>
                  <Edit2 className="w-3.5 h-3.5" />Edit
                </Button>
                <Button size="sm" variant="ghost" className="h-8 w-8 p-0 text-destructive hover:bg-destructive/10" onClick={() => handleDeleteFaculty(member.id, member.name)}>
                  <Trash2 className="w-3.5 h-3.5" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Add Modal */}
      <AnimatePresence>
        {isAddOpen && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsAddOpen(false)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-primary" /> Add New Faculty
                </h3>
                <button onClick={() => setIsAddOpen(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleAddFaculty} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Faculty Photo (Optional)</label>
                  <div className="flex items-center gap-3">
                    {newFaculty.avatar ? (
                      <img src={newFaculty.avatar} alt="Preview" className="w-12 h-12 rounded-xl object-cover border border-border" />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center border border-dashed border-border text-muted-foreground text-[10px]">
                        No Photo
                      </div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleAddImageChange}
                      className="text-xs h-9 cursor-pointer flex-1"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Faculty Name *</label>
                  <Input placeholder="e.g. Mrs. Ruchi Shah" value={newFaculty.name} onChange={e => setNewFaculty({...newFaculty, name: e.target.value})} required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Subject *</label>
                    <Input placeholder="e.g. Physics" value={newFaculty.subject} onChange={e => setNewFaculty({...newFaculty, subject: e.target.value})} required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Classes *</label>
                    <Input placeholder="e.g. Class 11-12" value={newFaculty.classes} onChange={e => setNewFaculty({...newFaculty, classes: e.target.value})} required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Initial Status</label>
                  <select
                    value={newFaculty.status}
                    onChange={e => setNewFaculty({...newFaculty, status: e.target.value})}
                    className="w-full bg-background border border-input rounded-md h-9 px-3 focus:outline-none"
                  >
                    <option value="active">Active</option>
                    <option value="on-leave">On Leave</option>
                  </select>
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <Button type="button" variant="ghost" onClick={() => setIsAddOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">Add Faculty</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Modal */}
      <AnimatePresence>
        {isEditOpen && selectedFaculty && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsEditOpen(false)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg flex items-center gap-2">
                  <Edit2 className="w-4 h-4 text-primary" /> Edit Faculty Member
                </h3>
                <button onClick={() => setIsEditOpen(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleUpdateFaculty} className="space-y-4 text-xs">
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Faculty Photo</label>
                  <div className="flex items-center gap-3">
                    {editForm.avatar ? (
                      <img src={editForm.avatar} alt="Preview" className="w-12 h-12 rounded-xl object-cover border border-border" />
                    ) : (
                      <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center border border-dashed border-border text-muted-foreground text-[10px]">
                        No Photo
                      </div>
                    )}
                    <Input
                      type="file"
                      accept="image/*"
                      onChange={handleEditImageChange}
                      className="text-xs h-9 cursor-pointer flex-1"
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Faculty Name *</label>
                  <Input placeholder="Name" value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})} required />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Subject *</label>
                    <Input placeholder="Subject" value={editForm.subject} onChange={e => setEditForm({...editForm, subject: e.target.value})} required />
                  </div>
                  <div className="space-y-1.5">
                    <label className="font-semibold text-foreground">Classes *</label>
                    <Input placeholder="Classes" value={editForm.classes} onChange={e => setEditForm({...editForm, classes: e.target.value})} required />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <label className="font-semibold text-foreground">Status</label>
                  <select
                    value={editForm.status}
                    onChange={e => setEditForm({...editForm, status: e.target.value})}
                    className="w-full bg-background border border-input rounded-md h-9 px-3 focus:outline-none"
                  >
                    <option value="active">Active</option>
                    <option value="on-leave">On Leave</option>
                  </select>
                </div>
                <div className="flex gap-2 justify-end pt-2">
                  <Button type="button" variant="ghost" onClick={() => setIsEditOpen(false)}>Cancel</Button>
                  <Button type="submit" className="bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">Save Changes</Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Message Modal */}
      <AnimatePresence>
        {isMsgOpen && selectedFaculty && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMsgOpen(false)} />
            <motion.div initial={{ scale: 0.95, y: 15 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-heading font-bold text-lg flex items-center gap-1.5">
                  <Mail className="w-5 h-5 text-primary" /> Message {selectedFaculty.name}
                </h3>
                <button onClick={() => setIsMsgOpen(false)} className="text-muted-foreground hover:text-foreground p-1 rounded-lg hover:bg-muted">
                  <X className="w-4 h-4" />
                </button>
              </div>
              <form onSubmit={handleSendMsg} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Type your message to this educator..."
                    value={msgText}
                    onChange={e => setMsgText(e.target.value)}
                    className="w-full bg-muted/50 rounded-xl px-3 py-2 text-xs resize-none border border-border focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary"
                    required
                  />
                </div>
                <div className="flex gap-2 justify-end">
                  <Button type="button" variant="ghost" size="sm" onClick={() => setIsMsgOpen(false)} className="text-xs">Cancel</Button>
                  <Button type="submit" size="sm" disabled={!msgText.trim()} className="text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow gap-1.5">
                    <Send className="w-3.5 h-3.5" /> Send Message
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
