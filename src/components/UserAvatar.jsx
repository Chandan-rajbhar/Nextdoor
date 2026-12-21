import { useState, useEffect } from 'react';

export function UserAvatar({ src, name = 'Neighbor', size = 'md', className = '' }) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [src]);

  const sizeMap = {
    xs: 'w-7 h-7 text-xs',
    sm: 'w-9 h-9 text-xs',
    md: 'w-10 h-10 text-sm',
    lg: 'w-14 h-14 text-lg',
    xl: 'w-20 h-20 text-2xl',
  };

  const initials = name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');

  if (!src || imgError) {
    return (
      <div
        className={`${sizeMap[size] || sizeMap.md} rounded-full bg-[#E8F8EE] text-[#00943A] font-semibold flex items-center justify-center shrink-0 border border-[#00B246]/20 ${className}`}
        aria-label={name}
      >
        {initials || 'N'}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={name}
      onError={() => setImgError(true)}
      className={`${sizeMap[size] || sizeMap.md} rounded-full object-cover object-top shrink-0 bg-[#E5E8EB] ${className}`}
    />
  );
}
