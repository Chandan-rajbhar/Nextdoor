import { useState, useMemo } from 'react';
import { Store, X, MapPin, Phone, Globe, Heart, Bookmark } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { SearchBar } from '../components/SearchBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { BusinessCard } from '../components/BusinessCard';
import { EmptyState } from '../components/EmptyState';
import { BottomSheet } from '../components/BottomSheet';
import { ErrorState } from '../components/ErrorState';
import { BusinessesSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const BUSINESS_CATEGORIES = [
  'All',
  'Restaurants',
  'Home Services',
  'Healthcare',
  'Shopping',
  'Automotive',
  'Pet Services',
  'Beauty & Wellness',
];

export default function Businesses() {
  const { businesses, toggleSaveBusiness, recommendBusiness, showToast } = useApp();
  const { isLoading, isError, error, retry } = useResource('businesses');
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [selectedBizId, setSelectedBizId] = useState(null);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return businesses.filter((b) => {
      if (category !== 'All' && b.category !== category) return false;
      if (!q) return true;
      return (
        b.name.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q) ||
        b.description.toLowerCase().includes(q)
      );
    });
  }, [businesses, category, search]);

  const selectedBiz = businesses.find((b) => b.id === selectedBizId) || null;

  return (
    <MobileLayout
      noScroll
      headerProps={{
        showBack: true,
      }}
    >
      {isLoading ? (
        <BusinessesSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load businesses"
            description={error || 'We couldn’t load local businesses right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        <div className="shrink-0">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search plumbers, cafes, salons..."
          />
        </div>

        <div className="shrink-0">
          <CategoryTabs
            tabs={BUSINESS_CATEGORIES}
            activeTab={category}
            onChange={setCategory}
          />
        </div>

        <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
          {filtered.length === 0 ? (
            <EmptyState
              icon={Store}
              title="No businesses found"
              description="Try a different category or search term."
            />
          ) : (
            filtered.slice(0, 5).map((biz) => (
              <BusinessCard
                key={biz.id}
                business={biz}
                onSelect={(b) => setSelectedBizId(b.id)}
              />
            ))
          )}
        </div>
      </div>
      )}

      {/* Business Detail Sheet */}
      <BottomSheet isOpen={Boolean(selectedBiz)} onClose={() => setSelectedBizId(null)}>
        {selectedBiz && (
          <>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E8EB] shrink-0">
              <span className="text-xs font-bold text-[#00B246]">{selectedBiz.category}</span>
              <button
                type="button"
                onClick={() => setSelectedBizId(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1">
              <img
                src={selectedBiz.image}
                alt={selectedBiz.name}
                className="w-full h-44 object-cover"
              />
              <div className="p-4 space-y-3.5">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-[#1D232A]">{selectedBiz.name}</h2>
                    <p className="text-xs text-[#00B246] font-semibold mt-0.5">
                      {selectedBiz.recommendations} neighbor recommendations
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleSaveBusiness(selectedBiz.id)}
                    className={`p-2 rounded-full border cursor-pointer ${
                      selectedBiz.savedByMe
                        ? 'border-[#00B246] bg-[#E8F8EE] text-[#00B246]'
                        : 'border-[#E5E8EB] text-[#646E78]'
                    }`}
                  >
                    <Bookmark className={`w-4 h-4 ${selectedBiz.savedByMe ? 'fill-[#00B246]' : ''}`} />
                  </button>
                </div>

                <p className="text-sm text-[#4B5563] leading-relaxed">{selectedBiz.description}</p>

                <div className="bg-[#F3F5F7] rounded-2xl p-3 space-y-2 text-xs text-[#1D232A]">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#00B246] shrink-0" />
                    <span>{selectedBiz.location}, {selectedBiz.neighborhood}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-[#00B246] shrink-0" />
                    <span>{selectedBiz.phone}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-[#00B246] shrink-0" />
                    <span className="truncate">{selectedBiz.website}</span>
                  </p>
                </div>

                {selectedBiz.reviews?.length > 0 && (
                  <div className="space-y-2">
                    <h4 className="text-xs font-bold text-[#1D232A]">Neighbor Recommendations</h4>
                    {selectedBiz.reviews.map((r) => (
                      <div key={r.id} className="bg-[#F8FAFC] border border-[#E5E8EB] rounded-xl p-3">
                        <p className="text-xs font-bold text-[#1D232A]">{r.authorName}</p>
                        <p className="text-xs text-[#4B5563] mt-0.5">{r.text}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-3.5 border-t border-[#E5E8EB] flex gap-2 bg-white shrink-0">
              <button
                type="button"
                onClick={() => recommendBusiness(selectedBiz.id)}
                className="flex-1 py-2.5 rounded-full border border-[#00B246] text-[#00B246] text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#E8F8EE] cursor-pointer"
              >
                <Heart className="w-3.5 h-3.5" />
                <span>Recommend</span>
              </button>
              <a
                href={`tel:${selectedBiz.phone}`}
                onClick={() => showToast(`Calling ${selectedBiz.name}...`, 'info')}
                className="flex-1 py-2.5 rounded-full bg-[#00B246] text-white text-xs font-bold flex items-center justify-center gap-1.5 hover:bg-[#00943A]"
              >
                <Phone className="w-3.5 h-3.5" />
                <span>Call Business</span>
              </a>
            </div>
          </>
        )}
      </BottomSheet>
    </MobileLayout>
  );
}
