import { useParams, useNavigate } from 'react-router-dom';
import { Newspaper, Clock, Share2 } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { NewsDetailSkeleton } from '../components/LoadingSkeleton';
import { LOCAL_NEWS } from '../data/mockData';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

export default function NewsDetail() {
  const { newsId } = useParams();
  const navigate = useNavigate();
  const { showToast } = useApp();
  const { isLoading, isError, error, retry } = useResource('news');

  const article = LOCAL_NEWS.find((a) => a.id === newsId);

  if (isLoading) {
    return (
      <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
        <NewsDetailSkeleton />
      </MobileLayout>
    );
  }

  if (isError) {
    return (
      <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
        <div className="p-4">
          <ErrorState
            title="Unable to load article"
            description={error || 'We couldn’t load this news article right now.'}
            onRetry={retry}
          />
        </div>
      </MobileLayout>
    );
  }

  if (!article) {
    return (
      <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
        <div className="p-4">
          <EmptyState
            icon={Newspaper}
            title="Article not found"
            description="This local news update is no longer available."
            actionLabel="Back to Local News"
            onAction={() => navigate('/news', { replace: true })}
          />
        </div>
      </MobileLayout>
    );
  }

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(`${article.headline} — ${article.publisher}`).catch(() => {});
    }
    showToast('Article link copied to share');
  };

  return (
    <MobileLayout headerProps={{ showBack: true }} hideBottomNav>
      <div className="bg-white min-h-full flex flex-col justify-between">
        <div>
          {article.image && (
            <div className="relative h-56 w-full bg-[#E5E8EB] overflow-hidden">
              <img
                src={article.image}
                alt={article.headline}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-3 left-4 bg-[#00A843] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-sm">
                {article.category}
              </span>
            </div>
          )}

          <div className="p-5 space-y-4">
            <h1 className="text-lg font-extrabold text-[#1D232A] leading-snug">
              {article.headline}
            </h1>

            <div className="flex items-center justify-between gap-2 py-2.5 px-3.5 rounded-2xl bg-[#F3F5F7] border border-[#E5E8EB]">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-7 h-7 rounded-lg bg-[#E8F8EE] text-[#00A843] flex items-center justify-center shrink-0">
                  <Newspaper className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-bold text-[#1D232A] truncate">
                  {article.publisher}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[#646E78] shrink-0">
                <Clock className="w-3 h-3" />
                {article.publishedAt}
              </span>
            </div>

            <p className="text-sm font-medium text-[#1D232A] leading-relaxed">
              {article.description}
            </p>

            <p className="text-sm text-[#4B5563] leading-relaxed">
              {article.fullText}
            </p>
          </div>
        </div>

        <div className="p-4 border-t border-[#E5E8EB] bg-white">
          <button
            type="button"
            onClick={handleShare}
            className="w-full py-3 rounded-full bg-[#00A843] text-white text-sm font-bold flex items-center justify-center gap-2 hover:bg-[#00943A] transition-colors shadow-xs cursor-pointer"
          >
            <Share2 className="w-4 h-4" />
            <span>Share with Neighbors</span>
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
