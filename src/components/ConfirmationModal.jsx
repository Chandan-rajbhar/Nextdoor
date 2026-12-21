export function ConfirmationModal({
  isOpen,
  title,
  message,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  destructive = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 px-4">
      <div className="w-full max-w-[340px] bg-white rounded-2xl p-5 shadow-xl border border-[#E5E8EB] animate-screen-in">
        <h3 className="text-base font-bold text-[#1D232A]">{title}</h3>
        <p className="text-sm text-[#646E78] mt-1.5 leading-relaxed">{message}</p>
        <div className="flex items-center gap-2.5 mt-5">
          <button
            type="button"
            onClick={onCancel}
            className="flex-1 py-2.5 rounded-full border border-[#E5E8EB] text-sm font-semibold text-[#1D232A] hover:bg-[#F3F5F7] transition-colors cursor-pointer"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className={`flex-1 py-2.5 rounded-full text-sm font-semibold text-white transition-colors cursor-pointer ${
              destructive ? 'bg-red-600 hover:bg-red-700' : 'bg-[#00B246] hover:bg-[#00943A]'
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
