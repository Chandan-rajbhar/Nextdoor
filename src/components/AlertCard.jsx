import { AlertTriangle, CloudRain, TrafficCone, CheckCircle2, MapPin, Share2, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SEVERITY_STYLES = {
  urgent: {
    wrap: 'border-[#E5E8EB] bg-white',
    badge: 'bg-red-50 text-red-700',
    iconBg: 'bg-red-100 text-red-600',
    Icon: AlertTriangle,
  },
  warning: {
    wrap: 'border-[#E5E8EB] bg-white',
    badge: 'bg-sky-50 text-sky-700',
    iconBg: 'bg-sky-100 text-sky-600',
    Icon: CloudRain,
  },
  info: {
    wrap: 'border-[#E5E8EB] bg-white',
    badge: 'bg-amber-50 text-amber-700',
    iconBg: 'bg-amber-100 text-amber-600',
    Icon: TrafficCone,
  },
};

export function AlertCard({ alert, onViewDetails }) {
  const { toggleAcknowledgeAlert, showToast } = useApp();
  const style = SEVERITY_STYLES[alert.severity] || SEVERITY_STYLES.info;
  const Icon = style.Icon;

  return (
    <div
      onClick={() => onViewDetails(alert)}
      className={`rounded-2xl border p-3 shadow-[0_1px_3px_rgba(15,23,42,0.04)] hover:shadow-sm transition-all cursor-pointer ${style.wrap}`}
    >
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2 min-w-0">
          <div className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${style.iconBg}`}>
            <Icon className="w-3.5 h-3.5" />
          </div>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full truncate ${style.badge}`}>
            {alert.category}
          </span>
        </div>
        <span className="text-[10px] font-medium text-[#646E78] shrink-0">{alert.dateTime}</span>
      </div>

      <h3 className="text-xs font-bold text-[#1D232A] mt-2 leading-snug line-clamp-1">
        {alert.title}
      </h3>
      <p className="text-[11px] text-[#4B5563] mt-0.5 leading-snug line-clamp-2">
        {alert.description}
      </p>

      <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-[#F0F2F4]">
        <span className="inline-flex items-center gap-1 text-[10px] text-[#646E78] truncate">
          <MapPin className="w-3 h-3 text-[#00A843] shrink-0" />
          <span className="truncate">{alert.location}</span>
        </span>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleAcknowledgeAlert(alert.id);
            }}
            aria-label="Acknowledge alert"
            className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold transition-colors cursor-pointer ${
              alert.acknowledged
                ? 'bg-[#E8F8EE] text-[#008A37]'
                : 'bg-[#F3F5F7] text-[#4B5563] hover:bg-[#E5E8EB]'
            }`}
          >
            <CheckCircle2 className="w-3 h-3" />
            <span>{alert.acknowledgedCount}</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              showToast('Alert shared with neighbors');
            }}
            aria-label="Share alert"
            className="w-6 h-6 rounded-full bg-[#F3F5F7] hover:bg-[#E5E8EB] flex items-center justify-center text-[#646E78] cursor-pointer"
          >
            <Share2 className="w-3 h-3" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails(alert);
            }}
            className="inline-flex items-center gap-0.5 px-2.5 py-1 rounded-full bg-[#00A843] text-white text-[10px] font-bold hover:bg-[#00943A] cursor-pointer"
          >
            <span>Details</span>
            <ChevronRight className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
}
