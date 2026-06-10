export interface Career {
  id: string;
  title: string;
  category: string;
  description: string;
  icon: string;
  avgSalary: string;
  growthRate: string;
  jobCount: string;
  requiredSkills: string[];
  recommendedCourses: string[];
  roadmap: RoadmapStep[];
  matchScore?: number;
  demand: 'high' | 'medium' | 'low';
}

export interface RoadmapStep {
  level: string;
  duration: string;
  skills: string[];
  milestones: string[];
}

export const careers: Career[] = [
  {
    id: '1',
    title: 'Software Engineer',
    category: 'Technology',
    description: 'Design, develop and maintain software applications and systems for diverse industries.',
    icon: 'Code',
    avgSalary: '8-25 LPA',
    growthRate: '+22%',
    jobCount: '4.5L+',
    requiredSkills: ['JavaScript', 'Python', 'Data Structures', 'System Design', 'Git'],
    recommendedCourses: ['Full Stack Development', 'Data Structures & Algorithms', 'System Design'],
    demand: 'high',
    matchScore: 92,
    roadmap: [
      { level: 'Foundation', duration: '6 months', skills: ['HTML', 'CSS', 'JavaScript basics'], milestones: ['Build 3 static websites', 'Learn version control'] },
      { level: 'Intermediate', duration: '8 months', skills: ['React', 'Node.js', 'Databases'], milestones: ['Build full-stack app', 'Deploy to cloud'] },
      { level: 'Advanced', duration: '6 months', skills: ['System Design', 'DSA', 'DevOps'], milestones: ['Crack technical interviews', 'Contribute to open source'] },
    ],
  },
  {
    id: '2',
    title: 'Data Scientist',
    category: 'Technology',
    description: 'Analyze complex data sets to extract actionable insights and build predictive models.',
    icon: 'BarChart3',
    avgSalary: '10-30 LPA',
    growthRate: '+36%',
    jobCount: '1.2L+',
    requiredSkills: ['Python', 'Machine Learning', 'Statistics', 'SQL', 'TensorFlow'],
    recommendedCourses: ['Data Science & ML', 'Statistics for Data Science', 'Deep Learning'],
    demand: 'high',
    matchScore: 88,
    roadmap: [
      { level: 'Foundation', duration: '4 months', skills: ['Python', 'Statistics', 'SQL'], milestones: ['Data analysis projects', 'SQL certification'] },
      { level: 'Intermediate', duration: '6 months', skills: ['ML Algorithms', 'Pandas', 'Sklearn'], milestones: ['Kaggle competitions', 'Build 5 ML models'] },
      { level: 'Advanced', duration: '8 months', skills: ['Deep Learning', 'NLP', 'Computer Vision'], milestones: ['Research paper', 'Production deployment'] },
    ],
  },
  {
    id: '3',
    title: 'UI/UX Designer',
    category: 'Design',
    description: 'Create intuitive and visually compelling digital experiences that users love.',
    icon: 'Palette',
    avgSalary: '6-18 LPA',
    growthRate: '+15%',
    jobCount: '80K+',
    requiredSkills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'Adobe XD'],
    recommendedCourses: ['UI/UX Fundamentals to Pro', 'Design Systems Mastery', 'User Research Methods'],
    demand: 'high',
    matchScore: 85,
    roadmap: [
      { level: 'Foundation', duration: '3 months', skills: ['Design Principles', 'Figma basics', 'Color Theory'], milestones: ['Design 5 UI screens', 'Build portfolio'] },
      { level: 'Intermediate', duration: '4 months', skills: ['User Research', 'Prototyping', 'Usability Testing'], milestones: ['Complete UX case study', 'Redesign an app'] },
      { level: 'Advanced', duration: '5 months', skills: ['Design Systems', 'Motion Design', 'Leadership'], milestones: ['Lead design sprint', 'Senior role ready'] },
    ],
  },
  {
    id: '4',
    title: 'Medical Doctor (MBBS)',
    category: 'Healthcare',
    description: 'Diagnose and treat illnesses, promoting health and well-being in communities.',
    icon: 'Stethoscope',
    avgSalary: '8-50 LPA',
    growthRate: '+8%',
    jobCount: '25L+',
    requiredSkills: ['Biology', 'Chemistry', 'Clinical Skills', 'Patient Care', 'Medical Ethics'],
    recommendedCourses: ['NEET Preparation', 'Biology Mastery', 'Chemistry for Medical'],
    demand: 'high',
    matchScore: 79,
    roadmap: [
      { level: 'Foundation', duration: '2 years', skills: ['Biology', 'Chemistry', 'Physics'], milestones: ['Score 700+ in NEET', 'Admission to MBBS'] },
      { level: 'MBBS', duration: '4.5 years', skills: ['Anatomy', 'Physiology', 'Pharmacology'], milestones: ['Pass all MBBS exams', 'Complete internship'] },
      { level: 'Specialization', duration: '3 years', skills: ['Specialized Medicine', 'Research'], milestones: ['MD/MS degree', 'Practice license'] },
    ],
  },
  {
    id: '5',
    title: 'Chartered Accountant',
    category: 'Finance',
    description: 'Manage financial records, audits, and provide strategic financial advice to organizations.',
    icon: 'Calculator',
    avgSalary: '7-25 LPA',
    growthRate: '+12%',
    jobCount: '3L+',
    requiredSkills: ['Accounting', 'Taxation', 'Auditing', 'Finance', 'Company Law'],
    recommendedCourses: ['CA Foundation', 'Tax Planning', 'Auditing Standards'],
    demand: 'medium',
    matchScore: 75,
    roadmap: [
      { level: 'Foundation', duration: '8 months', skills: ['Accounts', 'Economics', 'Law'], milestones: ['Clear CA Foundation', 'IPCC registration'] },
      { level: 'Intermediate', duration: '18 months', skills: ['Advanced Accounts', 'Auditing', 'Taxation'], milestones: ['Clear IPCC exams', 'Articleship'] },
      { level: 'Final', duration: '30 months', skills: ['Strategic Finance', 'Direct Taxes', 'Corporate Laws'], milestones: ['Clear CA Final', 'Practice certificate'] },
    ],
  },
  {
    id: '6',
    title: 'Civil Services (IAS/IPS)',
    category: 'Government',
    description: 'Serve the nation by administering government policies and maintaining law and order.',
    icon: 'Landmark',
    avgSalary: '7-18 LPA + Benefits',
    growthRate: 'Stable',
    jobCount: '1K+ annually',
    requiredSkills: ['General Knowledge', 'Essay Writing', 'Current Affairs', 'Ethics', 'Leadership'],
    recommendedCourses: ['UPSC CSE Complete', 'General Studies', 'Optional Subject Mastery'],
    demand: 'high',
    matchScore: 72,
    roadmap: [
      { level: 'Preparation', duration: '12 months', skills: ['History', 'Geography', 'Polity', 'Economy'], milestones: ['Complete NCERT', 'Prelims mock tests'] },
      { level: 'Advanced Prep', duration: '12 months', skills: ['Optional Subject', 'Essay', 'Current Affairs'], milestones: ['Clear Prelims', 'Mains preparation'] },
      { level: 'Interview', duration: '3 months', skills: ['Communication', 'Leadership', 'Ethics'], milestones: ['Clear Mains', 'UPSC Interview'] },
    ],
  },
];
