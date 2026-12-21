import { useRef } from 'react';
import { ImagePlus, X } from 'lucide-react';

export function ImageUploader({ images = [], onChange, maxImages = 3, label = 'Add photos' }) {
  const inputRef = useRef(null);

  const handleFiles = (e) => {
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    files.slice(0, maxImages - images.length).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          onChange((prev) => [...prev, reader.result].slice(0, maxImages));
        }
      };
      reader.readAsDataURL(file);
    });
    e.target.value = '';
  };

  const removeImage = (index) => {
    onChange((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <div className="space-y-2.5">
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        onChange={handleFiles}
        className="hidden"
      />
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-2">
          {images.map((src, idx) => (
            <div key={idx} className="relative aspect-square rounded-xl overflow-hidden bg-[#F3F5F7] border border-[#E5E8EB]">
              <img src={src} alt={`Upload ${idx + 1}`} className="w-full h-full object-cover object-top" />
              <button
                type="button"
                onClick={() => removeImage(idx)}
                aria-label="Remove image"
                className="absolute top-1.5 right-1.5 w-6 h-6 rounded-full bg-black/65 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
      {images.length < maxImages && (
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-sm font-medium text-[#4B5563] hover:border-[#00B246] hover:text-[#00B246] transition-colors cursor-pointer"
        >
          <ImagePlus className="w-4 h-4" />
          <span>{label} ({images.length}/{maxImages})</span>
        </button>
      )}
    </div>
  );
}
