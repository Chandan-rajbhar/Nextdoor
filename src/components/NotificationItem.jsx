import { Bell, MessageCircle, ShieldAlert, ShoppingBag, Calendar, FileText } from 'lucide-react';

const ICON_MAP = {
  Posts: FileText,
  Messages: MessageCircle,
  Alerts: ShieldAlert,
  Marketplace: ShoppingBag,
  Events: Calendar,
};

export function NotificationItem({ notification, onOpen, onToggleRead }) {
  const Icon = ICON_MAP[notification.category] || Bell;

  return (
    <div
      onClick={() => onOpen(notification)}
      className={`flex items-start gap-3 p-3.5 rounded-2xl border transition-colors cursor-pointer ${
        notification.read
          ? 'bg-white border-[#E5E8EB]'
          : 'bg-[#E8F8EE]/50 border-[#00B246]/25'
      }`}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 ${
          notification.category === 'Alerts'
            ? 'bg-red-100 text-red-600'
            : 'bg-[#E8F8EE] text-[#00B246]'
        }`}
      >
        <Icon className="w-4 h-4" />
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h4 className={`text-xs leading-snug ${notification.read ? 'font-semibold text-[#1D232A]' : 'font-bold text-[#1D232A]'}`}>
            {notification.title}
          </h4>
          <span className="text-[10px] text-[#646E78] shrink-0">{notification.time}</span>
        </div>
        <p className="text-xs text-[#646E78] mt-0.5 line-clamp-2">{notification.description}</p>
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[10px] font-semibold text-[#00B246]">{notification.category}</span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onToggleRead(notification.id);
            }}
            className="text-[11px] font-medium text-[#646E78] hover:text-[#00B246] cursor-pointer"
          >
            {notification.read ? 'Mark unread' : 'Mark read'}
          </button>
        </div>
      </div>

      {!notification.read && (
        <span className="w-2 h-2 rounded-full bg-[#00B246] mt-1.5 shrink-0" />
      )}
    </div>
  );
}
