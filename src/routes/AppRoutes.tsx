import React, { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PageLoader } from '@/components/common/Loading';
import ProtectedRoute from './ProtectedRoute';

const Home = lazy(() => import('@/pages/home/Home'));
const Login = lazy(() => import('@/pages/auth/Login'));
const Register = lazy(() => import('@/pages/auth/Register'));
const ForgotPassword = lazy(() => import('@/pages/auth/ForgotPassword'));
const Courses = lazy(() => import('@/pages/courses/Courses'));
const CourseDetails = lazy(() => import('@/pages/courses/CourseDetails'));
const AIStudyAssistant = lazy(() => import('@/pages/ai-assistant/AIStudyAssistant'));
const CareerGuidance = lazy(() => import('@/pages/career/CareerGuidance'));
const ScholarshipHub = lazy(() => import('@/pages/scholarships/ScholarshipHub'));
const Community = lazy(() => import('@/pages/community/Community'));
const Contact = lazy(() => import('@/pages/contact/Contact'));
const Tutors = lazy(() => import('@/pages/tutors/Tutors'));
const Pricing = lazy(() => import('@/pages/pricing/Pricing'));
const Blog = lazy(() => import('@/pages/blog/Blog'));
const StudentDashboard = lazy(() => import('@/pages/dashboards/student/StudentDashboard'));
const StudentCourses = lazy(() => import('@/pages/dashboards/student/Courses'));
const StudentExams = lazy(() => import('@/pages/dashboards/student/Exams'));
const StudentProgress = lazy(() => import('@/pages/dashboards/student/Progress'));
const StudentSchedule = lazy(() => import('@/pages/dashboards/student/Schedule'));
const StudentAchievements = lazy(() => import('@/pages/dashboards/student/Achievements'));
const ParentDashboard = lazy(() => import('@/pages/dashboards/parent/ParentDashboard'));
const ParentChildren = lazy(() => import('@/pages/dashboards/parent/Children'));
const ParentAttendance = lazy(() => import('@/pages/dashboards/parent/Attendance'));
const ParentReports = lazy(() => import('@/pages/dashboards/parent/Reports'));
const ParentMessages = lazy(() => import('@/pages/dashboards/parent/Messages'));
const TeacherDashboard = lazy(() => import('@/pages/dashboards/teacher/TeacherDashboard'));
const TeacherCourses = lazy(() => import('@/pages/dashboards/teacher/Courses'));
const TeacherStudents = lazy(() => import('@/pages/dashboards/teacher/Students'));
const TeacherAssignments = lazy(() => import('@/pages/dashboards/teacher/Assignments'));
const TeacherAnalytics = lazy(() => import('@/pages/dashboards/teacher/Analytics'));
const TeacherRevenue = lazy(() => import('@/pages/dashboards/teacher/Revenue'));
const InstituteDashboard = lazy(() => import('@/pages/dashboards/institute/InstituteDashboard'));
const InstituteCourses = lazy(() => import('@/pages/dashboards/institute/Courses'));
const InstituteStudents = lazy(() => import('@/pages/dashboards/institute/Students'));
const InstituteFaculty = lazy(() => import('@/pages/dashboards/institute/Faculty'));
const InstituteTimetable = lazy(() => import('@/pages/dashboards/institute/Timetable'));
const InstituteFees = lazy(() => import('@/pages/dashboards/institute/Fees'));
const InstituteReports = lazy(() => import('@/pages/dashboards/institute/Reports'));
const InstituteAttendance = lazy(() => import('@/pages/dashboards/institute/Attendance'));
const InstituteComments = lazy(() => import('@/pages/dashboards/institute/Comments'));
const AdminDashboard = lazy(() => import('@/pages/dashboards/admin/AdminDashboard'));
const AdminUsers = lazy(() => import('@/pages/dashboards/admin/Users'));
const AdminCourses = lazy(() => import('@/pages/dashboards/admin/Courses'));
const AdminInstitutions = lazy(() => import('@/pages/dashboards/admin/Institutions'));
const AdminAnalytics = lazy(() => import('@/pages/dashboards/admin/Analytics'));
const AdminModeration = lazy(() => import('@/pages/dashboards/admin/Moderation'));
const Onboarding = lazy(() => import('@/pages/onboarding/Onboarding'));
const Settings = lazy(() => import('@/pages/settings/Settings'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/courses/:id" element={<CourseDetails />} />
        <Route path="/ai-assistant" element={<AIStudyAssistant />} />
        <Route path="/career" element={<CareerGuidance />} />
        <Route path="/scholarships" element={<ScholarshipHub />} />
        <Route path="/community" element={<Community />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/tutors" element={<Tutors />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/blog" element={<Blog />} />

        {/* Profile, Settings, and Onboarding */}
        <Route path="/onboarding" element={<ProtectedRoute><Onboarding /></ProtectedRoute>} />
        <Route path="/settings" element={<ProtectedRoute><Settings /></ProtectedRoute>} />
        <Route path="/profile" element={<ProtectedRoute><Settings /></ProtectedRoute>} />

        {/* Student Routes */}
        <Route path="/dashboard/student" element={<ProtectedRoute><StudentDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/student/courses" element={<ProtectedRoute><StudentCourses /></ProtectedRoute>} />
        <Route path="/dashboard/student/assessments" element={<ProtectedRoute><StudentExams /></ProtectedRoute>} />
        <Route path="/dashboard/student/analytics" element={<ProtectedRoute><StudentProgress /></ProtectedRoute>} />
        <Route path="/dashboard/student/schedule" element={<ProtectedRoute><StudentSchedule /></ProtectedRoute>} />
        <Route path="/dashboard/student/achievements" element={<ProtectedRoute><StudentAchievements /></ProtectedRoute>} />
        <Route path="/dashboard/student/ai-assistant" element={<ProtectedRoute><AIStudyAssistant /></ProtectedRoute>} />
        <Route path="/dashboard/student/tutors" element={<ProtectedRoute><Tutors /></ProtectedRoute>} />
        <Route path="/dashboard/student/career" element={<ProtectedRoute><CareerGuidance /></ProtectedRoute>} />
        <Route path="/dashboard/student/community" element={<ProtectedRoute><Community /></ProtectedRoute>} />
        <Route path="/dashboard/student/scholarships" element={<ProtectedRoute><ScholarshipHub /></ProtectedRoute>} />

        {/* Parent Routes */}
        <Route path="/dashboard/parent" element={<ProtectedRoute><ParentDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/parent/children" element={<ProtectedRoute><ParentChildren /></ProtectedRoute>} />
        <Route path="/dashboard/parent/attendance" element={<ProtectedRoute><ParentAttendance /></ProtectedRoute>} />
        <Route path="/dashboard/parent/reports" element={<ProtectedRoute><ParentReports /></ProtectedRoute>} />
        <Route path="/dashboard/parent/messages" element={<ProtectedRoute><ParentMessages /></ProtectedRoute>} />

        {/* Teacher Routes */}
        <Route path="/dashboard/teacher" element={<ProtectedRoute><TeacherDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/teacher/courses" element={<ProtectedRoute><TeacherCourses /></ProtectedRoute>} />
        <Route path="/dashboard/teacher/students" element={<ProtectedRoute><TeacherStudents /></ProtectedRoute>} />
        <Route path="/dashboard/teacher/assignments" element={<ProtectedRoute><TeacherAssignments /></ProtectedRoute>} />
        <Route path="/dashboard/teacher/analytics" element={<ProtectedRoute><TeacherAnalytics /></ProtectedRoute>} />
        <Route path="/dashboard/teacher/revenue" element={<ProtectedRoute><TeacherRevenue /></ProtectedRoute>} />

        {/* Institute Routes */}
        <Route path="/dashboard/institute" element={<ProtectedRoute><InstituteDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/institute/courses" element={<ProtectedRoute><InstituteCourses /></ProtectedRoute>} />
        <Route path="/dashboard/institute/students" element={<ProtectedRoute><InstituteStudents /></ProtectedRoute>} />
        <Route path="/dashboard/institute/faculty" element={<ProtectedRoute><InstituteFaculty /></ProtectedRoute>} />
        <Route path="/dashboard/institute/attendance" element={<ProtectedRoute><InstituteAttendance /></ProtectedRoute>} />
        <Route path="/dashboard/institute/timetable" element={<ProtectedRoute><InstituteTimetable /></ProtectedRoute>} />
        <Route path="/dashboard/institute/fees" element={<ProtectedRoute><InstituteFees /></ProtectedRoute>} />
        <Route path="/dashboard/institute/reports" element={<ProtectedRoute><InstituteReports /></ProtectedRoute>} />
        <Route path="/dashboard/institute/comments" element={<ProtectedRoute><InstituteComments /></ProtectedRoute>} />

        {/* Admin Routes */}
        <Route path="/dashboard/admin" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/dashboard/admin/users" element={<ProtectedRoute><AdminUsers /></ProtectedRoute>} />
        <Route path="/dashboard/admin/courses" element={<ProtectedRoute><AdminCourses /></ProtectedRoute>} />
        <Route path="/dashboard/admin/institutions" element={<ProtectedRoute><AdminInstitutions /></ProtectedRoute>} />
        <Route path="/dashboard/admin/analytics" element={<ProtectedRoute><AdminAnalytics /></ProtectedRoute>} />
        <Route path="/dashboard/admin/moderation" element={<ProtectedRoute><AdminModeration /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}
