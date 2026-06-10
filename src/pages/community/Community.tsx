import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  MessageSquare, Users, ThumbsUp, MessageCircle, Share2,
  Search, BookOpen, Hash, TrendingUp, Plus, Send
} from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { formatDate } from '@/lib/utils';

const posts = [
  {
    id: '1',
    author: 'Priya S.',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b5db?w=40&h=40&fit=crop&crop=face',
    role: 'Student · JEE 2024',
    time: '2024-01-20',
    title: 'My JEE preparation strategy that helped me improve 40 marks in mock tests',
    content: 'I wanted to share what worked for me after struggling for months. The key was consistent revision rather than learning new topics. I used EdNeed\'s AI assistant daily for doubt clearing and took at least 2 full-length mocks per week with detailed analysis...',
    tags: ['JEE', 'Strategy', 'Physics'],
    likes: 342,
    comments: 87,
    isLiked: false,
  },
  {
    id: '2',
    author: 'Rahul M.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
    role: 'Student · NEET Aspirant',
    time: '2024-01-19',
    title: 'NEET Biology notes — Genetics and Evolution complete summary',
    content: 'Sharing my complete notes for Genetics and Evolution chapter with all NCERT highlights, PYQ patterns, and important diagrams. This chapter has 12-15 questions in NEET every year...',
    tags: ['NEET', 'Biology', 'Notes'],
    likes: 521,
    comments: 134,
    isLiked: true,
  },
  {
    id: '3',
    author: 'Ananya K.',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
    role: 'Student · Web Dev',
    time: '2024-01-18',
    title: 'Got my first job offer after completing the Full Stack course on EdNeed',
    content: 'I am thrilled to share that I received an offer from a product startup in Bangalore as a Frontend Developer at 8.5 LPA! The Full Stack course curriculum was incredibly practical and the career guidance helped me prepare for technical interviews...',
    tags: ['Career', 'Web Dev', 'Success'],
    likes: 893,
    comments: 201,
    isLiked: false,
  },
];

const studyGroups = [
  { id: '1', name: 'JEE Advanced 2025', members: 1240, subject: 'Engineering', isJoined: false },
  { id: '2', name: 'NEET Biology Masters', members: 876, subject: 'Medical', isJoined: true },
  { id: '3', name: 'CAT Quant Warriors', members: 432, subject: 'MBA', isJoined: false },
  { id: '4', name: 'React Dev Community', members: 2100, subject: 'Coding', isJoined: true },
  { id: '5', name: 'UPSC Civil Services', members: 654, subject: 'Government', isJoined: false },
];

const trending = ['JEE 2025 Syllabus', 'NEET Cutoffs', 'CAT Preparation', 'React Interview', 'CBSE Results'];

export default function Community() {
  const [postLikes, setPostLikes] = useState<Record<string, boolean>>(
    posts.reduce((acc, p) => ({ ...acc, [p.id]: p.isLiked }), {})
  );
  const [groups, setGroups] = useState(studyGroups);
  const [newPost, setNewPost] = useState('');

  const toggleLike = (id: string) => setPostLikes(prev => ({ ...prev, [id]: !prev[id] }));
  const toggleGroup = (id: string) => {
    setGroups(prev => prev.map(g => g.id === id ? { ...g, isJoined: !g.isJoined } : g));
    const group = groups.find(g => g.id === id);
    if (group) toast.success(group.isJoined ? `Left "${group.name}"` : `Joined "${group.name}"`);
  };
  const handlePost = () => {
    if (!newPost.trim()) return;
    toast.success('Post shared with the community!');
    setNewPost('');
  };

  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  const Layout = isDashboard ? DashboardLayout : MainLayout;

  return (
    <Layout {...(isDashboard ? { title: 'Community' } : {})}>
      {/* Header */}
      {isDashboard ? (
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mb-6">
          <h2 className="text-xl font-heading font-bold">Student Community</h2>
          <p className="text-sm text-muted-foreground">Connect, share notes, and grow with other learners</p>
        </motion.div>
      ) : (
        <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-10">
          <div className="container mx-auto px-4">
            <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
              <span className="text-primary text-sm font-semibold uppercase tracking-widest">Student Community</span>
              <h1 className="text-3xl lg:text-4xl font-heading font-bold mt-2 mb-2">
                Learn <span className="gradient-text">Together</span>
              </h1>
              <p className="text-muted-foreground">Connect, share, and grow with 2.4 million learners.</p>
            </motion.div>
          </div>
        </section>
      )}

      <section className={isDashboard ? '' : 'py-8'}>
        <div className={isDashboard ? '' : 'container mx-auto px-4'}>
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Main Feed */}
            <div className="lg:col-span-2 space-y-5">
              {/* Create Post */}
              <div className="bg-card border border-border rounded-xl p-4">
                <textarea
                  placeholder="Share your study tips, notes, or achievements..."
                  rows={3}
                  value={newPost}
                  onChange={(e) => setNewPost(e.target.value)}
                  className="w-full bg-muted/50 rounded-lg px-4 py-3 text-sm resize-none focus:outline-none focus:ring-1 focus:ring-primary border border-transparent focus:border-primary/30"
                />
                <div className="flex items-center justify-between mt-3">
                  <div className="flex gap-2">
                    <Button variant="ghost" size="sm" className="text-xs gap-1.5 text-muted-foreground">
                      <BookOpen className="w-3.5 h-3.5" />
                      Add Notes
                    </Button>
                    <Button variant="ghost" size="sm" className="text-xs gap-1.5 text-muted-foreground">
                      <Hash className="w-3.5 h-3.5" />
                      Add Tags
                    </Button>
                  </div>
                  <Button size="sm" onClick={handlePost} disabled={!newPost.trim()} className="gap-1.5 bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0">
                    <Send className="w-3.5 h-3.5" />
                    Post
                  </Button>
                </div>
              </div>

              {/* Posts */}
              {posts.map((post, i) => (
                <motion.div
                  key={post.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                  viewport={{ once: true }}
                  className="bg-card border border-border rounded-xl p-5 hover:shadow-card transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <img src={post.avatar} alt={post.author} className="w-9 h-9 rounded-full object-cover" />
                    <div>
                      <p className="text-sm font-semibold">{post.author}</p>
                      <p className="text-xs text-muted-foreground">{post.role} · {formatDate(post.time)}</p>
                    </div>
                  </div>

                  <h3 className="font-semibold text-sm mb-2">{post.title}</h3>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-3">{post.content}</p>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {post.tags.map(tag => (
                      <span key={tag} className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">#{tag}</span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-3 border-t border-border">
                    <button
                      onClick={() => toggleLike(post.id)}
                      className={`flex items-center gap-1.5 text-xs transition-colors ${postLikes[post.id] ? 'text-primary' : 'text-muted-foreground hover:text-primary'}`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${postLikes[post.id] ? 'fill-primary' : ''}`} />
                      {post.likes + (postLikes[post.id] ? 1 : 0)}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors">
                      <MessageCircle className="w-3.5 h-3.5" />
                      {post.comments}
                    </button>
                    <button className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors ml-auto">
                      <Share2 className="w-3.5 h-3.5" />
                      Share
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Sidebar */}
            <div className="space-y-5">
              {/* Study Groups */}
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <Users className="w-4 h-4 text-primary" />
                  Study Groups
                </h3>
                <div className="space-y-3">
                  {groups.map((group) => (
                    <div key={group.id} className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-medium">{group.name}</p>
                        <p className="text-[10px] text-muted-foreground">{group.members.toLocaleString()} members · {group.subject}</p>
                      </div>
                      <Button
                        size="sm"
                        variant={group.isJoined ? 'outline' : 'default'}
                        onClick={() => toggleGroup(group.id)}
                        className={`h-7 text-xs ${!group.isJoined ? 'bg-primary text-white border-0' : ''}`}
                      >
                        {group.isJoined ? 'Joined' : 'Join'}
                      </Button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Trending */}
              <div className="bg-card border border-border rounded-xl p-5">
                <h3 className="font-semibold text-sm mb-4 flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-primary" />
                  Trending Topics
                </h3>
                <div className="space-y-2">
                  {trending.map((topic, i) => (
                    <div key={topic} className="flex items-center gap-2 cursor-pointer hover:text-primary transition-colors">
                      <span className="text-xs text-muted-foreground w-4">#{i + 1}</span>
                      <span className="text-sm font-medium">{topic}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
