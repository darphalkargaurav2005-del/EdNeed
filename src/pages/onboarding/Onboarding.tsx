import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, BookOpen, Check, School, User, Award, Shield } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { DASHBOARD_ROUTES } from '@/utils/constants';
import { toast } from 'sonner';

export default function Onboarding() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);

  // Student specific state
  const [studentData, setStudentData] = useState({
    grade: '',
    school: '',
    goals: '',
    subjects: [] as string[],
  });

  // Parent specific state
  const [parentData, setParentData] = useState({
    childCode: '',
    alerts: { attendance: true, grades: true, messages: true },
  });

  // Teacher specific state
  const [teacherData, setTeacherData] = useState({
    experience: '',
    bio: '',
    subjects: [] as string[],
  });

  // Institute specific state
  const [instituteData, setInstituteData] = useState({
    name: '',
    type: '',
    address: '',
    studentCount: '',
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleStudentSubjectToggle = (subject: string) => {
    setStudentData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }));
  };

  const handleTeacherSubjectToggle = (subject: string) => {
    setTeacherData((prev) => ({
      ...prev,
      subjects: prev.subjects.includes(subject)
        ? prev.subjects.filter((s) => s !== subject)
        : [...prev.subjects, subject],
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (user.role === 'student') {
      if (!studentData.grade) {
        toast.error('Please select your class/grade.');
        return;
      }
      if (!studentData.school.trim()) {
        toast.error('Please enter your school or college name.');
        return;
      }
      if (studentData.subjects.length === 0) {
        toast.error('Please select at least one subject of interest.');
        return;
      }

      updateUser({
        grade: studentData.grade,
        school: studentData.school,
        subjects: studentData.subjects,
        goals: studentData.goals,
        isVerified: true, // Mark verified/completed onboarding
      });
    } else if (user.role === 'parent') {
      if (!parentData.childCode.trim()) {
        toast.error('Please enter your child\'s unique 6-digit student code.');
        return;
      }
      if (parentData.childCode.length !== 6) {
        toast.error('Student code must be exactly 6 digits.');
        return;
      }

      updateUser({
        children: [parentData.childCode],
        alerts: parentData.alerts,
        isVerified: true,
      });
    } else if (user.role === 'teacher') {
      if (!teacherData.experience) {
        toast.error('Please enter your teaching experience.');
        return;
      }
      if (teacherData.subjects.length === 0) {
        toast.error('Please select at least one subject you teach.');
        return;
      }

      updateUser({
        experience: parseInt(teacherData.experience, 10) || 0,
        subjects: teacherData.subjects,
        bio: teacherData.bio,
        isVerified: true,
      });
    } else if (user.role === 'institute') {
      if (!instituteData.name.trim()) {
        toast.error('Please enter your institution name.');
        return;
      }
      if (!instituteData.type) {
        toast.error('Please select your institution type.');
        return;
      }
      if (!instituteData.address.trim()) {
        toast.error('Please enter your institution address.');
        return;
      }

      updateUser({
        instituteName: instituteData.name,
        type: instituteData.type as 'school' | 'college' | 'coaching',
        address: instituteData.address,
        totalStudents: parseInt(instituteData.studentCount, 10) || 0,
        isVerified: true,
      });
    }

    toast.success('Onboarding complete! Welcome to your EdNeed Dashboard.');
    navigate(DASHBOARD_ROUTES[user.role]);
  };

  const studentSubjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Social Science', 'Computer Science'];
  const teacherSubjects = ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'English', 'Computer Science', 'UPSC Prelims', 'JEE Advanced Prep'];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F19] flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md flex flex-col items-center">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center shadow-glow mb-4">
          <GraduationCap className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-center text-3xl font-heading font-bold tracking-tight text-foreground">
          Welcome to EdNeed
        </h2>
        <p className="mt-2 text-center text-sm text-muted-foreground">
          Let's customize your profile to get the best experience
        </p>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-xl">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card py-8 px-4 border border-border shadow-md rounded-2xl sm:px-10"
        >
          <div className="mb-6 flex justify-between items-center border-b border-border pb-4">
            <span className="text-xs font-semibold uppercase tracking-wider text-primary">
              Role Setup: {user.role.toUpperCase()}
            </span>
            <span className="text-xs text-muted-foreground font-medium">Step 1 of 1</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Student Onboarding Fields */}
            {user.role === 'student' && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="grade" className="text-sm font-semibold">Select Grade / Class</Label>
                  <Select onValueChange={(val) => setStudentData((p) => ({ ...p, grade: val }))}>
                    <SelectTrigger id="grade" className="w-full focus:ring-2 focus:ring-violet-600 focus:ring-offset-2">
                      <SelectValue placeholder="Choose your grade or exam prep" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Class 9">Class 9 (High School)</SelectItem>
                      <SelectItem value="Class 10">Class 10 (Secondary Board)</SelectItem>
                      <SelectItem value="Class 11">Class 11 (Higher Secondary)</SelectItem>
                      <SelectItem value="Class 12">Class 12 (Senior Secondary)</SelectItem>
                      <SelectItem value="JEE Prep">JEE Aspirant</SelectItem>
                      <SelectItem value="NEET Prep">NEET Aspirant</SelectItem>
                      <SelectItem value="UPSC Prep">UPSC Aspirant</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="school" className="text-sm font-semibold">School or College Name</Label>
                  <div className="relative">
                    <School className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground" />
                    <Input
                      id="school"
                      placeholder="e.g. Delhi Public School"
                      className="pl-10 focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                      value={studentData.school}
                      onChange={(e) => setStudentData((p) => ({ ...p, school: e.target.value }))}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Select Subjects of Interest</Label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {studentSubjects.map((sub) => {
                      const selected = studentData.subjects.includes(sub);
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => handleStudentSubjectToggle(sub)}
                          className={`p-2.5 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between ${
                            selected
                              ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <span>{sub}</span>
                          {selected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="goals" className="text-sm font-semibold">Learning Goals (Optional)</Label>
                  <Textarea
                    id="goals"
                    placeholder="Tell us what you want to achieve (e.g., crack JEE Advanced, improve calculus, speak fluent English)"
                    className="h-20 focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                    value={studentData.goals}
                    onChange={(e) => setStudentData((p) => ({ ...p, goals: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {/* Parent Onboarding Fields */}
            {user.role === 'parent' && (
              <div className="space-y-5">
                <div className="p-4 bg-blue-500/5 border border-blue-500/10 rounded-xl flex gap-3">
                  <User className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground leading-relaxed">
                    <p className="font-semibold text-foreground mb-1">How linking works:</p>
                    Your child can find their unique 6-digit student code in their dashboard or profile settings. Enter that code below to sync their performance, timetable, and attendance reports to your parent dashboard.
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="childCode" className="text-sm font-semibold">6-Digit Child Code</Label>
                  <Input
                    id="childCode"
                    placeholder="e.g. 849302"
                    maxLength={6}
                    className="focus:ring-2 focus:ring-violet-600 focus:ring-offset-2 tracking-widest text-center text-lg font-bold"
                    value={parentData.childCode}
                    onChange={(e) => setParentData((p) => ({ ...p, childCode: e.target.value.replace(/\D/g, '') }))}
                  />
                </div>

                <div className="space-y-3 pt-2">
                  <Label className="text-sm font-semibold">Communication Alerts</Label>
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="alert-attendance"
                        checked={parentData.alerts.attendance}
                        onCheckedChange={(val) =>
                          setParentData((p) => ({ ...p, alerts: { ...p.alerts, attendance: !!val } }))
                        }
                      />
                      <label htmlFor="alert-attendance" className="text-xs font-medium leading-none cursor-pointer">
                        Instant notification on absent attendance status
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="alert-grades"
                        checked={parentData.alerts.grades}
                        onCheckedChange={(val) =>
                          setParentData((p) => ({ ...p, alerts: { ...p.alerts, grades: !!val } }))
                        }
                      />
                      <label htmlFor="alert-grades" className="text-xs font-medium leading-none cursor-pointer">
                        Weekly exam result and grade scorecard summaries
                      </label>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="alert-messages"
                        checked={parentData.alerts.messages}
                        onCheckedChange={(val) =>
                          setParentData((p) => ({ ...p, alerts: { ...p.alerts, messages: !!val } }))
                        }
                      />
                      <label htmlFor="alert-messages" className="text-xs font-medium leading-none cursor-pointer">
                        Direct notifications when a teacher publishes new notices or sends messages
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Teacher Onboarding Fields */}
            {user.role === 'teacher' && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="experience" className="text-sm font-semibold">Teaching Experience (Years)</Label>
                  <Input
                    id="experience"
                    type="number"
                    placeholder="e.g. 5"
                    className="focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                    value={teacherData.experience}
                    onChange={(e) => setTeacherData((p) => ({ ...p, experience: e.target.value }))}
                  />
                </div>

                <div className="space-y-2">
                  <Label className="text-sm font-semibold">Select Subjects You Teach</Label>
                  <div className="grid grid-cols-2 gap-2 mt-1">
                    {teacherSubjects.map((sub) => {
                      const selected = teacherData.subjects.includes(sub);
                      return (
                        <button
                          key={sub}
                          type="button"
                          onClick={() => handleTeacherSubjectToggle(sub)}
                          className={`p-2.5 rounded-lg border text-left text-xs font-medium transition-all flex items-center justify-between ${
                            selected
                              ? 'border-primary bg-primary/5 text-primary ring-1 ring-primary'
                              : 'border-border hover:border-primary/50'
                          }`}
                        >
                          <span>{sub}</span>
                          {selected && <Check className="w-3.5 h-3.5" />}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="bio" className="text-sm font-semibold">Teacher Bio</Label>
                  <Textarea
                    id="bio"
                    placeholder="Write a brief intro about your educational background and coaching style."
                    className="h-24 focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                    value={teacherData.bio}
                    onChange={(e) => setTeacherData((p) => ({ ...p, bio: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {/* Institute Onboarding Fields */}
            {user.role === 'institute' && (
              <div className="space-y-5">
                <div className="space-y-1.5">
                  <Label htmlFor="inst-name" className="text-sm font-semibold">Institution Name</Label>
                  <Input
                    id="inst-name"
                    placeholder="e.g. Bright Future Secondary School"
                    className="focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                    value={instituteData.name}
                    onChange={(e) => setInstituteData((p) => ({ ...p, name: e.target.value }))}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="inst-type" className="text-sm font-semibold">Institution Type</Label>
                  <Select onValueChange={(val) => setInstituteData((p) => ({ ...p, type: val }))}>
                    <SelectTrigger id="inst-type" className="w-full focus:ring-2 focus:ring-violet-600 focus:ring-offset-2">
                      <SelectValue placeholder="Select type of academy" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="school">K-12 Boarding/Day School</SelectItem>
                      <SelectItem value="college">Junior or Degree College</SelectItem>
                      <SelectItem value="coaching">Test Prep / Coaching Institute</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="address" className="text-sm font-semibold">Complete Address</Label>
                  <Input
                    id="address"
                    placeholder="Street, City, Pin Code"
                    className="focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                    value={instituteData.address}
                    onChange={(e) => setInstituteData((p) => ({ ...p, address: e.target.value }))}
                  />
                </div>

                <div className="space-y-1.5">
                  <Label htmlFor="student-count" className="text-sm font-semibold">Total Students Capacity</Label>
                  <Input
                    id="student-count"
                    type="number"
                    placeholder="e.g. 1500"
                    className="focus:ring-2 focus:ring-violet-600 focus:ring-offset-2"
                    value={instituteData.studentCount}
                    onChange={(e) => setInstituteData((p) => ({ ...p, studentCount: e.target.value }))}
                  />
                </div>
              </div>
            )}

            {/* Admin and Counselors are generally set up directly by platform admins, but let's handle if admin logs in */}
            {user.role === 'admin' && (
              <div className="space-y-4">
                <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl flex gap-3">
                  <Shield className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <div className="text-xs text-muted-foreground">
                    <p className="font-semibold text-foreground mb-1">Administrative Privileges Active:</p>
                    No complex academic profile configuration is required for admin status. Proceed directly to the main dashboard panel.
                  </div>
                </div>
              </div>
            )}

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white font-medium gap-2 border-0 h-10"
            >
              <span>Complete Setup</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
