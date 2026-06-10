import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, Users, Clock, BookOpen, Play, CheckCircle2, Lock,
  BadgeCheck, Globe, Award, ArrowLeft, ShoppingCart, Heart
} from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { courses } from '@/data/courses';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

const mockLessons = [
  { id: '1', title: 'Introduction & Course Overview', duration: '12:30', type: 'video' as const, isCompleted: false, isLocked: false },
  { id: '2', title: 'Setting Up Your Study Environment', duration: '8:15', type: 'video' as const, isCompleted: false, isLocked: false },
  { id: '3', title: 'Core Concepts — Chapter 1', duration: '24:10', type: 'video' as const, isCompleted: false, isLocked: true },
  { id: '4', title: 'Practice Problems Set 1', duration: '45 min', type: 'quiz' as const, isCompleted: false, isLocked: true },
  { id: '5', title: 'Advanced Topics — Chapter 2', duration: '31:45', type: 'video' as const, isCompleted: false, isLocked: true },
  { id: '6', title: 'Assignment 1 — Fundamentals', duration: '2 hrs', type: 'assignment' as const, isCompleted: false, isLocked: true },
];

export default function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id) || courses[0];
  const [isWishlisted, setIsWishlisted] = useState(false);

  const handleEnroll = () => {
    toast.success(`Successfully enrolled in "${course.title}"!`);
  };

  return (
    <MainLayout>
      {/* Header */}
      <section className="bg-gradient-to-br from-slate-900 via-blue-950 to-violet-950 pt-24 pb-12 text-white">
        <div className="container mx-auto px-4">
          <button onClick={() => navigate('/courses')} className="flex items-center gap-2 text-blue-300 hover:text-white transition-colors text-sm mb-6">
            <ArrowLeft className="w-4 h-4" />
            Back to Courses
          </button>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex gap-2 mb-4">
                <Badge className="bg-blue-600/50 text-blue-200 border-blue-500/30 capitalize">
                  {course.category.replace(/-/g, ' ')}
                </Badge>
                <Badge className="bg-white/10 text-white/80 border-white/20 capitalize">
                  {course.level}
                </Badge>
              </div>

              <h1 className="text-2xl lg:text-3xl font-heading font-bold mb-4 leading-tight">{course.title}</h1>
              <p className="text-blue-100 mb-6">{course.description}</p>

              <div className="flex flex-wrap items-center gap-4 text-sm">
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                  <span className="font-semibold">{course.rating}</span>
                  <span className="text-blue-300">({formatNumber(course.reviewCount)} reviews)</span>
                </div>
                <div className="flex items-center gap-1 text-blue-200">
                  <Users className="w-4 h-4" />
                  {formatNumber(course.enrolledCount)} students
                </div>
                <div className="flex items-center gap-1 text-blue-200">
                  <Clock className="w-4 h-4" />
                  {course.duration}
                </div>
                <div className="flex items-center gap-1 text-blue-200">
                  <Globe className="w-4 h-4" />
                  {course.language}
                </div>
              </div>

              <div className="flex items-center gap-3 mt-4">
                <img src={course.instructorAvatar} alt={course.instructor} className="w-8 h-8 rounded-full object-cover" />
                <span className="text-sm text-blue-200 flex items-center gap-1">
                  Created by <span className="text-white font-medium ml-1">{course.instructor}</span>
                  <BadgeCheck className="w-4 h-4 text-blue-400" />
                </span>
              </div>
            </div>

            {/* Enrollment Card */}
            <div className="bg-card text-foreground rounded-2xl p-6 shadow-2xl border border-border h-fit sticky top-20">
              <img src={course.thumbnail} alt={course.title} className="w-full h-48 object-cover rounded-xl mb-5" />

              <div className="mb-4">
                <span className="text-3xl font-bold text-primary">{formatCurrency(course.price)}</span>
                {course.originalPrice && course.originalPrice > course.price && (
                  <span className="ml-2 text-muted-foreground line-through text-lg">{formatCurrency(course.originalPrice)}</span>
                )}
                {course.originalPrice && course.originalPrice > course.price && (
                  <span className="ml-2 text-emerald-600 font-semibold text-sm">
                    {Math.round((1 - course.price / course.originalPrice) * 100)}% off
                  </span>
                )}
              </div>

              <Button onClick={handleEnroll} className="w-full mb-2 gap-2 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0">
                <ShoppingCart className="w-4 h-4" />
                {course.price === 0 ? 'Enroll Free' : 'Enroll Now'}
              </Button>
              <button
                onClick={() => { setIsWishlisted(!isWishlisted); toast.success(isWishlisted ? 'Removed from wishlist' : 'Added to wishlist'); }}
                className={`w-full flex items-center justify-center gap-2 py-2 rounded-lg border transition-colors text-sm ${isWishlisted ? 'border-red-300 text-red-500 bg-red-50 dark:bg-red-950/20' : 'border-border text-muted-foreground hover:border-primary/50'}`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-red-500' : ''}`} />
                {isWishlisted ? 'In Wishlist' : 'Add to Wishlist'}
              </button>

              <div className="mt-4 space-y-2 text-xs text-muted-foreground">
                <div className="flex items-center gap-2"><BookOpen className="w-3.5 h-3.5 text-primary" /> {course.totalLessons} lessons</div>
                <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5 text-primary" /> {course.duration} total</div>
                {course.completionCertificate && <div className="flex items-center gap-2"><Award className="w-3.5 h-3.5 text-primary" /> Certificate on completion</div>}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Course Content */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl">
            <h2 className="text-xl font-heading font-bold mb-6">Course Curriculum</h2>
            <div className="space-y-2">
              {mockLessons.map((lesson, i) => (
                <motion.div
                  key={lesson.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`flex items-center gap-4 p-4 rounded-xl border transition-colors ${
                    lesson.isLocked ? 'border-border bg-muted/30 opacity-75' : 'border-border bg-card hover:bg-muted/30 cursor-pointer'
                  }`}
                >
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    lesson.isLocked ? 'bg-muted' : 'bg-primary/10'
                  }`}>
                    {lesson.isLocked ? (
                      <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-primary fill-primary" />
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${lesson.isLocked ? 'text-muted-foreground' : ''}`}>{lesson.title}</p>
                    <span className="text-xs text-muted-foreground capitalize">{lesson.type}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
