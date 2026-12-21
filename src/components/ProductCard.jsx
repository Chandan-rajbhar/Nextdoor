import { Bookmark, MapPin } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function ProductCard({ item, onSelect }) {
  const { toggleSaveListing } = useApp();

  return (
    <div
      onClick={() => onSelect(item)}
      className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer hover:border-[#00B246]/40 transition-colors flex flex-col"
    >
      <div className="relative aspect-[4/3] bg-[#F3F5F7]">
        <img
          src={item.images?.[0]}
          alt={item.title}
          className="w-full h-full object-cover"
        />
        <span
          className={`absolute top-2 left-2 px-2.5 py-0.5 rounded-full text-[11px] font-bold shadow-xs ${
            item.isFree ? 'bg-[#00B246] text-white' : 'bg-white/95 text-[#1D232A]'
          }`}
        >
          {item.isFree ? 'FREE' : `$${item.price}`}
        </span>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            toggleSaveListing(item.id);
          }}
          aria-label="Save listing"
          className="absolute top-2 right-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center text-[#1D232A] shadow-xs hover:bg-white cursor-pointer"
        >
          <Bookmark
            className={`w-3.5 h-3.5 ${item.savedByMe ? 'fill-[#00B246] text-[#00B246]' : ''}`}
          />
        </button>
      </div>

      <div className="p-2.5 flex-1 flex flex-col justify-between">
        <h3 className="text-xs font-bold text-[#1D232A] line-clamp-2 leading-snug">{item.title}</h3>
        <div className="mt-2 space-y-0.5">
          <p className="text-[11px] text-[#646E78] truncate flex items-center gap-1">
            <MapPin className="w-3 h-3 text-[#00B246] shrink-0" />
            <span className="truncate">{item.neighborhood}</span>
          </p>
          <p className="text-[10px] text-[#94A3B8] truncate">
            {item.sellerName} · {item.listedAt}
          </p>
        </div>
      </div>
    </div>
  );
}
