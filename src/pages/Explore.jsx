import { useNavigate } from 'react-router-dom';
import {
  Newspaper,
  HelpCircle,
  ShoppingBag,
  Users,
  Calendar,
  Store,
  ChevronRight,
  Compass,
} from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { ErrorState } from '../components/ErrorState';
import { ExploreSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

export default function Explore() {
  const navigate = useNavigate();
  const { listings, events, groups, businesses, questions } = useApp();
  const { isLoading, isError, error, retry } = useResource('explore');

  const exploreItems = [
    {
      to: '/news',
      title: 'Local News',
      subtitle: 'City & school updates',
      badge: '4 stories',
      icon: Newspaper,
      color: 'bg-blue-50 text-blue-600',
    },
    {
      to: '/ask',
      title: 'Ask Neighbors',
      subtitle: 'Questions & local tips',
      badge: `${questions.length} topics`,
      icon: HelpCircle,
      color: 'bg-[#E8F8EE] text-[#00A843]',
    },
    {
      to: '/marketplace',
      title: 'For Sale & Free',
      subtitle: 'Buy & sell nearby',
      badge: `${listings.length} items`,
      icon: ShoppingBag,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      to: '/groups',
      title: 'Groups',
      subtitle: 'Pets, parents & clubs',
      badge: `${groups.length} groups`,
      icon: Users,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      to: '/events',
      title: 'Events',
      subtitle: 'Markets & meetups',
      badge: `${events.length} upcoming`,
      icon: Calendar,
      color: 'bg-rose-50 text-rose-600',
    },
    {
      to: '/businesses',
      title: 'Local Businesses',
      subtitle: 'Trusted local services',
      badge: `${businesses.length} places`,
      icon: Store,
      color: 'bg-teal-50 text-teal-600',
    },
  ];

  const snapshotRows = [
    {
      to: '/marketplace',
      label: `${listings.length} active listings`,
      icon: ShoppingBag,
      color: 'bg-amber-50 text-amber-600',
    },
    {
      to: '/events',
      label: `${events.length} upcoming events`,
      icon: Calendar,
      color: 'bg-rose-50 text-rose-600',
    },
    {
      to: '/groups',
      label: `${groups.filter((g) => g.joined).length} of ${groups.length} groups joined`,
      icon: Users,
      color: 'bg-purple-50 text-purple-600',
    },
    {
      to: '/businesses',
      label: `${businesses.length} recommended businesses`,
      icon: Store,
      color: 'bg-teal-50 text-teal-600',
    },
  ];

  return (
    <MobileLayout noScroll>
      {isLoading ? (
        <ExploreSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load Explore"
            description={error || 'We couldn’t load neighborhood highlights right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        {/* Compact Discover Header Banner */}
        <div className="bg-gradient-to-r from-[#047A2D] via-[#00A843] to-[#13B84E] rounded-2xl px-4 py-3 text-white flex items-center justify-between gap-3 shadow-xs shrink-0">
          <div className="min-w-0">
            <h1 className="text-sm font-extrabold tracking-tight">Explore Neighborhood</h1>
            <p className="text-[11px] text-white/90 truncate mt-0.5">
              News, local finds, groups, events &amp; trusted services
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
            <Compass className="w-5 h-5 text-white" />
          </div>
        </div>

        {/* 2x3 Category Grid filling middle area evenly */}
        <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-3 gap-2.5">
          {exploreItems.map(({ to, title, subtitle, badge, icon: Icon, color }) => (
            <button
              key={to}
              type="button"
              onClick={() => navigate(to)}
              className="h-full bg-white rounded-2xl border border-[#E5E8EB] p-3 text-left flex flex-col justify-between hover:border-[#00B246]/50 hover:shadow-sm transition-all shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer"
            >
              <div className="flex items-center justify-between gap-2 w-full">
                <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${color}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <span className="text-[10px] font-semibold text-[#646E78] bg-[#F3F5F7] px-2 py-0.5 rounded-full">
                  {badge}
                </span>
              </div>
              <div>
                <h3 className="text-xs font-bold text-[#1D232A]">{title}</h3>
                <p className="text-[11px] text-[#646E78] mt-0.5 leading-snug truncate">{subtitle}</p>
              </div>
            </button>
          ))}
        </div>

        {/* Compact Neighborhood Snapshot */}
        <div className="bg-white rounded-2xl border border-[#E5E8EB] px-3.5 py-2.5 space-y-1 shrink-0 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          <h2 className="text-[10px] font-bold uppercase tracking-wider text-[#646E78]">
            Neighborhood Snapshot
          </h2>
          <div className="divide-y divide-[#F0F2F4]">
            {snapshotRows.map(({ to, label, icon: Icon, color }) => (
              <button
                key={to}
                type="button"
                onClick={() => navigate(to)}
                className="w-full py-1.5 flex items-center justify-between text-left hover:bg-[#F8FAFC] rounded-lg transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5 text-xs font-bold text-[#1D232A]">
                  <span className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${color}`}>
                    <Icon className="w-3.5 h-3.5" />
                  </span>
                  {label}
                </span>
                <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
              </button>
            ))}
          </div>
        </div>
      </div>
      )}
    </MobileLayout>
  );
}
