import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Star, MessageSquare, BookOpen, Clock, ShieldCheck, Video, Calendar, User, CheckCircle2, ArrowRight } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface Tutor {
  id: string;
  name: string;
  avatar: string;
  subjects: string[];
  rating: number;
  reviewsCount: number;
  experience: string;
  hourlyRate: number;
  education: string;
  bio: string;
  verified: boolean;
}

const mockTutors: Tutor[] = [
  {
    id: 't1',
    name: 'Dr. Anand Raman',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop&crop=face',
    subjects: ['Physics', 'Mathematics'],
    rating: 4.9,
    reviewsCount: 184,
    experience: '12 years',
    hourlyRate: 800,
    education: 'Ph.D. in Physics, IIT Bombay',
    bio: 'Ex-Allen Senior Physics faculty specialized in JEE Main & Advanced mechanics and electromagnetism. I build concepts from scratch.',
    verified: true,
  },
  {
    id: 't2',
    name: 'Mrs. Shalini Iyer',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=200&h=200&fit=crop&crop=face',
    subjects: ['Chemistry', 'Biology'],
    rating: 4.8,
    reviewsCount: 142,
    experience: '8 years',
    hourlyRate: 650,
    education: 'M.Sc. in Organic Chemistry, DU',
    bio: 'NEET chemistry expert with specialized shortcuts for organic and physical chemistry. Focused on conceptual clarity and numerical practice.',
    verified: true,
  },
  {
    id: 't3',
    name: 'Mr. Rohan Dev',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop&crop=face',
    subjects: ['Coding', 'Web Development'],
    rating: 4.9,
    reviewsCount: 205,
    experience: '6 years',
    hourlyRate: 1000,
    education: 'B.Tech in Computer Science, BITS Pilani',
    bio: 'Software Architect teaching React, Node.js, and Data Structures. My students have successfully cracked tech interviews at top product firms.',
    verified: true,
  },
  {
    id: 't4',
    name: 'Dr. Priya Mehta',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop&crop=face',
    subjects: ['Biology', 'NEET Prep'],
    rating: 4.7,
    reviewsCount: 96,
    experience: '10 years',
    hourlyRate: 750,
    education: 'MD in Pediatrics, KEM Hospital',
    bio: 'Dedicated medical professional passionate about teaching biology. I make complex human physiology and genetics modules simple to understand.',
    verified: true,
  },
];

export default function Tutors() {
  const [search, setSearch] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('all');
  const [bookingTutor, setBookingTutor] = useState<Tutor | null>(null);
  const [bookingDate, setBookingDate] = useState('2026-06-12');
  const [bookingTime, setBookingTime] = useState('16:00');

  const filteredTutors = mockTutors.filter(t => {
    const matchesSearch = t.name.toLowerCase().includes(search.toLowerCase()) || 
                          t.bio.toLowerCase().includes(search.toLowerCase());
    const matchesSubject = selectedSubject === 'all' || t.subjects.includes(selectedSubject);
    return matchesSearch && matchesSubject;
  });

  const handleBookSession = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingTutor) return;
    toast.success(`1-on-1 Trial Session with ${bookingTutor.name} booked successfully for ${bookingDate} at ${bookingTime}! Confirmation email sent.`);
    setBookingTutor(null);
  };

  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  const Layout = isDashboard ? DashboardLayout : MainLayout;

  return (
    <Layout {...(isDashboard ? { title: 'Tutors' } : {})}>
      {/* Header */}
      {isDashboard ? (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h2 className="text-xl font-heading font-bold">1-on-1 Tutors</h2>
          <p className="text-sm text-muted-foreground">Book a free 30-minute trial session or chat with verified expert tutors</p>
        </motion.div>
      ) : (
        <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-12">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center max-w-2xl mx-auto">
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Personalized 1-on-1 Tutoring</span>
              <h1 className="text-3xl lg:text-5xl font-heading font-bold mt-2 mb-4">
                Learn from India's <span className="gradient-text">Top Tutors</span>
              </h1>
              <p className="text-muted-foreground text-base">
                Connect with verified educators from top universities. Book a free 30-minute trial session to kickstart your journey.
              </p>
            </motion.div>
          </div>
        </section>
      )}

      {/* Main Content */}
      <section className={isDashboard ? '' : 'py-8'}>
        <div className={isDashboard ? 'space-y-6' : 'container mx-auto px-4'}>
          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-8">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground" />
              <Input
                placeholder="Search tutors by name, keywords, or bio..."
                className="pl-10 h-11"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap w-full sm:w-auto">
              {['all', 'Physics', 'Chemistry', 'Mathematics', 'Biology', 'Coding'].map(sub => (
                <button
                  key={sub}
                  onClick={() => setSelectedSubject(sub)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedSubject === sub
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                  }`}
                >
                  {sub === 'all' ? 'All Subjects' : sub}
                </button>
              ))}
            </div>
          </div>

          {/* Tutors Grid */}
          {filteredTutors.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {filteredTutors.map((tutor) => (
                <motion.div
                  key={tutor.id}
                  layout
                  className="bg-card border border-border rounded-2xl p-6 hover:shadow-card-hover transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex gap-4 items-start">
                      <img src={tutor.avatar} alt={tutor.name} className="w-16 h-16 rounded-2xl object-cover border border-border" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h3 className="font-heading font-bold text-base truncate">{tutor.name}</h3>
                          {tutor.verified && <ShieldCheck className="w-4 h-4 text-emerald-500 flex-shrink-0" />}
                        </div>
                        <p className="text-xs text-muted-foreground mt-0.5 font-medium">{tutor.education}</p>
                        <div className="flex items-center gap-3 mt-2">
                          <div className="flex items-center gap-1">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span className="text-xs font-bold">{tutor.rating}</span>
                            <span className="text-[10px] text-muted-foreground">({tutor.reviewsCount} reviews)</span>
                          </div>
                          <div className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {tutor.experience} exp
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-4">
                      {tutor.subjects.map(s => (
                        <Badge key={s} variant="secondary" className="text-[10px] font-medium py-0.5 px-2 bg-primary/5 text-primary border-primary/10">
                          {s}
                        </Badge>
                      ))}
                    </div>
                    <p className="text-xs text-muted-foreground mt-4 leading-relaxed line-clamp-3">
                      {tutor.bio}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-border flex items-center justify-between">
                    <div>
                      <p className="text-[10px] text-muted-foreground">Hourly Rate</p>
                      <p className="text-base font-bold text-foreground">₹{tutor.hourlyRate}<span className="text-xs font-normal text-muted-foreground">/hr</span></p>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="text-xs gap-1" onClick={() => toast.info(`Starting chat with ${tutor.name}...`)}>
                        <MessageSquare className="w-3.5 h-3.5" /> Chat
                      </Button>
                      <Button size="sm" onClick={() => setBookingTutor(tutor)} className="text-xs gap-1 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0 shadow-sm">
                        <Video className="w-3.5 h-3.5" /> Book Free Trial
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border border-dashed border-border rounded-2xl bg-card">
              <User className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="font-heading font-bold text-lg mb-2">No tutors found</h3>
              <p className="text-sm text-muted-foreground max-w-sm mx-auto mb-4">Try clearing your filters or typing a different query.</p>
              <Button variant="outline" onClick={() => { setSearch(''); setSelectedSubject('all'); }}>Clear Filters</Button>
            </div>
          )}
        </div>
      </section>

      {/* Booking Dialog */}
      <AnimatePresence>
        {bookingTutor && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setBookingTutor(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10"
            >
              <h3 className="font-heading font-bold text-lg mb-1 flex items-center gap-1.5">
                <Video className="w-5 h-5 text-primary" /> Book a Trial Session
              </h3>
              <p className="text-xs text-muted-foreground mb-4">Book your free 30-minute introductory lesson with {bookingTutor.name}.</p>

              <form onSubmit={handleBookSession} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Select Subject</label>
                  <select className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary">
                    {bookingTutor.subjects.map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Date</label>
                    <div className="relative">
                      <Calendar className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                      <input
                        type="date"
                        className="w-full pl-9 bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none"
                        value={bookingDate}
                        onChange={e => setBookingDate(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-foreground">Time Slot</label>
                    <input
                      type="time"
                      className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none"
                      value={bookingTime}
                      onChange={e => setBookingTime(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setBookingTutor(null)} className="w-full text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow">
                    Confirm Booking
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </Layout>
  );
}
