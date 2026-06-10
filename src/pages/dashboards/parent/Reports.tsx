import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, Download, TrendingUp } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import PerformanceChart from '@/components/charts/PerformanceChart';
import ProgressChart from '@/components/charts/ProgressChart';
import { Button } from '@/components/ui/button';
import { toast } from 'sonner';

const termReports = [
  { term: 'Term 1 (Apr–Sep 2023)', overallScore: 72, rank: 28, grade: 'B+' },
  { term: 'Term 2 (Oct 2023–Mar 2024)', overallScore: 82, rank: 12, grade: 'A' },
];

export default function ParentReports() {
  return (
    <DashboardLayout title="Reports">
      <div className="space-y-6">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-heading font-bold">Academic Reports</h2>
            <p className="text-sm text-muted-foreground">Detailed performance reports for Aryan</p>
          </div>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => toast.success('Report downloaded!')}
          >
            <Download className="w-4 h-4" />
            Download PDF
          </Button>
        </motion.div>

        {/* Term Reports */}
        <div className="grid sm:grid-cols-2 gap-4">
          {termReports.map((report, i) => (
            <motion.div
              key={report.term}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-xl p-5"
            >
              <h3 className="font-semibold text-sm mb-4">{report.term}</h3>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div className="bg-muted/50 rounded-xl p-3">
                  <p className="text-xl font-bold text-primary">{report.overallScore}%</p>
                  <p className="text-[10px] text-muted-foreground">Overall Score</p>
                </div>
                <div className="bg-muted/50 rounded-xl p-3">
                  <p className="text-xl font-bold text-violet-600">#{report.rank}</p>
                  <p className="text-[10px] text-muted-foreground">Class Rank</p>
                </div>
                <div className="bg-muted/50 rounded-xl p-3">
                  <p className="text-xl font-bold text-emerald-600">{report.grade}</p>
                  <p className="text-[10px] text-muted-foreground">Grade</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Performance Trend</h3>
            <p className="text-xs text-muted-foreground mb-4">Score over the past 8 months</p>
            <PerformanceChart />
          </div>
          <div className="bg-card border border-border rounded-xl p-5">
            <h3 className="font-semibold mb-1">Subject-wise Scores</h3>
            <p className="text-xs text-muted-foreground mb-4">Current academic session</p>
            <ProgressChart />
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
