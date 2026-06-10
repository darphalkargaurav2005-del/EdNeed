import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Award, Filter } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import { useLocation } from 'react-router-dom';
import ScholarshipCard from '@/components/cards/ScholarshipCard';
import { scholarships } from '@/data/scholarships';
import { Input } from '@/components/ui/input';

const categories = ['All', 'central-govt', 'state-govt', 'private', 'international'];
const types = ['All', 'merit', 'need-based', 'minority', 'sports', 'research'];
const statuses = ['All', 'open', 'upcoming', 'closed'];

export default function ScholarshipHub() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeType, setActiveType] = useState('All');
  const [activeStatus, setActiveStatus] = useState('All');

  const filtered = useMemo(() => scholarships.filter(s => {
    const q = search.toLowerCase();
    const matchSearch = !search || s.title.toLowerCase().includes(q) || s.provider.toLowerCase().includes(q);
    const matchCat = activeCategory === 'All' || s.category === activeCategory;
    const matchType = activeType === 'All' || s.type === activeType;
    const matchStatus = activeStatus === 'All' || s.applicationStatus === activeStatus;
    return matchSearch && matchCat && matchType && matchStatus;
  }), [search, activeCategory, activeType, activeStatus]);

  const openCount = scholarships.filter(s => s.applicationStatus === 'open').length;

  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  const Layout = isDashboard ? DashboardLayout : MainLayout;

  return (
    <Layout {...(isDashboard ? { title: 'Scholarships' } : {})}>
      {/* Header */}
      {isDashboard ? (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex justify-between items-start gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-heading font-bold">Scholarship Hub</h2>
            <p className="text-sm text-muted-foreground">Find and apply for scholarships from govt and private organizations ({openCount} open)</p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search scholarships or providers..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </motion.div>
      ) : (
        <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-10">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Scholarship Hub</span>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-3">
                Discover <span className="gradient-text">500+ Scholarships</span>
              </h1>
              <p className="text-muted-foreground mb-6 max-w-xl">
                Find and apply for scholarships from government, private, and international organizations. {openCount} scholarships currently open for applications.
              </p>

              <div className="flex gap-4 mb-6">
                {[
                  { value: scholarships.length, label: 'Total Scholarships' },
                  { value: openCount, label: 'Currently Open' },
                  { value: '₹2.5L+', label: 'Max Award Amount' },
                  { value: '15K+', label: 'Successful Applicants' },
                ].map((stat) => (
                  <div key={stat.label} className="text-center">
                    <p className="text-xl font-bold text-primary">{stat.value}</p>
                    <p className="text-xs text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search scholarships or providers..." className="pl-11 h-11" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <section className={isDashboard ? '' : 'py-8'}>
        <div className={isDashboard ? '' : 'container mx-auto px-4'}>
          {/* Filters */}
          <div className="flex flex-wrap gap-3 mb-8 pb-4 border-b border-border">
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground mr-2">
              <Filter className="w-3.5 h-3.5" />
              Filters:
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {['All', 'open', 'upcoming'].map(s => (
                <button key={s} onClick={() => setActiveStatus(s)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all capitalize ${activeStatus === s ? 'bg-emerald-600 text-white' : 'bg-muted text-muted-foreground hover:bg-emerald-600/10'}`}>
                  {s === 'All' ? 'All Status' : s}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {categories.map(cat => (
                <button key={cat} onClick={() => setActiveCategory(cat)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${activeCategory === cat ? 'bg-primary text-white' : 'bg-muted text-muted-foreground hover:bg-primary/10'}`}>
                  {cat === 'All' ? 'All Sources' : cat.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
            <div className="flex gap-1.5 flex-wrap">
              {types.slice(0, 4).map(t => (
                <button key={t} onClick={() => setActiveType(t)}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all capitalize ${activeType === t ? 'bg-violet-600 text-white' : 'bg-muted text-muted-foreground hover:bg-violet-600/10'}`}>
                  {t === 'All' ? 'All Types' : t.replace(/-/g, ' ')}
                </button>
              ))}
            </div>
          </div>

          <p className="text-sm text-muted-foreground mb-6">
            Showing <span className="font-semibold text-foreground">{filtered.length}</span> scholarships
          </p>

          {filtered.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {filtered.map((s, i) => <ScholarshipCard key={s.id} scholarship={s} index={i} />)}
            </div>
          ) : (
            <div className="text-center py-16">
              <Award className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
              <h3 className="font-semibold mb-2">No scholarships found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your filters or search query.</p>
            </div>
          )}
        </div>
      </section>
    </Layout>
  );
}
