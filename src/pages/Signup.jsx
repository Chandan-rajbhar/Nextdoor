import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff, User, Mail, Lock, Phone, ArrowLeft, ChevronRight } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { BrandLogo, NeighborhoodSkyline } from '../components/BrandLogo';
import { useApp } from '../context/AppContext';

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [agreed, setAgreed] = useState(true);
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !phone.trim() || !password) {
      setError('Please complete all required fields.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.');
      return;
    }
    if (!agreed) {
      setError('Please agree to the Terms and Privacy Policy.');
      return;
    }
    setError('');
    signup({ name, email, phone });
    navigate('/onboarding', { replace: true });
  };

  return (
    <MobileLayout hideHeader hideBottomNav noScroll>
      <div className="h-full bg-white flex flex-col justify-between overflow-hidden">
        {/* Top Crisp Neighborhood Photo Hero (No Blur / No Text Overlay) */}
        <div className="relative h-52 shrink-0 overflow-hidden bg-[#E5E8EB]">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=900&h=540&fit=crop"
            alt="Neighborhood homes"
            className="w-full h-full object-cover"
          />

          <button
            type="button"
            onClick={() => navigate(-1)}
            aria-label="Go back"
            className="absolute left-4 top-4 z-20 w-8 h-8 rounded-full bg-white/95 hover:bg-white border border-[#E5E8EB] flex items-center justify-center text-[#1D232A] shadow-sm cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>

          <svg
            viewBox="0 0 420 32"
            preserveAspectRatio="none"
            className="absolute bottom-0 left-0 w-full h-7 z-10"
            aria-hidden="true"
          >
            <path d="M0 20 Q140 0 280 18 T420 12 V32 H0 Z" fill="#FFFFFF" />
          </svg>
        </div>

        {/* Signup Form */}
        <div className="px-6 pt-1 pb-2 flex-1 flex flex-col justify-evenly">
          <div className="flex flex-col items-center text-center">
            <BrandLogo size="sm" />
            <h1 className="text-lg font-extrabold text-[#1D232A] mt-1">Create Account</h1>
            <p className="text-xs text-[#646E78]">
              Join your neighborhood community
            </p>
          </div>

          {error && (
            <div className="mb-2 px-3 py-1.5 rounded-xl bg-red-50 border border-red-200 text-[11px] font-medium text-red-700">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-2">
            <div className="relative">
              <User className="w-4 h-4 text-[#646E78] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full Name"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4F6F8] text-xs border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none"
              />
            </div>

            <div className="relative">
              <Mail className="w-4 h-4 text-[#646E78] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4F6F8] text-xs border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none"
              />
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-[#646E78] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-[#F4F6F8] text-xs border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#646E78] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="relative">
              <Lock className="w-4 h-4 text-[#646E78] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm Password"
                className="w-full pl-10 pr-10 py-2.5 rounded-2xl bg-[#F4F6F8] text-xs border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((p) => !p)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#646E78] cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>

            <div className="relative">
              <Phone className="w-4 h-4 text-[#646E78] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Phone Number"
                className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-[#F4F6F8] text-xs border border-[#E5E8EB] focus:bg-white focus:border-[#009639] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full py-2.5 rounded-full bg-[#009639] text-white text-sm font-bold flex items-center justify-center gap-1 hover:bg-[#007F30] transition-colors shadow-xs cursor-pointer"
            >
              <span>Create Account</span>
              <ChevronRight className="w-4 h-4" />
            </button>


          </form>

          <p className="text-center text-xs text-[#646E78] pt-2.5">
            Already have an account?{' '}
            <Link to="/login" className="font-bold text-[#009639] underline">
              Log In
            </Link>
          </p>
        </div>

        {/* Flush Bottom Neighborhood Skyline (Zero White Space) */}
        <div className="shrink-0 bg-gradient-to-t from-[#3D9C38]/20 to-transparent">
          <NeighborhoodSkyline className="h-16 block" />
        </div>
      </div>
    </MobileLayout>
  );
}
