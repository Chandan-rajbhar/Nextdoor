import { ArrowLeft, Bell } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { BrandLogo } from './BrandLogo';
import { UserAvatar } from './UserAvatar';
import { SkeletonBlock } from './LoadingSkeleton';

export function AppHeader({
  showBack = false,
  rightAction = null,
}) {
  const navigate = useNavigate();
  const { user, unreadNotificationsCount, resourceStates } = useApp();
  const isProfileLoading = !user || resourceStates?.profile?.status === 'loading';

  return (
    <header className="shrink-0 z-30 flex items-center justify-between gap-2 px-4 h-14 pt-0.5 bg-white/95 backdrop-blur-md border-b border-[#E5E8EB] shadow-[0_2px_10px_rgba(0,0,0,0.03)]">
      <div className="flex items-center gap-2 min-w-0">
        {showBack && (
          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="w-8 h-8 rounded-full flex items-center justify-center bg-[#F3F5F7] hover:bg-[#E5E8EB] active:scale-95 transition border border-[#E5E8EB] text-[#1D232A] cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
        )}

        <button
          type="button"
          onClick={() => navigate('/home')}
          aria-label="Nextdoor Home"
          className="flex items-center cursor-pointer focus:outline-none active:scale-95 transition"
        >
          <BrandLogo size="sm" />
        </button>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {rightAction}
        <button
          type="button"
          onClick={() => navigate('/notifications')}
          aria-label="Notifications"
          className="relative flex items-center justify-center w-8 h-8 rounded-full bg-[#F3F5F7] hover:bg-[#E5E8EB] active:scale-95 transition border border-[#E5E8EB] text-[#1D232A] cursor-pointer"
        >
          <Bell className="w-4 h-4" />
          {unreadNotificationsCount > 0 && (
            <span className="absolute -top-1 -right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#00B246] text-white text-[9px] font-bold flex items-center justify-center shadow-xs">
              {unreadNotificationsCount > 9 ? '9+' : unreadNotificationsCount}
            </span>
          )}
        </button>
        <button
          type="button"
          onClick={() => navigate('/profile')}
          aria-label="My Profile"
          className="flex items-center justify-center w-8 h-8 rounded-full bg-[#F3F5F7] hover:bg-[#E5E8EB] active:scale-95 transition border border-[#E5E8EB] overflow-hidden cursor-pointer"
        >
          {isProfileLoading ? (
            <SkeletonBlock className="w-full h-full rounded-full" />
          ) : (
            <UserAvatar src={user?.avatar} name={user?.name} className="!w-full !h-full" />
          )}
        </button>
      </div>
    </header>
  );
}
