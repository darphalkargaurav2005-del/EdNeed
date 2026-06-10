import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, User, ArrowRight, BookOpen, Search, Filter } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  coverImage: string;
  author: string;
  date: string;
  readTime: string;
  category: string;
}

const mockPosts: BlogPost[] = [
  {
    id: 'p1',
    title: 'Top 5 revision secrets to boost mock test scores by 40%',
    excerpt: 'Preparing for JEE or NEET requires more than just reading textbooks. Discover how consistent revision schedules, error analysis charts, and simulated mock test practices can unlock dramatic score improvements.',
    coverImage: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=600&h=400&fit=crop',
    author: 'Sunil Verma, Academic Advisor',
    date: '2026-06-05',
    readTime: '6 min read',
    category: 'Exam Prep',
  },
  {
    id: 'p2',
    title: 'How AI is personalizing school education in India',
    excerpt: 'Adaptive learning algorithms are fundamentally changing how classrooms operate. In this article, we cover how platforms like EdNeed provide teachers and students with real-time feedback loops to fix knowledge gaps.',
    coverImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop',
    author: 'Ravi Mehta, Tech Lead',
    date: '2026-05-28',
    readTime: '8 min read',
    category: 'EdTech',
  },
  {
    id: 'p3',
    title: 'A guide to choosing the right career path in the AI era',
    excerpt: 'Traditional degrees are evolving rapidly under pressure from automated LLMs. Learn about the emerging career fields in data design, human-in-the-loop validation, and adaptive engineering that will define the next decade.',
    coverImage: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=600&h=400&fit=crop',
    author: 'Deepa Nair, Career Consultant',
    date: '2026-05-15',
    readTime: '5 min read',
    category: 'Career Guidance',
  },
];

export default function Blog() {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredPosts = mockPosts.filter(p => {
    const matchesSearch = p.title.toLowerCase().includes(search.toLowerCase()) || 
                          p.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <MainLayout>
      {/* Header */}
      <section className="bg-gradient-to-br from-blue-600/5 via-violet-600/5 to-background pt-24 pb-12">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <span className="text-primary text-sm font-semibold uppercase tracking-widest">Resources & Articles</span>
          <h1 className="text-3xl lg:text-5xl font-heading font-bold mt-2 mb-4">
            EdNeed <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-muted-foreground text-sm max-w-2xl mx-auto">
            Stay updated with preparation guidelines, student success stories, educational theories, and technology updates.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-8">
        <div className="container mx-auto px-4 max-w-6xl">
          {/* Controls */}
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center mb-10">
            <div className="relative w-full sm:max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground" />
              <Input
                placeholder="Search articles..."
                className="pl-10 h-11"
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <div className="flex gap-2 flex-wrap w-full sm:w-auto">
              {['all', 'Exam Prep', 'EdTech', 'Career Guidance'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition-all whitespace-nowrap ${
                    selectedCategory === cat
                      ? 'bg-primary text-white'
                      : 'bg-muted text-muted-foreground hover:bg-primary/10 hover:text-primary'
                  }`}
                >
                  {cat === 'all' ? 'All Categories' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* Featured Post (if no filters) */}
          {search === '' && selectedCategory === 'all' && mockPosts.length > 0 && (
            <div className="mb-12 bg-card border border-border rounded-3xl overflow-hidden hover:shadow-card transition-all duration-300 grid lg:grid-cols-2">
              <img src={mockPosts[0].coverImage} alt={mockPosts[0].title} className="w-full h-full object-cover min-h-[280px]" />
              <div className="p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-0 text-xs px-3">
                      {mockPosts[0].category}
                    </Badge>
                    <span className="text-xs text-muted-foreground flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5" /> {mockPosts[0].readTime}
                    </span>
                  </div>
                  <h3 className="text-2xl font-heading font-bold mb-4 hover:text-primary transition-colors cursor-pointer">
                    {mockPosts[0].title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed mb-6">
                    {mockPosts[0].excerpt}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-border pt-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[10px] font-bold">
                      {mockPosts[0].author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-xs font-semibold">{mockPosts[0].author}</p>
                      <p className="text-[10px] text-muted-foreground">{mockPosts[0].date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => toast.info('Blog details feature coming soon!')} className="text-primary gap-1">
                    Read More <ArrowRight className="w-3.5 h-3.5" />
                  </Button>
                </div>
              </div>
            </div>
          )}

          {/* Grid of remaining posts */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <motion.div
                key={post.id}
                layout
                className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-card transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <img src={post.coverImage} alt={post.title} className="w-full h-44 object-cover" />
                  <div className="p-5">
                    <div className="flex items-center gap-2.5 mb-3">
                      <Badge className="bg-muted text-muted-foreground hover:bg-muted/80 border-0 text-[10px] px-2">
                        {post.category}
                      </Badge>
                      <span className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" /> {post.readTime}
                      </span>
                    </div>
                    <h4 className="font-heading font-bold text-sm text-foreground line-clamp-2 hover:text-primary transition-colors cursor-pointer mb-2">
                      {post.title}
                    </h4>
                    <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>
                <div className="p-5 pt-0 border-t border-border mt-4 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center text-white text-[9px] font-bold">
                      {post.author.charAt(0)}
                    </div>
                    <div>
                      <p className="text-[10px] font-semibold">{post.author.split(',')[0]}</p>
                      <p className="text-[9px] text-muted-foreground">{post.date}</p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" onClick={() => toast.info('Blog details feature coming soon!')} className="text-xs text-primary gap-1 h-8 p-2">
                    Read <ArrowRight className="w-3 h-3" />
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </MainLayout>
  );
}
