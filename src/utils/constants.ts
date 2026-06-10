export const APP_NAME = 'EdNeed';
export const APP_TAGLINE = 'AI-Powered Education Ecosystem For Modern Learning';
export const APP_URL = 'https://edneed.onspace.app';

export const ROLES = {
  STUDENT: 'student',
  PARENT: 'parent',
  TEACHER: 'teacher',
  INSTITUTE: 'institute',
  ADMIN: 'admin',
} as const;

export const ROLE_LABELS: Record<string, string> = {
  student: 'Student',
  parent: 'Parent',
  teacher: 'Teacher',
  institute: 'Institute',
  admin: 'Admin',
};

export const DASHBOARD_ROUTES: Record<string, string> = {
  student: '/dashboard/student',
  parent: '/dashboard/parent',
  teacher: '/dashboard/teacher',
  institute: '/dashboard/institute',
  admin: '/dashboard/admin',
};

export const STATS = [
  { label: 'Active Students', value: '2.4M+' },
  { label: 'Expert Educators', value: '15K+' },
  { label: 'Courses Available', value: '50K+' },
  { label: 'Partner Institutes', value: '8K+' },
];

export const FEATURES = [
  {
    icon: 'Brain',
    title: 'AI Learning Management System',
    description: 'Adaptive AI engine that personalizes learning paths based on your strengths, weaknesses, and learning pace.',
    color: 'blue',
  },
  {
    icon: 'ShoppingBag',
    title: 'Online Courses Marketplace',
    description: 'Browse 50,000+ courses from top educators across competitive exams, skills, languages, and more.',
    color: 'purple',
  },
  {
    icon: 'MessageSquare',
    title: 'AI Study Assistant',
    description: '24/7 intelligent assistant that answers doubts, explains concepts, and generates practice problems.',
    color: 'green',
  },
  {
    icon: 'Users',
    title: 'Tutor Marketplace',
    description: 'Connect with 15,000+ verified tutors for personalized 1-on-1 or group learning sessions.',
    color: 'orange',
  },
  {
    icon: 'ClipboardCheck',
    title: 'Assessment System',
    description: 'Comprehensive test engine with adaptive difficulty, detailed analytics, and performance benchmarking.',
    color: 'blue',
  },
  {
    icon: 'Building2',
    title: 'Institute Management',
    description: 'End-to-end ERP for schools and colleges — attendance, fees, timetables, and faculty management.',
    color: 'purple',
  },
  {
    icon: 'Compass',
    title: 'Career Guidance',
    description: 'AI-powered career matching, skill gap analysis, and personalized roadmaps to your dream career.',
    color: 'green',
  },
  {
    icon: 'Users2',
    title: 'Student Community',
    description: 'Collaborative learning network with study groups, peer discussions, and knowledge sharing.',
    color: 'orange',
  },
  {
    icon: 'Award',
    title: 'Scholarship Hub',
    description: 'Discover and apply for 500+ scholarships with guided application support and deadline tracking.',
    color: 'blue',
  },
  {
    icon: 'TrendingUp',
    title: 'Academic Analytics',
    description: 'Deep-dive insights into performance trends, attendance patterns, and improvement recommendations.',
    color: 'purple',
  },
];

export const WHY_CHOOSE = [
  {
    icon: 'Target',
    title: 'Personalized Learning',
    description: 'Every student gets a unique learning path tailored to their goals, pace, and performance data.',
  },
  {
    icon: 'Zap',
    title: 'AI Assistance',
    description: 'Round-the-clock AI support for doubt resolution, concept explanation, and study planning.',
  },
  {
    icon: 'BarChart2',
    title: 'Progress Tracking',
    description: 'Detailed analytics dashboards to monitor learning progress, strengths, and improvement areas.',
  },
  {
    icon: 'BadgeCheck',
    title: 'Verified Educators',
    description: 'All teachers undergo rigorous background verification and quality checks before onboarding.',
  },
  {
    icon: 'Briefcase',
    title: 'Career Guidance',
    description: 'AI-powered career counseling with aptitude analysis and industry-aligned skill roadmaps.',
  },
  {
    icon: 'Lightbulb',
    title: 'Smart Recommendations',
    description: 'Intelligent content and course recommendations based on your learning history and goals.',
  },
];

export const LEARNING_JOURNEY_STEPS = [
  { step: 1, title: 'Register', description: 'Create your free account and set up your profile' },
  { step: 2, title: 'Assessment', description: 'Take AI-powered diagnostic test to map your current level' },
  { step: 3, title: 'Enroll', description: 'Choose from 50,000+ personalized course recommendations' },
  { step: 4, title: 'Attend Classes', description: 'Live & recorded sessions with top educators' },
  { step: 5, title: 'Take Tests', description: 'Regular assessments to reinforce and evaluate learning' },
  { step: 6, title: 'Track Progress', description: 'Detailed analytics to monitor growth and celebrate wins' },
];

export const FAQ_ITEMS = [
  {
    question: 'Is EdNeed free to use?',
    answer: 'EdNeed offers a generous free tier with access to thousands of free courses, basic AI features, and community access. Premium plans start from ₹299/month with access to all features including unlimited courses, advanced AI tools, and live sessions.',
  },
  {
    question: 'How does the AI Study Assistant work?',
    answer: 'Our AI Study Assistant is powered by advanced language models trained on educational content. It can answer subject-specific doubts, explain complex concepts in simple terms, generate practice problems, and provide step-by-step solutions. It is available 24/7 across all subjects.',
  },
  {
    question: 'Can parents monitor their child\'s progress?',
    answer: 'Absolutely! The Parent Dashboard provides real-time visibility into attendance, assignment completion, test scores, course progress, and teacher communications. Parents receive weekly performance reports and instant notifications for important events.',
  },
  {
    question: 'How can teachers monetize their courses?',
    answer: 'Teachers earn up to 70% revenue share on every course sale. You can create and publish courses, conduct live sessions, offer 1-on-1 tutoring, and build subscription-based programs. Top educators on EdNeed earn ₹5-15 lakhs per month.',
  },
  {
    question: 'What types of institutes can use EdNeed?',
    answer: 'EdNeed supports schools (Classes 1-12), colleges, universities, coaching institutes, and skill development centers. Our Institute Management System handles everything from student enrollment and attendance to fee collection and academic reporting.',
  },
  {
    question: 'Are the completion certificates recognized?',
    answer: 'EdNeed certificates are industry-recognized and accepted by 500+ partner companies. For competitive exam prep courses, certificates are awarded upon achieving a qualifying score in our assessment system, providing credibility to your achievement.',
  },
  {
    question: 'How do I apply for scholarships on EdNeed?',
    answer: 'Browse the Scholarship Hub, filter by eligibility criteria, and apply directly through our platform. We guide you through each application step, help compile required documents, and track application status. We also send reminders before deadlines.',
  },
  {
    question: 'Is there a mobile app available?',
    answer: 'Yes! EdNeed is available on Android and iOS platforms with full feature parity including offline download for videos. The mobile app has a 4.8-star rating with over 2 million active users.',
  },
];
