import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MessageCircle, Send } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { UserAvatar } from '../components/UserAvatar';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { PostCommentsSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

export default function PostComments() {
  const { postId } = useParams();
  const navigate = useNavigate();
  const { posts, addPostComment } = useApp();
  const { isLoading, isError, error, retry } = useResource('feed');
  const [commentText, setCommentText] = useState('');

  const post = posts.find((p) => p.id === postId);

  if (isLoading) {
    return (
      <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
        <PostCommentsSkeleton />
      </MobileLayout>
    );
  }

  if (isError) {
    return (
      <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
        <div className="p-4">
          <ErrorState
            title="Unable to load comments"
            description={error || 'We couldn’t load this post and its comments.'}
            onRetry={retry}
          />
        </div>
      </MobileLayout>
    );
  }

  if (!post) {
    return (
      <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
        <div className="p-4">
          <EmptyState
            icon={MessageCircle}
            title="Post not found"
            description="This post may have been deleted."
            actionLabel="Back to Home"
            onAction={() => navigate('/home', { replace: true })}
          />
        </div>
      </MobileLayout>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    addPostComment(post.id, commentText);
    setCommentText('');
  };

  return (
    <MobileLayout
      noScroll
      headerProps={{ showBack: true }}
      hideBottomNav
    >
      <div className="h-full flex flex-col justify-between overflow-hidden">
        <div className="flex-1 min-h-0 overflow-y-auto p-4 space-y-3">
          {/* Original Post Card Summary */}
          <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-center gap-2.5 mb-2">
              <UserAvatar src={post.authorAvatar} name={post.authorName} size="sm" />
              <div className="min-w-0">
                <p className="text-xs font-bold text-[#1D232A] truncate">{post.authorName}</p>
                <p className="text-[11px] text-[#646E78] truncate">
                  {post.neighborhood} · {post.createdAt}
                </p>
              </div>
            </div>
            <p className="text-xs text-[#1D232A] leading-relaxed">{post.text}</p>
          </div>

          <div className="flex items-center justify-between px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-[#646E78]">
              Comments ({post.comments.length})
            </h2>
          </div>

          {post.comments.length === 0 ? (
            <div className="text-center py-8 bg-white rounded-2xl border border-[#E5E8EB]">
              <MessageCircle className="w-8 h-8 text-[#CBD5E1] mx-auto mb-2" />
              <p className="text-xs font-semibold text-[#1D232A]">No comments yet</p>
              <p className="text-[11px] text-[#646E78] mt-0.5">
                Be the first neighbor to reply!
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {post.comments.map((c) => (
                <div key={c.id} className="flex items-start gap-2.5">
                  <UserAvatar src={c.authorAvatar} name={c.authorName} size="sm" />
                  <div className="flex-1 bg-white rounded-2xl rounded-tl-xs border border-[#E5E8EB] px-3.5 py-2.5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#1D232A]">{c.authorName}</span>
                      <span className="text-[10px] text-[#646E78]">{c.createdAt}</span>
                    </div>
                    <p className="text-xs text-[#1D232A] mt-1 leading-relaxed">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Floating Pill Reply Bar */}
        <div className="px-3 pt-1.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#F3F5F7] via-[#F3F5F7]/95 to-transparent shrink-0">
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-1.5 bg-white rounded-full border border-[#DCE2E8] shadow-[0_6px_20px_rgba(15,23,42,0.08)] p-1.5"
          >
            <input
              type="text"
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a neighborly reply..."
              className="flex-1 bg-transparent text-xs text-[#1D232A] placeholder:text-[#646E78] px-3 py-1.5 focus:outline-none"
            />
            <button
              type="submit"
              disabled={!commentText.trim()}
              aria-label="Send comment"
              className="w-8 h-8 rounded-full bg-[#00A843] text-white flex items-center justify-center disabled:bg-[#E5E8EB] disabled:text-[#94A3B8] shrink-0 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          </form>
        </div>
      </div>
    </MobileLayout>
  );
}
