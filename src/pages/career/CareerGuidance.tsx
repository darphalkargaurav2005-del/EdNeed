import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Filter, ArrowRight, TrendingUp, ChevronRight, X } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import { useLocation } from 'react-router-dom';
import CareerCard from '@/components/cards/CareerCard';
import { careers, Career } from '@/data/careers';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

const categories = ['All', 'Technology', 'Healthcare', 'Finance', 'Design', 'Government'];

export default function CareerGuidance() {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const filtered = careers.filter(c => {
    const matchSearch = !search || c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    const matchCategory = activeCategory === 'All' || c.category === activeCategory;
    return matchSearch && matchCategory;
  });

  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  const Layout = isDashboard ? DashboardLayout : MainLayout;

  return (
    <Layout {...(isDashboard ? { title: 'Career Guidance' } : {})}>
      {/* Header */}
      {isDashboard ? (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6 flex justify-between items-start gap-4 flex-wrap">
          <div>
            <h2 className="text-xl font-heading font-bold">Career Guidance</h2>
            <p className="text-sm text-muted-foreground">AI-powered career matching, salary insights, and roadmaps</p>
          </div>
          <div className="relative w-full max-w-xs">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search careers..." className="pl-9 h-9" value={search} onChange={(e) => setSearch(e.target.value)} />
          </div>
        </motion.div>
      ) : (
        <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-10">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">AI Career Guidance</span>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-3">
                Find Your <span className="gradient-text">Dream Career</span>
              </h1>
              <p className="text-muted-foreground mb-6 max-w-xl">
                AI-powered career matching based on your interests, skills, and academic strengths. Explore roadmaps, salary insights, and job market trends.
              </p>
              <div className="relative max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input placeholder="Search careers..." className="pl-11 h-11" value={search} onChange={(e) => setSearch(e.target.value)} />
              </div>
            </motion.div>
          </div>
        </section>
      )}

      <section className={isDashboard ? '' : 'py-8'}>
        <div className={isDashboard ? '' : 'container mx-auto px-4'}>
          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap mb-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all ${
                  activeCategory === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-6">
            {/* Career List */}
            <div className="lg:col-span-2 space-y-4">
              {filtered.length === 0 ? (
                <div className="text-center py-16">
                  <p className="text-muted-foreground">No careers found matching your search.</p>
                </div>
              ) : (
                filtered.map((career, i) => (
                  <CareerCard
                    key={career.id}
                    career={career}
                    index={i}
                    onClick={() => setSelectedCareer(selectedCareer?.id === career.id ? null : career)}
                  />
                ))
              )}
            </div>

            {/* Roadmap Panel */}
            <div className="lg:col-span-1">
              <AnimatePresence mode="wait">
                {selectedCareer ? (
                  <motion.div
                    key={selectedCareer.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="bg-card border border-border rounded-xl p-5 sticky top-20"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="font-semibold">Career Roadmap</h3>
                      <button onClick={() => setSelectedCareer(null)} className="text-muted-foreground hover:text-foreground">
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-sm font-medium text-primary mb-4">{selectedCareer.title}</p>

                    <div className="space-y-4">
                      {selectedCareer.roadmap.map((step, i) => (
                        <div key={i} className="relative pl-6">
                          {i < selectedCareer.roadmap.length - 1 && (
                            <div className="absolute left-2.5 top-6 bottom-0 w-px bg-border" />
                          )}
                          <div className="absolute left-0 top-1 w-5 h-5 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                            {i + 1}
                          </div>
                          <div className="pb-4">
                            <div className="flex items-center gap-2 mb-1">
                              <p className="text-sm font-semibold">{step.level}</p>
                              <Badge variant="secondary" className="text-xs">{step.duration}</Badge>
                            </div>
                            <div className="flex flex-wrap gap-1">
                              {step.skills.map(skill => (
                                <span key={skill} className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">{skill}</span>
                              ))}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 pt-4 border-t border-border">
                      <p className="text-xs font-semibold mb-2">Required Skills</p>
                      <div className="flex flex-wrap gap-1">
                        {selectedCareer.requiredSkills.map(skill => (
                          <Badge key={skill} variant="outline" className="text-xs">{skill}</Badge>
                        ))}
                      </div>
                    </div>

                    <Button className="w-full mt-4 gap-2 bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">
                      Start This Path <ArrowRight className="w-3.5 h-3.5" />
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="bg-muted/30 border border-border rounded-xl p-6 text-center"
                  >
                    <TrendingUp className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                    <p className="text-sm font-medium mb-1">Select a Career</p>
                    <p className="text-xs text-muted-foreground">Click on any career card to view its detailed roadmap and skill requirements.</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
