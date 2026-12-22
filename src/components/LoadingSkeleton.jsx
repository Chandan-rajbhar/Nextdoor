// Reusable DaisyUI Skeleton Loading UI components matching Nextdoor's mobile layout

export function SkeletonBlock({ className = '' }) {
  return <div aria-hidden="true" className={`skeleton bg-[#E5E8EB]/80 ${className}`} />;
}

export function SearchBarSkeleton() {
  return (
    <div className="w-full bg-white rounded-full border border-[#DCE2E8] px-3.5 py-2.5 flex items-center gap-2.5 shadow-[0_1px_3px_rgba(15,23,42,0.05)]">
      <SkeletonBlock className="w-4 h-4 rounded-full shrink-0" />
      <SkeletonBlock className="h-3.5 w-36 rounded-full" />
    </div>
  );
}

export function CategoryTabsSkeleton({ count = 4 }) {
  const widths = ['w-14', 'w-20', 'w-24', 'w-18', 'w-22'];
  return (
    <div className="flex items-center gap-2 py-1 overflow-hidden">
      {Array.from({ length: count }).map((_, idx) => (
        <SkeletonBlock
          key={idx}
          className={`h-7 ${widths[idx % widths.length]} rounded-full shrink-0`}
        />
      ))}
    </div>
  );
}

export function PostCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E8EB] p-4 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-3">
      {/* Header: Avatar, Name, Location/Time, Category Badge */}
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2.5 min-w-0">
          <SkeletonBlock className="w-10 h-10 rounded-full shrink-0" />
          <div className="space-y-1.5">
            <SkeletonBlock className="h-3.5 w-28 rounded-full" />
            <SkeletonBlock className="h-2.5 w-36 rounded-full" />
          </div>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <SkeletonBlock className="h-5 w-20 rounded-full" />
          <SkeletonBlock className="w-6 h-6 rounded-full" />
        </div>
      </div>

      {/* Post Description */}
      <div className="space-y-2">
        <SkeletonBlock className="h-3 w-full rounded-full" />
        <SkeletonBlock className="h-3 w-11/12 rounded-full" />
        <SkeletonBlock className="h-3 w-4/5 rounded-full" />
      </div>

      {/* Location Pill */}
      <SkeletonBlock className="h-6 w-40 rounded-full" />

      {/* Post Image */}
      <SkeletonBlock className="h-44 w-full rounded-xl" />

      {/* Likes, Comments, Share & Save */}
      <div className="flex items-center justify-between pt-3 border-t border-[#F0F2F4]">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="h-7 w-14 rounded-full" />
          <SkeletonBlock className="h-7 w-12 rounded-full" />
          <SkeletonBlock className="h-7 w-16 rounded-full" />
        </div>
        <SkeletonBlock className="w-7 h-7 rounded-full" />
      </div>
    </div>
  );
}

export function HomeFeedSkeleton() {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      {/* Greeting + Post Button */}
      <div className="flex items-center justify-between gap-2 shrink-0">
        <div className="flex items-center gap-2 min-w-0">
          <SkeletonBlock className="w-7 h-7 rounded-full shrink-0" />
          <SkeletonBlock className="h-4 w-44 rounded-full" />
        </div>
        <SkeletonBlock className="h-8 w-18 rounded-full shrink-0" />
      </div>

      {/* Search Bar */}
      <div className="shrink-0">
        <SearchBarSkeleton />
      </div>

      {/* Feed Tabs */}
      <div className="flex items-center justify-between gap-3 border-b border-[#E5E8EB] pb-2 shrink-0">
        <SkeletonBlock className="h-3.5 w-14 rounded-full" />
        <SkeletonBlock className="h-3.5 w-14 rounded-full" />
        <SkeletonBlock className="h-3.5 w-22 rounded-full" />
        <SkeletonBlock className="h-3.5 w-16 rounded-full" />
      </div>

      {/* Post Card */}
      <div className="flex-1 min-h-0 overflow-hidden">
        <PostCardSkeleton />
      </div>
    </div>
  );
}

export function AlertCardSkeleton() {
  return (
    <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)] space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <SkeletonBlock className="w-6 h-6 rounded-lg shrink-0" />
          <SkeletonBlock className="h-4 w-24 rounded-full" />
        </div>
        <SkeletonBlock className="h-3 w-14 rounded-full" />
      </div>

      <SkeletonBlock className="h-3.5 w-3/4 rounded-full" />
      <div className="space-y-1.5">
        <SkeletonBlock className="h-2.5 w-full rounded-full" />
        <SkeletonBlock className="h-2.5 w-5/6 rounded-full" />
      </div>

      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#F0F2F4]">
        <SkeletonBlock className="h-3 w-28 rounded-full" />
        <div className="flex items-center gap-1.5">
          <SkeletonBlock className="h-6 w-11 rounded-full" />
          <SkeletonBlock className="w-6 h-6 rounded-full" />
          <SkeletonBlock className="h-6 w-14 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function AlertsSkeleton({ count = 4 }) {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <div className="shrink-0">
        <CategoryTabsSkeleton count={5} />
      </div>
      <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-hidden">
        {Array.from({ length: count }).map((_, idx) => (
          <AlertCardSkeleton key={idx} />
        ))}
      </div>
    </div>
  );
}

export function ExploreSkeleton() {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      {/* Discover Header Banner */}
      <div className="bg-white rounded-2xl border border-[#E5E8EB] px-4 py-3 flex items-center justify-between gap-3 shrink-0">
        <div className="space-y-1.5 flex-1">
          <SkeletonBlock className="h-4 w-36 rounded-full" />
          <SkeletonBlock className="h-3 w-52 rounded-full" />
        </div>
        <SkeletonBlock className="w-9 h-9 rounded-xl shrink-0" />
      </div>

      {/* 2x3 Community / Category Cards */}
      <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-3 gap-2.5">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-full bg-white rounded-2xl border border-[#E5E8EB] p-3 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between gap-2">
              <SkeletonBlock className="w-8 h-8 rounded-xl shrink-0" />
              <SkeletonBlock className="h-4 w-14 rounded-full" />
            </div>
            <div className="space-y-1.5">
              <SkeletonBlock className="h-3.5 w-24 rounded-full" />
              <SkeletonBlock className="h-2.5 w-28 rounded-full" />
            </div>
          </div>
        ))}
      </div>

      {/* Neighborhood Snapshot / Suggested Posts */}
      <div className="bg-white rounded-2xl border border-[#E5E8EB] px-3.5 py-2.5 space-y-2 shrink-0">
        <SkeletonBlock className="h-2.5 w-32 rounded-full" />
        <div className="divide-y divide-[#F0F2F4]">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="py-1.5 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <SkeletonBlock className="w-6 h-6 rounded-lg shrink-0" />
                <SkeletonBlock className="h-3 w-36 rounded-full" />
              </div>
              <SkeletonBlock className="w-4 h-4 rounded-full" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MessagesSkeleton({ count = 6 }) {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <div className="shrink-0">
        <SearchBarSkeleton />
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">
        <div className="bg-white rounded-2xl border border-[#E5E8EB] divide-y divide-[#F0F2F4] overflow-hidden">
          {Array.from({ length: count }).map((_, idx) => (
            <div key={idx} className="w-full p-3.5 flex items-center gap-3">
              <SkeletonBlock className="w-10 h-10 rounded-full shrink-0" />
              <div className="flex-1 min-w-0 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <SkeletonBlock className="h-3.5 w-28 rounded-full" />
                  <SkeletonBlock className="h-2.5 w-10 rounded-full" />
                </div>
                <div className="flex items-center justify-between gap-2">
                  <SkeletonBlock className="h-3 w-44 rounded-full" />
                  {idx < 2 && <SkeletonBlock className="w-4 h-4 rounded-full shrink-0" />}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function ProfileSkeleton() {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      {/* Hero Profile Card */}
      <div className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden shrink-0">
        <SkeletonBlock className="h-12 w-full rounded-none" />
        <div className="px-4 pb-3.5 -mt-8 flex flex-col items-center text-center">
          <SkeletonBlock className="w-14 h-14 rounded-full ring-4 ring-white" />
          <SkeletonBlock className="h-4 w-32 rounded-full mt-2" />
          <SkeletonBlock className="h-3 w-44 rounded-full mt-1.5" />

          {/* Stats */}
          <div className="grid grid-cols-3 w-full mt-2.5 py-2 rounded-xl bg-[#F8FAFC] border border-[#E5E8EB] divide-x divide-[#E5E8EB]">
            {Array.from({ length: 3 }).map((_, idx) => (
              <div key={idx} className="flex flex-col items-center gap-1 py-0.5">
                <SkeletonBlock className="h-3.5 w-6 rounded-full" />
                <SkeletonBlock className="h-2.5 w-10 rounded-full" />
              </div>
            ))}
          </div>

          <SkeletonBlock className="h-8 w-full rounded-full mt-2.5" />
        </div>
      </div>

      {/* Segmented Control */}
      <div className="grid grid-cols-2 gap-1 bg-white p-1 rounded-full border border-[#E5E8EB] shrink-0">
        <SkeletonBlock className="h-7 w-full rounded-full" />
        <SkeletonBlock className="h-7 w-full rounded-full" />
      </div>

      {/* Settings / Activity List */}
      <div className="flex-1 bg-white rounded-2xl border border-[#E5E8EB] divide-y divide-[#F0F2F4] flex flex-col justify-between overflow-hidden">
        {Array.from({ length: 7 }).map((_, idx) => (
          <div key={idx} className="flex-1 w-full px-3.5 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <SkeletonBlock className="w-7 h-7 rounded-lg shrink-0" />
              <SkeletonBlock className="h-3 w-36 rounded-full" />
            </div>
            <SkeletonBlock className="w-4 h-4 rounded-full" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function LocalNewsSkeleton({ count = 2 }) {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <div className="shrink-0">
        <SearchBarSkeleton />
      </div>
      <div className="shrink-0">
        <CategoryTabsSkeleton count={4} />
      </div>
      <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden">
            <SkeletonBlock className="h-32 w-full rounded-none" />
            <div className="p-3 space-y-2">
              <SkeletonBlock className="h-4 w-24 rounded-full" />
              <SkeletonBlock className="h-4 w-5/6 rounded-full" />
              <SkeletonBlock className="h-3 w-full rounded-full" />
              <div className="flex justify-between pt-1">
                <SkeletonBlock className="h-3 w-24 rounded-full" />
                <SkeletonBlock className="h-3 w-16 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function NewsDetailSkeleton() {
  return (
    <div className="bg-white min-h-full flex flex-col justify-between">
      <div>
        <SkeletonBlock className="h-56 w-full rounded-none" />
        <div className="p-5 space-y-4">
          <SkeletonBlock className="h-5 w-11/12 rounded-full" />
          <SkeletonBlock className="h-5 w-3/4 rounded-full" />
          <div className="flex items-center justify-between py-2.5 px-3.5 rounded-2xl bg-[#F3F5F7] border border-[#E5E8EB]">
            <div className="flex items-center gap-2">
              <SkeletonBlock className="w-7 h-7 rounded-lg" />
              <SkeletonBlock className="h-3 w-28 rounded-full" />
            </div>
            <SkeletonBlock className="h-3 w-14 rounded-full" />
          </div>
          <div className="space-y-2">
            <SkeletonBlock className="h-3.5 w-full rounded-full" />
            <SkeletonBlock className="h-3.5 w-full rounded-full" />
            <SkeletonBlock className="h-3.5 w-5/6 rounded-full" />
          </div>
        </div>
      </div>
      <div className="p-4 border-t border-[#E5E8EB]">
        <SkeletonBlock className="h-11 w-full rounded-full" />
      </div>
    </div>
  );
}

export function AskSkeleton() {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <SearchBarSkeleton />
      <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3 space-y-2 shrink-0">
        <SkeletonBlock className="h-3.5 w-32 rounded-full" />
        <div className="flex gap-2">
          <SkeletonBlock className="h-8 flex-1 rounded-full" />
          <SkeletonBlock className="h-8 w-14 rounded-full" />
        </div>
      </div>
      <CategoryTabsSkeleton count={4} />
      <div className="bg-white rounded-2xl border border-[#E5E8EB] p-4 space-y-3">
        <div className="flex justify-between">
          <SkeletonBlock className="h-3 w-36 rounded-full" />
          <SkeletonBlock className="h-3 w-16 rounded-full" />
        </div>
        <SkeletonBlock className="h-4 w-4/5 rounded-full" />
        <div className="bg-[#F3F5F7] rounded-xl p-3 space-y-2">
          <SkeletonBlock className="h-3 w-24 rounded-full" />
          <SkeletonBlock className="h-3 w-full rounded-full" />
          <SkeletonBlock className="h-3 w-2/3 rounded-full" />
        </div>
      </div>
    </div>
  );
}

export function MarketplaceSkeleton({ count = 4 }) {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <SearchBarSkeleton />
      <div className="flex gap-2 shrink-0">
        {Array.from({ length: 3 }).map((_, idx) => (
          <SkeletonBlock key={idx} className="h-8 flex-1 rounded-full" />
        ))}
      </div>
      <CategoryTabsSkeleton count={5} />
      <div className="grid grid-cols-2 gap-2.5">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden">
            <SkeletonBlock className="h-28 w-full rounded-none" />
            <div className="p-2.5 space-y-1.5">
              <SkeletonBlock className="h-3.5 w-14 rounded-full" />
              <SkeletonBlock className="h-3 w-4/5 rounded-full" />
              <SkeletonBlock className="h-2.5 w-3/5 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function GroupsSkeleton({ count = 3 }) {
  return (
    <div className="px-4 py-3.5 space-y-3.5">
      <SearchBarSkeleton />
      <CategoryTabsSkeleton count={3} />
      <div className="space-y-3">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden">
            <SkeletonBlock className="h-24 w-full rounded-none" />
            <div className="p-3.5 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <div className="space-y-1.5">
                  <SkeletonBlock className="h-4 w-36 rounded-full" />
                  <SkeletonBlock className="h-3 w-24 rounded-full" />
                </div>
                <SkeletonBlock className="h-8 w-20 rounded-full" />
              </div>
              <SkeletonBlock className="h-3 w-full rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EventsSkeleton({ count = 2 }) {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3 flex items-center justify-between gap-3 shrink-0">
        <div className="space-y-1.5">
          <SkeletonBlock className="h-4 w-36 rounded-full" />
          <SkeletonBlock className="h-3 w-44 rounded-full" />
        </div>
        <SkeletonBlock className="h-8 w-28 rounded-full shrink-0" />
      </div>
      <CategoryTabsSkeleton count={4} />
      <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden">
            <SkeletonBlock className="h-28 w-full rounded-none" />
            <div className="p-3 space-y-2">
              <SkeletonBlock className="h-4 w-3/4 rounded-full" />
              <SkeletonBlock className="h-3 w-1/2 rounded-full" />
              <div className="flex gap-2 pt-1">
                <SkeletonBlock className="h-7 w-20 rounded-full" />
                <SkeletonBlock className="h-7 w-20 rounded-full" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function BusinessesSkeleton({ count = 5 }) {
  return (
    <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
      <SearchBarSkeleton />
      <CategoryTabsSkeleton count={5} />
      <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="bg-white rounded-2xl border border-[#E5E8EB] p-3 flex items-center gap-3"
          >
            <SkeletonBlock className="w-14 h-14 rounded-xl shrink-0" />
            <div className="flex-1 min-w-0 space-y-1.5">
              <SkeletonBlock className="h-3.5 w-36 rounded-full" />
              <SkeletonBlock className="h-3 w-24 rounded-full" />
              <SkeletonBlock className="h-2.5 w-44 rounded-full" />
            </div>
            <SkeletonBlock className="w-5 h-5 rounded-full shrink-0" />
          </div>
        ))}
      </div>
    </div>
  );
}

export function NotificationsSkeleton({ count = 5 }) {
  return (
    <div className="px-4 py-3.5 space-y-3.5">
      <CategoryTabsSkeleton count={5} />
      <div className="space-y-2">
        {Array.from({ length: count }).map((_, idx) => (
          <div
            key={idx}
            className="h-[76px] bg-white rounded-2xl border border-[#E5E8EB] px-3 py-2.5 flex items-center gap-2.5"
          >
            <SkeletonBlock className="w-8 h-8 rounded-full shrink-0" />
            <div className="flex-1 flex flex-col justify-between h-full">
              <SkeletonBlock className="h-3 w-3/4 rounded-full" />
              <SkeletonBlock className="h-2.5 w-full rounded-full" />
              <SkeletonBlock className="h-2.5 w-16 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function PostCommentsSkeleton({ count = 3 }) {
  return (
    <div className="p-4 space-y-3">
      <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3.5 space-y-2">
        <div className="flex items-center gap-2.5">
          <SkeletonBlock className="w-9 h-9 rounded-full shrink-0" />
          <div className="space-y-1">
            <SkeletonBlock className="h-3 w-28 rounded-full" />
            <SkeletonBlock className="h-2.5 w-32 rounded-full" />
          </div>
        </div>
        <SkeletonBlock className="h-3 w-full rounded-full" />
        <SkeletonBlock className="h-3 w-4/5 rounded-full" />
      </div>
      <SkeletonBlock className="h-3 w-24 rounded-full" />
      <div className="space-y-2.5">
        {Array.from({ length: count }).map((_, idx) => (
          <div key={idx} className="flex items-start gap-2.5">
            <SkeletonBlock className="w-9 h-9 rounded-full shrink-0" />
            <div className="flex-1 bg-white rounded-2xl border border-[#E5E8EB] p-3 space-y-1.5">
              <SkeletonBlock className="h-3 w-24 rounded-full" />
              <SkeletonBlock className="h-3 w-5/6 rounded-full" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, idx) => (
        <PostCardSkeleton key={idx} />
      ))}
    </div>
  );
}
