import { useState, useMemo } from 'react';
import { ShieldAlert, X, Send, CheckCircle2, MapPin } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { CategoryTabs } from '../components/CategoryTabs';
import { AlertCard } from '../components/AlertCard';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { AlertsSkeleton } from '../components/LoadingSkeleton';
import { BottomSheet } from '../components/BottomSheet';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const ALERT_CATEGORIES = ['All', 'Weather', 'Power & Utilities', 'Traffic', 'Local Safety'];

export default function Alerts() {
  const { alerts, toggleAcknowledgeAlert, addAlertComment } = useApp();
  const { isLoading, isError, error, retry } = useResource('alerts');
  const [category, setCategory] = useState('All');
  const [selectedAlertId, setSelectedAlertId] = useState(null);
  const [comment, setComment] = useState('');

  const filteredAlerts = useMemo(() => {
    if (category === 'All') return alerts;
    return alerts.filter((a) => a.category === category);
  }, [alerts, category]);

  const visibleAlerts = filteredAlerts.slice(0, 4);

  const selectedAlert = alerts.find((a) => a.id === selectedAlertId) || null;

  const handleComment = (e) => {
    e.preventDefault();
    if (!selectedAlert || !comment.trim()) return;
    addAlertComment(selectedAlert.id, comment);
    setComment('');
  };

  return (
    <MobileLayout noScroll>
      {isLoading ? (
        <AlertsSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load alerts"
            description={error || 'We couldn’t load neighborhood alerts right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        <div className="shrink-0">
          <CategoryTabs
            tabs={ALERT_CATEGORIES}
            activeTab={category}
            onChange={setCategory}
          />
        </div>

        <div className="flex-1 min-h-0 flex flex-col gap-2 overflow-hidden">
          {visibleAlerts.length === 0 ? (
            <EmptyState
              icon={ShieldAlert}
              title="No alerts in this category"
              description="Everything looks calm in your neighborhood right now."
            />
          ) : (
            <div className="flex-1 min-h-0 flex flex-col justify-between gap-2 overflow-hidden">
              {visibleAlerts.map((alert) => (
                <AlertCard
                  key={alert.id}
                  alert={alert}
                  onViewDetails={(a) => setSelectedAlertId(a.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>
      )}

      {/* Alert Details Sheet */}
      <BottomSheet isOpen={Boolean(selectedAlert)} onClose={() => setSelectedAlertId(null)}>
        {selectedAlert && (
          <>
            <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E5E8EB]">
              <span className="text-xs font-bold uppercase tracking-wider text-red-600">
                {selectedAlert.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedAlertId(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 overflow-y-auto space-y-3.5">
              <h3 className="text-base font-bold text-[#1D232A]">{selectedAlert.title}</h3>
              <p className="text-sm text-[#4B5563] leading-relaxed">{selectedAlert.description}</p>

              <div className="bg-[#F3F5F7] rounded-xl p-3 space-y-1 text-xs text-[#4B5563]">
                <p className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-[#00B246]" />
                  <span>{selectedAlert.location}</span>
                </p>
                <p>Source: {selectedAlert.source} · {selectedAlert.dateTime}</p>
              </div>

              <button
                type="button"
                onClick={() => toggleAcknowledgeAlert(selectedAlert.id)}
                className={`w-full py-2.5 rounded-full text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer ${
                  selectedAlert.acknowledged
                    ? 'bg-[#E8F8EE] text-[#008A37]'
                    : 'bg-[#00B246] text-white'
                }`}
              >
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {selectedAlert.acknowledged ? 'Acknowledged' : 'Acknowledge Alert'} ({selectedAlert.acknowledgedCount})
                </span>
              </button>

              <div className="pt-2 border-t border-[#E5E8EB] space-y-2.5">
                <h4 className="text-xs font-bold text-[#1D232A]">Neighbor Updates</h4>
                {selectedAlert.comments.length === 0 ? (
                  <p className="text-xs text-[#646E78]">No updates posted yet.</p>
                ) : (
                  selectedAlert.comments.map((c) => (
                    <div key={c.id} className="bg-[#F3F5F7] rounded-xl px-3 py-2">
                      <div className="flex justify-between text-[11px]">
                        <span className="font-bold text-[#1D232A]">{c.authorName}</span>
                        <span className="text-[#646E78]">{c.createdAt}</span>
                      </div>
                      <p className="text-xs text-[#1D232A] mt-0.5">{c.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>

            <form
              onSubmit={handleComment}
              className="p-3 border-t border-[#E5E8EB] flex items-center gap-2 bg-white"
            >
              <input
                type="text"
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Add a local update..."
                className="flex-1 bg-[#F3F5F7] text-xs rounded-full px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
              <button
                type="submit"
                disabled={!comment.trim()}
                className="w-9 h-9 rounded-full bg-[#00B246] text-white flex items-center justify-center disabled:opacity-40 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        )}
      </BottomSheet>
    </MobileLayout>
  );
}
