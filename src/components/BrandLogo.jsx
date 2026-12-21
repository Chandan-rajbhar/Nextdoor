export function BrandLogo({ variant = 'green', size = 'md', showWordmark = true, stacked = false }) {
  const sizes = {
    sm: { box: 'w-8 h-8', text: 'text-lg' },
    md: { box: 'w-11 h-11', text: 'text-2xl' },
    lg: { box: 'w-20 h-20', text: 'text-4xl' },
  };
  const s = sizes[size] || sizes.md;
  const isWhite = variant === 'white';

  return (
    <div
      className={`inline-flex ${
        stacked ? 'flex-col items-center gap-2' : 'items-center gap-2'
      } select-none`}
    >
      <svg
        viewBox="0 0 64 64"
        fill="none"
        className={s.box}
        aria-hidden="true"
      >
        {/* House silhouette */}
        <path
          d="M32 6L6 26.5V31H12V55C12 56.6569 13.3431 58 15 58H49C50.6569 58 52 56.6569 52 55V31H58V26.5L32 6Z"
          fill={isWhite ? '#FFFFFF' : '#00B246'}
        />
        {/* Lowercase 'n' inside house */}
        <path
          d="M23 47V31.5C23 27.9 25.8 25.5 29.5 25.5C32.8 25.5 34.5 27.4 35 29.2C35.8 27.2 37.8 25.5 41 25.5C44.5 25.5 47 28 47 32V47H40.5V33C40.5 31.2 39.4 30 37.8 30C36.1 30 35 31.3 35 33.2V47H28.5V33C28.5 31.2 27.5 30 25.9 30C24.3 30 23 31.2 23 33.2V47H23Z"
          fill={isWhite ? '#00B246' : '#FFFFFF'}
        />
      </svg>
      {showWordmark && (
        <span
          className={`font-display font-extrabold tracking-tight ${s.text} ${
            isWhite ? 'text-white' : 'text-[#00B246]'
          }`}
        >
          Nextdoor
        </span>
      )}
    </div>
  );
}

export function NeighborhoodSkyline({ className = '' }) {
  return (
    <svg
      viewBox="0 0 420 90"
      fill="none"
      preserveAspectRatio="none"
      className={`w-full pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Trees */}
      <circle cx="38" cy="54" r="18" fill="#69C455" opacity="0.85" />
      <circle cx="145" cy="48" r="22" fill="#52B748" opacity="0.8" />
      <circle cx="282" cy="52" r="20" fill="#69C455" opacity="0.85" />
      <circle cx="385" cy="55" r="19" fill="#52B748" opacity="0.8" />
      {/* Houses */}
      <path d="M55 88V54L82 36L109 54V88H55Z" fill="#8CD46B" />
      <rect x="76" y="64" width="12" height="24" rx="2" fill="#469F3D" />
      <path d="M168 88V44L206 20L244 44V88H168Z" fill="#45A93F" />
      <rect x="198" y="58" width="16" height="30" rx="2" fill="#257D27" />
      <rect x="180" y="52" width="11" height="11" rx="1.5" fill="#DDF6CE" />
      <rect x="221" y="52" width="11" height="11" rx="1.5" fill="#DDF6CE" />
      <path d="M298 88V52L332 32L366 52V88H298Z" fill="#7AC85E" />
      <rect x="325" y="62" width="14" height="26" rx="2" fill="#3E9138" />
      <rect x="0" y="84" width="420" height="8" fill="#3D9C38" opacity="0.4" />
    </svg>
  );
}
