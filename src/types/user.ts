export type UserRole = 'student' | 'parent' | 'teacher' | 'institute' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: UserRole;
  avatar?: string;
  createdAt: string;
  isVerified: boolean;
}

export interface StudentProfile extends User {
  role: 'student';
  grade?: string;
  school?: string;
  enrolledCourses: string[];
  completedCourses: string[];
  parentId?: string;
}

export interface ParentProfile extends User {
  role: 'parent';
  children: string[];
}

export interface TeacherProfile extends User {
  role: 'teacher';
  subjects: string[];
  experience: number;
  rating: number;
  totalStudents: number;
  courses: string[];
  bio?: string;
}

export interface InstituteProfile extends User {
  role: 'institute';
  instituteName: string;
  type: 'school' | 'college' | 'coaching';
  address: string;
  totalStudents: number;
  totalFaculty: number;
  isVerified: boolean;
}

export interface AdminProfile extends User {
  role: 'admin';
  permissions: string[];
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}
