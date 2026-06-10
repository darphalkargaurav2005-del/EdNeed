import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, ExternalLink, Tag, Building2, CheckCircle2 } from 'lucide-react';
import { Scholarship } from '@/data/scholarships';
import { formatCurrency, formatDate, getDaysUntil } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

interface ScholarshipCardProps {
  scholarship: Scholarship;
  index?: number;
}

const typeColors: Record<string, string> = {
  merit: 'bg-blue-500/10 text-blue-600 dark:text-blue-400',
  'need-based': 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400',
  minority: 'bg-purple-500/10 text-purple-600 dark:text-purple-400',
  sports: 'bg-orange-500/10 text-orange-600 dark:text-orange-400',
  research: 'bg-rose-500/10 text-rose-600 dark:text-rose-400',
};

const categoryColors: Record<string, string> = {
  'central-govt': 'bg-blue-600',
  'state-govt': 'bg-indigo-600',
  private: 'bg-violet-600',
  international: 'bg-emerald-600',
};

export default function ScholarshipCard({ scholarship, index = 0 }: ScholarshipCardProps) {
  const daysLeft = getDaysUntil(scholarship.deadline);
  const isUrgent = daysLeft <= 30 && daysLeft > 0;
  const [applied, setApplied] = useState(false);

  const handleApply = () => {
    if (scholarship.applicationStatus === 'closed') {
      toast.error('Applications for this scholarship are closed.');
      return;
    }
    if (scholarship.applicationStatus === 'upcoming') {
      toast.info('This scholarship is not open yet. We will notify you when it opens!');
      return;
    }
    if (applied) {
      toast.info('You have already applied for this scholarship.');
      return;
    }
    setApplied(true);
    toast.success(`Application submitted for "${scholarship.title}"! Check your email for confirmation.`);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="rounded-xl border border-border bg-card p-5 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1.5">
            <Badge className={`text-xs ${categoryColors[scholarship.category]} text-white border-0`}>
              {scholarship.category.replace(/-/g, ' ')}
            </Badge>
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${typeColors[scholarship.type]}`}>
              {scholarship.type.replace(/-/g, ' ')}
            </span>
          </div>
          <h3 className="font-semibold text-sm leading-snug">{scholarship.title}</h3>
        </div>

        <div className="text-right flex-shrink-0">
          {scholarship.amount > 0 ? (
            <p className="text-lg font-bold text-primary">
              {formatCurrency(scholarship.amount, scholarship.currency)}
            </p>
          ) : (
            <p className="text-sm font-bold text-emerald-600">Full Funding</p>
          )}
          <p className="text-xs text-muted-foreground">per year</p>
        </div>
      </div>

      <div className="flex items-center gap-2 mb-3 text-xs text-muted-foreground">
        <Building2 className="w-3.5 h-3.5 flex-shrink-0" />
        <span>{scholarship.provider}</span>
      </div>

      <p className="text-xs text-muted-foreground leading-relaxed mb-4 line-clamp-2">
        {scholarship.description}
      </p>

      <div className="flex flex-wrap gap-1.5 mb-4">
        {scholarship.eligibility.slice(0, 2).map((e, i) => (
          <span key={i} className="flex items-center gap-1 text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
            <Tag className="w-3 h-3" />
            {e}
          </span>
        ))}
        {scholarship.eligibility.length > 2 && (
          <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
            +{scholarship.eligibility.length - 2} more
          </span>
        )}
      </div>

      <div className="flex items-center justify-between">
        <div className={`flex items-center gap-1.5 text-xs ${isUrgent ? 'text-red-500' : 'text-muted-foreground'}`}>
          <Calendar className="w-3.5 h-3.5" />
          <span>
            {daysLeft > 0
              ? `${daysLeft} days left • ${formatDate(scholarship.deadline)}`
              : scholarship.applicationStatus === 'upcoming'
              ? 'Opening soon'
              : 'Closed'}
          </span>
        </div>
        <Button
          size="sm"
          onClick={handleApply}
          disabled={scholarship.applicationStatus === 'closed'}
          className={`h-7 text-xs gap-1 border-0 ${
            applied
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white'
              : scholarship.applicationStatus === 'upcoming'
              ? 'bg-amber-500 hover:bg-amber-600 text-white'
              : scholarship.applicationStatus === 'closed'
              ? 'bg-muted text-muted-foreground cursor-not-allowed'
              : 'bg-gradient-to-r from-blue-600 to-violet-600 text-white'
          }`}
        >
          {applied ? (
            <><CheckCircle2 className="w-3 h-3" /> Applied</>
          ) : scholarship.applicationStatus === 'upcoming' ? (
            'Notify Me'
          ) : scholarship.applicationStatus === 'closed' ? (
            'Closed'
          ) : (
            <>Apply <ExternalLink className="w-3 h-3" /></>
          )}
        </Button>
      </div>
    </motion.div>
  );
}
