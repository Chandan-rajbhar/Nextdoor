export function LoadingSkeleton({ count = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: count }).map((_, idx) => (
        <div
          key={idx}
          className="bg-white rounded-2xl p-4 border border-[#E5E8EB] animate-pulse space-y-3"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#E5E8EB]" />
            <div className="flex-1 space-y-2">
              <div className="h-3.5 w-32 bg-[#E5E8EB] rounded" />
              <div className="h-2.5 w-24 bg-[#F3F5F7] rounded" />
            </div>
          </div>
          <div className="space-y-2">
            <div className="h-3 w-full bg-[#F3F5F7] rounded" />
            <div className="h-3 w-4/5 bg-[#F3F5F7] rounded" />
          </div>
          <div className="h-36 w-full bg-[#F3F5F7] rounded-xl" />
        </div>
      ))}
    </div>
  );
}
