import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { Newspaper } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { SearchBar } from '../components/SearchBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { NewsCard } from '../components/NewsCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { LocalNewsSkeleton } from '../components/LoadingSkeleton';
import { LOCAL_NEWS } from '../data/mockData';
import { useResource } from '../hooks/useResource';

const NEWS_CATEGORIES = [
  'All',
  'City Announcements',
  'School Updates',
  'Road Construction',
  'Public Service',
];

export default function LocalNews() {
  const navigate = useNavigate();
  const { isLoading, isError, error, retry } = useResource('news');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const filteredNews = useMemo(() => {
    const q = search.trim().toLowerCase();
    return LOCAL_NEWS.filter((item) => {
      if (category !== 'All' && item.category !== category) return false;
      if (!q) return true;
      return (
        item.headline.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.publisher.toLowerCase().includes(q)
      );
    });
  }, [search, category]);

  return (
    <MobileLayout
      noScroll
      headerProps={{
        showBack: true,
      }}
    >
      {isLoading ? (
        <LocalNewsSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load local news"
            description={error || 'We couldn’t load local news updates right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        <div className="shrink-0">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search local news & updates..."
          />
        </div>

        <div className="shrink-0">
          <CategoryTabs
            tabs={NEWS_CATEGORIES}
            activeTab={category}
            onChange={setCategory}
          />
        </div>

        <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
          {filteredNews.length === 0 ? (
            <EmptyState
              icon={Newspaper}
              title="No news articles found"
              description="Try a different keyword or category."
            />
          ) : (
            filteredNews.slice(0, 2).map((article) => (
              <NewsCard
                key={article.id}
                article={article}
                onReadMore={(art) => navigate(`/news/${art.id}`)}
              />
            ))
          )}
        </div>
      </div>
      )}
    </MobileLayout>
  );
}
