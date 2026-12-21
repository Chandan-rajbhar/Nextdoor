import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, ChevronRight } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { BrandLogo, NeighborhoodSkyline } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export default function Login() {
  const navigate = useNavigate();
  const { login, showToast } = useApp();

  const [email, setEmail] = useState('alex.morgan@example.com');
  const [password, setPassword] = useState('neighbor123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Please enter your email and password.');
      return;
    }
    setError('');
    login(email.trim(), password, rememberMe);
    navigate('/home', { replace: true });
  };

  const handleReset = (e) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;
    showToast(`Password reset link sent to ${resetEmail.trim()} (Demo)`, 'info');
    setForgotOpen(false);
    setResetEmail('');
  };

  return (
    <MobileLayout hideHeader hideBottomNav noScroll>
      <div className="h-full bg-white flex flex-col justify-between overflow-hidden">
        {/* Top Crisp Neighborhood Photo Hero (No Blur / No Text Overlay) */}
        <div className="relative h-64 shrink-0 overflow-hidden bg-[#E5E8EB]">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&h=600&fit=crop"
            alt="Neighborhood homes"
            className="w-full h-full object-cover"
          />

          <svg
            viewBox="0 0 420 38"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-9 z-10"
            aria-hidden="true"
          >
            <path d="M0 24 Q140 0 280 20 T420 14 V38 H0 Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Login Form */}
        <div className="px-6 flex-1 flex flex-col justify-center">
          <div className="flex flex-col items-center text-center mb-4">
            <BrandLogo size="sm" stacked />
            <h1 className="text-xl font-extrabold text-[#1D232A] mt-2">Welcome Back!</h1>
            <p className="text-xs text-[#646E78] mt-0.5">
              Sign in to continue to Nextdoor
            </p>
          </div>

          {error && (
            <div className="mb-3 px-3.5 py-2 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="relative">
              <Mail className="w-4 h-4 text-[#646E78] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="login-email"
                name="email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                aria-label="Email address"
                className="w-full pl-11 pr-4 py-3 rounded-2xl bg-[#F4F6F8] text-sm text-[#1D232A] border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none transition-colors"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-[#646E78] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                id="login-password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                aria-label="Password"
                className="w-full pl-11 pr-11 py-3 rounded-2xl bg-[#F4F6F8] text-sm text-[#1D232A] border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 p-1 text-[#646E78] hover:text-[#1D232A] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="flex items-center justify-between text-xs pt-0.5">
              <label className="inline-flex items-center gap-2 text-[#4B5563] cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="rounded accent-[#009639] w-4 h-4"
                />
                <span>Remember me</span>
              </label>

              <button
                type="button"
                onClick={() => setForgotOpen(true)}
                className="font-semibold text-[#009639] hover:underline cursor-pointer"
              >
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#009639] text-white text-sm font-bold flex items-center justify-center gap-1 hover:bg-[#007F30] transition-colors shadow-xs cursor-pointer"
            >
              <span>Log In</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </form>

          <p className="text-center text-xs text-[#646E78] pt-4">
            Don&apos;t have an account?{' '}
            <Link to="/signup" className="font-bold text-[#009639] underline">
              Sign Up
            </Link>
          </p>
        </div>

        {/* Flush Bottom Neighborhood Skyline (Zero White Space) */}
        <div className="shrink-0 bg-gradient-to-t from-[#3D9C38]/20 to-transparent">
          <NeighborhoodSkyline className="h-24 block" />
        </div>

        {forgotOpen && (
          <div className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center px-4">
            <form
              onSubmit={handleReset}
              className="w-full max-w-[340px] bg-white rounded-2xl p-5 shadow-xl space-y-3"
            >
              <h3 className="text-base font-bold text-[#1D232A]">Reset password</h3>
              <p className="text-xs text-[#646E78]">
                Enter your email address and we will send demo reset instructions.
              </p>
              <input
                type="email"
                required
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#009639]"
              />
              <div className="flex gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="flex-1 py-2.5 rounded-full border border-[#E5E8EB] text-xs font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-full bg-[#009639] text-white text-xs font-semibold cursor-pointer"
                >
                  Send link
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </MobileLayout>
  );
}
