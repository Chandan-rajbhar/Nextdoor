import { useState, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { MapPin, Users, Send, Video, ImagePlus, X } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { UserAvatar } from '../components/UserAvatar';
import { HorizontalScrollStrip } from '../components/HorizontalScrollStrip';
import { Select } from '../components/ui/Select';
import { useApp } from '../context/AppContext';

const CATEGORIES = [
  'General',
  'Help Needed',
  'Recommendation',
  'Lost & Found',
  'Safety Alert',
  'Community News',
];

export default function CreatePost() {
  const navigate = useNavigate();
  const routeLocation = useLocation();
  const existingPost = routeLocation.state?.editPost || null;

  const { user, neighborhoods, createPost, editPost } = useApp();

  const [text, setText] = useState(existingPost?.text || '');
  const [category, setCategory] = useState(existingPost?.category || 'General');
  const [audience, setAudience] = useState(
    existingPost?.neighborhood || user?.neighborhood || 'Maplewood Heights'
  );
  const [locationText, setLocationText] = useState(existingPost?.location || '');
  const [images, setImages] = useState(existingPost?.images || []);
  const [video, setVideo] = useState(existingPost?.video || null);
  const [error, setError] = useState('');

  const photoInputRef = useRef(null);
  const videoInputRef = useRef(null);

  const handlePhotoFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.slice(0, 3 - images.length).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setImages((prev) => [...prev, reader.result].slice(0, 3));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const handleVideoFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setVideo(URL.createObjectURL(file));
    e.target.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() && images.length === 0 && !video) {
      setError('Please write something or attach a photo/video before posting.');
      return;
    }
    if (existingPost) {
      editPost(existingPost.id, {
        text: text.trim(),
        category,
        neighborhood: audience,
        location: locationText.trim(),
        images,
        video,
      });
    } else {
      createPost({
        text: text.trim(),
        category,
        audience,
        location: locationText.trim(),
        images,
        video,
      });
    }
    navigate('/home', { replace: true });
  };

  return (
    <MobileLayout
      noScroll
      headerProps={{
        showBack: true,
      }}
      hideBottomNav
    >
      <form onSubmit={handleSubmit} className="h-full flex flex-col justify-between overflow-hidden">
        <div className="flex-1 min-h-0 px-4 py-3 flex flex-col gap-3 overflow-y-auto">
          {error && (
            <div className="px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700 shrink-0">
              {error}
            </div>
          )}

          {/* Author + Message Composer Card */}
          <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3.5 flex flex-col gap-2.5 shadow-[0_1px_3px_rgba(15,23,42,0.04)] shrink-0">
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-[#F0F2F4]">
              <div className="flex items-center gap-2.5 min-w-0">
                <UserAvatar src={user?.avatar} name={user?.name} size="sm" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[#1D232A] truncate">
                    {user?.name || 'Neighbor'}
                  </p>
                  <p className="text-[11px] text-[#00A843] font-medium truncate">
                    {existingPost ? 'Editing post' : `Posting to ${audience}`}
                  </p>
                </div>
              </div>
              <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-[#E8F8EE] text-[#008A37] shrink-0">
                {category}
              </span>
            </div>

            <textarea
              rows={3}
              value={text}
              onChange={(e) => {
                setText(e.target.value);
                if (error) setError('');
              }}
              placeholder="What's happening in the neighborhood?"
              className="w-full text-sm text-[#1D232A] placeholder:text-[#646E78] resize-none focus:outline-none leading-relaxed"
            />

            {/* Media Previews */}
            {images.length > 0 && (
              <div className="grid grid-cols-3 gap-2 shrink-0">
                {images.map((src, idx) => (
                  <div
                    key={idx}
                    className="relative aspect-square rounded-xl overflow-hidden bg-[#F3F5F7] border border-[#E5E8EB]"
                  >
                    <img
                      src={src}
                      alt={`Upload ${idx + 1}`}
                      className="w-full h-full object-cover object-top"
                    />
                    <button
                      type="button"
                      onClick={() => setImages((prev) => prev.filter((_, i) => i !== idx))}
                      aria-label="Remove image"
                      className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}

            {video && (
              <div className="relative rounded-xl overflow-hidden bg-black border border-[#E5E8EB] shrink-0">
                <video src={video} controls playsInline className="w-full max-h-36 object-contain" />
                <button
                  type="button"
                  onClick={() => setVideo(null)}
                  aria-label="Remove video"
                  className="absolute top-2 right-2 w-7 h-7 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            {/* Side-by-side Photo & Video Buttons */}
            <input
              ref={photoInputRef}
              type="file"
              accept="image/*"
              multiple
              onChange={handlePhotoFiles}
              className="hidden"
            />
            <input
              ref={videoInputRef}
              type="file"
              accept="video/*"
              onChange={handleVideoFile}
              className="hidden"
            />
            <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#F0F2F4] shrink-0">
              <button
                type="button"
                disabled={images.length >= 3}
                onClick={() => photoInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F3F5F7] hover:bg-[#E8F8EE] text-xs font-semibold text-[#1D232A] hover:text-[#00A843] disabled:opacity-45 transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4 text-[#00A843]" />
                <span>Photos ({images.length}/3)</span>
              </button>

              <button
                type="button"
                onClick={() => videoInputRef.current?.click()}
                className="flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#F3F5F7] hover:bg-[#E8F8EE] text-xs font-semibold text-[#1D232A] hover:text-[#00A843] transition-colors cursor-pointer"
              >
                <Video className="w-4 h-4 text-[#00A843]" />
                <span>{video ? 'Replace Video' : 'Add Video'}</span>
              </button>
            </div>
          </div>

          {/* Post Details Card */}
          <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3.5 space-y-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)] shrink-0">
            <div>
              <label className="block text-xs font-bold text-[#1D232A] mb-1.5">Post category</label>
              <HorizontalScrollStrip className="flex items-center gap-1.5 py-0.5">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${category === cat
                      ? 'bg-[#00A843] text-white shadow-xs'
                      : 'bg-[#F3F5F7] text-[#4B5563] hover:bg-[#E5E8EB]'
                      }`}
                  >
                    {cat}
                  </button>
                ))}
              </HorizontalScrollStrip>
            </div>

            <div className="space-y-2.5">
              <div>
                <label className="block text-xs font-bold text-[#1D232A] mb-1 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-[#00A843]" />
                  <span>Audience / Neighborhood</span>
                </label>
                <Select
                  value={audience}
                  onChange={setAudience}
                  options={[
                    ...neighborhoods.map((n) => ({ value: n.name, label: n.name })),
                    { value: 'Nearby Neighborhoods', label: 'Nearby Neighborhoods' },
                  ]}
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#1D232A] mb-1 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#00A843]" />
                  <span>Add location (optional)</span>
                </label>
                <input
                  type="text"
                  value={locationText}
                  onChange={(e) => setLocationText(e.target.value)}
                  placeholder="e.g. Cedar & 14th Ave"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] border border-[#E5E8EB] text-xs text-[#1D232A] focus:bg-white focus:border-[#00B246] focus:outline-none transition-colors"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Action Dock */}
        <div className="px-4 py-2.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-white/95 backdrop-blur-md border-t border-[#E5E8EB] shrink-0">
          <button
            type="submit"
            className="w-full py-2.5 px-4 rounded-full bg-gradient-to-r from-[#009E3D] to-[#00B246] hover:from-[#008A35] hover:to-[#009E3D] text-white text-xs font-bold tracking-wide flex items-center justify-center gap-1.5 transition-all active:scale-[0.98] shadow-xs cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{existingPost ? 'Save changes' : 'Post to neighborhood'}</span>
          </button>
        </div>
      </form>
    </MobileLayout>
  );
}
