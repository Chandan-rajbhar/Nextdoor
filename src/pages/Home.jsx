import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Sparkles } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { SearchBar } from '../components/SearchBar';
import { PostCard } from '../components/PostCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { HomeFeedSkeleton } from '../components/LoadingSkeleton';
import { HorizontalScrollStrip } from '../components/HorizontalScrollStrip';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const FEED_TABS = ['For You', 'Nearby', 'Neighborhood', 'Following'];

export default function Home() {
  const navigate = useNavigate();
  const { user, posts } = useApp();
  const { isLoading, isError, error, retry } = useResource('feed');

  const [activeTab, setActiveTab] = useState('For You');
  const [search, setSearch] = useState('');

  const filteredPosts = useMemo(() => {
    const q = search.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesTab =
        activeTab === 'For You' ||
        (post.feedScope && post.feedScope.includes(activeTab)) ||
        (activeTab === 'Neighborhood' && post.neighborhood === user?.neighborhood);
      if (!matchesTab) return false;
      if (!q) return true;
      return (
        post.text.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q) ||
        post.neighborhood.toLowerCase().includes(q)
      );
    });
  }, [posts, activeTab, search, user?.neighborhood]);

  const activePost = filteredPosts[0] || null;

  return (
    <MobileLayout
      noScroll
      headerProps={{
        showLogo: true,
        showNeighborhood: false,
      }}
    >
      {isLoading ? (
        <HomeFeedSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load feed"
            description={error || 'We couldn’t load neighborhood posts right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        {/* Compact Greeting + Create Post */}
        <div className="flex items-center justify-between gap-2 shrink-0">
          <h2 className="text-sm font-bold text-[#1D232A] truncate">
            Good morning, {user?.name || 'Neighbor'}!
          </h2>
          <button
            type="button"
            onClick={() => navigate('/create-post')}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#00A843] text-white text-xs font-bold hover:bg-[#00943A] transition-colors shrink-0 shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Post</span>
          </button>
        </div>

        {/* Search */}
        <div className="shrink-0">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search Nextdoor..."
          />
        </div>

        {/* Feed Tabs */}
        <HorizontalScrollStrip className="flex items-center justify-between gap-2 border-b border-[#E5E8EB] shrink-0">
          {FEED_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`shrink-0 pb-2 px-1.5 text-xs font-bold border-b-2 transition-colors cursor-pointer ${active
                    ? 'border-[#00A843] text-[#1D232A]'
                    : 'border-transparent text-[#646E78] hover:text-[#1D232A]'
                  }`}
              >
                {tab}
              </button>
            );
          })}
        </HorizontalScrollStrip>

        {/* Single-View Post Area (No Page Scroll) */}
        <div className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {!activePost ? (
            <EmptyState
              icon={Sparkles}
              title="No posts match your filter"
              description="Try switching feed tabs or clearing your search."
              actionLabel="Create a post"
              onAction={() => navigate('/create-post')}
            />
          ) : (
            <div className="flex-1 min-h-0 overflow-hidden">
              <PostCard
                post={activePost}
                onEdit={(p) => navigate('/create-post', { state: { editPost: p } })}
              />
            </div>
          )}
        </div>
      </div>
      )}
    </MobileLayout>
  );
}
