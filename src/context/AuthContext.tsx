import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, UserRole } from '@/types/user';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role?: UserRole) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
}

interface RegisterData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mockUsers: Record<string, User> = {
  student: {
    id: 'student-1',
    name: 'Aryan Kapoor',
    email: 'aryan@student.com',
    role: 'student',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    createdAt: '2024-01-01',
    isVerified: true,
  },
  parent: {
    id: 'parent-1',
    name: 'Sunita Kapoor',
    email: 'sunita@parent.com',
    role: 'parent',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=80&h=80&fit=crop&crop=face',
    createdAt: '2024-01-01',
    isVerified: true,
  },
  teacher: {
    id: 'teacher-1',
    name: 'Dr. Rajesh Kumar',
    email: 'rajesh@teacher.com',
    role: 'teacher',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    createdAt: '2023-06-01',
    isVerified: true,
  },
  institute: {
    id: 'institute-1',
    name: 'Bright Future Academy',
    email: 'admin@brightfuture.edu',
    role: 'institute',
    avatar: undefined,
    createdAt: '2023-01-01',
    isVerified: true,
  },
  admin: {
    id: 'admin-1',
    name: 'Platform Admin',
    email: 'admin@edneed.com',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    createdAt: '2023-01-01',
    isVerified: true,
  },
};

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem('edneed_user');
    if (stored) {
      try {
        setUser(JSON.parse(stored));
      } catch {
        localStorage.removeItem('edneed_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, _password: string, role?: UserRole) => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1000));

    const targetRole = role || 'student';
    const mockUser = mockUsers[targetRole] || mockUsers.student;
    const loggedInUser = { ...mockUser, email };

    setUser(loggedInUser);
    localStorage.setItem('edneed_user', JSON.stringify(loggedInUser));
    setIsLoading(false);
  };

  const register = async (data: RegisterData) => {
    setIsLoading(true);
    await new Promise((res) => setTimeout(res, 1200));

    const newUser: User = {
      id: `${data.role}-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      role: data.role,
      createdAt: new Date().toISOString(),
      isVerified: false,
    };

    setUser(newUser);
    localStorage.setItem('edneed_user', JSON.stringify(newUser));
    setIsLoading(false);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('edneed_user');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updated = { ...user, ...data };
      setUser(updated);
      localStorage.setItem('edneed_user', JSON.stringify(updated));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, register, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
