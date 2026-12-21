import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { MapPin, Search, ShieldCheck, AlertCircle, CheckCircle2 } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { useApp } from '../context/AppContext';

export default function NeighborhoodSetup() {
  const navigate = useNavigate();
  const { neighborhoods, completeNeighborhoodSetup } = useApp();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [stateCode, setStateCode] = useState('');
  const [zip, setZip] = useState('');
  const [matchedList, setMatchedList] = useState([]);
  const [selectedId, setSelectedId] = useState('');
  const [hasSearched, setHasSearched] = useState(false);
  const [error, setError] = useState('');

  const handleFindNeighborhood = (e) => {
    e.preventDefault();
    if (!address.trim() || !city.trim() || !stateCode.trim() || !zip.trim()) {
      setError('Please enter your street address, city, state, and ZIP code.');
      return;
    }
    setError('');
    const q = `${city} ${zip}`.toLowerCase();
    const matches = neighborhoods.filter(
      (n) =>
        n.zip === zip.trim() ||
        n.city.toLowerCase().includes(city.trim().toLowerCase()) ||
        q.includes(n.state.toLowerCase())
    );
    const results = matches.length > 0 ? matches : neighborhoods;
    setMatchedList(results);
    setSelectedId(results[0].id);
    setHasSearched(true);
  };

  const handleConfirm = () => {
    const chosen = neighborhoods.find((n) => n.id === selectedId);
    if (!chosen) return;
    completeNeighborhoodSetup({
      address: address.trim(),
      city: city.trim(),
      state: stateCode.trim().toUpperCase(),
      zip: zip.trim(),
      neighborhoodName: chosen.name,
    });
    navigate('/home', { replace: true });
  };

  return (
    <MobileLayout hideHeader hideBottomNav>
      <div className="min-h-full bg-white px-5 py-7 flex flex-col justify-between animate-screen-in">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8F8EE] text-[#008A37] text-xs font-bold">
            <MapPin className="w-3.5 h-3.5" />
            <span>Neighborhood Setup</span>
          </div>

          <h1 className="text-xl font-bold text-[#1D232A] mt-3">Find your neighborhood</h1>
          <p className="text-xs text-[#646E78] mt-1 leading-relaxed">
            Enter your residential address to connect with your local community.
          </p>

          <div className="mt-3 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <p className="text-[11px] text-amber-800 leading-relaxed">
              <span className="font-semibold">Verification status:</span> Demo preview mode. Your address is stored locally and is <span className="font-semibold">not</span> verified by an external postal or identity service.
            </p>
          </div>

          {error && (
            <div className="mt-3 px-3 py-2 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
              {error}
            </div>
          )}

          <form onSubmit={handleFindNeighborhood} className="space-y-3 mt-4">
            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">
                Residential address
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="1422 Maplewood Ave"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:bg-white focus:border-[#00B246] border border-transparent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#1D232A] mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Portland"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:bg-white focus:border-[#00B246] border border-transparent focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold text-[#1D232A] mb-1">State</label>
                  <input
                    type="text"
                    maxLength={2}
                    value={stateCode}
                    onChange={(e) => setStateCode(e.target.value)}
                    placeholder="OR"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F7] text-sm uppercase focus:bg-white focus:border-[#00B246] border border-transparent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1D232A] mb-1">ZIP</label>
                  <input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    placeholder="97205"
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:bg-white focus:border-[#00B246] border border-transparent focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#1D232A] text-white text-xs font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span>Find my neighborhood</span>
            </button>
          </form>

          {hasSearched && (
            <div className="mt-5 space-y-2.5">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-bold uppercase tracking-wider text-[#646E78]">
                  Select neighborhood
                </h2>
                <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                  Pending verification
                </span>
              </div>

              <div className="space-y-2">
                {matchedList.map((nb) => {
                  const isSelected = nb.id === selectedId;
                  return (
                    <button
                      key={nb.id}
                      type="button"
                      onClick={() => setSelectedId(nb.id)}
                      className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer ${
                        isSelected
                          ? 'border-[#00B246] bg-[#E8F8EE]/60'
                          : 'border-[#E5E8EB] bg-white hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-bold text-[#1D232A]">{nb.name}</span>
                        {isSelected && <CheckCircle2 className="w-4 h-4 text-[#00B246]" />}
                      </div>
                      <p className="text-xs text-[#646E78] mt-0.5">
                        {nb.city}, {nb.state} {nb.zip} · {nb.membersCount.toLocaleString()} neighbors
                      </p>
                      <p className="text-[11px] text-[#4B5563] mt-1">{nb.description}</p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="pt-5">
          <button
            type="button"
            disabled={!selectedId}
            onClick={handleConfirm}
            className="w-full py-3.5 rounded-full bg-[#00B246] text-white text-sm font-bold flex items-center justify-center gap-2 disabled:opacity-40 hover:bg-[#00943A] transition-colors cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Confirm neighborhood</span>
          </button>
        </div>
      </div>
    </MobileLayout>
  );
}
