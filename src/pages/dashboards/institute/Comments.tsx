import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, Calendar, Send, ShieldAlert, CheckCircle, Reply, Trash2, X } from 'lucide-react';
import DashboardLayout from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

interface ParentComment {
  id: string;
  parentName: string;
  studentName: string;
  commentText: string;
  date: string;
  replied: boolean;
  replyText?: string;
}

const initialComments: ParentComment[] = [
  { id: '1', parentName: 'Sunita Kapoor', studentName: 'Aryan Kapoor', commentText: 'Aryan is very happy with the Physics classes conducted by Dr. Anand Raman. However, can we get more practice worksheets for numerical problems?', date: '2026-06-08', replied: true, replyText: 'Hello Sunita, we have shared the worksheets list with Aryan. He can download them directly from the Courses panel.' },
  { id: '2', parentName: 'Rahul Verma', studentName: 'Priya Verma', commentText: 'Priya needs some support with Organic chemistry conversions. Is it possible to arrange a 1-on-1 trial tutorial slot this weekend?', date: '2026-06-09', replied: false },
  { id: '3', parentName: 'Mahesh Nair', studentName: 'Ananya Nair', commentText: 'Are the terminal examination timetables final? There is a national holiday clash on the 18th of July.', date: '2026-06-07', replied: false },
];

export default function InstituteComments() {
  const [comments, setComments] = useState<ParentComment[]>(initialComments);
  const [replyTarget, setReplyTarget] = useState<ParentComment | null>(null);
  const [typedReply, setTypedReply] = useState('');

  const handleSendReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!replyTarget || !typedReply.trim()) return;

    setComments(prev => prev.map(c =>
      c.id === replyTarget.id
        ? { ...c, replied: true, replyText: typedReply }
        : c
    ));

    toast.success(`Reply sent to ${replyTarget.parentName} successfully!`);
    setReplyTarget(null);
    setTypedReply('');
  };

  const handleDeleteComment = (id: string) => {
    setComments(prev => prev.filter(c => c.id !== id));
    toast.error('Feedback comment dismissed.');
  };

  return (
    <DashboardLayout title="Parents Feedback">
      <div className="space-y-6 max-w-4xl">
        <div className="bg-card border border-border rounded-xl p-5">
          <h3 className="font-semibold text-base mb-1">Feedback Hub</h3>
          <p className="text-xs text-muted-foreground mb-6">Review comments, suggestions, and queries sent by parents of registered students.</p>

          <div className="space-y-4">
            {comments.map((comment) => (
              <div key={comment.id} className="p-5 bg-muted/30 rounded-xl border border-border/50 space-y-4 relative group">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-semibold text-foreground">{comment.parentName}</h4>
                    <p className="text-[10px] text-muted-foreground mt-0.5">Parent of {comment.studentName}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] text-muted-foreground flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {comment.date}</span>
                    <Badge className={`text-[9px] border-0 capitalize font-medium ${
                      comment.replied ? 'bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400' : 'bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400'
                    }`}>
                      {comment.replied ? 'Replied' : 'Pending'}
                    </Badge>
                  </div>
                </div>

                <p className="text-xs text-foreground leading-relaxed">
                  "{comment.commentText}"
                </p>

                {comment.replied && comment.replyText && (
                  <div className="p-3 bg-card border border-border rounded-lg text-xs space-y-1">
                    <p className="font-semibold text-primary text-[10px] flex items-center gap-1">
                      <Reply className="w-3.5 h-3.5 rotate-180" /> Response:
                    </p>
                    <p className="text-muted-foreground italic leading-normal">
                      "{comment.replyText}"
                    </p>
                  </div>
                )}

                <div className="pt-2 border-t border-border/50 flex gap-2 justify-end">
                  <button onClick={() => handleDeleteComment(comment.id)} className="text-xs text-muted-foreground hover:text-destructive p-2.5 transition-colors">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                  {!comment.replied && (
                    <Button onClick={() => setReplyTarget(comment)} size="sm" className="h-8 text-xs gap-1.5 bg-primary text-white border-0 shadow-sm">
                      <Reply className="w-3.5 h-3.5 rotate-180" /> Reply Parent
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reply Modal */}
      <AnimatePresence>
        {replyTarget && (
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setReplyTarget(null)}
            />
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-card border border-border w-full max-w-md rounded-2xl p-6 shadow-2xl relative z-10 space-y-4"
            >
              <div className="flex justify-between items-start">
                <h3 className="font-heading font-bold text-base flex items-center gap-1.5">
                  <MessageSquare className="w-5 h-5 text-primary" /> Draft Reply
                </h3>
                <button onClick={() => setReplyTarget(null)} className="text-muted-foreground hover:text-foreground">
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-3 bg-muted rounded-lg text-xs">
                <p className="font-semibold">{replyTarget.parentName}</p>
                <p className="text-muted-foreground mt-1">"{replyTarget.commentText}"</p>
              </div>

              <form onSubmit={handleSendReply} className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-foreground">Reply Message</label>
                  <textarea
                    placeholder="Type your response to the parent here..."
                    rows={4}
                    className="w-full bg-muted border border-border rounded-lg p-2.5 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary focus:border-transparent resize-none"
                    value={typedReply}
                    onChange={e => setTypedReply(e.target.value)}
                    required
                  />
                </div>

                <div className="pt-2 flex gap-2">
                  <Button type="button" variant="ghost" onClick={() => setReplyTarget(null)} className="w-full text-xs">
                    Cancel
                  </Button>
                  <Button type="submit" className="w-full text-xs bg-gradient-to-r from-blue-600 to-violet-600 text-white border-0 shadow-glow gap-1">
                    <Send className="w-3.5 h-3.5" /> Send Reply
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </DashboardLayout>
  );
}
