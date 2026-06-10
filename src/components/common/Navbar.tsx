import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ChevronDown, Bell, Search, LogOut, Settings,
  User, BookOpen, LayoutDashboard, GraduationCap
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { useTheme } from '@/context/ThemeContext';
import { DASHBOARD_ROUTES, ROLE_LABELS } from '@/utils/constants';
import { getInitials, cn } from '@/lib/utils';
import ThemeToggle from './ThemeToggle';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Badge } from '@/components/ui/badge';

interface NavItem {
  label: string;
  href?: string;
  dropdownItems?: { label: string; href: string; description?: string }[];
}

const navItemsList: NavItem[] = [
  {
    label: 'Platform',
    dropdownItems: [
      { label: 'Features', href: '/#features', description: 'Explore EdNeed platform capabilities' },
      { label: 'For Student', href: '/register?role=student', description: 'Personalized AI-powered learning tools' },
      { label: 'For Teachers', href: '/register?role=teacher', description: 'Teach, create courses & earn revenue' },
      { label: 'For Institute', href: '/register?role=institute', description: 'ERP, student management & reports' },
    ]
  },
  { label: 'Courses', href: '/courses' },
  { label: 'Tutors', href: '/tutors' },
  { label: 'Pricing', href: '/pricing' },
  { label: 'About Us', href: '/#about' },
  {
    label: 'Resources',
    dropdownItems: [
      { label: 'Blog', href: '/blog', description: 'Read latest updates & exam preparation tips' },
      { label: 'FAQ', href: '/#faq', description: 'Frequently asked questions & answers' },
      { label: 'Career Guidance', href: '/career', description: 'AI-guided career discovery & planning' },
    ]
  }
];

function DropdownNavItem({ item }: { item: NavItem }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  return (
    <div
      className="relative"
      onMouseEnter={() => setIsOpen(true)}
      onMouseLeave={() => setIsOpen(false)}
    >
      <button
        className={cn(
          "flex items-center gap-1 px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200 text-muted-foreground hover:text-foreground hover:bg-muted/80",
          isOpen && "text-primary bg-primary/5"
        )}
      >
        <span>{item.label}</span>
        <ChevronDown className={cn("w-3.5 h-3.5 transition-transform duration-200", isOpen && "rotate-180")} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 mt-1.5 w-64 rounded-xl border border-border bg-popover/95 backdrop-blur-md p-2 shadow-card-hover z-50"
          >
            {item.dropdownItems?.map((subItem) => (
              <Link
                key={subItem.href}
                to={subItem.href}
                className="block p-2.5 rounded-lg hover:bg-muted/80 transition-colors group/item"
              >
                <p className="text-xs font-semibold text-foreground group-hover/item:text-primary transition-colors">
                  {subItem.label}
                </p>
                {subItem.description && (
                  <p className="text-[10px] text-muted-foreground mt-0.5 leading-normal">
                    {subItem.description}
                  </p>
                )}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const { user, isAuthenticated, logout } = useAuth();
  const { theme } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const toggleDropdown = (label: string) => {
    setOpenDropdown(prev => (prev === label ? null : label));
  };

  const dashboardRoute = user ? DASHBOARD_ROUTES[user.role] : '/login';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-background/95 backdrop-blur-md shadow-sm border-b border-border'
          : 'bg-transparent'
      }`}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16 lg:h-18">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-glow">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-heading font-bold text-xl gradient-text">EdNeed</span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItemsList.map((item) => (
              item.dropdownItems ? (
                <DropdownNavItem key={item.label} item={item} />
              ) : (
                <Link
                  key={item.href}
                  to={item.href || '#'}
                  className={cn(
                    "px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                    location.pathname === item.href
                      ? 'text-primary bg-primary/10'
                      : 'text-muted-foreground hover:text-foreground hover:bg-muted/80'
                  )}
                >
                  {item.label}
                </Link>
              )
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />

            {isAuthenticated && user ? (
              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate(dashboardRoute)}
                  className="hidden md:flex gap-2"
                >
                  <LayoutDashboard className="w-4 h-4" />
                  <span>Dashboard</span>
                </Button>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <button className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-muted transition-colors">
                      {user.avatar ? (
                        <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xs font-bold">
                          {getInitials(user.name)}
                        </div>
                      )}
                      <div className="hidden md:block text-left">
                        <p className="text-xs font-medium leading-none">{user.name.split(' ')[0]}</p>
                        <Badge variant="secondary" className="text-[10px] py-0 px-1 mt-0.5">
                          {ROLE_LABELS[user.role]}
                        </Badge>
                      </div>
                      <ChevronDown className="w-3 h-3 text-muted-foreground hidden md:block" />
                    </button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <DropdownMenuItem onClick={() => navigate(dashboardRoute)}>
                      <LayoutDashboard className="w-4 h-4 mr-2" />
                      Dashboard
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/settings')}>
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </DropdownMenuItem>
                    <DropdownMenuItem onClick={() => navigate('/courses')}>
                      <BookOpen className="w-4 h-4 mr-2" />
                      My Courses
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
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => navigate('/login')}>
                  Sign In
                </Button>
                <Button
                  size="sm"
                  onClick={() => navigate('/register')}
                  className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0 shadow-glow"
                >
                  Get Started
                </Button>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setIsMobileOpen(!isMobileOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden border-t border-border bg-background/95 backdrop-blur-md"
          >
            <div className="container px-4 py-4 space-y-1">
              {navItemsList.map((item) => (
                <div key={item.label} className="w-full">
                  {item.dropdownItems ? (
                    <div>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="w-full flex items-center justify-between px-4 py-2.5 rounded-lg text-sm font-medium text-muted-foreground hover:text-foreground hover:bg-muted"
                      >
                        <span>{item.label}</span>
                        <ChevronDown className={cn("w-4 h-4 transition-transform duration-200", openDropdown === item.label && "rotate-180")} />
                      </button>
                      <AnimatePresence>
                        {openDropdown === item.label && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden pl-4 pr-2 space-y-1 bg-muted/20 rounded-lg mt-1"
                          >
                            {item.dropdownItems.map((subItem) => (
                              <Link
                                key={subItem.href}
                                to={subItem.href}
                                className="block px-4 py-2 text-xs font-medium text-muted-foreground hover:text-foreground hover:bg-muted rounded-md"
                              >
                                {subItem.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={item.href || '#'}
                      className={cn(
                        "block px-4 py-2.5 rounded-lg text-sm font-medium transition-colors",
                        location.pathname === item.href
                          ? 'text-primary bg-primary/10'
                          : 'text-muted-foreground hover:text-foreground hover:bg-muted'
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              <div className="pt-3 border-t border-border space-y-2">
                {isAuthenticated && user ? (
                  <>
                    <Button
                      className="w-full justify-start gap-2"
                      variant="outline"
                      onClick={() => navigate(dashboardRoute)}
                    >
                      <LayoutDashboard className="w-4 h-4" />
                      Dashboard
                    </Button>
                    <Button
                      className="w-full justify-start gap-2 text-destructive"
                      variant="ghost"
                      onClick={handleLogout}
                    >
                      <LogOut className="w-4 h-4" />
                      Sign Out
                    </Button>
                  </>
                ) : (
                  <>
                    <Button className="w-full" variant="outline" onClick={() => navigate('/login')}>
                      Sign In
                    </Button>
                    <Button
                      className="w-full bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0"
                      onClick={() => navigate('/register')}
                    >
                      Get Started Free
                    </Button>
                  </>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
