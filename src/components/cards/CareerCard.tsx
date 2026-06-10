import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, Briefcase, Users, ChevronRight } from 'lucide-react';
import { Career } from '@/data/careers';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import * as LucideIcons from 'lucide-react';

interface CareerCardProps {
  career: Career;
  index?: number;
  onClick?: () => void;
}

const demandColors = {
  high: 'text-emerald-600 bg-emerald-500/10',
  medium: 'text-amber-600 bg-amber-500/10',
  low: 'text-red-600 bg-red-500/10',
};

export default function CareerCard({ career, index = 0, onClick }: CareerCardProps) {
  const IconComponent = (LucideIcons as Record<string, React.ElementType>)[career.icon] || LucideIcons.Briefcase;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      viewport={{ once: true }}
      className="rounded-xl border border-border bg-card p-5 hover:shadow-card-hover hover:-translate-y-1 transition-all duration-300 cursor-pointer group"
      onClick={onClick}
    >
      <div className="flex items-start gap-4">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600/10 to-violet-600/10 flex items-center justify-center flex-shrink-0 group-hover:from-blue-600/20 group-hover:to-violet-600/20 transition-colors">
          <IconComponent className="w-6 h-6 text-primary" />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h3 className="font-semibold text-sm">{career.title}</h3>
            {career.matchScore && (
              <Badge className="bg-emerald-500 text-white border-0 text-xs">
                {career.matchScore}% Match
              </Badge>
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-3 line-clamp-2">{career.description}</p>

          <div className="grid grid-cols-3 gap-2 mb-3">
            <div className="text-center p-2 bg-muted/50 rounded-lg">
              <p className="text-xs font-semibold text-foreground">{career.avgSalary}</p>
              <p className="text-[10px] text-muted-foreground">Avg Salary</p>
            </div>
            <div className="text-center p-2 bg-muted/50 rounded-lg">
              <p className="text-xs font-semibold text-emerald-600">{career.growthRate}</p>
              <p className="text-[10px] text-muted-foreground">Growth</p>
            </div>
            <div className="text-center p-2 bg-muted/50 rounded-lg">
              <p className="text-xs font-semibold text-foreground">{career.jobCount}</p>
              <p className="text-[10px] text-muted-foreground">Jobs</p>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <span className={`text-xs px-2 py-0.5 rounded-full font-medium capitalize ${demandColors[career.demand]}`}>
              {career.demand} demand
            </span>
            <Button size="sm" variant="ghost" className="h-6 text-xs gap-1 text-primary">
              View Roadmap <ChevronRight className="w-3 h-3" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
