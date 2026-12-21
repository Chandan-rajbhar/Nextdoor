import { useState, useRef, useEffect } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export function Select({
  value,
  onChange,
  options = [],
  placeholder = 'Select an option',
  className = '',
  id,
  name,
}) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const normalizedOptions = options.map((opt) =>
    typeof opt === 'string' ? { value: opt, label: opt } : opt
  );
  const selectedOption = normalizedOptions.find((o) => o.value === value);

  useEffect(() => {
    if (!open) return;

    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    const handleKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };

    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  return (
    <div ref={containerRef} className={`relative w-full ${className}`}>
      {name && <input type="hidden" name={name} value={value || ''} />}
      <button
        id={id}
        type="button"
        role="combobox"
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className={`flex w-full items-center justify-between gap-2 rounded-xl border px-3.5 py-2.5 text-sm transition-all cursor-pointer focus:outline-none ${
          open
            ? 'border-[#00B246] bg-white ring-2 ring-[#00B246]/20'
            : 'border-[#E5E8EB] bg-[#F3F5F7] hover:bg-white'
        }`}
      >
        <span className={`truncate ${selectedOption ? 'text-[#1D232A] font-medium' : 'text-[#646E78]'}`}>
          {selectedOption ? selectedOption.label : placeholder}
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#646E78] shrink-0 transition-transform duration-150 ${
            open ? 'rotate-180 text-[#00B246]' : ''
          }`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          className="absolute left-0 right-0 mt-1.5 z-50 max-h-56 overflow-y-auto rounded-xl border border-[#E5E8EB] bg-white p-1 shadow-[0_10px_30px_rgba(15,23,42,0.12)] animate-screen-in"
        >
          {normalizedOptions.map((opt) => {
            const isSelected = opt.value === value;
            return (
              <button
                key={opt.value}
                type="button"
                role="option"
                aria-selected={isSelected}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
                className={`flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#E8F8EE] text-[#008A37] font-bold'
                    : 'text-[#1D232A] font-medium hover:bg-[#F3F5F7]'
                }`}
              >
                <span className="truncate">{opt.label}</span>
                {isSelected && <Check className="w-3.5 h-3.5 text-[#00B246] shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
