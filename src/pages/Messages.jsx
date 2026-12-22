import { useState, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, ArrowLeft, Send, ImagePlus, Check, CheckCheck } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { UserAvatar } from '../components/UserAvatar';
import { SearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { MessagesSkeleton } from '../components/LoadingSkeleton';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

export default function Messages() {
  const routeLocation = useLocation();
  const { conversations, sendMessage, markConversationRead } = useApp();
  const { isLoading, isError, error, retry } = useResource('messages');

  const [activeConvId, setActiveConvId] = useState(routeLocation.state?.activeConvId || null);
  const [search, setSearch] = useState('');
  const [text, setText] = useState('');
  const fileInputRef = useRef(null);
  const bottomRef = useRef(null);

  const activeConv = conversations.find((c) => c.id === activeConvId) || null;

  useEffect(() => {
    if (activeConvId) {
      markConversationRead(activeConvId);
    }
  }, [activeConvId, markConversationRead]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeConv?.messages?.length]);

  const filteredConversations = conversations.filter((c) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return c.participantName.toLowerCase().includes(q) || c.neighborhood.toLowerCase().includes(q);
  });

  const handleSend = (e) => {
    e.preventDefault();
    if (!activeConv || !text.trim()) return;
    sendMessage(activeConv.id, text);
    setText('');
  };

  const handleAttachment = (e) => {
    const file = e.target.files?.[0];
    if (!file || !activeConv) return;
    sendMessage(activeConv.id, '', file.name);
    e.target.value = '';
  };

  // Chat screen
  if (activeConv) {
    return (
      <MobileLayout hideHeader hideBottomNav noScroll>
        <div className="h-full flex flex-col bg-[#F3F5F7] animate-screen-in overflow-hidden">
          <header className="bg-white border-b border-[#E5E8EB] px-3 py-3 flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setActiveConvId(null)}
              aria-label="Back to conversations"
              className="w-9 h-9 rounded-full flex items-center justify-center hover:bg-[#F3F5F7] cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5 text-[#1D232A]" />
            </button>
            <UserAvatar src={activeConv.participantAvatar} name={activeConv.participantName} size="sm" />
            <div className="min-w-0">
              <h2 className="text-sm font-bold text-[#1D232A] truncate">
                {activeConv.participantName}
              </h2>
              <p className="text-[11px] text-[#646E78] truncate">{activeConv.neighborhood}</p>
            </div>
          </header>

          <div className="flex-1 min-h-0 overflow-hidden p-4 flex flex-col justify-end gap-2.5">
            {activeConv.messages.length === 0 ? (
              <p className="text-center text-xs text-[#646E78] py-8">
                Say hello to {activeConv.participantName.split(' ')[0]}!
              </p>
            ) : (
              activeConv.messages.slice(-6).map((m) => {
                const isMe = m.sender === 'me';
                return (
                  <div key={m.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div
                      className={`max-w-[78%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${isMe
                        ? 'bg-[#00B246] text-white rounded-br-xs'
                        : 'bg-white text-[#1D232A] border border-[#E5E8EB] rounded-bl-xs'
                        }`}
                    >
                      {m.text}
                    </div>
                    <div className="flex items-center gap-1 mt-1 text-[10px] text-[#646E78] px-1">
                      <span>{m.time}</span>
                      {isMe &&
                        (m.status === 'read' ? (
                          <CheckCheck className="w-3 h-3 text-[#00B246]" />
                        ) : (
                          <Check className="w-3 h-3" />
                        ))}
                    </div>
                  </div>
                );
              })
            )}
            <div ref={bottomRef} />
          </div>

          <div className="px-3 pt-1.5 pb-[max(0.65rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-[#F3F5F7] via-[#F3F5F7]/95 to-transparent shrink-0">
            <form
              onSubmit={handleSend}
              className="flex items-center gap-1.5 bg-white rounded-full border border-[#DCE2E8] shadow-[0_6px_20px_rgba(15,23,42,0.08)] p-1.5"
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleAttachment}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                aria-label="Attach image"
                className="w-8 h-8 rounded-full bg-[#F3F5F7] text-[#646E78] hover:bg-[#E8F8EE] hover:text-[#00A843] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              >
                <ImagePlus className="w-4 h-4" />
              </button>
              <input
                type="text"
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Write a message..."
                className="flex-1 bg-transparent text-xs text-[#1D232A] placeholder:text-[#646E78] px-2 py-1.5 focus:outline-none"
              />
              <button
                type="submit"
                disabled={!text.trim()}
                aria-label="Send message"
                className="w-8 h-8 rounded-full bg-[#00A843] text-white shadow-xs hover:bg-[#00943A] flex items-center justify-center disabled:bg-[#E5E8EB] disabled:text-[#94A3B8] disabled:shadow-none shrink-0 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </MobileLayout>
    );
  }

  // Conversation list
  return (
    <MobileLayout noScroll>
      {isLoading ? (
        <MessagesSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load messages"
            description={error || 'We couldn’t load your conversations right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        <div className="shrink-0">
          <SearchBar value={search} onChange={setSearch} placeholder="Search neighbors..." />
        </div>

        <div className="flex-1 min-h-0 overflow-hidden">
          {filteredConversations.length === 0 ? (
            <EmptyState
              icon={MessageCircle}
              title="No conversations yet"
              description="Message a seller in Marketplace or connect with a neighbor."
            />
          ) : (
            <div className="bg-white rounded-2xl border border-[#E5E8EB] divide-y divide-[#F0F2F4] overflow-hidden">
              {filteredConversations.slice(0, 6).map((conv) => {
                const lastMsg = conv.messages[conv.messages.length - 1];
                return (
                  <button
                    key={conv.id}
                    type="button"
                    onClick={() => setActiveConvId(conv.id)}
                    className="w-full p-3.5 flex items-center gap-3 text-left hover:bg-[#F8FAFC] transition-colors cursor-pointer"
                  >
                    <UserAvatar src={conv.participantAvatar} name={conv.participantName} size="md" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-sm font-bold text-[#1D232A] truncate">
                          {conv.participantName}
                        </h3>
                        <span className="text-[11px] text-[#646E78] shrink-0">
                          {lastMsg?.time || ''}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 mt-0.5">
                        <p
                          className={`text-xs truncate ${conv.unreadCount > 0 ? 'font-semibold text-[#1D232A]' : 'text-[#646E78]'
                            }`}
                        >
                          {lastMsg?.text || 'Start chatting'}
                        </p>
                        {conv.unreadCount > 0 && (
                          <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-[#00B246] text-white text-[10px] font-bold flex items-center justify-center shrink-0">
                            {conv.unreadCount}
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      </div>
      )}
    </MobileLayout>
  );
}
