import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  MapPin,
  Calendar,
  Pencil,
  Settings,
  Shield,
  Bell,
  HelpCircle,
  FileText,
  LogOut,
  ChevronRight,
  X,
  Camera,
} from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { UserAvatar } from '../components/UserAvatar';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { BottomSheet } from '../components/BottomSheet';
import { HorizontalScrollStrip } from '../components/HorizontalScrollStrip';
import { Select } from '../components/ui/Select';
import { ErrorState } from '../components/ErrorState';
import { ProfileSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const PROFILE_TABS = [
  'My Posts',
  'My Listings',
  'My Events',
  'My Groups',
  'Saved Posts',
  'Saved Businesses',
];

export default function Profile() {
  const navigate = useNavigate();
  const {
    user,
    neighborhoods,
    posts,
    listings,
    events,
    groups,
    businesses,
    updateProfile,
    logout,
    preferences,
    setPreferences,
    showToast,
  } = useApp();
  const { isLoading, isError, error, retry } = useResource('profile');

  const [sectionView, setSectionView] = useState('settings'); // 'settings' | 'activity'
  const [activeTab, setActiveTab] = useState('My Posts');
  const [editOpen, setEditOpen] = useState(false);
  const [settingsModal, setSettingsModal] = useState(null);
  const [confirmLogout, setConfirmLogout] = useState(false);

  const [editName, setEditName] = useState(user?.name || '');
  const [editBio, setEditBio] = useState(user?.bio || '');
  const [editNeighborhood, setEditNeighborhood] = useState(user?.neighborhood || 'Maplewood Heights');
  const [editAvatar, setEditAvatar] = useState(user?.avatar || '');
  const avatarInputRef = useRef(null);
  const quickAvatarInputRef = useRef(null);

  const myPosts = posts.filter((p) => p.authorId === user?.id);
  const myListings = listings.filter((l) => l.sellerId === user?.id);
  const myEvents = events.filter((e) => e.organizerId === user?.id || e.status === 'going');
  const myGroups = groups.filter((g) => g.joined);
  const savedPosts = posts.filter((p) => p.savedByMe);
  const savedBusinesses = businesses.filter((b) => b.savedByMe);
  const savedTotal = savedPosts.length + savedBusinesses.length;

  const resizeAvatarImage = (file, callback) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result !== 'string') return;
      const img = new Image();
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        const minDim = Math.min(img.width, img.height);
        const sx = (img.width - minDim) / 2;
        const sy = 0;
        ctx.drawImage(img, sx, sy, minDim, minDim, 0, 0, size, size);
        callback(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  };

  const handleAvatarFile = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    resizeAvatarImage(file, (dataUrl) => setEditAvatar(dataUrl));
    e.target.value = '';
  };

  const handleQuickAvatarUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    resizeAvatarImage(file, (dataUrl) => {
      updateProfile({ avatar: dataUrl });
      setEditAvatar(dataUrl);
    });
    e.target.value = '';
  };

  const handleSaveProfile = (e) => {
    e.preventDefault();
    if (!editName.trim()) return;
    updateProfile({
      name: editName.trim(),
      bio: editBio.trim(),
      neighborhood: editNeighborhood,
      avatar: editAvatar,
    });
    setEditOpen(false);
  };

  const openEdit = () => {
    setEditName(user?.name || '');
    setEditBio(user?.bio || '');
    setEditNeighborhood(user?.neighborhood || 'Maplewood Heights');
    setEditAvatar(user?.avatar || '');
    setEditOpen(true);
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'My Posts':
        return myPosts.length === 0 ? (
          <p className="text-xs text-[#646E78] py-6 text-center">You haven&apos;t published any posts yet.</p>
        ) : (
          myPosts.slice(0, 4).map((p) => (
            <div key={p.id} className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E8EB]">
              <p className="text-[11px] font-bold text-[#00B246]">{p.category} · {p.createdAt}</p>
              <p className="text-xs text-[#1D232A] mt-0.5 line-clamp-1">{p.text}</p>
            </div>
          ))
        );
      case 'My Listings':
        return myListings.length === 0 ? (
          <p className="text-xs text-[#646E78] py-6 text-center">No active marketplace listings.</p>
        ) : (
          myListings.slice(0, 4).map((l) => (
            <button
              key={l.id}
              type="button"
              onClick={() => navigate('/marketplace')}
              className="w-full text-left p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E8EB] flex items-center justify-between cursor-pointer"
            >
              <span className="text-xs font-bold text-[#1D232A] truncate">{l.title}</span>
              <span className="text-xs font-bold text-[#00B246] shrink-0">
                {l.isFree ? 'FREE' : `$${l.price}`}
              </span>
            </button>
          ))
        );
      case 'My Events':
        return myEvents.length === 0 ? (
          <p className="text-xs text-[#646E78] py-6 text-center">No upcoming events.</p>
        ) : (
          myEvents.slice(0, 4).map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => navigate('/events')}
              className="w-full text-left p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E8EB] cursor-pointer"
            >
              <p className="text-xs font-bold text-[#1D232A] truncate">{ev.title}</p>
              <p className="text-[11px] text-[#646E78]">{ev.date} · {ev.location}</p>
            </button>
          ))
        );
      case 'My Groups':
        return myGroups.length === 0 ? (
          <p className="text-xs text-[#646E78] py-6 text-center">You haven&apos;t joined any groups yet.</p>
        ) : (
          myGroups.slice(0, 4).map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => navigate('/groups')}
              className="w-full text-left p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E8EB] flex items-center justify-between cursor-pointer"
            >
              <span className="text-xs font-bold text-[#1D232A]">{g.name}</span>
              <span className="text-[11px] text-[#646E78]">{g.memberCount} members</span>
            </button>
          ))
        );
      case 'Saved Posts':
        return savedPosts.length === 0 ? (
          <p className="text-xs text-[#646E78] py-6 text-center">No saved posts yet.</p>
        ) : (
          savedPosts.slice(0, 4).map((p) => (
            <div key={p.id} className="p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E8EB]">
              <p className="text-xs font-bold text-[#1D232A]">{p.authorName}</p>
              <p className="text-xs text-[#4B5563] mt-0.5 line-clamp-1">{p.text}</p>
            </div>
          ))
        );
      case 'Saved Businesses':
        return savedBusinesses.length === 0 ? (
          <p className="text-xs text-[#646E78] py-6 text-center">No saved businesses yet.</p>
        ) : (
          savedBusinesses.slice(0, 4).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => navigate('/businesses')}
              className="w-full text-left p-3 bg-[#F8FAFC] rounded-xl border border-[#E5E8EB] flex items-center justify-between cursor-pointer"
            >
              <span className="text-xs font-bold text-[#1D232A]">{b.name}</span>
              <span className="text-[11px] text-[#00B246] font-semibold">{b.category}</span>
            </button>
          ))
        );
      default:
        return null;
    }
  };

  const SETTINGS_ITEMS = [
    { id: 'account', label: 'Account Settings', icon: Settings },
    { id: 'privacy', label: 'Privacy Settings', icon: Shield },
    { id: 'notifications', label: 'Notification Preferences', icon: Bell },
    { id: 'neighborhood', label: 'Neighborhood Settings', icon: MapPin },
    { id: 'help', label: 'Help & Support', icon: HelpCircle },
    { id: 'terms', label: 'Terms & Privacy', icon: FileText },
  ];

  return (
    <MobileLayout noScroll>
      {isLoading ? (
        <ProfileSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load profile"
            description={error || 'We couldn’t load your profile details right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        {/* Hero Profile Card */}
        <div className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden shadow-[0_1px_3px_rgba(0,0,0,0.04)] shrink-0">
          <div className="h-12 bg-gradient-to-r from-[#047A2D] via-[#00A843] to-[#13B84E]" />
          <div className="px-4 pb-3.5 -mt-8 flex flex-col items-center text-center">
            <input
              ref={quickAvatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleQuickAvatarUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => quickAvatarInputRef.current?.click()}
              aria-label="Upload profile picture"
              className="relative group rounded-full cursor-pointer focus:outline-none"
            >
              <UserAvatar
                src={user?.avatar}
                name={user?.name}
                size="lg"
                className="ring-4 ring-white shadow-sm"
              />
              <span className="absolute bottom-0 right-0 w-5 h-5 rounded-full bg-[#00A843] text-white ring-2 ring-white flex items-center justify-center shadow-xs group-hover:scale-110 transition-transform">
                <Camera className="w-3 h-3" />
              </span>
            </button>
            <h2 className="text-base font-bold text-[#1D232A] mt-1.5 leading-tight">{user?.name}</h2>
            <p className="text-[11px] text-[#646E78] flex items-center gap-1 mt-0.5">
              <MapPin className="w-3 h-3 text-[#00B246] shrink-0" />
              <span>{user?.neighborhood || 'Maplewood Heights'}</span>
              <span>·</span>
              <Calendar className="w-3 h-3 shrink-0" />
              <span>Since {user?.memberSince || 'March 2024'}</span>
            </p>

            {/* Quick Community Stats */}
            <div className="grid grid-cols-3 w-full mt-2.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#E5E8EB] divide-x divide-[#E5E8EB]">
              <div>
                <p className="text-xs font-extrabold text-[#1D232A]">{myPosts.length}</p>
                <p className="text-[10px] font-medium text-[#646E78]">Posts</p>
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#1D232A]">{myGroups.length}</p>
                <p className="text-[10px] font-medium text-[#646E78]">Groups</p>
              </div>
              <div>
                <p className="text-xs font-extrabold text-[#1D232A]">{savedTotal}</p>
                <p className="text-[10px] font-medium text-[#646E78]">Saved</p>
              </div>
            </div>

            <button
              type="button"
              onClick={openEdit}
              className="w-full mt-2.5 py-2 rounded-full bg-[#00A843] hover:bg-[#00943A] text-xs font-bold text-white flex items-center justify-center gap-1.5 transition-colors shadow-xs cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" />
              <span>Edit Profile</span>
            </button>
          </div>
        </div>

        {/* Segmented Control */}
        <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-full border border-[#E5E8EB] shadow-[0_1px_2px_rgba(0,0,0,0.03)] shrink-0">
          <button
            type="button"
            onClick={() => setSectionView('settings')}
            className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${sectionView === 'settings'
              ? 'bg-[#00A843] text-white shadow-xs'
              : 'text-[#646E78] hover:text-[#1D232A]'
              }`}
          >
            Menu & Settings
          </button>
          <button
            type="button"
            onClick={() => setSectionView('activity')}
            className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${sectionView === 'activity'
              ? 'bg-[#00A843] text-white shadow-xs'
              : 'text-[#646E78] hover:text-[#1D232A]'
              }`}
          >
            My Activity & Saved
          </button>
        </div>

        {/* Lower Panel filling remaining viewport cleanly */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {sectionView === 'activity' ? (
            <div className="flex-1 bg-white rounded-2xl border border-[#E5E8EB] p-3 flex flex-col gap-2.5 overflow-hidden">
              <HorizontalScrollStrip className="flex gap-1.5 pb-0.5 shrink-0">
                {PROFILE_TABS.map((tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveTab(tab)}
                    className={`shrink-0 px-3 py-1.5 rounded-full text-[11px] font-semibold transition-colors cursor-pointer ${activeTab === tab
                      ? 'bg-[#00B246] text-white'
                      : 'bg-[#F3F5F7] text-[#4B5563] hover:bg-[#E5E8EB]'
                      }`}
                  >
                    {tab}
                  </button>
                ))}
              </HorizontalScrollStrip>
              <div className="flex-1 min-h-0 space-y-2 overflow-hidden">{renderTabContent()}</div>
            </div>
          ) : (
            <div className="flex-1 bg-white rounded-2xl border border-[#E5E8EB] divide-y divide-[#F0F2F4] flex flex-col justify-between overflow-hidden">
              {SETTINGS_ITEMS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSettingsModal(id)}
                  className="flex-1 w-full px-3.5 flex items-center justify-between text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                >
                  <span className="flex items-center gap-3 text-xs font-semibold text-[#1D232A]">
                    <span className="w-7 h-7 rounded-lg bg-[#E8F8EE] text-[#00A843] flex items-center justify-center shrink-0">
                      <Icon className="w-3.5 h-3.5" />
                    </span>
                    {label}
                  </span>
                  <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                </button>
              ))}
              <button
                type="button"
                onClick={() => setConfirmLogout(true)}
                className="flex-1 w-full px-3.5 flex items-center justify-between text-left hover:bg-red-50 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 text-xs font-bold text-red-600">
                  <span className="w-7 h-7 rounded-lg bg-red-50 text-red-600 flex items-center justify-center shrink-0">
                    <LogOut className="w-3.5 h-3.5" />
                  </span>
                  Logout
                </span>
                <ChevronRight className="w-4 h-4 text-red-300" />
              </button>
            </div>
          )}
        </div>
      </div>
      )}

      {/* Edit Profile Sheet */}
      <BottomSheet isOpen={editOpen} onClose={() => setEditOpen(false)}>
        <form onSubmit={handleSaveProfile} className="p-5 space-y-4 overflow-y-auto">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-[#1D232A]">Edit Profile</h3>
            <button
              type="button"
              onClick={() => setEditOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-3">
            <UserAvatar src={editAvatar} name={editName} size="lg" />
            <input
              ref={avatarInputRef}
              type="file"
              accept="image/*"
              onChange={handleAvatarFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => avatarInputRef.current?.click()}
              className="px-3.5 py-2 rounded-full bg-[#F3F5F7] text-xs font-semibold text-[#1D232A] flex items-center gap-1.5 hover:bg-[#E5E8EB] cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Change photo</span>
            </button>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D232A] mb-1">Full name</label>
            <input
              type="text"
              required
              value={editName}
              onChange={(e) => setEditName(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D232A] mb-1">Neighborhood</label>
            <Select
              value={editNeighborhood}
              onChange={setEditNeighborhood}
              options={neighborhoods.map((n) => ({ value: n.name, label: n.name }))}
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#1D232A] mb-1">Bio</label>
            <textarea
              rows={3}
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#00B246]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-full bg-[#00B246] text-white text-sm font-bold hover:bg-[#00943A] cursor-pointer"
          >
            Save Profile
          </button>
        </form>
      </BottomSheet>

      {/* Settings Sheet */}
      <BottomSheet isOpen={Boolean(settingsModal)} onClose={() => setSettingsModal(null)}>
        {settingsModal && (
          <div className="p-5 space-y-4 overflow-y-auto">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-[#1D232A] capitalize">
                {settingsModal} Settings
              </h3>
              <button
                type="button"
                onClick={() => setSettingsModal(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {settingsModal === 'notifications' && (
              <div className="space-y-3 text-xs">
                {[
                  { key: 'pushAlerts', label: 'Urgent neighborhood safety alerts' },
                  { key: 'emailDigest', label: 'Daily neighborhood email digest' },
                  { key: 'messageNotifications', label: 'Direct message notifications' },
                ].map((item) => (
                  <label key={item.key} className="flex items-center justify-between py-1.5 cursor-pointer">
                    <span className="font-medium text-[#1D232A]">{item.label}</span>
                    <input
                      type="checkbox"
                      checked={preferences[item.key]}
                      onChange={(e) =>
                        setPreferences((prev) => ({ ...prev, [item.key]: e.target.checked }))
                      }
                      className="accent-[#00B246] w-4 h-4"
                    />
                  </label>
                ))}
              </div>
            )}

            {settingsModal === 'privacy' && (
              <div className="space-y-3 text-xs">
                <label className="flex items-center justify-between py-1.5 cursor-pointer">
                  <span className="font-medium text-[#1D232A]">Show profile to neighbors only</span>
                  <input
                    type="checkbox"
                    checked={preferences.showNeighborhoodOnly}
                    onChange={(e) =>
                      setPreferences((prev) => ({ ...prev, showNeighborhoodOnly: e.target.checked }))
                    }
                    className="accent-[#00B246] w-4 h-4"
                  />
                </label>
                <p className="text-[#646E78]">
                  Your exact street address is never displayed publicly to other neighbors.
                </p>
              </div>
            )}

            {settingsModal === 'account' && (
              <div className="space-y-2 text-xs text-[#4B5563]">
                <p><span className="font-semibold text-[#1D232A]">Email:</span> {user?.email}</p>
                <p><span className="font-semibold text-[#1D232A]">Phone:</span> {user?.phone || 'Not set'}</p>
                <p><span className="font-semibold text-[#1D232A]">Status:</span> {user?.verificationStatus}</p>
              </div>
            )}

            {settingsModal === 'neighborhood' && (
              <div className="space-y-3 text-xs">
                <p className="text-[#4B5563]">
                  Current neighborhood: <span className="font-bold text-[#1D232A]">{user?.neighborhood}</span>
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsModal(null);
                    navigate('/onboarding');
                  }}
                  className="w-full py-2.5 rounded-full bg-[#00B246] text-white font-bold cursor-pointer"
                >
                  Change / Update Address
                </button>
              </div>
            )}

            {settingsModal === 'help' && (
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Need assistance with a neighborhood post, safety alert, or listing? Contact Nextdoor Community Support in the Help Center or report any post directly from its menu.
              </p>
            )}

            {settingsModal === 'terms' && (
              <p className="text-xs text-[#4B5563] leading-relaxed">
                Nextdoor Community Guidelines promote kindness, local trust, and respectful neighborly conversations. All demo data in this app is stored locally in your browser.
              </p>
            )}

            <button
              type="button"
              onClick={() => {
                setSettingsModal(null);
                showToast('Preferences saved', 'info');
              }}
              className="w-full py-2.5 rounded-full bg-[#F3F5F7] text-xs font-bold text-[#1D232A] cursor-pointer"
            >
              Done
            </button>
          </div>
        )}
      </BottomSheet>

      <ConfirmationModal
        isOpen={confirmLogout}
        title="Log out?"
        message="You can sign back in anytime with your email or demo account."
        confirmLabel="Log out"
        destructive
        onConfirm={() => {
          setConfirmLogout(false);
          logout();
          navigate('/login', { replace: true });
        }}
        onCancel={() => setConfirmLogout(false)}
      />
    </MobileLayout>
  );
}
