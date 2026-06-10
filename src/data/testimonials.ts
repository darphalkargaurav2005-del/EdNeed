export interface Testimonial {
  id: string;
  name: string;
  role: string;
  location: string;
  avatar: string;
  rating: number;
  content: string;
  achievement?: string;
  course?: string;
  date: string;
}

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Aditya Sharma',
    role: 'Student',
    location: 'Delhi',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    content: 'EdNeed completely transformed my JEE preparation. The AI study assistant helped me identify my weak areas and the personalized study plan made all the difference. I improved my mock test scores by 40% in just 3 months.',
    achievement: 'AIR 847 in JEE Advanced 2024',
    course: 'JEE Main & Advanced Complete Preparation',
    date: '2024-01-10',
  },
  {
    id: '2',
    name: 'Priya Verma',
    role: 'Student',
    location: 'Mumbai',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    content: "The NEET preparation course on EdNeed is exceptional. Dr. Sharma's teaching style combined with the AI-powered revision tools helped me retain complex biology concepts easily. The mock tests are incredibly realistic.",
    achievement: 'NEET Score: 710/720',
    course: 'NEET Biology & Chemistry Mastery',
    date: '2024-01-05',
  },
  {
    id: '3',
    name: 'Rajesh Menon',
    role: 'Parent',
    location: 'Chennai',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    content: "As a parent, the monitoring features on EdNeed give me complete peace of mind. I can track my son's attendance, assignment submissions, and performance in real-time. The communication tools to reach teachers are excellent.",
    date: '2024-01-12',
  },
  {
    id: '4',
    name: 'Anjali Nair',
    role: 'Student',
    location: 'Bangalore',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    content: "I enrolled in the Full Stack Development course and landed a job at a top tech company within 6 months of completion. The curriculum is industry-aligned and the career guidance feature helped me prepare for interviews.",
    achievement: 'Placed at Infosys as Full Stack Developer',
    course: 'Full Stack Web Development Bootcamp',
    date: '2023-12-28',
  },
  {
    id: '5',
    name: 'Dr. Suresh Patel',
    role: 'Teacher',
    location: 'Ahmedabad',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
    rating: 5,
    content: "EdNeed's teacher dashboard is incredibly comprehensive. I can manage my courses, track student progress, create assessments, and analyze performance data all in one place. My revenue has grown 3x since joining the platform.",
    date: '2023-12-20',
  },
  {
    id: '6',
    name: 'Kavitha Ramakrishnan',
    role: 'Parent',
    location: 'Hyderabad',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=80&h=80&fit=crop&crop=face',
    rating: 4,
    content: "The scholarship hub on EdNeed is a game changer. My daughter discovered and successfully applied for 3 scholarships she would never have found otherwise. The application tracking feature kept us organized throughout the process.",
    date: '2024-01-15',
  },
];
