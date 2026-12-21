import { Heart, MapPin, Bookmark } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function BusinessCard({ business, onSelect }) {
  const { toggleSaveBusiness } = useApp();

  return (
    <div
      onClick={() => onSelect(business)}
      className="bg-white rounded-2xl border border-[#E5E8EB] p-3 flex items-center gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer hover:border-[#00B246]/40 transition-colors"
    >
      <img
        src={business.image}
        alt={business.name}
        className="w-16 h-16 rounded-xl object-cover bg-[#F3F5F7] shrink-0"
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="text-sm font-bold text-[#1D232A] truncate">{business.name}</h3>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleSaveBusiness(business.id);
            }}
            aria-label="Save business"
            className="text-[#646E78] hover:text-[#00B246] shrink-0 cursor-pointer"
          >
            <Bookmark
              className={`w-4 h-4 ${business.savedByMe ? 'fill-[#00B246] text-[#00B246]' : ''}`}
            />
          </button>
        </div>

        <p className="text-xs font-medium text-[#00A843] mt-0.5">
          {business.category} · <span className="inline-flex items-center gap-0.5"><Heart className="w-3 h-3 fill-[#00A843]" /> {business.recommendations}</span>
        </p>

        <p className="text-[11px] text-[#646E78] truncate flex items-center gap-1 mt-0.5">
          <MapPin className="w-3 h-3 text-[#00B246] shrink-0" />
          <span className="truncate">{business.location}</span>
        </p>
      </div>
    </div>
  );
}
