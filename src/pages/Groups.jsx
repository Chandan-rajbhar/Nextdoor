import { useState, useMemo } from 'react';
import { Users, X, Send } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { SearchBar } from '../components/SearchBar';
import { CategoryTabs } from '../components/CategoryTabs';
import { GroupCard } from '../components/GroupCard';
import { EmptyState } from '../components/EmptyState';
import { BottomSheet } from '../components/BottomSheet';
import { ErrorState } from '../components/ErrorState';
import { GroupsSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const GROUP_TABS = ['Explore Groups', 'My Groups', 'Suggested Groups'];

export default function Groups() {
  const { groups, toggleJoinGroup, addGroupPost } = useApp();
  const { isLoading, isError, error, retry } = useResource('groups');
  const [tab, setTab] = useState('Explore Groups');
  const [search, setSearch] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState(null);
  const [postText, setPostText] = useState('');

  const filteredGroups = useMemo(() => {
    const q = search.trim().toLowerCase();
    return groups.filter((g) => {
      if (tab === 'My Groups' && !g.joined) return false;
      if (tab === 'Suggested Groups' && g.joined) return false;
      if (!q) return true;
      return g.name.toLowerCase().includes(q) || g.description.toLowerCase().includes(q);
    });
  }, [groups, tab, search]);

  const selectedGroup = groups.find((g) => g.id === selectedGroupId) || null;

  const handleGroupPost = (e) => {
    e.preventDefault();
    if (!selectedGroup || !postText.trim()) return;
    addGroupPost(selectedGroup.id, postText);
    setPostText('');
  };

  return (
    <MobileLayout
      headerProps={{
        title: 'Groups',
        showBack: true,
        showNeighborhood: true,
      }}
    >
      {isLoading ? (
        <GroupsSkeleton />
      ) : isError ? (
        <div className="px-4 py-6">
          <ErrorState
            title="Unable to load groups"
            description={error || 'We couldn’t load neighborhood groups right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="px-4 py-3.5 space-y-3.5 animate-screen-in">
        <SearchBar value={search} onChange={setSearch} placeholder="Search neighborhood groups..." />

        <CategoryTabs tabs={GROUP_TABS} activeTab={tab} onChange={setTab} />

        {filteredGroups.length === 0 ? (
          <EmptyState
            icon={Users}
            title="No groups found"
            description="Try exploring all neighborhood groups."
            actionLabel="Explore Groups"
            onAction={() => {
              setTab('Explore Groups');
              setSearch('');
            }}
          />
        ) : (
          <div className="space-y-3">
            {filteredGroups.map((group) => (
              <GroupCard
                key={group.id}
                group={group}
                onSelect={(g) => setSelectedGroupId(g.id)}
              />
            ))}
          </div>
        )}
      </div>
      )}

      {/* Group Discussion Sheet */}
      <BottomSheet isOpen={Boolean(selectedGroup)} onClose={() => setSelectedGroupId(null)}>
        {selectedGroup && (
          <>
            <div className="flex items-center justify-between px-4 py-3 border-b border-[#E5E8EB] shrink-0">
              <h3 className="text-sm font-bold text-[#1D232A] truncate">{selectedGroup.name}</h3>
              <button
                type="button"
                onClick={() => setSelectedGroupId(null)}
                className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1">
              <img
                src={selectedGroup.coverImage}
                alt={selectedGroup.name}
                className="w-full h-36 object-cover"
              />
              <div className="p-4 space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h2 className="text-base font-bold text-[#1D232A]">{selectedGroup.name}</h2>
                    <p className="text-xs text-[#646E78]">{selectedGroup.memberCount} neighbors</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleJoinGroup(selectedGroup.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold cursor-pointer ${
                      selectedGroup.joined
                        ? 'bg-[#E8F8EE] text-[#008A37]'
                        : 'bg-[#00B246] text-white'
                    }`}
                  >
                    {selectedGroup.joined ? 'Joined' : 'Join Group'}
                  </button>
                </div>

                <p className="text-xs text-[#4B5563] leading-relaxed">{selectedGroup.description}</p>

                <div className="pt-2 border-t border-[#E5E8EB] space-y-2.5">
                  <h4 className="text-xs font-bold text-[#1D232A]">Group Discussions</h4>
                  {selectedGroup.posts.length === 0 ? (
                    <p className="text-xs text-[#646E78]">No discussions yet. Say hello!</p>
                  ) : (
                    selectedGroup.posts.map((p) => (
                      <div key={p.id} className="bg-[#F3F5F7] rounded-xl p-3">
                        <div className="flex justify-between text-[11px]">
                          <span className="font-bold text-[#1D232A]">{p.authorName}</span>
                          <span className="text-[#646E78]">{p.createdAt}</span>
                        </div>
                        <p className="text-xs text-[#1D232A] mt-1">{p.text}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>

            <form onSubmit={handleGroupPost} className="p-3 border-t border-[#E5E8EB] flex gap-2 bg-white shrink-0">
              <input
                type="text"
                value={postText}
                onChange={(e) => setPostText(e.target.value)}
                placeholder="Write a message to this group..."
                className="flex-1 bg-[#F3F5F7] text-xs rounded-full px-3.5 py-2.5 focus:outline-none focus:ring-1 focus:ring-[#00B246]"
              />
              <button
                type="submit"
                disabled={!postText.trim()}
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
