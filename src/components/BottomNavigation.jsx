import { Home, ShieldAlert, Compass, MessageCircle, User } from 'lucide-react';
import { NavLink, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';

const NAV_ITEMS = [
  { to: '/home', label: 'Home', icon: Home },
  { to: '/alerts', label: 'Alerts', icon: ShieldAlert },
  {
    to: '/explore',
    label: 'Explore',
    icon: Compass,
    matchPrefixes: ['/explore', '/news', '/ask', '/marketplace', '/groups', '/events', '/businesses'],
  },
  { to: '/messages', label: 'Messages', icon: MessageCircle },
  { to: '/profile', label: 'Profile', icon: User },
];

export function BottomNavigation() {
  const location = useLocation();
  const { unreadMessagesCount } = useApp();

  return (
    <nav
      aria-label="Main navigation"
      className="shrink-0 z-30 px-4 pt-1.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#F3F5F7] via-[#F3F5F7]/95 to-transparent"
    >
      <div className="grid grid-cols-5 items-center gap-1 max-w-md mx-auto bg-white/95 backdrop-blur-md rounded-full border border-[#E5E8EB] shadow-[0_7px_22px_rgba(0,0,0,0.08)] px-3 py-1.5">
        {NAV_ITEMS.map(({ to, label, icon: Icon, matchPrefixes }) => {
          const isMatch =
            location.pathname === to ||
            (matchPrefixes && matchPrefixes.some((p) => location.pathname.startsWith(p)));

          return (
            <NavLink
              key={to}
              to={to}
              aria-current={isMatch ? 'page' : undefined}
              className="relative flex flex-col items-center justify-center py-1 px-1 rounded-full focus:outline-none active:scale-92 transition-transform cursor-pointer"
            >
              {isMatch && (
                <span className="absolute inset-x-1.5 top-0.5 h-[26px] rounded-full bg-[#00B246]/12 transition-all duration-200" />
              )}
              <div className="relative z-10 h-[22px] flex items-center justify-center">
                <Icon
                  className={`w-[19px] h-[19px] transition-colors duration-200 ${
                    isMatch ? 'text-[#00B246]' : 'text-[#646E78]'
                  }`}
                  strokeWidth={isMatch ? 2.25 : 1.75}
                />
                {label === 'Messages' && unreadMessagesCount > 0 && (
                  <span className="absolute -top-1 -right-2.5 min-w-[15px] h-[15px] px-1 rounded-full bg-[#00B246] text-white text-[9px] font-bold flex items-center justify-center shadow">
                    {unreadMessagesCount}
                  </span>
                )}
              </div>
              <span
                className={`relative z-10 mt-0.5 text-[10px] leading-none tracking-wide transition-colors duration-200 ${
                  isMatch ? 'font-bold text-[#00B246]' : 'font-medium text-[#646E78]'
                }`}
              >
                {label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
