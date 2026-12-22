import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Bell, CheckCheck } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { CategoryTabs } from '../components/CategoryTabs';
import { NotificationItem } from '../components/NotificationItem';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { NotificationsSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const NOTIF_TABS = ['All', 'Posts', 'Messages', 'Alerts', 'Events', 'Marketplace'];

export default function Notifications() {
  const navigate = useNavigate();
  const {
    notifications,
    markNotificationRead,
    toggleNotificationRead,
    markAllNotificationsRead,
    unreadNotificationsCount,
  } = useApp();
  const { isLoading, isError, error, retry } = useResource('notifications');

  const [tab, setTab] = useState('All');

  const filtered = useMemo(() => {
    if (tab === 'All') return notifications;
    return notifications.filter((n) => n.category === tab);
  }, [notifications, tab]);

  const handleOpen = (notif) => {
    markNotificationRead(notif.id);
    if (notif.link) navigate(notif.link);
  };

  return (
    <MobileLayout
      headerProps={{
        title: `Notifications${unreadNotificationsCount > 0 ? ` (${unreadNotificationsCount})` : ''}`,
        showBack: true,
      }}
    >
      {isLoading ? (
        <NotificationsSkeleton />
      ) : isError ? (
        <div className="px-4 py-6">
          <ErrorState
            title="Unable to load notifications"
            description={error || 'We couldn’t load your notifications right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="px-4 py-3.5 space-y-3.5 animate-screen-in">
          <div className="flex items-center justify-between gap-2">
            <h1 className="text-sm font-extrabold text-[#1D232A]">
              Notifications{unreadNotificationsCount > 0 ? ` (${unreadNotificationsCount})` : ''}
            </h1>
            {unreadNotificationsCount > 0 && (
              <button
                type="button"
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#00B246] hover:underline px-2 py-1 cursor-pointer"
              >
                <CheckCheck className="w-3.5 h-3.5" />
                <span>Read all</span>
              </button>
            )}
          </div>
          <CategoryTabs tabs={NOTIF_TABS} activeTab={tab} onChange={setTab} />

        {filtered.length === 0 ? (
          <EmptyState
            icon={Bell}
            title="All caught up"
            description="No notifications in this category right now."
          />
        ) : (
          <div className="space-y-2.5">
            {filtered.map((n) => (
              <NotificationItem
                key={n.id}
                notification={n}
                onOpen={handleOpen}
                onToggleRead={toggleNotificationRead}
              />
            ))}
          </div>
        )}
      </div>
      )}
    </MobileLayout>
  );
}
