import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  ArrowRight, Play, CheckCircle2, ChevronDown, Star, Zap, Target,
  BadgeCheck, BarChart2, Lightbulb, Briefcase, Brain, ShoppingBag,
  MessageSquare, Users, ClipboardCheck, Building2, Compass, Users2,
  Award, TrendingUp, GraduationCap
} from 'lucide-react';
import { motion as m } from 'framer-motion';
import MainLayout from '@/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import TestimonialCard from '@/components/cards/TestimonialCard';
import CourseCard from '@/components/cards/CourseCard';
import ProgressChart from '@/components/charts/ProgressChart';
import PerformanceChart from '@/components/charts/PerformanceChart';
import AttendanceChart from '@/components/charts/AttendanceChart';
import { courses } from '@/data/courses';
import { testimonials } from '@/data/testimonials';
import { STATS, FEATURES, WHY_CHOOSE, LEARNING_JOURNEY_STEPS, FAQ_ITEMS } from '@/utils/constants';
import { cn } from '@/lib/utils';
import heroImage from '@/assets/images/hero-illustration.jpg';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const iconMap: Record<string, React.ElementType> = {
  Brain, ShoppingBag, MessageSquare, Users, ClipboardCheck, Building2,
  Compass, Users2, Award, TrendingUp, Target, Zap, BarChart2,
  BadgeCheck, Briefcase, Lightbulb,
};

const featureColors: Record<string, string> = {
  blue: 'from-blue-600/20 to-blue-600/5 border-blue-600/20 text-blue-600',
  purple: 'from-violet-600/20 to-violet-600/5 border-violet-600/20 text-violet-600',
  green: 'from-emerald-600/20 to-emerald-600/5 border-emerald-600/20 text-emerald-600',
  orange: 'from-orange-500/20 to-orange-500/5 border-orange-500/20 text-orange-500',
};

function useCountUp(target: number, duration = 2000) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration]);
  return count;
}

function StatCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="text-center">
      <p className="text-3xl lg:text-4xl font-heading font-bold gradient-text">{value}</p>
      <p className="text-sm text-muted-foreground mt-1">{label}</p>
    </div>
  );
}

const trustedBy = [
  'Delhi Public School', 'FIITJEE', 'Allen Career Institute', 'Narayana Group',
  'Amity University', 'Aakash Institute', 'IIT Coaching Hub', 'Resonance'
];

export default function Home() {
  const navigate = useNavigate();
  const location = useLocation();
  const [activeAnalyticsTab, setActiveAnalyticsTab] = useState<'progress' | 'attendance' | 'performance'>('performance');

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.substring(1);
      const element = document.getElementById(id);
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      }
    }
  }, [location.hash, location.pathname]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };
  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <MainLayout>
      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden pt-8">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background" />
        <div className="absolute top-1/4 -right-32 w-[600px] h-[600px] bg-violet-600/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-32 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="max-w-xl"
            >
              <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-sm font-medium mb-6">
                <Zap className="w-3.5 h-3.5" />
                AI-Powered Education Platform
              </motion.div>

              <motion.h1 variants={itemVariants} className="text-4xl sm:text-5xl lg:text-6xl font-heading font-bold leading-tight mb-6">
                Learn Smarter with{' '}
                <span className="gradient-text">AI-Powered</span>{' '}
                Education
              </motion.h1>

              <motion.p variants={itemVariants} className="text-lg text-muted-foreground leading-relaxed mb-8">
                EdNeed connects 2.4 million students, 15,000 educators, and 8,000 institutes in one intelligent ecosystem. Personalized learning, career guidance, and scholarship discovery — all powered by AI.
              </motion.p>

              <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-3 mb-10">
                <Button
                  size="lg"
                  onClick={() => navigate('/register')}
                  className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0 shadow-glow"
                >
                  Start Learning Free
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/courses')}
                  className="gap-2 !border-blue-600/20 text-foreground hover:!bg-blue-600/5 hover:!border-blue-600 hover:!text-blue-600 transition-all duration-300"
                >
                  <Play className="w-4 h-4 fill-current" />
                  Explore Courses
                </Button>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-center gap-6">
                <div className="flex -space-x-2">
                  {['https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=32&h=32&fit=crop&crop=face',
                    'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=32&h=32&fit=crop&crop=face',
                    'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=32&h=32&fit=crop&crop=face',
                    'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=32&h=32&fit=crop&crop=face',
                  ].map((src, i) => (
                    <img key={i} src={src} className="w-8 h-8 rounded-full border-2 border-background object-cover" alt="Student" />
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map(i => (
                      <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    ))}
                    <span className="text-sm font-semibold ml-1">4.9</span>
                  </div>
                  <p className="text-xs text-muted-foreground">Trusted by 2.4M+ learners</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right — Hero Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative hidden lg:block"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <img
                  src={heroImage}
                  alt="EdNeed AI Education Platform"
                  className="w-full h-auto rounded-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/20 to-transparent" />
              </div>

              {/* Floating cards */}
              <motion.div
                animate={{ y: [-8, 8, -8] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-4 bg-card border border-border rounded-xl p-3 shadow-card flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-emerald-500/10 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold">Score Improved</p>
                  <p className="text-xs text-emerald-600 font-bold">+40% this month</p>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [8, -8, 8] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-4 -right-4 bg-card border border-border rounded-xl p-3 shadow-card flex items-center gap-3"
              >
                <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center">
                  <Brain className="w-4 h-4 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs font-semibold">AI Doubt Solved</p>
                  <p className="text-xs text-muted-foreground">Just now · 2.3s</p>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-border"
          >
            {STATS.map((stat) => (
              <StatCard key={stat.label} label={stat.label} value={stat.value} />
            ))}
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TRUSTED BY
      ═══════════════════════════════════════ */}
      <section className="py-12 border-y border-border bg-muted/30">
        <div className="container mx-auto px-4">
          <p className="text-center text-sm font-medium text-muted-foreground mb-8 uppercase tracking-widest">
            Trusted by 8,000+ schools, colleges & coaching institutes
          </p>
          <div className="flex flex-wrap items-center justify-center gap-8">
            {trustedBy.map((name) => (
              <span key={name} className="text-sm font-semibold text-muted-foreground hover:text-foreground transition-colors cursor-default">
                {name}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ABOUT US SECTION
      ═══════════════════════════════════════ */}
      <section id="about" className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">About EdNeed</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-6">
                Bridging Gaps in modern <span className="gradient-text">Education Ecosystems</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-6 text-sm">
                EdNeed was founded with a singular mission: to democratize quality education by providing a unified, intelligent platform that seamlessly connects students, educators, parents, and academic institutions.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-8 text-sm">
                We believe that learning should be personalized, accessible, and aligned with career aspirations. Through AI-assisted doubt solving, curated mentor directories, comprehensive school ERP modules, and scholarships discovery, we empower millions of learners across the nation to achieve their absolute potential.
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-muted/40 rounded-xl border border-border/50">
                  <p className="text-2xl font-bold text-primary">2.4M+</p>
                  <p className="text-xs text-muted-foreground">Active Students</p>
                </div>
                <div className="p-4 bg-muted/40 rounded-xl border border-border/50">
                  <p className="text-2xl font-bold text-violet-600">15K+</p>
                  <p className="text-xs text-muted-foreground">Verified Tutors</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="relative rounded-2xl border border-border bg-card p-8 shadow-card flex flex-col gap-6"
            >
              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center flex-shrink-0">
                  <Target className="w-5 h-5 text-blue-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm mb-1">Our Mission</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    To make learning interactive, continuous, and highly personalized using machine-learning recommendations.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="w-5 h-5 text-violet-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm mb-1">Our Vision</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    A world where every student has immediate access to expert mentorship and structured curriculum guidance, regardless of location.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                  <BadgeCheck className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm mb-1">Our Core Value</h4>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    Empowering trust through verified tutors, verified institutions, and secure payment and fee processing.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURES SECTION
      ═══════════════════════════════════════ */}
      <section id="features" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Platform Features</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-4">
              Everything You Need to{' '}
              <span className="gradient-text">Excel in Education</span>
            </h2>
            <p className="text-muted-foreground">
              A comprehensive suite of AI-powered tools designed for students, teachers, parents, and institutes.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
            {FEATURES.map((feature, i) => {
              const Icon = iconMap[feature.icon] || Brain;
              const colorClass = featureColors[feature.color] || featureColors.blue;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  viewport={{ once: true }}
                  className={cn(
                    'group p-5 rounded-xl border bg-gradient-to-b hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer',
                    colorClass
                  )}
                >
                  <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center mb-4 bg-gradient-to-b', colorClass)}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-semibold text-sm text-foreground mb-2 leading-snug">{feature.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          WHY CHOOSE EDNEED
      ═══════════════════════════════════════ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Why EdNeed</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-4">
                The Smarter Way to{' '}
                <span className="gradient-text">Learn & Grow</span>
              </h2>
              <p className="text-muted-foreground mb-8">
                EdNeed isn't just another education platform. It's an intelligent ecosystem that adapts to every learner's unique journey.
              </p>
              <Button
                onClick={() => navigate('/register')}
                className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0"
              >
                Get Started Free
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {WHY_CHOOSE.map((item, i) => {
                const Icon = iconMap[item.icon] || Target;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4, delay: i * 0.08 }}
                    viewport={{ once: true }}
                    className="p-5 rounded-xl border border-border bg-card hover:shadow-card transition-all"
                  >
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-primary" />
                    </div>
                    <h3 className="font-semibold text-sm mb-1.5">{item.title}</h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          LEARNING JOURNEY
      ═══════════════════════════════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">How It Works</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-4">
              Your{' '}
              <span className="gradient-text">Learning Journey</span>{' '}
              Simplified
            </h2>
            <p className="text-muted-foreground">Six simple steps from registration to achieving your goals.</p>
          </motion.div>

          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent hidden lg:block" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
              {LEARNING_JOURNEY_STEPS.map((step, i) => (
                <motion.div
                  key={step.step}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  viewport={{ once: true }}
                  className="text-center relative"
                >
                  <div className="w-16 h-16 mx-auto rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center mb-4 shadow-glow/30 relative z-10">
                    <span className="text-white font-bold text-lg">{step.step}</span>
                  </div>
                  <h3 className="font-semibold text-sm mb-1">{step.title}</h3>
                  <p className="text-xs text-muted-foreground">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          COURSE SHOWCASE
      ═══════════════════════════════════════ */}
      <section id="courses" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10"
          >
            <div>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Course Showcase</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2">
                Popular <span className="gradient-text">Courses</span>
              </h2>
            </div>
            <Button variant="outline" onClick={() => navigate('/courses')} className="gap-2 self-start sm:self-auto">
              View All Courses
              <ArrowRight className="w-4 h-4" />
            </Button>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {courses.slice(0, 4).map((course, i) => (
              <CourseCard key={course.id} course={course} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          ANALYTICS PREVIEW
      ═══════════════════════════════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Academic Analytics</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-4">
                Deep Insights into Your{' '}
                <span className="gradient-text">Academic Journey</span>
              </h2>
              <p className="text-muted-foreground mb-6">
                Visualize your performance trends, attendance patterns, and subject-wise progress with AI-powered analytics that help you focus where it matters most.
              </p>
              <div className="space-y-3 mb-8">
                {['Real-time performance tracking across all subjects', 'Attendance heatmaps and trend analysis', 'Peer benchmarking and ranking insights', 'AI-generated improvement recommendations'].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                    <span className="text-sm text-muted-foreground">{item}</span>
                  </div>
                ))}
              </div>
              <Button onClick={() => navigate('/register')} className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0">
                View Your Analytics
                <ArrowRight className="w-4 h-4" />
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              <div className="bg-card border border-border rounded-2xl p-6 shadow-card">
                <div className="flex gap-2 mb-6">
                  {(['performance', 'progress', 'attendance'] as const).map((tab) => (
                    <button
                      key={tab}
                      onClick={() => setActiveAnalyticsTab(tab)}
                      className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all capitalize ${
                        activeAnalyticsTab === tab
                          ? 'bg-primary text-primary-foreground'
                          : 'text-muted-foreground hover:bg-muted'
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeAnalyticsTab}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.25 }}
                  >
                    {activeAnalyticsTab === 'performance' && <PerformanceChart compact />}
                    {activeAnalyticsTab === 'progress' && <ProgressChart compact />}
                    {activeAnalyticsTab === 'attendance' && <AttendanceChart compact />}
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          COMMUNITY SHOWCASE SECTION
      ═══════════════════════════════════════ */}
      <section id="community" className="py-20 bg-background relative overflow-hidden border-t border-border">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Join EdNeed Forums</span>
              <h2 className="text-3xl lg:text-4xl font-heading font-bold">
                Learn and Grow with a <span className="gradient-text">Global Student Community</span>
              </h2>
              <p className="text-muted-foreground leading-relaxed text-sm">
                Study struggles are easier when solved together. Join active groups matching your curriculum (JEE prep, NEET guidance, coding bootcamps, UPSC studies) to exchange revision notes, discuss practice papers, and get peer feedback.
              </p>
              <div className="flex gap-4 items-center pt-2">
                <div className="flex items-center gap-1">
                  <Users className="w-5 h-5 text-primary" />
                  <span className="text-sm font-bold text-foreground">2.4 Million+ Learners</span>
                </div>
                <div className="w-1.5 h-1.5 bg-border rounded-full" />
                <div className="flex items-center gap-1">
                  <MessageSquare className="w-5 h-5 text-violet-600" />
                  <span className="text-sm font-bold text-foreground">150K+ Active Posts</span>
                </div>
              </div>
              <div className="pt-4">
                <Button
                  onClick={() => navigate('/community')}
                  className="gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0"
                >
                  Explore Community Forums
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-6 shadow-card space-y-4"
            >
              <h4 className="font-heading font-bold text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" /> Trending Discussions
              </h4>
              <div className="space-y-3">
                <div className="p-3 bg-muted/40 rounded-xl border border-border/50 hover:bg-muted/80 transition-colors cursor-pointer" onClick={() => navigate('/community')}>
                  <p className="text-xs font-semibold text-foreground leading-snug">My JEE preparation strategy that helped me improve 40 marks</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Shared by Priya S. · 342 likes · 87 comments</p>
                </div>
                <div className="p-3 bg-muted/40 rounded-xl border border-border/50 hover:bg-muted/80 transition-colors cursor-pointer" onClick={() => navigate('/community')}>
                  <p className="text-xs font-semibold text-foreground leading-snug">Got my first frontend job offer after completing the Web Dev course</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Shared by Ananya K. · 893 likes · 201 comments</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          TESTIMONIALS
      ═══════════════════════════════════════ */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">Success Stories</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-4">
              Loved by{' '}
              <span className="gradient-text">2.4 Million Learners</span>
            </h2>
            <p className="text-muted-foreground">Real stories from real students, parents, and educators.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {testimonials.slice(0, 6).map((t, i) => (
              <TestimonialCard key={t.id} testimonial={t} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FAQ
      ═══════════════════════════════════════ */}
      <section id="faq" className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-14"
          >
            <span className="text-primary text-sm font-semibold uppercase tracking-widest">FAQ</span>
            <h2 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-4">
              Frequently Asked{' '}
              <span className="gradient-text">Questions</span>
            </h2>
          </motion.div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible>
              {FAQ_ITEMS.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`}>
                  <AccordionTrigger className="text-left text-sm font-medium">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          CTA SECTION
      ═══════════════════════════════════════ */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden p-10 lg:p-16 text-center bg-gradient-to-br from-blue-600 via-violet-600 to-blue-800"
          >
            <div className="absolute inset-0">
              <div className="absolute top-0 left-1/4 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
              <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-violet-400/20 rounded-full blur-3xl" />
            </div>
            <div className="relative z-10">
              <h2 className="text-3xl lg:text-5xl font-heading font-bold text-white mb-4">
                Start Your Learning Journey Today
              </h2>
              <p className="text-blue-100 text-lg mb-8 max-w-2xl mx-auto">
                Join 2.4 million students who are already learning smarter with EdNeed. It's free to get started.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  size="lg"
                  onClick={() => navigate('/register')}
                  className="bg-white text-blue-700 hover:bg-blue-50 border-0 font-semibold gap-2"
                >
                  Get Started Free
                  <ArrowRight className="w-4 h-4" />
                </Button>
                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate('/courses')}
                  className="!bg-transparent !border-white/30 !text-white hover:!bg-white/10 hover:!text-white hover:!border-white/60 gap-2 transition-all duration-300"
                >
                  Explore Courses
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}
