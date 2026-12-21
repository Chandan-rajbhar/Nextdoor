import { createPortal } from 'react-dom';

export function BottomSheet({ isOpen, onClose, children }) {
  if (!isOpen) return null;

  const portalRoot =
    typeof document !== 'undefined' ? document.getElementById('phone-portal-root') : null;

  const content = (
    <div
      onClick={onClose}
      className="absolute inset-0 z-50 bg-black/50 flex items-end justify-center"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-h-[92%] bg-white rounded-t-[20px] flex flex-col overflow-hidden shadow-2xl animate-slide-up"
      >
        {children}
      </div>
    </div>
  );

  if (portalRoot) {
    return createPortal(content, portalRoot);
  }
  return content;
}
