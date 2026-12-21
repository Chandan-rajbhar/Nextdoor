import { Search, X } from 'lucide-react';

export function SearchBar({ value, onChange, placeholder = 'Search neighborhood...', className = '' }) {
  return (
    <div className={`group relative flex items-center ${className}`}>
      <Search className="w-4 h-4 text-[#646E78] group-focus-within:text-[#00B246] transition-colors absolute left-3.5 pointer-events-none" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full bg-white text-[#1D232A] placeholder:text-[#646E78] text-sm rounded-full pl-10 pr-9 py-2.5 border border-[#DCE2E8] shadow-[0_1px_3px_rgba(15,23,42,0.05)] focus:border-[#00B246] focus:ring-2 focus:ring-[#00B246]/15 focus:outline-none transition-all"
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Clear search"
          className="absolute right-3 p-0.5 rounded-full text-[#646E78] hover:text-[#1D232A] hover:bg-[#F3F5F7] cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
