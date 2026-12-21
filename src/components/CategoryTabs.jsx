import { HorizontalScrollStrip } from './HorizontalScrollStrip';

export function CategoryTabs({ tabs, activeTab, onChange, className = '' }) {
  return (
    <HorizontalScrollStrip className={`flex items-center gap-2 py-1 ${className}`}>
      {tabs.map((tab) => {
        const value = typeof tab === 'string' ? tab : tab.value;
        const label = typeof tab === 'string' ? tab : tab.label;
        const active = activeTab === value;
        return (
          <button
            key={value}
            type="button"
            onClick={() => onChange(value)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${
              active
                ? 'bg-[#00B246] text-white shadow-xs'
                : 'bg-[#F3F5F7] text-[#4B5563] hover:bg-[#E5E8EB]'
            }`}
          >
            {label}
          </button>
        );
      })}
    </HorizontalScrollStrip>
  );
}
