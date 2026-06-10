import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, BookOpen, ChevronDown, Loader2, RotateCcw } from 'lucide-react';
import MainLayout from '@/layouts/MainLayout';
import DashboardLayout from '@/layouts/DashboardLayout';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

const subjects = ['Mathematics', 'Physics', 'Chemistry', 'Biology', 'History', 'English', 'Computer Science', 'Economics'];

const suggestedQuestions = [
  'Explain Newton\'s laws of motion with examples',
  'How does photosynthesis work?',
  'What is the difference between mean, median, and mode?',
  'Explain the water cycle in simple terms',
  'How do I solve quadratic equations?',
  'What caused World War I?',
];

const mockResponses: Record<string, string> = {
  default: "That's a great question! Based on your curriculum and learning level, here's a clear explanation:\n\n**Key Concept:**\nThe topic you're asking about is fundamental to understanding the subject. Let me break it down step by step.\n\n**Step 1:** Understand the core principle — this forms the foundation of everything else.\n\n**Step 2:** Apply the concept through practice problems — repetition builds mastery.\n\n**Step 3:** Connect it to related topics you've already learned.\n\nWould you like me to generate some practice problems or explain any specific aspect in more detail?",
  newton: "**Newton's Three Laws of Motion** are the foundation of classical mechanics:\n\n**First Law (Law of Inertia):**\nAn object at rest stays at rest, and an object in motion continues in motion unless acted upon by an external force.\n*Example: A book on a table stays still until you push it.*\n\n**Second Law (F = ma):**\nForce equals mass times acceleration. A heavier object needs more force to accelerate.\n*Example: Pushing a car requires much more force than pushing a bicycle.*\n\n**Third Law (Action-Reaction):**\nFor every action, there is an equal and opposite reaction.\n*Example: A rocket propels forward by pushing exhaust gases backward.*\n\nWant me to create practice problems on this topic?",
  photosynthesis: "**Photosynthesis** is the process plants use to make food from sunlight.\n\n**The Basic Equation:**\n6CO₂ + 6H₂O + light energy → C₆H₁₂O₆ + 6O₂\n\n**Two Main Stages:**\n\n**1. Light-Dependent Reactions** (in thylakoids):\n- Chlorophyll absorbs sunlight\n- Water molecules are split → releases O₂\n- ATP and NADPH are produced\n\n**2. Light-Independent Reactions / Calvin Cycle** (in stroma):\n- CO₂ is fixed using ATP & NADPH\n- Glucose (C₆H₁₂O₆) is synthesized\n\n**Key Factors Affecting Photosynthesis:**\n- Light intensity\n- CO₂ concentration\n- Temperature\n\nShall I explain the Calvin Cycle in more detail?",
};

function getResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('newton') || lower.includes('law of motion')) return mockResponses.newton;
  if (lower.includes('photosynthesis')) return mockResponses.photosynthesis;
  return mockResponses.default;
}

export default function AIStudyAssistant() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '0',
      role: 'assistant',
      content: "Hello! I'm your AI Study Assistant powered by EdNeed AI. I can help you understand concepts, solve problems, and prepare for exams across all subjects.\n\nWhat would you like to learn today?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (text?: string) => {
    const content = (text || input).trim();
    if (!content) return;

    const userMsg: Message = { id: Date.now().toString(), role: 'user', content, timestamp: new Date() };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    await new Promise(res => setTimeout(res, 1200 + Math.random() * 800));

    const aiMsg: Message = {
      id: (Date.now() + 1).toString(),
      role: 'assistant',
      content: getResponse(content),
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, aiMsg]);
    setIsTyping(false);
  };

  const handleReset = () => {
    setMessages([{
      id: '0',
      role: 'assistant',
      content: "Hello! I'm your AI Study Assistant. How can I help you learn today?",
      timestamp: new Date(),
    }]);
  };

  const formatContent = (content: string) => {
    return content.split('\n').map((line, i) => {
      if (line.startsWith('**') && line.endsWith('**')) {
        return <p key={i} className="font-semibold text-foreground mt-2 mb-1">{line.replace(/\*\*/g, '')}</p>;
      }
      if (line.includes('**')) {
        const parts = line.split('**');
        return (
          <p key={i} className="mb-1">
            {parts.map((part, j) => j % 2 === 1 ? <strong key={j}>{part}</strong> : part)}
          </p>
        );
      }
      if (line.startsWith('- ')) {
        return <li key={i} className="ml-4 mb-0.5 text-sm">{line.slice(2)}</li>;
      }
      if (line === '') return <br key={i} />;
      return <p key={i} className="mb-1 text-sm">{line}</p>;
    });
  };

  const { pathname } = useLocation();
  const isDashboard = pathname.startsWith('/dashboard');

  if (isDashboard) {
    return (
      <DashboardLayout title="AI Study Assistant">
        <div className="flex flex-col h-[calc(100vh-140px)] -m-4 md:-m-6">
          {/* Header */}
          <div className="border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h1 className="font-semibold text-sm flex items-center gap-1.5">
                    EdNeed AI Study Assistant
                    <span className="flex items-center gap-1 text-xs bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded-full">
                      <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                      Online
                    </span>
                  </h1>
                  <p className="text-xs text-muted-foreground">Powered by EdNeed AI</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <select
                  value={selectedSubject}
                  onChange={(e) => setSelectedSubject(e.target.value)}
                  className="text-xs px-3 py-1.5 rounded-lg border border-input bg-background"
                >
                  <option value="">All Subjects</option>
                  {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                <Button variant="ghost" size="sm" onClick={handleReset} className="gap-1.5 text-xs">
                  <RotateCcw className="w-3.5 h-3.5" />
                  New Chat
                </Button>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto">
            <div className="px-4 py-6 max-w-3xl mx-auto space-y-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Sparkles className="w-4 h-4 text-white" />
                    </div>
                  )}

                  <div className={cn(
                    'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                    msg.role === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-br-sm'
                      : 'bg-card border border-border rounded-bl-sm'
                  )}>
                    <div className={msg.role === 'user' ? 'text-white' : 'text-foreground'}>
                      {formatContent(msg.content)}
                    </div>
                    <p className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-blue-200' : 'text-muted-foreground'}`}>
                      {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                      <User className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </motion.div>
              ))}

              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex gap-3 justify-start"
                >
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex items-center gap-1.5">
                      <Loader2 className="w-4 h-4 animate-spin text-primary" />
                      <span className="text-xs text-muted-foreground">Thinking...</span>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>
          </div>

          {/* Suggested Questions */}
          {messages.length <= 2 && (
            <div className="px-4 max-w-3xl mx-auto mb-3 w-full">
              <div className="flex gap-2 flex-wrap">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    onClick={() => handleSend(q)}
                    className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-primary/10 hover:text-primary border border-border transition-colors text-left"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Input */}
          <div className="border-t border-border bg-background/95 backdrop-blur-sm px-4 py-3 mt-auto">
            <div className="max-w-3xl mx-auto">
              <div className="flex gap-2">
                <div className="flex-1 relative">
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                    placeholder="Ask any academic doubt..."
                    className="w-full px-4 py-3 pr-12 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    disabled={isTyping}
                  />
                </div>
                <Button
                  onClick={() => handleSend()}
                  disabled={!input.trim() || isTyping}
                  className="w-11 h-11 p-0 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0 flex-shrink-0"
                >
                  <Send className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <MainLayout hideFooter>
      <div className="flex flex-col h-[calc(100vh-64px)] pt-16">
        {/* Header */}
        <div className="border-b border-border bg-background/95 backdrop-blur-sm px-4 py-3">
          <div className="container mx-auto flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-semibold text-sm flex items-center gap-1.5">
                  EdNeed AI Study Assistant
                  <span className="flex items-center gap-1 text-xs bg-emerald-500/10 text-emerald-600 px-1.5 py-0.5 rounded-full">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                    Online
                  </span>
                </h1>
                <p className="text-xs text-muted-foreground">Powered by EdNeed AI</p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="text-xs px-3 py-1.5 rounded-lg border border-input bg-background"
              >
                <option value="">All Subjects</option>
                {subjects.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
              <Button variant="ghost" size="sm" onClick={handleReset} className="gap-1.5 text-xs">
                <RotateCcw className="w-3.5 h-3.5" />
                New Chat
              </Button>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          <div className="container mx-auto px-4 py-6 max-w-3xl space-y-4">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                )}

                <div className={cn(
                  'max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed',
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-blue-600 to-violet-600 text-white rounded-br-sm'
                    : 'bg-card border border-border rounded-bl-sm'
                )}>
                  <div className={msg.role === 'user' ? 'text-white' : 'text-foreground'}>
                    {formatContent(msg.content)}
                  </div>
                  <p className={`text-[10px] mt-1.5 ${msg.role === 'user' ? 'text-blue-200' : 'text-muted-foreground'}`}>
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </p>
                </div>

                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 mt-0.5">
                    <User className="w-4 h-4 text-muted-foreground" />
                  </div>
                )}
              </motion.div>
            ))}

            {isTyping && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex gap-3 justify-start"
              >
                <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-violet-600 flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div className="bg-card border border-border rounded-2xl rounded-bl-sm px-4 py-3">
                  <div className="flex items-center gap-1.5">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                    <span className="text-xs text-muted-foreground">Thinking...</span>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>

        {/* Suggested Questions */}
        {messages.length <= 2 && (
          <div className="container mx-auto px-4 max-w-3xl mb-3">
            <div className="flex gap-2 flex-wrap">
              {suggestedQuestions.map((q) => (
                <button
                  key={q}
                  onClick={() => handleSend(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-muted hover:bg-primary/10 hover:text-primary border border-border transition-colors text-left"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input */}
        <div className="border-t border-border bg-background/95 backdrop-blur-sm px-4 py-3">
          <div className="container mx-auto max-w-3xl">
            <div className="flex gap-2">
              <div className="flex-1 relative">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && handleSend()}
                  placeholder="Ask any academic doubt..."
                  className="w-full px-4 py-3 pr-12 rounded-xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  disabled={isTyping}
                />
              </div>
              <Button
                onClick={() => handleSend()}
                disabled={!input.trim() || isTyping}
                className="w-11 h-11 p-0 bg-gradient-to-r from-blue-600 to-violet-600 hover:from-blue-700 hover:to-violet-700 text-white border-0 flex-shrink-0"
              >
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
