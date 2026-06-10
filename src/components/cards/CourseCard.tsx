import React from 'react';
import { Link } from 'react-router-dom';
import { Star, Users, Clock, BookOpen, BadgeCheck } from 'lucide-react';
import { motion } from 'framer-motion';
import { Course } from '@/types/course';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

interface CourseCardProps {
  course: Course;
  index?: number;
}

export default function CourseCard({ course, index = 0 }: CourseCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="group rounded-xl border border-border bg-card overflow-hidden hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
    >
      <Link to={`/courses/${course.id}`}>
        <div className="relative overflow-hidden">
          <img
            src={course.thumbnail}
            alt={course.title}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
          <div className="absolute top-3 left-3 flex gap-2">
            {course.isFree && (
              <Badge className="bg-emerald-500 text-white border-0">Free</Badge>
            )}
            {course.isPopular && !course.isFree && (
              <Badge className="bg-orange-500 text-white border-0">Popular</Badge>
            )}
            {course.isFeatured && (
              <Badge className="bg-blue-600 text-white border-0">Featured</Badge>
            )}
          </div>
          <div className="absolute bottom-3 right-3">
            <Badge variant="secondary" className="text-xs capitalize">
              {course.level}
            </Badge>
          </div>
        </div>

        <div className="p-4">
          <div className="flex items-center gap-1.5 mb-2">
            <span className="text-xs text-muted-foreground capitalize">
              {course.category.replace(/-/g, ' ')}
            </span>
          </div>

          <h3 className="font-semibold text-sm leading-snug mb-2 line-clamp-2 group-hover:text-primary transition-colors">
            {course.title}
          </h3>

          <div className="flex items-center gap-2 mb-3">
            <img
              src={course.instructorAvatar}
              alt={course.instructor}
              className="w-5 h-5 rounded-full object-cover"
            />
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              {course.instructor}
              <BadgeCheck className="w-3 h-3 text-blue-500" />
            </span>
          </div>

          <div className="flex items-center gap-3 text-xs text-muted-foreground mb-3">
            <span className="flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {course.duration}
            </span>
            <span className="flex items-center gap-1">
              <BookOpen className="w-3.5 h-3.5" />
              {course.totalLessons} lessons
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3.5 h-3.5" />
              {formatNumber(course.enrolledCount)}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="text-xs font-semibold">{course.rating}</span>
              <span className="text-xs text-muted-foreground">({formatNumber(course.reviewCount)})</span>
            </div>
            <div className="text-right">
              <span className="font-bold text-primary text-sm">
                {formatCurrency(course.price)}
              </span>
              {course.originalPrice && course.originalPrice > course.price && (
                <span className="text-xs text-muted-foreground line-through ml-1">
                  {formatCurrency(course.originalPrice)}
                </span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
