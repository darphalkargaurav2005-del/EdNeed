import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  User, Lock, Bell, Link2, Save, Trash2, Key, GraduationCap, CheckCircle, ShieldAlert, BadgeInfo
} from 'lucide-react';
import { useAuth } from '@/context/AuthContext';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';

const avatars = [
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face',
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face',
];

export default function Settings() {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');

  // Basic Info Form State
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [phone, setPhone] = useState(user?.phone || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');

  // Role-Specific Profile Form State
  const [grade, setGrade] = useState((user as any)?.grade || '');
  const [school, setSchool] = useState((user as any)?.school || '');
  const [goals, setGoals] = useState((user as any)?.goals || '');
  const [experience, setExperience] = useState((user as any)?.experience || '');
  const [bio, setBio] = useState((user as any)?.bio || '');
  const [instituteName, setInstituteName] = useState((user as any)?.instituteName || '');
  const [instituteType, setInstituteType] = useState((user as any)?.type || '');
  const [address, setAddress] = useState((user as any)?.address || '');

  // Security Form State
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Notification State
  const [emailAlerts, setEmailAlerts] = useState(true);
  const [smsAlerts, setSmsAlerts] = useState(false);
  const [pushAlerts, setPushAlerts] = useState(true);

  // Parent Child Linking
  const [childCode, setChildCode] = useState('');
  const [linkedChildren, setLinkedChildren] = useState<string[]>((user as any)?.children || ['409832']);

  if (!user) {
    navigate('/login');
    return null;
  }

  const handleUpdateProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      toast.error('Name cannot be empty.');
      return;
    }

    const updatedData: Record<string, any> = {
      name,
      email,
      phone,
      avatar,
    };

    if (user.role === 'student') {
      updatedData.grade = grade;
      updatedData.school = school;
      updatedData.goals = goals;
    } else if (user.role === 'teacher') {
      updatedData.experience = parseInt(experience, 10) || 0;
      updatedData.bio = bio;
    } else if (user.role === 'institute') {
      updatedData.instituteName = instituteName;
      updatedData.type = instituteType;
      updatedData.address = address;
    }

    updateUser(updatedData);
    toast.success('Profile updated successfully!');
  };

  const handleUpdatePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      toast.error('Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('New password must be at least 8 characters long.');
      return;
    }
    if (newPassword !== confirmPassword) {
      toast.error('Confirm password does not match.');
      return;
    }

    toast.success('Password updated successfully! (Mocked update)');
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  const handleLinkChild = (e: React.FormEvent) => {
    e.preventDefault();
    if (!childCode || childCode.length !== 6) {
      toast.error('Please enter a valid 6-digit student code.');
      return;
    }
    if (linkedChildren.includes(childCode)) {
      toast.error('This student is already linked to your account.');
      return;
    }

    const newChildrenList = [...linkedChildren, childCode];
    setLinkedChildren(newChildrenList);
    updateUser({ children: newChildrenList });
    setChildCode('');
    toast.success(`Student code ${childCode} linked successfully!`);
  };

  const handleUnlinkChild = (code: string) => {
    const newChildrenList = linkedChildren.filter((c) => c !== code);
    setLinkedChildren(newChildrenList);
    updateUser({ children: newChildrenList });
    toast.success(`Student code ${code} unlinked.`);
  };

  return (
    <DashboardLayout title="Settings & Profile">
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-4">
          <div>
            <h2 className="text-2xl font-heading font-bold">Settings</h2>
            <p className="text-sm text-muted-foreground">Manage your academic profile, notifications, and security settings</p>
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold px-3 py-1 bg-violet-500/10 text-violet-600 rounded-full border border-violet-500/20">
            <GraduationCap className="w-3.5 h-3.5" />
            <span>Role: {user.role.toUpperCase()}</span>
          </div>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-4 bg-muted mb-6">
            <TabsTrigger value="profile" className="flex items-center gap-2 text-xs sm:text-sm">
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">Profile</span>
            </TabsTrigger>
            <TabsTrigger value="security" className="flex items-center gap-2 text-xs sm:text-sm">
              <Lock className="w-4 h-4" />
              <span className="hidden sm:inline">Security</span>
            </TabsTrigger>
            <TabsTrigger value="notifications" className="flex items-center gap-2 text-xs sm:text-sm">
              <Bell className="w-4 h-4" />
              <span className="hidden sm:inline">Notifications</span>
            </TabsTrigger>
            <TabsTrigger value="linking" className="flex items-center gap-2 text-xs sm:text-sm">
              <Link2 className="w-4 h-4" />
              <span className="hidden sm:inline">Linked Accounts</span>
            </TabsTrigger>
          </TabsList>

          {/* Profile Details Tab */}
          <TabsContent value="profile">
            <form onSubmit={handleUpdateProfile}>
              <Card>
                <CardHeader>
                  <CardTitle>Profile Details</CardTitle>
                  <CardDescription>Update your personal information and custom role fields.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Avatar Picker */}
                  <div className="space-y-3">
                    <Label className="text-sm font-semibold">Profile Photo</Label>
                    <div className="flex flex-wrap items-center gap-4">
                      <div className="relative">
                        {avatar ? (
                          <img src={avatar} alt={name} className="w-16 h-16 rounded-full object-cover border border-primary/20" />
                        ) : (
                          <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-xl font-bold">
                            {name.charAt(0)}
                          </div>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {avatars.map((av, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => setAvatar(av)}
                            className={`w-10 h-10 rounded-full overflow-hidden border-2 transition-all ${
                              avatar === av ? 'border-primary ring-2 ring-primary/20 scale-105' : 'border-transparent hover:border-muted-foreground/30'
                            }`}
                          >
                            <img src={av} alt="Avatar suggestion" className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Basic Fields */}
                    <div className="space-y-1.5">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} disabled />
                      <p className="text-[10px] text-muted-foreground">Email address verified. Contact admin to change email.</p>
                    </div>

                    <div className="space-y-1.5">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                  </div>

                  {/* Student Custom Fields */}
                  {user.role === 'student' && (
                    <div className="border-t border-border pt-6 space-y-4">
                      <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" /> Academic Info
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="grade">Grade / Class</Label>
                          <Select value={grade} onValueChange={setGrade}>
                            <SelectTrigger id="grade">
                              <SelectValue placeholder="Select class" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="Class 9">Class 9 (High School)</SelectItem>
                              <SelectItem value="Class 10">Class 10 (Secondary Board)</SelectItem>
                              <SelectItem value="Class 11">Class 11 (Higher Secondary)</SelectItem>
                              <SelectItem value="Class 12">Class 12 (Senior Secondary)</SelectItem>
                              <SelectItem value="JEE Prep">JEE Aspirant</SelectItem>
                              <SelectItem value="NEET Prep">NEET Aspirant</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="school">School Name</Label>
                          <Input id="school" value={school} onChange={(e) => setSchool(e.target.value)} />
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="goals">Learning Goals</Label>
                        <Textarea id="goals" className="h-20" value={goals} onChange={(e) => setGoals(e.target.value)} />
                      </div>
                    </div>
                  )}

                  {/* Teacher Custom Fields */}
                  {user.role === 'teacher' && (
                    <div className="border-t border-border pt-6 space-y-4">
                      <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" /> Instruction Profile
                      </h4>
                      <div className="space-y-1.5">
                        <Label htmlFor="experience">Years of Experience</Label>
                        <Input id="experience" type="number" value={experience} onChange={(e) => setExperience(e.target.value)} />
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="bio">Teacher Bio</Label>
                        <Textarea id="bio" className="h-28" value={bio} onChange={(e) => setBio(e.target.value)} />
                      </div>
                    </div>
                  )}

                  {/* Institute Custom Fields */}
                  {user.role === 'institute' && (
                    <div className="border-t border-border pt-6 space-y-4">
                      <h4 className="font-semibold text-sm text-primary flex items-center gap-2">
                        <GraduationCap className="w-4 h-4" /> Organization Details
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                          <Label htmlFor="institute-name">Institute Name</Label>
                          <Input id="institute-name" value={instituteName} onChange={(e) => setInstituteName(e.target.value)} />
                        </div>
                        <div className="space-y-1.5">
                          <Label htmlFor="institute-type">Academy Type</Label>
                          <Select value={instituteType} onValueChange={setInstituteType}>
                            <SelectTrigger id="institute-type">
                              <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="school">K-12 Boarding/Day School</SelectItem>
                              <SelectItem value="college">Junior or Degree College</SelectItem>
                              <SelectItem value="coaching">Test Prep / Coaching Institute</SelectItem>
                            </SelectContent>
                          </Select>
                        </div>
                      </div>
                      <div className="space-y-1.5">
                        <Label htmlFor="address">Address</Label>
                        <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} />
                      </div>
                    </div>
                  )}
                </CardContent>
                <CardFooter className="flex justify-end gap-3 border-t border-border pt-4">
                  <Button type="submit" className="bg-primary text-white border-0 gap-2">
                    <Save className="w-4 h-4" />
                    Save Changes
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>

          {/* Security Tab */}
          <TabsContent value="security">
            <form onSubmit={handleUpdatePassword}>
              <Card>
                <CardHeader>
                  <CardTitle>Security & Password</CardTitle>
                  <CardDescription>Update your account password to protect access.</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-1.5">
                    <Label htmlFor="current-pass">Current Password</Label>
                    <Input id="current-pass" type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="••••••••" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="new-pass">New Password</Label>
                    <Input id="new-pass" type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="Minimum 8 characters" />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="confirm-pass">Confirm New Password</Label>
                    <Input id="confirm-pass" type="password" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Re-enter new password" />
                  </div>
                </CardContent>
                <CardFooter className="flex justify-end gap-3 border-t border-border pt-4">
                  <Button type="submit" className="bg-primary text-white border-0 gap-2">
                    <Key className="w-4 h-4" />
                    Update Password
                  </Button>
                </CardFooter>
              </Card>
            </form>
          </TabsContent>

          {/* Notifications Tab */}
          <TabsContent value="notifications">
            <Card>
              <CardHeader>
                <CardTitle>Notifications Preference</CardTitle>
                <CardDescription>Configure how you wish to receive updates from tutors, tests, and communities.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/20">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">Email Notifications</p>
                    <p className="text-xs text-muted-foreground">Receive course reports, mock exam score updates, and monthly summaries.</p>
                  </div>
                  <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/20">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">SMS & Phone Alerts</p>
                    <p className="text-xs text-muted-foreground">Get instant mobile text reminders for booked Zoom/live tutoring sessions.</p>
                  </div>
                  <Switch checked={smsAlerts} onCheckedChange={setSmsAlerts} />
                </div>

                <div className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/20">
                  <div className="space-y-0.5">
                    <p className="text-sm font-semibold text-foreground">Push Notifications</p>
                    <p className="text-xs text-muted-foreground">Direct browser notification updates for teacher communications and doubt responses.</p>
                  </div>
                  <Switch checked={pushAlerts} onCheckedChange={setPushAlerts} />
                </div>
              </CardContent>
              <CardFooter className="flex justify-end border-t border-border pt-4">
                <Button onClick={() => toast.success('Notification preferences saved!')} className="bg-primary text-white border-0 gap-2">
                  <Save className="w-4 h-4" /> Save Preferences
                </Button>
              </CardFooter>
            </Card>
          </TabsContent>

          {/* Linking Tab */}
          <TabsContent value="linking">
            <Card>
              <CardHeader>
                <CardTitle>Linked Accounts & Synchronization</CardTitle>
                <CardDescription>Link parent/guardian and student accounts to sync academic reports.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Parent Linking Actions */}
                {user.role === 'parent' && (
                  <div className="space-y-6">
                    <form onSubmit={handleLinkChild} className="p-4 rounded-xl border border-primary/20 bg-primary/5 space-y-4">
                      <div className="flex items-center gap-2 text-xs font-semibold text-primary">
                        <BadgeInfo className="w-4 h-4" />
                        <span>Link a New Student Account</span>
                      </div>
                      <div className="flex flex-col sm:flex-row gap-3">
                        <div className="flex-1 space-y-1.5">
                          <Label htmlFor="child-code" className="sr-only">Student Unique Code</Label>
                          <Input
                            id="child-code"
                            placeholder="Enter 6-digit student code (e.g. 102938)"
                            value={childCode}
                            onChange={(e) => setChildCode(e.target.value.replace(/\D/g, ''))}
                            maxLength={6}
                          />
                        </div>
                        <Button type="submit" className="bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0">
                          Link Account
                        </Button>
                      </div>
                    </form>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Currently Linked Students</h4>
                      {linkedChildren.length > 0 ? (
                        <div className="space-y-2">
                          {linkedChildren.map((code) => (
                            <div key={code} className="flex items-center justify-between p-3 rounded-lg border border-border bg-card">
                              <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xs">
                                  {code.slice(0, 2)}
                                </div>
                                <div>
                                  <p className="text-sm font-semibold">Student #{code}</p>
                                  <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                                    <CheckCircle className="w-3 h-3 text-emerald-500" /> Synced & Authorized
                                  </p>
                                </div>
                              </div>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-destructive hover:bg-destructive/10"
                                onClick={() => handleUnlinkChild(code)}
                              >
                                <Trash2 className="w-4 h-4" />
                              </Button>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="p-8 text-center text-xs text-muted-foreground border border-dashed rounded-lg bg-muted/10">
                          No student accounts currently linked to your profile.
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Student View of Linked Accounts */}
                {user.role === 'student' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-muted/20 border border-border rounded-xl flex gap-3">
                      <Key className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <div className="text-xs text-muted-foreground leading-relaxed">
                        <p className="font-semibold text-foreground mb-1">Your Unique Sync Code:</p>
                        Provide this 6-digit sync code to your parent or guardian. They can input it into their Parent Dashboard to view your progress, exam scores, and check-in schedules.
                        <div className="mt-3 flex items-center gap-3">
                          <span className="text-lg font-mono font-bold text-primary tracking-widest bg-primary/10 px-3 py-1 rounded-md border border-primary/20">
                            592038
                          </span>
                          <Button variant="outline" size="sm" className="h-7 text-[10px] font-medium" onClick={() => {
                            navigator.clipboard.writeText('592038');
                            toast.success('Code copied to clipboard!');
                          }}>
                            Copy Code
                          </Button>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-sm">Linked Parent Profiles</h4>
                      <div className="p-3 border border-border rounded-lg bg-card flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-600 flex items-center justify-center text-xs font-bold">
                            SK
                          </div>
                          <div>
                            <p className="text-sm font-semibold">Sunita Kapoor</p>
                            <p className="text-[10px] text-muted-foreground">sunita@parent.com</p>
                          </div>
                        </div>
                        <span className="text-[10px] font-medium text-emerald-600 px-2 py-0.5 bg-emerald-500/10 rounded-full">
                          Linked
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Other Roles */}
                {user.role !== 'student' && user.role !== 'parent' && (
                  <div className="p-8 text-center text-xs text-muted-foreground border border-dashed rounded-lg bg-muted/10 flex flex-col items-center gap-2">
                    <ShieldAlert className="w-6 h-6 text-muted-foreground/60" />
                    <span>Parent-student synchronization features are not applicable for {user.role} profiles.</span>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
