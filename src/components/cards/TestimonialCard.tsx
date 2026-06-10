import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { Testimonial } from '@/data/testimonials';
import { Badge } from '@/components/ui/badge';

interface TestimonialCardProps {
  testimonial: Testimonial;
  index?: number;
}

export default function TestimonialCard({ testimonial, index = 0 }: TestimonialCardProps) {
  const roleColors: Record<string, string> = {
    Student: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
    Parent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
    Teacher: 'bg-violet-500/10 text-violet-600 dark:text-violet-400',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      viewport={{ once: true }}
      className="rounded-xl border border-border bg-card p-6 hover:shadow-card-hover transition-all duration-300 relative"
    >
      <Quote className="w-8 h-8 text-primary/10 absolute top-4 right-4" />

      <div className="flex items-center gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            className={`w-4 h-4 ${
              i < testimonial.rating
                ? 'fill-amber-400 text-amber-400'
                : 'text-muted fill-muted'
            }`}
          />
        ))}
      </div>

      <p className="text-sm text-muted-foreground leading-relaxed mb-4">
        "{testimonial.content}"
      </p>

      {testimonial.achievement && (
        <div className="mb-4 px-3 py-2 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
            {testimonial.achievement}
          </p>
        </div>
      )}

      <div className="flex items-center gap-3">
        <img
          src={testimonial.avatar}
          alt={testimonial.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        <div>
          <p className="text-sm font-semibold">{testimonial.name}</p>
          <div className="flex items-center gap-2">
            <span className={`text-xs px-1.5 py-0.5 rounded-full font-medium ${roleColors[testimonial.role] || 'bg-muted text-muted-foreground'}`}>
              {testimonial.role}
            </span>
            <span className="text-xs text-muted-foreground">{testimonial.location}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
