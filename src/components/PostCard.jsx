import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
  MoreHorizontal,
  MapPin,
  Pencil,
  Trash2,
  Maximize2,
} from 'lucide-react';
import { UserAvatar } from './UserAvatar';
import { useApp } from '../context/AppContext';
import { ConfirmationModal } from './ConfirmationModal';

const CATEGORY_STYLES = {
  'Lost & Found': 'bg-amber-50 text-amber-700 border-amber-200',
  'Safety Alert': 'bg-red-50 text-red-700 border-red-200',
  Recommendation: 'bg-[#E8F8EE] text-[#008A37] border-[#00B246]/20',
  'Help Needed': 'bg-blue-50 text-blue-700 border-blue-200',
  'Community News': 'bg-purple-50 text-purple-700 border-purple-200',
  General: 'bg-[#F3F5F7] text-[#4B5563] border-[#E5E8EB]',
};

export function PostCard({ post, onEdit }) {
  const navigate = useNavigate();
  const { user, toggleLikePost, toggleSavePost, deletePost, showToast, setFullscreenVideo } = useApp();
  const [menuOpen, setMenuOpen] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const isOwnPost = post.authorId === user?.id;

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${post.authorName}: ${post.text.slice(0, 80)}...`).catch(() => { });
    }
    showToast('Post link copied to share');
  };

  return (
    <article className="bg-white rounded-2xl border border-[#E5E8EB] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <UserAvatar src={post.authorAvatar} name={post.authorName} size="md" />
          <div className="min-w-0">
            <h3 className="text-sm font-bold text-[#1D232A] truncate">{post.authorName}</h3>
            <p className="text-xs text-[#646E78] truncate">
              {post.neighborhood} · {post.createdAt}
            </p>
          </div>
        </div>

        <div className="relative flex items-center gap-1.5 shrink-0">
          <span
            className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${CATEGORY_STYLES[post.category] || CATEGORY_STYLES.General
              }`}
          >
            {post.category}
          </span>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Post options"
            className="w-8 h-8 rounded-full flex items-center justify-center text-[#646E78] hover:bg-[#F3F5F7] cursor-pointer"
          >
            <MoreHorizontal className="w-4 h-4" />
          </button>

          {menuOpen && (
            <div className="absolute right-0 top-9 z-20 w-40 bg-white rounded-xl shadow-lg border border-[#E5E8EB] py-1 text-sm">
              <button
                type="button"
                onClick={() => {
                  toggleSavePost(post.id);
                  setMenuOpen(false);
                }}
                className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F3F5F7] text-[#1D232A] cursor-pointer"
              >
                <Bookmark className="w-4 h-4" />
                <span>{post.savedByMe ? 'Unsave post' : 'Save post'}</span>
              </button>
              {isOwnPost && onEdit && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    onEdit(post);
                  }}
                  className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-[#F3F5F7] text-[#1D232A] cursor-pointer"
                >
                  <Pencil className="w-4 h-4" />
                  <span>Edit post</span>
                </button>
              )}
              {isOwnPost && (
                <button
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    setConfirmDelete(true);
                  }}
                  className="w-full px-3 py-2 text-left flex items-center gap-2 hover:bg-red-50 text-red-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Delete post</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Body */}
      <p className="text-sm text-[#1D232A] leading-relaxed mt-3 whitespace-pre-line">{post.text}</p>

      {post.location && (
        <div className="inline-flex items-center gap-1 text-xs text-[#646E78] mt-2 bg-[#F3F5F7] px-2.5 py-1 rounded-full">
          <MapPin className="w-3 h-3 text-[#00B246]" />
          <span>{post.location}</span>
        </div>
      )}

      {post.images && post.images.length > 0 && (
        <div className={`mt-3 grid gap-1.5 ${post.images.length > 1 ? 'grid-cols-2' : 'grid-cols-1'}`}>
          {post.images.map((img, i) => (
            <img
              key={i}
              src={img}
              alt="Post attachment"
              className="w-full max-h-60 object-cover object-top rounded-xl bg-[#F3F5F7]"
            />
          ))}
        </div>
      )}

      {post.video && (
        <div className="relative mt-3 rounded-xl overflow-hidden bg-black">
          <video
            src={post.video}
            controls
            playsInline
            controlsList="nofullscreen"
            className="w-full max-h-60 object-contain"
          />
          <button
            type="button"
            onClick={() => setFullscreenVideo(post.video)}
            aria-label="Expand video inside app"
            className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/65 hover:bg-black/85 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 mt-3 border-t border-[#F0F2F4]">
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => toggleLikePost(post.id)}
            className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${post.likedByMe
              ? 'bg-[#E8F8EE] text-[#00B246]'
              : 'text-[#646E78] hover:bg-[#F3F5F7]'
              }`}
          >
            <Heart className={`w-4 h-4 ${post.likedByMe ? 'fill-[#00B246]' : ''}`} />
            <span>{post.likes}</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(`/post/${post.id}/comments`)}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#646E78] hover:bg-[#F3F5F7] transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>{post.comments.length}</span>
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-xs font-semibold text-[#646E78] hover:bg-[#F3F5F7] transition-colors cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => toggleSavePost(post.id)}
          aria-label="Save post"
          className={`p-1.5 rounded-full transition-colors cursor-pointer ${post.savedByMe ? 'text-[#00B246] bg-[#E8F8EE]' : 'text-[#646E78] hover:bg-[#F3F5F7]'
            }`}
        >
          <Bookmark className={`w-4 h-4 ${post.savedByMe ? 'fill-[#00B246]' : ''}`} />
        </button>
      </div>

      <ConfirmationModal
        isOpen={confirmDelete}
        title="Delete post?"
        message="This will remove your post from the neighborhood feed."
        confirmLabel="Delete"
        destructive
        onConfirm={() => {
          deletePost(post.id);
          setConfirmDelete(false);
        }}
        onCancel={() => setConfirmDelete(false)}
      />
    </article>
  );
}
