'use client';

import React, { useState } from 'react';
import { Comment } from '@/types';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { MessageSquare, ThumbsUp, Send } from 'lucide-react';

interface CommentThreadProps {
  comments: Comment[];
  entityId?: string;
  onAddComment?: (text: string, parentId?: string) => void;
}

export const CommentThread: React.FC<CommentThreadProps> = ({ comments: initialComments, entityId = 'entity_1', onAddComment }) => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newText, setNewText] = useState('');
  const [replyToId, setReplyToId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newText.trim()) return;

    const newComment: Comment = {
      id: `c-${Date.now()}`,
      targetId: entityId,
      authorId: 'b-current',
      authorName: 'You (African Builder)',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=600&q=80',
      authorRole: 'Founder / Builder',
      content: newText,
      timestamp: 'Just now',
      likesCount: 0,
      parentId: replyToId || undefined
    };

    if (replyToId) {
      setComments((prev) =>
        prev.map((c) => {
          if (c.id === replyToId) {
            return { ...c, replies: [...(c.replies || []), newComment] };
          }
          return c;
        })
      );
      setReplyToId(null);
    } else {
      setComments((prev) => [newComment, ...prev]);
    }

    try {
      await fetch('/api/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          entityId,
          content: newText,
          authorName: 'You (African Builder)',
          authorRole: 'Founder / Builder',
        }),
      });
    } catch (e) {
      console.error('Failed to persist comment', e);
    }

    if (onAddComment) onAddComment(newText, replyToId || undefined);
    setNewText('');
  };

  return (
    <div className="space-y-6 pt-4">
      <div className="flex items-center gap-2 font-mono text-sm font-semibold text-[#1D1D1F] dark:text-white">
        <MessageSquare size={16} className="text-[#0071E3] dark:text-[#00D4FF]" />
        <span>Discussion ({comments.length})</span>
      </div>

      {/* Input box */}
      <form onSubmit={handleSubmit} className="space-y-3 font-mono">
        <textarea
          value={newText}
          onChange={(e) => setNewText(e.target.value)}
          placeholder={replyToId ? 'Write a reply...' : 'Join the discussion or ask a question...'}
          rows={3}
          className="w-full p-3.5 text-xs sm:text-sm bg-[#F5F5F7] dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl text-[#1D1D1F] dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#0071E3] dark:focus:border-[#00D4FF]"
        />
        <div className="flex justify-between items-center">
          {replyToId && (
            <button
              type="button"
              onClick={() => setReplyToId(null)}
              className="text-xs text-rose-500 hover:underline cursor-pointer"
            >
              Cancel reply
            </button>
          )}
          <div className="ml-auto">
            <Button variant="sea" size="sm" type="submit" rightIcon={<Send size={13} />}>
              Post Comment
            </Button>
          </div>
        </div>
      </form>

      {/* Comments List */}
      <div className="space-y-4">
        {comments.map((comment) => (
          <div key={comment.id} className="p-4 bg-white dark:bg-zinc-900/80 rounded-2xl border border-slate-200 dark:border-zinc-800 space-y-3 font-mono">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Avatar src={comment.authorAvatar} alt={comment.authorName} size="sm" />
                <div>
                  <div className="font-semibold text-xs text-[#1D1D1F] dark:text-white">{comment.authorName}</div>
                  <div className="text-[11px] text-slate-500 dark:text-zinc-400">{comment.authorRole} • {comment.timestamp}</div>
                </div>
              </div>
            </div>

            <p className="text-xs text-slate-700 dark:text-zinc-300 leading-relaxed font-sans">{comment.content}</p>

            <div className="flex items-center gap-4 text-xs font-mono text-slate-500 dark:text-zinc-400 pt-1">
              <button className="flex items-center gap-1 hover:text-[#0071E3] dark:hover:text-[#00D4FF]">
                <ThumbsUp size={12} />
                <span>{comment.likesCount}</span>
              </button>
              <button onClick={() => setReplyToId(comment.id)} className="hover:text-[#0071E3] dark:hover:text-[#00D4FF] cursor-pointer">
                Reply
              </button>
            </div>

            {/* Nested replies */}
            {comment.replies && comment.replies.length > 0 && (
              <div className="pl-6 border-l-2 border-slate-200 dark:border-zinc-800 space-y-3 pt-2">
                {comment.replies.map((reply) => (
                  <div key={reply.id} className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <Avatar src={reply.authorAvatar} alt={reply.authorName} size="sm" />
                      <span className="font-semibold text-xs text-[#1D1D1F] dark:text-white">{reply.authorName}</span>
                      <span className="text-[10px] text-slate-400 dark:text-zinc-500">• {reply.timestamp}</span>
                    </div>
                    <p className="text-xs text-slate-700 dark:text-zinc-300 pl-8 font-sans">{reply.content}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
