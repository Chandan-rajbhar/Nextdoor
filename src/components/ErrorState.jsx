import { AlertCircle, RefreshCw } from 'lucide-react';

export function ErrorState({
  title = 'Something went wrong',
  description = 'We couldn’t load this section right now. Please try again.',
  onRetry,
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-10 bg-white rounded-2xl border border-[#E5E8EB]">
      <div className="w-12 h-12 rounded-full bg-red-50 text-red-600 flex items-center justify-center mb-3">
        <AlertCircle className="w-6 h-6" />
      </div>
      <h3 className="text-base font-semibold text-[#1D232A]">{title}</h3>
      {description && <p className="text-sm text-[#646E78] mt-1 max-w-[260px]">{description}</p>}
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00B246] text-white text-sm font-semibold hover:bg-[#00943A] transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Try Again</span>
        </button>
      )}
    </div>
  );
}
