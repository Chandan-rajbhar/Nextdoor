import { useState, useMemo } from 'react';
import { Calendar, Plus, X } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { CategoryTabs } from '../components/CategoryTabs';
import { EventCard } from '../components/EventCard';
import { EmptyState } from '../components/EmptyState';
import { ImageUploader } from '../components/ImageUploader';
import { ConfirmationModal } from '../components/ConfirmationModal';
import { BottomSheet } from '../components/BottomSheet';
import { ErrorState } from '../components/ErrorState';
import { EventsSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const EVENT_TABS = ['Upcoming', 'Nearby', 'My Events', 'Community Activities'];

export default function Events() {
  const { user, events, createEvent, editEvent, deleteEvent } = useApp();
  const { isLoading, isError, error, retry } = useResource('events');
  const [tab, setTab] = useState('Upcoming');
  const [formOpen, setFormOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [confirmDeleteEvent, setConfirmDeleteEvent] = useState(null);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [location, setLocation] = useState('');
  const [images, setImages] = useState([]);

  const filteredEvents = useMemo(() => {
    if (tab === 'My Events') {
      return events.filter(
        (e) => e.organizerId === user?.id || e.status === 'going' || e.status === 'interested'
      );
    }
    if (tab === 'Community Activities') {
      return events.filter((e) => e.category === 'Community Activities');
    }
    return events;
  }, [events, tab, user?.id]);

  const openCreate = () => {
    setEditingEvent(null);
    setTitle('');
    setDescription('');
    setDate('Sat, Jan 3');
    setTime('10:00 AM – 12:00 PM');
    setLocation(user?.neighborhood || 'Maplewood Park');
    setImages([]);
    setFormOpen(true);
  };

  const openEdit = (evt) => {
    setEditingEvent(evt);
    setTitle(evt.title);
    setDescription(evt.description);
    setDate(evt.date);
    setTime(evt.time);
    setLocation(evt.location);
    setImages(evt.image ? [evt.image] : []);
    setFormOpen(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    if (editingEvent) {
      editEvent(editingEvent.id, {
        title: title.trim(),
        description: description.trim(),
        date: date.trim(),
        time: time.trim(),
        location: location.trim(),
        image: images[0] || editingEvent.image,
      });
    } else {
      createEvent({
        title,
        description,
        date,
        time,
        location,
        image: images[0],
      });
    }
    setFormOpen(false);
  };

  return (
    <MobileLayout
      noScroll
      headerProps={{
        showBack: true,
      }}
    >
      {isLoading ? (
        <EventsSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load events"
            description={error || 'We couldn’t load neighborhood events right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        {/* Top Events Banner with Create Event Button */}
        <div className="bg-white rounded-2xl border border-[#E5E8EB] p-3 flex items-center justify-between gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] shrink-0">
          <div className="min-w-0">
            <h1 className="text-sm font-extrabold text-[#1D232A] truncate">Neighborhood Events</h1>
            <p className="text-[11px] text-[#646E78] truncate">
              Markets, meetups &amp; local activities
            </p>
          </div>
          <button
            type="button"
            onClick={openCreate}
            className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#00A843] text-white text-xs font-bold hover:bg-[#00943A] transition-colors shrink-0 shadow-xs cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 stroke-[2.5]" />
            <span>Create Event</span>
          </button>
        </div>

        <div className="shrink-0">
          <CategoryTabs tabs={EVENT_TABS} activeTab={tab} onChange={setTab} />
        </div>

        <div className="flex-1 min-h-0 flex flex-col gap-2.5 overflow-hidden">
          {filteredEvents.length === 0 ? (
            <EmptyState
              icon={Calendar}
              title="No events here yet"
              description="Create a neighborhood gathering or check upcoming events."
              actionLabel="Create Event"
              onAction={openCreate}
            />
          ) : (
            filteredEvents.slice(0, 2).map((evt) => (
              <EventCard
                key={evt.id}
                event={evt}
                onEdit={openEdit}
                onDelete={(ev) => setConfirmDeleteEvent(ev)}
              />
            ))
          )}
        </div>
      </div>
      )}

      <BottomSheet isOpen={formOpen} onClose={() => setFormOpen(false)}>
        <form onSubmit={handleSubmit} className="flex flex-col max-h-full overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3.5 border-b border-[#E5E8EB] shrink-0">
            <h3 className="text-sm font-bold text-[#1D232A]">
              {editingEvent ? 'Edit Event' : 'Create Event'}
            </h3>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="p-4 overflow-y-auto space-y-3.5">
            <ImageUploader images={images} onChange={setImages} maxImages={1} label="Add event cover" />

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Event title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Maplewood Block Party"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <label className="block text-xs font-semibold text-[#1D232A] mb-1">Date</label>
                <input
                  type="text"
                  required
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  placeholder="Sat, Jan 3"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#1D232A] mb-1">Time</label>
                <input
                  type="text"
                  required
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  placeholder="10:00 AM"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Location</label>
              <input
                type="text"
                required
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Maplewood Plaza"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#1D232A] mb-1">Description</label>
              <textarea
                rows={3}
                required
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Tell neighbors what to expect..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#F3F5F7] text-sm resize-none focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
            </div>
          </div>

          <div className="p-3.5 border-t border-[#E5E8EB] shrink-0">
            <button
              type="submit"
              className="w-full py-3 rounded-full bg-[#00B246] text-white text-sm font-bold hover:bg-[#00943A] cursor-pointer"
            >
              {editingEvent ? 'Save Event' : 'Publish Event'}
            </button>
          </div>
        </form>
      </BottomSheet>

      <ConfirmationModal
        isOpen={Boolean(confirmDeleteEvent)}
        title="Delete event?"
        message="This event will be removed from the neighborhood calendar."
        confirmLabel="Delete"
        destructive
        onConfirm={() => {
          deleteEvent(confirmDeleteEvent.id);
          setConfirmDeleteEvent(null);
        }}
        onCancel={() => setConfirmDeleteEvent(null)}
      />
    </MobileLayout>
  );
}
