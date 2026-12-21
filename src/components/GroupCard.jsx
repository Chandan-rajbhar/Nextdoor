import { useApp } from '../context/AppContext';

export function GroupCard({ group, onSelect }) {
  const { toggleJoinGroup } = useApp();

  return (
    <div
      onClick={() => onSelect(group)}
      className="bg-white rounded-2xl border border-[#E5E8EB] p-3 flex items-center gap-3 shadow-[0_1px_2px_rgba(0,0,0,0.03)] cursor-pointer hover:border-[#00B246]/40 transition-colors"
    >
      <img
        src={group.coverImage}
        alt={group.name}
        className="w-14 h-14 rounded-xl object-cover bg-[#F3F5F7] shrink-0"
      />
      <div className="flex-1 min-w-0">
        <h3 className="text-sm font-bold text-[#1D232A] truncate">{group.name}</h3>
        <p className="text-xs text-[#646E78] mt-0.5">{group.memberCount.toLocaleString()} members</p>
        <p className="text-[11px] text-[#646E78] truncate mt-0.5">{group.description}</p>
      </div>
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          toggleJoinGroup(group.id);
        }}
        className={`px-4 py-1.5 rounded-full text-xs font-bold transition-colors shrink-0 cursor-pointer ${
          group.joined
            ? 'bg-[#E8F8EE] text-[#008A37] border border-[#00B246]/25'
            : 'bg-[#00A843] text-white hover:bg-[#00943A]'
        }`}
      >
        {group.joined ? 'Joined' : 'Join'}
      </button>
    </div>
  );
}
