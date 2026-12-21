import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { CheckCircle2, Info, X } from 'lucide-react';
import { AppHeader } from '../components/AppHeader';
import { BottomNavigation } from '../components/BottomNavigation';
import { useApp } from '../context/AppContext';

export function MobileLayout({
  children,
  headerProps = {},
  hideHeader = false,
  hideBottomNav = false,
  noScroll = false,
}) {
  const mainRef = useRef(null);
  const { pathname } = useLocation();
  const { toast, fullscreenVideo, setFullscreenVideo } = useApp();

  useEffect(() => {
    if (mainRef.current) {
      mainRef.current.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [pathname]);

  return (
    <div className="min-h-dvh w-full bg-[#F3F5F7] md:bg-[#E6EAEE] md:py-5 md:px-4 md:flex md:items-center md:justify-center">
      <div className="relative w-full md:w-[396px] h-dvh md:h-[min(852px,calc(100dvh-2.5rem))]">
        {/* Subtle phone hardware buttons on desktop preview */}
        <span aria-hidden="true" className="hidden md:block absolute -left-[3px] top-24 w-[3px] h-6 bg-[#2c3136] rounded-l-sm shadow-xs" />
        <span aria-hidden="true" className="hidden md:block absolute -left-[3px] top-34 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs" />
        <span aria-hidden="true" className="hidden md:block absolute -left-[3px] top-48 w-[3px] h-11 bg-[#2c3136] rounded-l-sm shadow-xs" />
        <span aria-hidden="true" className="hidden md:block absolute -right-[3px] top-36 w-[3px] h-16 bg-[#2c3136] rounded-r-sm shadow-xs" />

        <div className="relative flex flex-col w-full h-full bg-[#F3F5F7] text-[#1D232A] overflow-hidden md:rounded-[2.25rem] md:border-[6px] md:border-[#1D232A] md:shadow-[0_24px_60px_rgba(23,23,23,0.22)]">
          {toast && (
            <div
              role="status"
              aria-live="polite"
              className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 z-50 max-w-[86%]"
            >
              <div
                className={`flex items-center justify-center gap-2 rounded-full px-4 py-2 text-center text-xs font-semibold text-white whitespace-nowrap shadow-lg animate-screen-in ${
                  toast.type === 'info' ? 'bg-[#1D232A]' : 'bg-[#00B246]'
                }`}
              >
                {toast.type === 'info' ? (
                  <Info className="w-3.5 h-3.5 shrink-0 text-white" />
                ) : (
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0 text-white" />
                )}
                <span>{toast.message}</span>
              </div>
            </div>
          )}

          {!hideHeader && <AppHeader {...headerProps} />}

          <main
            ref={mainRef}
            className={`flex-1 overflow-x-hidden ${
              noScroll ? 'overflow-y-hidden' : 'overflow-y-auto scroll-smooth'
            }`}
          >
            <div key={pathname} className={`${noScroll ? 'h-full' : 'min-h-full'} animate-screen-in`}>
              {children}
            </div>
          </main>

          {!hideBottomNav && <BottomNavigation />}

          <div id="phone-portal-root" />

          {fullscreenVideo && (
            <div className="absolute inset-0 z-50 bg-black flex flex-col justify-between animate-screen-in">
              <div className="flex items-center justify-end p-3.5 pt-safe">
                <button
                  type="button"
                  onClick={() => setFullscreenVideo(null)}
                  aria-label="Close fullscreen video"
                  className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 text-white flex items-center justify-center backdrop-blur-xs cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="flex-1 min-h-0 flex items-center justify-center px-2 pb-6">
                <video
                  src={fullscreenVideo}
                  controls
                  autoPlay
                  playsInline
                  controlsList="nofullscreen"
                  className="w-full max-h-full object-contain rounded-xl"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
