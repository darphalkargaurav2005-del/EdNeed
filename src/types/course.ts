export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  instructorAvatar?: string;
  category: CourseCategory;
  subcategory?: string;
  level: 'beginner' | 'intermediate' | 'advanced';
  duration: string;
  totalLessons: number;
  enrolledCount: number;
  rating: number;
  reviewCount: number;
  price: number;
  originalPrice?: number;
  thumbnail: string;
  tags: string[];
  language: string;
  lastUpdated: string;
  isFeatured?: boolean;
  isPopular?: boolean;
  isFree?: boolean;
  completionCertificate: boolean;
}

export type CourseCategory =
  | 'competitive-exams'
  | 'skill-development'
  | 'language-learning'
  | 'certifications'
  | 'academic'
  | 'coding'
  | 'design'
  | 'business'
  | 'science'
  | 'mathematics';

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  type: 'video' | 'quiz' | 'assignment' | 'reading';
  isCompleted?: boolean;
  isLocked?: boolean;
}

export interface Enrollment {
  id: string;
  courseId: string;
  studentId: string;
  enrolledAt: string;
  progress: number;
  completedLessons: string[];
  lastAccessed: string;
  isCompleted: boolean;
  certificate?: string;
}

export interface Review {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  userAvatar?: string;
  rating: number;
  comment: string;
  createdAt: string;
  helpful: number;
}
