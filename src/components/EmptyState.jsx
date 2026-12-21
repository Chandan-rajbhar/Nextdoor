export function EmptyState({ icon: Icon, title, description, actionLabel, onAction }) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-12 bg-white rounded-2xl border border-[#E5E8EB]">
      {Icon && (
        <div className="w-12 h-12 rounded-full bg-[#E8F8EE] text-[#00B246] flex items-center justify-center mb-3">
          <Icon className="w-6 h-6" />
        </div>
      )}
      <h3 className="text-base font-semibold text-[#1D232A]">{title}</h3>
      {description && <p className="text-sm text-[#646E78] mt-1 max-w-[260px]">{description}</p>}
      {actionLabel && onAction && (
        <button
          type="button"
          onClick={onAction}
          className="mt-4 px-4 py-2 rounded-full bg-[#00B246] text-white text-sm font-semibold hover:bg-[#00943A] transition-colors cursor-pointer"
        >
          {actionLabel}
        </button>
      )}
    </div>
  );
}
