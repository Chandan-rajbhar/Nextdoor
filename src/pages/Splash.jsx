import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MobileLayout } from '../layouts/MobileLayout';
import { BrandLogo, NeighborhoodSkyline } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export default function Splash({ onComplete }) {
  const navigate = useNavigate();
  const { isAuthenticated, needsOnboarding } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => {
      if (onComplete) {
        onComplete();
        return;
      }
      if (isAuthenticated) {
        navigate(needsOnboarding ? '/onboarding' : '/home', { replace: true });
      } else {
        navigate('/login', { replace: true });
      }
    }, 1500);
    return () => clearTimeout(timer);
  }, [isAuthenticated, needsOnboarding, navigate, onComplete]);

  return (
    <MobileLayout hideHeader hideBottomNav noScroll>
      <div className="relative h-full w-full bg-gradient-to-b from-[#047A2D] via-[#00A842] to-[#13B84E] flex flex-col items-center justify-between pt-20 pb-0 text-white overflow-hidden">
        <div />

        <div className="flex flex-col items-center text-center px-6 animate-screen-in z-10">
          <BrandLogo variant="white" size="lg" stacked />
          <p className="text-base text-white/95 mt-3 font-medium max-w-[220px] leading-snug">
            Your neighborhood, connected.
          </p>
        </div>

        <div className="w-full flex flex-col items-center gap-4 z-10">
          <div className="w-8 h-8 rounded-full border-2 border-white/30 border-t-white animate-spin" />
          <NeighborhoodSkyline className="h-24 opacity-85" />
        </div>
      </div>
    </MobileLayout>
  );
}
