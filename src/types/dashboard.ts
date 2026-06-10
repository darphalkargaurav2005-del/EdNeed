export interface DashboardStats {
  label: string;
  value: string | number;
  change?: number;
  changeType?: 'increase' | 'decrease';
  icon?: string;
}

export interface ProgressData {
  subject: string;
  score: number;
  maxScore: number;
  percentage: number;
}

export interface AttendanceData {
  date: string;
  present: number;
  absent: number;
  total: number;
}

export interface PerformanceData {
  month: string;
  score: number;
  average: number;
  rank?: number;
}

export interface Assignment {
  id: string;
  title: string;
  subject: string;
  dueDate: string;
  status: 'pending' | 'submitted' | 'graded' | 'overdue';
  grade?: number;
  maxGrade?: number;
}

export interface Exam {
  id: string;
  title: string;
  subject: string;
  date: string;
  duration: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  score?: number;
  maxScore?: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  createdAt: string;
  isRead: boolean;
}

export interface RevenueData {
  month: string;
  revenue: number;
  students: number;
}
