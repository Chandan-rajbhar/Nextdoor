import { Check, Star, Pencil, Trash2 } from 'lucide-react';
import { useApp } from '../context/AppContext';

export function EventCard({ event, onEdit, onDelete }) {
  const { user, setEventStatus } = useApp();
  const isOwner = event.organizerId === user?.id;

  const dateParts = event.date.split(',').pop()?.trim().split(' ') || ['DEC', '27'];
  const monthLabel = (dateParts[0] || 'DEC').toUpperCase();
  const dayLabel = dateParts[1] || '27';

  return (
    <div className="bg-white rounded-2xl border border-[#E5E8EB] overflow-hidden shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
      {event.image && (
        <div className="relative">
          <img
            src={event.image}
            alt={event.title}
            className="w-full h-24 object-cover bg-[#F3F5F7]"
          />
          {isOwner && (
            <div className="absolute top-2.5 right-2.5 flex items-center gap-1">
              {onEdit && (
                <button
                  type="button"
                  onClick={() => onEdit(event)}
                  aria-label="Edit event"
                  className="p-1.5 rounded-full bg-white/95 text-[#1D232A] shadow-xs cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                </button>
              )}
              {onDelete && (
                <button
                  type="button"
                  onClick={() => onDelete(event)}
                  aria-label="Delete event"
                  className="p-1.5 rounded-full bg-white/95 text-red-600 shadow-xs cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          )}
        </div>
      )}

      <div className="p-3">
        <div className="flex items-start gap-2.5">
          <div className="w-10 shrink-0 text-center bg-[#F3F5F7] rounded-xl py-1 border border-[#E5E8EB]">
            <p className="text-[9px] font-bold text-[#646E78] uppercase leading-none">{monthLabel}</p>
            <p className="text-sm font-extrabold text-[#1D232A] leading-tight mt-0.5">{dayLabel}</p>
          </div>

          <div className="flex-1 min-w-0">
            <h3 className="text-xs font-bold text-[#1D232A] leading-snug truncate">{event.title}</h3>
            <p className="text-[11px] text-[#646E78] mt-0.5 truncate">
              {event.time} · {event.location}
            </p>
            <p className="text-[10px] text-[#646E78] mt-0.5 truncate">
              Hosted by <span className="font-semibold text-[#1D232A]">{event.organizer}</span> · {event.attendeesCount} neighbors
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-2.5">
          <button
            type="button"
            onClick={() => setEventStatus(event.id, 'interested')}
            className={`flex-1 py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              event.status === 'interested'
                ? 'bg-[#E8F8EE] text-[#008A37] border border-[#00B246]/30'
                : 'bg-[#E8F8EE]/60 text-[#008A37] hover:bg-[#E8F8EE]'
            }`}
          >
            <Star className={`w-3.5 h-3.5 ${event.status === 'interested' ? 'fill-[#00B246]' : ''}`} />
            <span>Interested</span>
          </button>

          <button
            type="button"
            onClick={() => setEventStatus(event.id, 'going')}
            className={`flex-1 py-2 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer ${
              event.status === 'going'
                ? 'bg-[#00A843] text-white'
                : 'bg-[#F3F5F7] text-[#1D232A] hover:bg-[#E5E8EB]'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>Going</span>
          </button>
        </div>
      </div>
    </div>
  );
}
