import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  GraduationCap, LayoutDashboard, BookOpen, Users, BarChart2, Settings,
  Bell, Search, Menu, X, ChevronRight, LogOut, User,
  ClipboardCheck, Calendar, DollarSign, Building2, ShieldCheck,
  MessageSquare, Compass, Award, TrendingUp, PanelLeft, ChevronDown, UserCheck
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { ROLE_LABELS } from '@/utils/constants';
import { getInitials } from '@/lib/utils';
import ThemeToggle from '@/components/common/ThemeToggle';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuSeparator, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';

interface NavItem {
  icon: React.ElementType;
  label: string;
  href: string;
  badge?: string;
}

const navByRole: Record<string, NavItem[]> = {
  student: [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard/student' },
    { icon: BookOpen, label: 'My Courses', href: '/dashboard/student/courses' },
    { icon: MessageSquare, label: 'AI Assistant', href: '/dashboard/student/ai-assistant' },
    { icon: GraduationCap, label: 'Tutors', href: '/dashboard/student/tutors' },
    { icon: ClipboardCheck, label: 'Assessments', href: '/dashboard/student/assessments' },
    { icon: TrendingUp, label: 'Analytics', href: '/dashboard/student/analytics' },
    { icon: Award, label: 'Achievements', href: '/dashboard/student/achievements' },
    { icon: Compass, label: 'Career', href: '/dashboard/student/career' },
    { icon: Users, label: 'Community', href: '/dashboard/student/community' },
    { icon: Award, label: 'Scholarships', href: '/dashboard/student/scholarships' },
  ],
  parent: [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard/parent' },
    { icon: Users, label: 'My Children', href: '/dashboard/parent/children' },
    { icon: Calendar, label: 'Attendance', href: '/dashboard/parent/attendance' },
    { icon: BarChart2, label: 'Reports', href: '/dashboard/parent/reports' },
    { icon: MessageSquare, label: 'Messages', href: '/dashboard/parent/messages' },
  ],
  teacher: [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard/teacher' },
    { icon: BookOpen, label: 'My Courses', href: '/dashboard/teacher/courses' },
    { icon: Users, label: 'Students', href: '/dashboard/teacher/students' },
    { icon: ClipboardCheck, label: 'Assignments', href: '/dashboard/teacher/assignments' },
    { icon: BarChart2, label: 'Analytics', href: '/dashboard/teacher/analytics' },
  ],
  institute: [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard/institute' },
    { icon: Users, label: 'Students', href: '/dashboard/institute/students' },
    { icon: GraduationCap, label: 'Teachers', href: '/dashboard/institute/faculty' },
    { icon: UserCheck, label: 'Attendance', href: '/dashboard/institute/attendance' },
    { icon: DollarSign, label: 'Fee Management', href: '/dashboard/institute/fees' },
    { icon: Calendar, label: 'Time Table', href: '/dashboard/institute/timetable' },
    { icon: BarChart2, label: 'Reports', href: '/dashboard/institute/reports' },
    { icon: MessageSquare, label: 'Parents Comments', href: '/dashboard/institute/comments' },
  ],
  admin: [
    { icon: LayoutDashboard, label: 'Overview', href: '/dashboard/admin' },
    { icon: Users, label: 'Users', href: '/dashboard/admin/users' },
    { icon: BookOpen, label: 'Courses', href: '/dashboard/admin/courses' },
    { icon: Building2, label: 'Institutions', href: '/dashboard/admin/institutions' },
    { icon: BarChart2, label: 'Analytics', href: '/dashboard/admin/analytics' },
    { icon: ShieldCheck, label: 'Moderation', href: '/dashboard/admin/moderation' },
  ],
};

interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

export default function DashboardLayout({ children, title }: DashboardLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const NOTIFICATIONS_STORAGE_KEY = 'edneed_notifications_list';
  const UNREAD_NOTIFICATIONS_STORAGE_KEY = 'edneed_unread_notifications_flag';

  const [notifications, setNotifications] = useState<any[]>(() => {
    const stored = localStorage.getItem(NOTIFICATIONS_STORAGE_KEY);
    if (stored) {
      try {
        return JSON.parse(stored);
      } catch {
        // Fallback
      }
    }
    return [
      { id: 1, title: 'New Faculty Joined', desc: 'Dr. Rajesh Kumar joined the Physics department.', time: '10 mins ago' },
      { id: 2, title: 'Attendance Alert', desc: 'Class 12 Physics attendance report is ready.', time: '2 hours ago' },
      { id: 3, title: 'System Update', desc: 'EdNeed platform updated to version 1.2.0.', time: '1 day ago' },
    ];
  });

  const [unreadNotifications, setUnreadNotifications] = useState<boolean>(() => {
    const stored = localStorage.getItem(UNREAD_NOTIFICATIONS_STORAGE_KEY);
    return stored ? stored === 'true' : true;
  });

  useEffect(() => {
    localStorage.setItem(NOTIFICATIONS_STORAGE_KEY, JSON.stringify(notifications));
  }, [notifications]);

  useEffect(() => {
    localStorage.setItem(UNREAD_NOTIFICATIONS_STORAGE_KEY, String(unreadNotifications));
  }, [unreadNotifications]);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const handleClearAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    setNotifications([]);
    setUnreadNotifications(false);
  };

  const handleClearItem = (id: number, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    if (updated.length === 0) {
      setUnreadNotifications(false);
    }
  };

  const navItems = user ? (navByRole[user.role] || []) : [];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="p-4 border-b border-sidebar-border">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
            <GraduationCap className="w-5 h-5 text-white" />
          </div>
          {sidebarOpen && (
            <span className="font-heading font-bold text-lg gradient-text">EdNeed</span>
          )}
        </Link>
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {navItems.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setMobileSidebarOpen(false)}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${
                isActive
                  ? 'bg-primary text-primary-foreground shadow-glow/20'
                  : 'text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground'
              }`}
            >
              <item.icon className={`w-4 h-4 flex-shrink-0 ${isActive ? '' : 'text-muted-foreground group-hover:text-foreground'}`} />
              {sidebarOpen && (
                <span className="text-sm font-medium truncate">{item.label}</span>
              )}
              {item.badge && sidebarOpen && (
                <Badge className="ml-auto bg-primary/20 text-primary border-0 text-xs">{item.badge}</Badge>
              )}
            </Link>
          );
        })}
      </nav>

      {/* User */}
      {user && (
        <div className="p-3 border-t border-sidebar-border">
          <div className={`flex items-center gap-3 px-2 py-2 rounded-lg hover:bg-sidebar-accent transition-colors ${sidebarOpen ? '' : 'justify-center'}`}>
            {user.avatar ? (
              <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
            ) : (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-bold flex-shrink-0">
                {getInitials(user.name)}
              </div>
            )}
            {sidebarOpen && (
              <div className="flex-1 min-w-0">
                <p className="text-xs font-semibold truncate">{user.name}</p>
                <p className="text-[10px] text-muted-foreground capitalize">{ROLE_LABELS[user.role]}</p>
              </div>
            )}
            {sidebarOpen && (
              <button onClick={handleLogout} className="text-muted-foreground hover:text-destructive transition-colors" aria-label="Sign out">
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-background overflow-hidden">
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 flex-shrink-0 ${
          sidebarOpen ? 'w-56' : 'w-16'
        }`}
      >
        <SidebarContent />
      </aside>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {mobileSidebarOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 z-40 lg:hidden"
              onClick={() => setMobileSidebarOpen(false)}
            />
            <motion.aside
              initial={{ x: -256 }}
              animate={{ x: 0 }}
              exit={{ x: -256 }}
              transition={{ type: 'tween', duration: 0.25 }}
              className="fixed left-0 top-0 bottom-0 w-64 bg-sidebar border-r border-sidebar-border z-50 lg:hidden"
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* Main Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <header className="h-14 border-b border-border bg-background/95 backdrop-blur-sm flex items-center justify-between px-4 flex-shrink-0">
          <div className="flex items-center gap-3">
            <button
              onClick={() => {
                if (window.innerWidth < 1024) {
                  setMobileSidebarOpen(!mobileSidebarOpen);
                } else {
                  setSidebarOpen(!sidebarOpen);
                }
              }}
              className="p-1.5 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle sidebar"
            >
              <PanelLeft className="w-4 h-4" />
            </button>
            {title && (
              <h1 className="font-semibold text-base hidden sm:block">{title}</h1>
            )}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative hidden md:flex items-center">
              <Search className="w-4 h-4 absolute left-3 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search..."
                className="pl-9 pr-4 py-1.5 text-sm bg-muted rounded-lg border-0 outline-none focus:ring-1 focus:ring-primary w-48 transition-all"
              />
            </div>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button 
                  className="relative p-2 rounded-lg hover:bg-muted transition-colors" 
                  aria-label="Notifications"
                >
                  <Bell className="w-4 h-4" />
                  {unreadNotifications && notifications.length > 0 && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 p-0 bg-popover/95 backdrop-blur-md border border-border shadow-2xl rounded-xl z-50 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-muted/20">
                  <span className="font-heading font-bold text-xs text-foreground flex items-center gap-1.5">
                    <Bell className="w-3.5 h-3.5 text-primary" /> Notifications
                  </span>
                  {notifications.length > 0 && unreadNotifications && (
                    <span className="text-[10px] bg-primary/10 text-primary px-2 py-0.5 rounded-full font-medium">
                      New
                    </span>
                  )}
                </div>
                <div className="max-h-60 overflow-y-auto divide-y divide-border/50">
                  {notifications.length > 0 ? (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        className="group flex items-start gap-2.5 px-4 py-3 hover:bg-muted/50 transition-colors relative"
                      >
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-baseline gap-1">
                            <span className="font-semibold text-xs text-foreground truncate">{notif.title}</span>
                            <span className="text-[9px] text-muted-foreground flex-shrink-0">{notif.time}</span>
                          </div>
                          <p className="text-[10px] text-muted-foreground mt-0.5 leading-normal pr-5">
                            {notif.desc}
                          </p>
                        </div>
                        <button
                          onClick={(e) => handleClearItem(notif.id, e)}
                          className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 text-muted-foreground hover:text-foreground transition-opacity p-0.5 rounded hover:bg-muted"
                          title="Dismiss"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </div>
                    ))
                  ) : (
                    <div className="flex flex-col items-center justify-center py-8 px-4 text-center">
                      <div className="w-8.5 h-8.5 rounded-full bg-muted flex items-center justify-center mb-2 text-muted-foreground">
                        <Bell className="w-4 h-4 opacity-50" />
                      </div>
                      <p className="text-xs font-medium text-foreground">All caught up!</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">You have no new notifications.</p>
                    </div>
                  )}
                </div>
                {notifications.length > 0 && (
                  <div className="p-2 bg-muted/10 border-t border-border flex justify-center gap-2">
                    {unreadNotifications && (
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setUnreadNotifications(false);
                        }}
                        className="flex-1 text-center py-1.5 text-xs text-primary hover:bg-primary/5 rounded-lg font-semibold border border-primary/20 transition-all"
                      >
                        Mark all as read
                      </button>
                    )}
                    <button
                      onClick={handleClearAll}
                      className="flex-1 text-center py-1.5 text-xs text-destructive hover:bg-destructive/5 rounded-lg font-semibold border border-destructive/20 transition-all"
                    >
                      Clear All
                    </button>
                  </div>
                )}
              </DropdownMenuContent>
            </DropdownMenu>

            <ThemeToggle />

            {user && (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted transition-colors">
                    {user.avatar ? (
                      <img src={user.avatar} alt={user.name} className="w-7 h-7 rounded-full object-cover" />
                    ) : (
                      <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                        {getInitials(user.name)}
                      </div>
                    )}
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-44">
                  <DropdownMenuItem onClick={() => navigate('/')}>
                    <GraduationCap className="w-4 h-4 mr-2" />
                    Home
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/settings')}>
                    <User className="w-4 h-4 mr-2" />
                    Profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => navigate('/settings')}>
                    <Settings className="w-4 h-4 mr-2" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleLogout} className="text-destructive">
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            )}
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          {children}
        </main>
      </div>
    </div>
  );
}
