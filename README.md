# EdNeed – Frontend MVP README

## Project Overview

**Project Name:** EdNeed  
**Tagline:** AI-powered education ecosystem for personalized learning & career guidance

**Description**  
EdNeed is an AI-powered education platform that helps students learn, practice, get career guidance, connect with tutors, access courses, track academic performance, and achieve educational goals through personalized learning experiences. It connects students, parents, teachers, schools, colleges, coaching institutes, tutors, and educational service providers in a unified learning, assessment, career guidance, and academic management platform.

**Vision**  
To create a comprehensive, intelligent education ecosystem that democratizes quality learning, empowers educators, and guides every learner toward their academic and career aspirations.

**Mission**  
Provide AI‑driven personalized learning, seamless teacher‑student connections, robust assessment tools, and actionable analytics to transform education into an engaging, data‑informed journey.

**Problem Statement**  
Education is fragmented across multiple platforms – one for courses, another for tutoring, another for tests, and yet another for career guidance. Students, parents, teachers, and institutions lack a single, integrated platform that combines learning content, live instruction, assessment, administration, and career planning.

**Solution Overview**  
EdNeed delivers a modern, mobile‑first education ecosystem featuring:
- AI Learning Management System with personalized learning paths.
- Online courses marketplace (K‑12, competitive exams, skill development).
- AI Study Assistant for doubt solving and exam preparation.
- Tutor & teacher marketplace with session scheduling.
- Assessment system with mock tests and performance analytics.
- School/institute management (attendance, timetable, fees, results).
- Career guidance hub with aptitude tests, roadmaps, and counseling.
- Student community for collaboration.
- Scholarship & opportunity hub.
- Academic intelligence dashboard for all roles.

---

## Target Audience

### Primary Users
- **Students** (school, college, competitive exam aspirants) – learn, practice, take tests, get career advice.
- **Parents** – monitor child’s progress, communicate with teachers.
- **Teachers / Tutors** – publish courses, conduct live/recorded sessions, earn revenue.
- **Schools / Coaching Institutes** – manage students, classes, attendance, fees, results.

### Secondary Users
- **Career Counselors** – assess students, provide guidance, track outcomes.
- **Recruiters / Internship Providers** – post opportunities, review candidates.
- **Educational Administrators** – manage platform content and users.

### User Personas

| Persona | Age/Role | Goal | Pain Point |
|---------|----------|------|-------------|
| **Aditya (Student)** | 16, grade 10 | Prepare for JEE and school exams. | Juggling multiple apps for courses, tests, doubt solving. |
| **Mrs. Sharma (Parent)** | 42 | Track son’s test scores and attendance. | No single view of academic performance. |
| **Mr. Verma (Teacher)** | 35 | Teach mathematics online and earn. | Hard to find students and manage sessions. |
| **Delhi Public School (Institute)** | – | Manage 2000 students’ attendance, fees, results. | Legacy software, no parent communication portal. |
| **Dr. Mehta (Career Counselor)** | 50 | Guide students on college admissions. | Lacks tools to assess and track student progress. |

---

## MVP Scope

### Included Features
1. User authentication & academic profiles (OTP, email, social login, role‑based: student, parent, teacher, institute, counselor, recruiter, admin).
2. AI Learning Management System (course enrollment, learning paths, video lectures, interactive modules, assignments, quizzes, progress tracking).
3. Online Courses Marketplace (school curriculum, competitive exam prep, skill development, professional certifications, language learning, recorded & live classes).
4. AI Study Assistant (doubt solving, homework assistance, concept explanation, study planning, exam preparation guidance, personalized tips).
5. Tutor & Teacher Marketplace (tutor discovery, subject experts, one‑on‑one sessions, group classes, teacher reviews, session scheduling).
6. Assessment & Examination System (online exams, mock tests, adaptive assessments, question banks, instant results, performance analytics).
7. School & Institute Management (student management, attendance tracking, timetable management, fee management, result management, parent communication).
8. Career Guidance & Counseling (career assessments, aptitude tests, career roadmaps, college guidance, study abroad support, professional counseling).
9. Student Community & Collaboration (study groups, discussion forums, project collaboration, learning challenges, knowledge sharing, academic communities).
10. Scholarship & Opportunity Hub (scholarship listings, internship opportunities, competitions, olympiads, grants & fellowships, application tracking).
11. Analytics & Academic Intelligence Dashboard (learning progress reports, subject performance analytics, attendance analytics, exam performance tracking, skill gap analysis, goal achievement tracking).
12. Admin & Institution Governance (user management, course management, tutor verification, institution management, revenue analytics, content moderation).

### Excluded Features (Out of MVP)
- AI Learning Coach, AI Exam Predictor, AI Study Planner, AI Career Advisor (future scope).
- AR/VR learning experiences, virtual science labs, coding sandbox, interactive simulations.
- University management suite, corporate learning platform, digital library network, global student community.

### Future Enhancements
- AI‑powered personalized learning coach and exam predictor.
- AR/VR immersive labs and coding sandbox.
- University management suite for higher education.
- Global student community network.

---

## User Roles & Permissions

| Role | Description | Accessible Pages | Available Actions | Restrictions |
|------|-------------|------------------|-------------------|---------------|
| **Student** | Learner enrolled in courses/tests | All public + Dashboard, LMS, Marketplace, Study Assistant, Tutor Marketplace, Assessments, Community, Career Guidance, Scholarships, Analytics | Register, set academic profile, enroll/purchase courses, attend live/recorded classes, take tests, ask AI doubts, join study groups, apply for scholarships, track own progress | Cannot publish courses, manage institutions, or access admin panels |
| **Parent** | Monitors student(s) | Dashboard (linked student view), Performance Reports, Attendance, Teacher Communication | Link student account(s), view progress/attendance/results, communicate with teachers, receive alerts | Cannot enroll in courses, take tests, or edit student profiles |
| **Teacher / Tutor** | Creates and delivers educational content | Dashboard, Course Management, Live Classes, Tutor Marketplace profile, Assessments (create), Earnings | Publish courses (recorded/live), conduct sessions, evaluate assignments/quizzes, manage student feedback, withdraw earnings | Cannot access institution management or platform analytics |
| **School / Coaching Institute** | Manages institutional operations | Institute Dashboard, Student Management, Attendance, Timetable, Fees, Results, Parent Communication | Register institution, add students/staff, manage classes, record attendance, publish results, send parent notifications | Cannot create public marketplace courses (can create for own students only) |
| **Career Counselor** | Provides career guidance | Career Guidance tools, Student assessment results (with consent), Opportunity hub | Conduct career assessments, view student profiles (opt‑in), recommend roadmaps, track counseling sessions | Cannot modify courses or access financial data |
| **Recruiter / Internship Provider** | Posts opportunities | Opportunity posting interface, candidate shortlist | Publish internships/jobs, review applications, message students | Cannot access learning content or student personal data beyond applications |
| **Admin** | Platform governance | Admin Dashboard (User Management, Course Moderation, Tutor Verification, Institution Management, Revenue Analytics, Content Moderation) | Full CRUD on users, courses, tutors, institutions; approve/reject content; view platform revenue metrics | No restrictions (superuser) |

---

## Feature Breakdown

### Authentication & Academic Profiles
- **Purpose:** Secure onboarding with role‑specific profiles.
- **Features:** Mobile OTP, email/password, social login (Google, Apple); role selection (student, parent, teacher, institute, counselor, recruiter, admin); profile fields tailored to role (class, subjects for student; linked children for parent; subjects/qualifications for teacher; institution details for institute).
- **User Actions:** Register, login, logout, edit profile, link accounts (parent‑student).
- **Expected Behaviour:** After login, dashboard adapts to role. Parent can add student using unique code.

### AI Learning Management System (LMS)
- **Purpose:** Smart course delivery and progress tracking.
- **Features:** Course enrollment, personalized learning paths, video lectures (YouTube/Vimeo embed), interactive modules (drag‑drop, MCQ), assignments, quizzes, progress tracking (percentage, time spent).
- **User Actions:** Enroll, watch lectures, submit assignments, take quizzes, view progress.
- **Expected Behaviour:** System recommends next lesson based on completion. Quizzes auto‑graded.

### Online Courses Marketplace
- **Purpose:** Discover and purchase educational courses.
- **Features:** School curriculum (grades 1‑12), competitive exam prep (JEE, NEET, UPSC, banking), skill development (coding, design, business), professional certifications, language learning, recorded & live classes. Filter by category, price, rating.
- **User Actions:** Browse, filter, purchase (mock payment), access purchased content.
- **Expected Behaviour:** Purchased courses appear in “My Learning”. Live classes appear in calendar.

### AI Study Assistant
- **Purpose:** 24/7 academic doubt resolution and study support.
- **Features:** Text/voice Q&A, homework help, concept explanation (step‑by‑step), study planner (daily schedule generator), exam preparation tips, personalized learning tips based on weak areas.
- **User Actions:** Ask question, upload image of problem, request schedule.
- **Expected Behaviour:** Assistant responds with explanation, links to relevant course content, or suggests tutor session.

### Tutor & Teacher Marketplace
- **Purpose:** Connect students with educators for personalized instruction.
- **Features:** Tutor discovery (search by subject, rating, price), teacher profiles (qualifications, reviews), one‑on‑one session booking, group class booking, session scheduling (calendar), video call integration (Zoom/WebRTC), reviews & ratings.
- **User Actions:** Search tutors, book session, join call, rate after session.
- **Expected Behaviour:** Session reminder notifications. Teacher availability shown in calendar.

### Assessment & Examination System
- **Purpose:** Online testing and performance evaluation.
- **Features:** Online exams (single/multiple attempt), mock tests (pattern matching), adaptive assessments (difficulty adjusts), question banks (subject/topic wise), instant results (score, percentile, time taken), performance analytics (accuracy, speed, topic strength).
- **User Actions:** Attempt test, review answers, see detailed report.
- **Expected Behaviour:** Results stored in student profile; analytics dashboard updates.

### School & Institute Management
- **Purpose:** Administrative tools for educational institutions.
- **Features:** Student management (add, batch, promote), attendance tracking (daily mark, reports), timetable management (periods, teachers, rooms), fee management (fee structure, dues, receipts), result management (exam schedules, grade entry, report cards), parent communication (announcements, alerts, messaging).
- **User Actions:** Add students, mark attendance, publish timetable, generate fee receipts, upload results, send messages.
- **Expected Behaviour:** Parents receive real‑time notifications for attendance, fees, results.

### Career Guidance & Counseling
- **Purpose:** Career planning and future readiness.
- **Features:** Career assessments (interest, personality, aptitude), aptitude tests (numerical, verbal, logical), career roadmaps (streams, courses, colleges, jobs), college guidance (admission criteria, cutoffs), study abroad support (country selection, exam prep), professional counseling (chat with counselor).
- **User Actions:** Take assessments, view recommended careers, book counselor session.
- **Expected Behaviour:** Assessment results stored; career roadmap updates based on academic performance.

### Student Community & Collaboration
- **Purpose:** Peer learning and networking.
- **Features:** Study groups (subject/topic based), discussion forums (Q&A, posts), project collaboration (group assignments), learning challenges (leaderboard, badges), knowledge sharing (notes, flashcards), academic communities (school/college groups).
- **User Actions:** Join group, create post, comment, upvote, share resources.
- **Expected Behaviour:** Moderated by teachers/admins. Notifications for replies.

### Scholarship & Opportunity Hub
- **Purpose:** Discover educational opportunities.
- **Features:** Scholarship listings (merit, need‑based, external), internship opportunities (paid/unpaid), competitions (hackathons, olympiads), grants & fellowships, application tracking (status, deadlines).
- **User Actions:** Browse opportunities, filter by eligibility, apply (external link or internal form), track applications.
- **Expected Behaviour:** Application deadline reminders. Matching opportunities based on student profile.

### Analytics & Academic Intelligence Dashboard
- **Purpose:** Holistic performance tracking.
- **Features:** Learning progress reports (courses completed, time), subject performance analytics (topic strength/weakness), attendance analytics (percentage, trends), exam performance tracking (scores over time), skill gap analysis (recommended courses), goal achievement tracking (user‑set goals).
- **User Actions:** View charts, set goals, export reports.
- **Expected Behaviour:** Data aggregated from LMS, assessments, attendance, and marketplace.

### Admin & Institution Governance
- **Purpose:** Platform management.
- **Features:** User management (view, edit, disable, assign roles), course management (approve/reject teacher courses, feature), tutor verification (document upload, approval), institution management (verify institute accounts), revenue analytics (total sales, teacher payouts, platform fee), content moderation (reported posts, reviews).
- **User Actions:** Admin only. Access via `/admin` dashboard.
- **Expected Behaviour:** Changes logged and reflected immediately.

---

## Complete Page Inventory

| Page | Route | Purpose | User Role |
|------|-------|---------|------------|
| Landing / Home | `/` | Marketing, features, CTA | Public |
| Login | `/login` | Email, OTP, social | Public |
| Register | `/register` | Account creation with role selection | Public |
| Onboarding | `/onboarding` | Academic profile setup (class, subjects, interests) | New authenticated user |
| Dashboard | `/dashboard` | Role‑based overview (progress, recommendations) | All authenticated |
| LMS – My Learning | `/learning` | Enrolled/purchased courses, progress | Student |
| Course Player | `/learning/course/:id` | Video lectures, modules, quizzes | Student |
| Course Marketplace | `/courses` | Browse/purchase courses | All except parent |
| Course Detail | `/courses/:id` | Syllabus, instructor, price, enroll | All except parent |
| AI Study Assistant | `/assistant` | Chat interface for doubts, planning | Student, Teacher |
| Tutor Marketplace | `/tutors` | Search tutors, view profiles | Student, Parent |
| Tutor Profile | `/tutors/:id` | Bio, qualifications, reviews, booking | Student, Parent |
| Booking / Session | `/booking/:tutorId` | Schedule session, payment | Student, Parent |
| Assessments | `/assessments` | Mock tests, online exams, results | Student |
| Test Attempt | `/assessments/test/:id` | Take test (MCQ, subjective) | Student |
| Test Result | `/assessments/result/:attemptId` | Score, answers, analytics | Student |
| Institute Management | `/institute` | Dashboard for schools (attendance, fees, etc.) | Institute Admin |
| Career Guidance | `/career` | Assessments, roadmaps, counselor booking | Student |
| Community | `/community` | Study groups, forums, challenges | All authenticated |
| Scholarships | `/opportunities` | Listings for scholarships, internships | Student |
| Analytics | `/analytics` | Academic performance dashboards | Student, Parent, Teacher, Institute |
| Settings | `/settings` | Profile, password, notifications, linked accounts | All authenticated |
| Admin Dashboard | `/admin` | Overview, user/course moderation | Admin |
| Admin – Users | `/admin/users` | Manage all users | Admin |
| Admin – Courses | `/admin/courses` | Approve/reject courses | Admin |
| Admin – Tutors | `/admin/tutors` | Verify tutor documents | Admin |
| Admin – Institutions | `/admin/institutions` | Verify institute accounts | Admin |
| Admin – Revenue | `/admin/revenue` | Sales and payout analytics | Admin |

---

## Navigation Structure

### Public Navigation (unauthenticated)
- Home
- Courses (public catalog)
- For Tutors (become a tutor)
- For Institutes
- Login / Register

### Dashboard Navigation (authenticated – role‑dependent)

**Student / Parent:**
- Dashboard
- My Learning
- Course Marketplace
- AI Assistant
- Tutors
- Assessments
- Career
- Community
- Scholarships
- Analytics
- Settings

**Teacher / Tutor:**
- Dashboard (earnings, upcoming sessions)
- My Courses (manage)
- Live Classes
- Student Feedback
- Payouts
- Settings

**Institute Admin:**
- Dashboard (overview)
- Student Management
- Attendance
- Timetable
- Fees
- Results
- Parent Communication
- Settings

**Career Counselor:**
- Dashboard
- Student Assessments (with consent)
- Career Roadmaps
- Counseling Sessions
- Settings

**Recruiter:**
- Post Opportunity
- View Applications
- Messages
- Settings

**Admin:** (additional admin routes as above)

### Mobile Navigation (bottom tab bar)
- Home (Dashboard)
- Learning
- AI Assistant
- Community
- Profile (Settings, Analytics, etc.)

### Footer Navigation (desktop)
- About EdNeed
- Privacy Policy
- Terms of Service
- Contact Us
- Help Center

---

## User Journeys (Mermaid)

```mermaid
graph TD
  A[Student visits /] -->|Registers| B[Onboarding: class, subjects]
  B --> C[Dashboard]
  C -->|Browses courses| D[Marketplace]
  D -->|Enrolls in "JEE Prep"| E[Course Player]
  E -->|Completes lecture| F[Progress updated]
  F -->|Takes quiz| G[Assessment result]
  G -->|Low score on Physics| H[AI Assistant recommends tutor]
  H -->|Books tutor| I[Live session]
  I -->|Satisfied| J[Reviews tutor]
```

```mermaid
graph TD
  A[Teacher registers] --> B[Profile setup: subjects, qualifications]
  B --> C[Dashboard: Create Course]
  C -->|Uploads video, quiz| D[Submit for admin approval]
  D -->|Approved| E[Course published in marketplace]
  E -->|Student enrolls| F[Teacher earns revenue]
  F -->|Conducts live session| G[Student rating]
```

```mermaid
graph TD
  A[Parent logs in] --> B[Links student using code]
  B --> C[Dashboard shows child's progress]
  C -->|Sees low attendance| D[Sends message to teacher]
  C -->|Views exam results| E[Compares with class average]
  E -->|Books counselor session| F[Career guidance for child]
```

---

## UI/UX Requirements

### Design Style
Modern education platform, clean, friendly, gamified elements (badges, progress bars), mobile‑first. Use subtle shadows, rounded corners, and illustrations of students/teachers.

### Color Palette
| Role | Color | Hex |
|------|-------|-----|
| Primary (Education Blue) | Buttons, links, active states | `#2563EB` |
| Secondary (Purple) | Accents, career guidance, badges | `#7C3AED` |
| Background (White) | Main background | `#FFFFFF` |
| Accent (Emerald Green) | Success, completed, positive trends | `#10B981` |
| Text Dark | Body text | `#1F2937` |
| Text Light | On dark backgrounds | `#F9FAFB` |
| Warning | Alerts, incomplete | `#F59E0B` |
| Error | Validation, failures | `#EF4444` |

### Typography
- **Headings:** Inter / Plus Jakarta Sans (sans‑serif, bold)
- **Body:** Inter (regular, 16px)
- **Code/Monospace:** For code snippets – Fira Code
- Scale: 12px, 14px, 16px, 18px, 24px, 32px, 48px

### Layout System
- 12‑column grid (desktop), 4‑column (mobile)
- Consistent spacing: 4px, 8px, 16px, 24px, 32px, 48px
- Container max-width 1280px, centered

### Responsive Design
- **Mobile (<640px):** Single column, bottom navigation, touch targets ≥44px.
- **Tablet (640px–1024px):** Two columns, sidebar collapsible.
- **Desktop (>1024px):** Three columns or sidebar + main content.
- **Large (>1440px):** Centered with max‑width.

### Accessibility Requirements
- WCAG 2.1 AA.
- Keyboard navigable.
- Screen reader: ARIA labels, alt text.
- Color contrast ≥4.5:1.
- Focus states visible.
- Accessible forms with labels and error announcements.

### Dark Mode Requirements
- Toggle in settings.
- Dark palette: background `#121212`, surface `#1E1E1E`, primary blue `#3B82F6`.
- Preserve contrast.

### Mobile Experience
- Responsive images, lazy loading.
- Camera access for doubt solving (upload problem photo).
- Touch gestures: swipe carousels, pull‑to‑refresh.
- Offline support for downloaded video lectures (assumption).

---

## Component Inventory

| Component | Purpose | States | Variants | Usage |
|-----------|---------|--------|----------|-------|
| **Navbar** | Top navigation with logo, search, user menu | Default, scrolled | – | Every page |
| **Sidebar** | Dashboard navigation (desktop) | Expanded, collapsed | Role‑specific | Dashboard layout |
| **Footer** | Legal and contact links | – | – | Public and dashboard |
| **Hero Section** | Marketing / page intro | – | With CTA, without | Landing, course detail |
| **Course Card** | Display course info | Default, hover, enrolled, locked | Horizontal, vertical | Marketplace, my learning |
| **Tutor Card** | Tutor search result | Default, hover, available | – | Tutor marketplace |
| **Progress Tracker** | Course / test progress | Linear, circular, step | – | LMS, assessments |
| **Form Input** | Text, email, password, select, file | Default, focus, error, disabled | With label, icon | All forms |
| **Button** | Primary action | Default, hover, active, loading, disabled | Primary (blue), secondary (outline), danger (red) | Everywhere |
| **Table** | Data display (attendance, fees, results) | Default, sortable, striped | – | Institute, admin |
| **Modal** | Confirmations, forms | Open, closed | Small, medium, large | Delete, payment confirmation |
| **Drawer** | Mobile menu, filters | Open, closed | Left, right | Mobile navigation |
| **Tabs** | Segment content | Active, inactive | Underline, pill | Course syllabus, analytics |
| **Accordion** | Collapsible sections | Expanded, collapsed | – | FAQ, lecture details |
| **Toast Notification** | Non‑modal feedback | Success, error, warning, info | Top‑right, bottom‑center | After async actions |
| **Badge** | Status labels | Default, success, warning, error, info | – | Test scores, verification |
| **Chart** | Analytics data | Bar, line, doughnut, radar | – | Analytics dashboard |
| **Chat Bubble** | AI Assistant / Doubt solving | User, assistant, typing | – | Assistant page |
| **Video Player** | Lecture playback | Playing, paused, buffering | With transcript, without | Course player |
| **Calendar** | Session scheduling | Day, week, month | – | Tutor booking, timetable |
| **Rating** | Reviews | Interactive, read‑only | Stars (1-5) | Tutor profile, course reviews |

---

## Functional Requirements (FR)

| ID | Description | User Role | Expected Behaviour |
|----|-------------|-----------|---------------------|
| FR-001 | User can register with mobile OTP, email/password, or social login. | Public | After registration, redirect to role‑based onboarding. |
| FR-002 | Student onboarding collects grade/class, subjects, and learning goals. | Student | Data used for personalized course recommendations. |
| FR-003 | Parent can link one or more student accounts using a unique code or email. | Parent | Linked students appear in parent dashboard. |
| FR-004 | Student can enroll in free courses or purchase paid courses (mock payment). | Student | Enrolled courses appear in “My Learning”. |
| FR-005 | Course player tracks video watch time and marks lecture complete after 90% watched. | Student | Progress updates automatically. |
| FR-006 | AI Study Assistant answers text questions within 2 seconds; uses pre‑trained model for common K‑12 topics. | Student, Teacher | If unknown, offers to connect to a tutor. |
| FR-007 | Student can search tutors by subject, price range, and rating. | Student, Parent | Results sorted by relevance; profile includes verified badge. |
| FR-008 | Booking a session requires selecting date/time, paying (mock), and generates calendar invite. | Student, Parent | Teacher receives notification; session appears in both calendars. |
| FR-009 | Assessment system supports MCQ, true/false, and subjective (manual grading for MVP). | Student | Instant results for auto‑graded; teacher grading for subjective within 48 hours. |
| FR-010 | Institute admin can mark attendance with a single click (present/absent) for a class. | Institute Admin | Attendance percentage calculated and visible to parents. |
| FR-011 | Fee management allows creating fee structures (annual, term) and recording payments. | Institute Admin | Parent receives due date reminders and payment receipts. |
| FR-012 | Career assessment (interest, aptitude) generates a report with top 3 career matches. | Student | Report saved to profile; counselor can view if student consents. |
| FR-013 | Community posts can be reported; teacher or admin can delete/ban. | All authenticated | Reported post hidden immediately; notification sent to moderator. |
| FR-014 | Scholarship hub shows opportunities with filters (category, deadline, eligibility). | Student | Application tracking: “Applied”, “Shortlisted”, “Rejected”. |
| FR-015 | Analytics dashboard displays learning progress (line chart), subject performance (radar chart), exam scores (bar chart). | Student, Parent | Data updates after each course completion or test. |
| FR-016 | Admin can verify tutor by approving uploaded ID and qualification documents. | Admin | Verified tutors get “Verified” badge on profile. |
| FR-017 | Revenue analytics for admin shows total sales, platform fee, pending payouts. | Admin | Charts show daily/weekly/monthly trends. |

---

## Form & Validation Requirements

| Form | Fields | Validation Rules | Error State | Success State | Loading State |
|------|--------|------------------|-------------|---------------|----------------|
| Registration | Name (required), Email (valid), Mobile (10 digits), Password (min 8), Role | Email unique; password match | Red border, inline message; toast on duplicate | Redirect to onboarding | Disable submit, spinner |
| Login | Email or mobile, password | Non‑empty | “Invalid credentials” toast | Redirect to role dashboard | Spinner on button |
| Onboarding (Student) | Class (dropdown), Subjects (multiselect min 1), Goals (optional) | Class and at least one subject required | “Please select your class and subjects” | Save and go to dashboard | Skeleton loading |
| Tutor Booking | Date, time, duration, topic | Date not in past, time within teacher availability | “Selected time unavailable” | Show confirmation; send email | Spinner on “Book” |
| Test Attempt | Answers (radio/checkbox per question) | All required before submit | Highlight unanswered questions | Show score immediately | Spinner on submit |
| Fee Payment | Amount, due date (for institute), receipt upload | Amount >0 | “Invalid amount” | Receipt generated | Spinner on submit |
| Scholarship Apply | Personal statement (max 500 words), documents (PDF, max 5MB) | Document required | “File too large or invalid type” | “Application submitted” toast | Upload progress |

---

## Notification Requirements

**Rule:** No browser alerts. Use toast notifications or modal confirmations.

| Type | Style | Duration | Example |
|------|-------|----------|---------|
| Success | Green toast with check | 4 sec | “Course successfully enrolled” |
| Error | Red toast with error icon | 5 sec | “Payment failed. Please try again.” |
| Warning | Amber toast | 4 sec | “Your test attempt will expire in 5 minutes.” |
| Info | Blue toast | 3 sec | “New discussion in your study group” |
| Confirmation (destructive) | Modal with cancel/confirm (red button) | Dismiss on action | “Cancel this session? You may lose your payment.” |

---

## UI States

| State | Description | Visual Treatment |
|-------|-------------|------------------|
| Loading | Fetching courses, test questions, etc. | Skeleton screens, shimmer effects, spinner on buttons |
| Empty | No courses enrolled, no test attempts | Illustration + “Explore courses” button |
| Error | API failure, network error | Error banner with retry button; toast for minor errors |
| Success | After form submit, payment | Toast + visual update (e.g., “Enrolled” badge) |
| No Data | First‑time user, no activity | Guided tour prompt, example cards |
| First‑Time User State | After onboarding, tooltips highlight key features | Dismissible walkthrough |

---

## Responsive Design Requirements

| Breakpoint | Layout Behaviour |
|------------|------------------|
| Mobile (<640px) | Single column, bottom navigation, full‑width cards, modal sheets for forms |
| Tablet (640px–1024px) | Two columns, sidebar collapses to top bar, 2‑card grid |
| Desktop (1024px–1440px) | Three columns, persistent sidebar, max‑width 1280px |
| Large (>1440px) | Centered, extra side padding, larger hero |

**Specifics:**
- Tables (attendance, fees) → horizontally scrollable.
- Video player → full‑width on mobile, controls large enough for touch.
- Calendar → month view on desktop, list view on mobile.

---

## Accessibility Requirements

- **Keyboard Navigation:** Tab stops on all interactive elements; Enter activates; Esc closes modals.
- **Screen Reader:** Semantic HTML, ARIA landmarks, alt text for all images, aria-live for dynamic content.
- **Color Contrast:** Blue `#2563EB` on white meets 3.1:1? Actually 4.5:1 required for normal text; we will use darker blue `#1D4ED8` for text links. Primary button text white on blue passes.
- **Focus States:** Outline with `2px solid #7C3AED`, offset 2px.
- **Accessible Forms:** Each input has `<label>`, error messages linked with `aria-describedby`.
- **Skip Link:** “Skip to main content” visible on focus.
- **Reduced Motion:** Respect `prefers-reduced-motion`.

---

## Testing Checklist

### Navigation Testing
- [ ] Public routes accessible without login.
- [ ] Protected routes redirect to `/login`.
- [ ] Role‑based redirects: parent cannot see admin links.
- [ ] Breadcrumbs consistent.
- [ ] Browser back/forward works.

### Form Validation Testing
- [ ] Required fields block submission.
- [ ] Email format validation.
- [ ] Password min length and match.
- [ ] File size/type restrictions (documents upload).
- [ ] Duplicate registration prevented.

### Responsive Testing
- [ ] Mobile: bottom navigation, touch targets ≥44px.
- [ ] Tablet: two‑column, no overflow.
- [ ] Desktop: sidebar persistent.
- [ ] Orientation change preserves layout.

### Workflow Testing
- [ ] Registration → Onboarding → Dashboard loads role content.
- [ ] Enroll course → watch lecture → progress updates.
- [ ] Ask doubt → AI responds → follow‑up question.
- [ ] Book tutor → calendar event created → join session.
- [ ] Take test → instant result → analytics updated.
- [ ] Admin approves tutor → verified badge appears.

### Dark Mode Testing
- [ ] Toggle switches palette.
- [ ] Contrast sufficient.
- [ ] Preference persists.

### Error State Testing
- [ ] API failure shows friendly error.
- [ ] Offline indicator.
- [ ] Form retains input after error.

### Accessibility Testing
- [ ] Keyboard tab order logical.
- [ ] Screen reader announces toasts, errors.
- [ ] Color contrast verified.
- [ ] Focus indicators visible.

### Cross‑Browser Testing
- [ ] Chrome, Firefox, Safari (macOS/iOS), Edge.

---

## AI Development Instructions

**Rules for AI coding assistants (Copilot, Cursor, etc.):**

1. **Follow documentation exactly** – Implement only features listed in MVP Scope.
2. **No assumptions without marking** – If missing, add `// TODO: assumption` or reference “Missing Requirements & Assumptions”.
3. **Do not add features** not described (e.g., AI Learning Coach is future scope).
4. **Reuse components** from Component Inventory.
5. **Maintain design consistency** – Use blue/purple/emerald palette, Inter font.
6. **Ensure responsiveness** – All pages work on mobile, tablet, desktop.
7. **Ensure accessibility** – WCAG 2.1 AA.
8. **Use toast notifications** – Never `alert()` or `confirm()` except modals for destructive actions.
9. **Use realistic mock data** – Structure API calls for easy backend integration.
10. **Follow role permissions** – Render UI based on `user.role` from auth context.
11. **Build production‑ready frontend** – No console logs, error boundaries, lazy loading.

**Assumed tech stack:** React (Next.js or Vite), Tailwind CSS, Zustand/Redux, React Query. Structure:
```
src/
  components/
  pages/
  hooks/
  services/
  store/
  utils/
  styles/
```

---

## MVP Success Criteria

### Feature Completion Criteria
- [ ] All 12 modules (2.1–2.12) implemented with core functionality.
- [ ] Authentication works for all 7 roles.
- [ ] AI Study Assistant answers 20 predefined academic questions.
- [ ] Tutor booking flow (search → book → pay → join call) works end‑to‑end.
- [ ] Assessment system auto‑grades MCQ and stores results.
- [ ] Admin can verify tutors and approve courses.

### UX Quality Criteria
- [ ] New user completes onboarding in <3 minutes.
- [ ] Major journeys (student enroll → learn → test → tutor) error‑free.
- [ ] Toast notifications for all async actions.
- [ ] No browser alerts.

### Design Consistency Criteria
- [ ] Color palette matches (Blue, Purple, Emerald).
- [ ] Typography matches (Inter).
- [ ] Components follow consistent spacing and border radius.
- [ ] Dark mode toggle works.

### Responsiveness Criteria
- [ ] All pages tested on iPhone SE (375px), iPad (768px), Desktop (1280px).
- [ ] No horizontal scroll on mobile.
- [ ] Touch targets ≥44px.

---

## Future Roadmap

### Phase 1 (Current MVP)
Launch with core LMS, marketplace, AI assistant, tutor marketplace, assessments, institute management, career guidance, community, scholarships, analytics, admin.

### Phase 2
- **AI Learning Coach** – Adaptive learning path generation.
- **AI Exam Predictor** – Predict scores based on performance.
- **AR/VR Labs** – Virtual science experiments.
- **Coding Sandbox** – In‑browser code editor for programming courses.

### Phase 3
- **University Management Suite** – For higher education institutions.
- **Corporate Learning Platform** – For employee upskilling.
- **Digital Library Network** – Aggregated e‑books and journals.
- **Global Student Community** – Cross‑country collaboration.

### Long‑Term Vision
Become the all‑in‑one education operating system for K‑12 to career, serving millions of learners and institutions worldwide.

---

## Missing Requirements & Assumptions

| Missing Item | Assumption | Risk |
|--------------|------------|------|
| Payment gateway specifics | Mock payment with “Pay now” button, no real transaction. | Low – can replace with Stripe later |
| Video conferencing integration | Use Zoom SDK or Jitsi; MVP uses mock “Join call” button that opens dummy page. | Medium – requires third‑party integration |
| AI Study Assistant model | Predefined FAQ + rule‑based responses for common subjects (math, science). No LLM for MVP. | Low |
| Mobile OTP implementation | Simulate with console log; requires backend SMS service later. | Medium |
| Live class streaming | Recorded videos + scheduled live chat; no real‑time streaming in MVP. | Low |
| Tutor verification documents | Accept image upload, admin manually verifies; no automated validation. | Low |
| Adaptive assessments | Questions selected from difficulty tiers based on previous answers; simple rule engine. | Low |
| Skill gap analysis | Based on test performance and course completion; not AI‑driven. | Low |
| Parent‑student linking | Student generates a 6‑digit code; parent enters code. | Low |
| Career assessment algorithm | Interest inventory (Holland code) and basic aptitude scoring; static mapping to careers. | Low |
| Analytics charts | Use Chart.js or Recharts with dummy data. | Low |

### Recommendations
- **Define API contracts** before frontend development to avoid rework.
- **Prioritize accessibility** from first sprint.
- **Implement role‑based routing** using a wrapper component.
- **Use mock service workers (MSW)** for backend simulation during development.
- **Plan for internationalization** if expanding to non‑English regions.

---

*This README is the single source of truth for EdNeed Frontend MVP. For clarifications, refer to the original product documentation or raise an issue.*# EdNeed
# EdNeed
# EdNeed
# EdNeed
