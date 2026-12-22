import { useState, useMemo } from 'react';
import { HelpCircle, MessageSquarePlus, ThumbsUp, Store, Send } from 'lucide-react';
import { MobileLayout } from '../layouts/MobileLayout';
import { SearchBar } from '../components/SearchBar';
import { EmptyState } from '../components/EmptyState';
import { ErrorState } from '../components/ErrorState';
import { AskSkeleton } from '../components/LoadingSkeleton';
import { HorizontalScrollStrip } from '../components/HorizontalScrollStrip';
import { useApp } from '../context/AppContext';
import { useResource } from '../hooks/useResource';

const SUGGESTED_QUESTIONS = [
  'Best plumber near me?',
  'Recommended electrician?',
  'Good restaurants nearby?',
  'Trusted pet sitter?',
  'Best local cleaning service?',
];

export default function Ask() {
  const { questions, addQuestion, addAnswer } = useApp();
  const { isLoading, isError, error, retry } = useResource('ask');
  const [search, setSearch] = useState('');
  const [newQuestion, setNewQuestion] = useState('');
  const [replyOpenId, setReplyOpenId] = useState(null);
  const [replyText, setReplyText] = useState('');
  const [replyBusiness, setReplyBusiness] = useState('');

  const filteredQuestions = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return questions;
    return questions.filter(
      (item) =>
        item.question.toLowerCase().includes(q) ||
        item.answers.some(
          (a) =>
            a.text.toLowerCase().includes(q) ||
            (a.recommendedBusiness && a.recommendedBusiness.toLowerCase().includes(q))
        )
    );
  }, [questions, search]);

  const handleAskSubmit = (e) => {
    e.preventDefault();
    if (!newQuestion.trim()) return;
    addQuestion(newQuestion);
    setNewQuestion('');
  };

  const handleAnswerSubmit = (e, questionId) => {
    e.preventDefault();
    if (!replyText.trim()) return;
    addAnswer(questionId, replyText, replyBusiness);
    setReplyText('');
    setReplyBusiness('');
    setReplyOpenId(null);
  };

  return (
    <MobileLayout
      noScroll
      headerProps={{
        showBack: true,
        showNeighborhood: true,
      }}
    >
      {isLoading ? (
        <AskSkeleton />
      ) : isError ? (
        <div className="h-full flex flex-col justify-center px-4 py-2.5">
          <ErrorState
            title="Unable to load questions"
            description={error || 'We couldn’t load neighborhood questions right now.'}
            onRetry={retry}
          />
        </div>
      ) : (
        <div className="h-full flex flex-col px-4 py-2.5 gap-2.5 overflow-hidden">
        <div className="shrink-0">
          <SearchBar
            value={search}
            onChange={setSearch}
            placeholder="Search questions or businesses..."
          />
        </div>

        {/* Ask a Question Card */}
        <form
          onSubmit={handleAskSubmit}
          className="bg-white rounded-2xl border border-[#E5E8EB] p-3 space-y-2 shrink-0"
        >
          <label className="text-xs font-bold text-[#1D232A] flex items-center gap-1.5">
            <MessageSquarePlus className="w-4 h-4 text-[#00B246]" />
            <span>Ask your neighborhood</span>
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={newQuestion}
              onChange={(e) => setNewQuestion(e.target.value)}
              placeholder="e.g. Best roof repair in Maplewood?"
              className="flex-1 px-3.5 py-2 rounded-full bg-[#F3F5F7] text-xs focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#00B246]"
            />
            <button
              type="submit"
              disabled={!newQuestion.trim()}
              className="px-4 py-2 rounded-full bg-[#00B246] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              Ask
            </button>
          </div>
        </form>

        {/* Suggested Questions */}
        <HorizontalScrollStrip className="flex items-center gap-2 py-0.5 shrink-0">
          {SUGGESTED_QUESTIONS.map((sq) => (
            <button
              key={sq}
              type="button"
              onClick={() => setSearch(sq)}
              className="shrink-0 px-3 py-1.5 rounded-full bg-white border border-[#E5E8EB] text-[11px] font-semibold text-[#4B5563] hover:border-[#00B246] hover:text-[#00B246] cursor-pointer"
            >
              {sq}
            </button>
          ))}
        </HorizontalScrollStrip>

        {/* Questions & Recommendations */}
        <div className="flex-1 min-h-0 overflow-hidden">
          {filteredQuestions.length === 0 ? (
            <EmptyState
              icon={HelpCircle}
              title="No matching questions"
              description="Ask your neighbors above to get local recommendations."
            />
          ) : (
            <div className="space-y-2.5">
              {filteredQuestions.slice(0, 1).map((q) => (
              <div
                key={q.id}
                className="bg-white rounded-2xl border border-[#E5E8EB] p-4 space-y-3"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-[#646E78]">
                      Asked by {q.authorName} · {q.createdAt}
                    </span>
                    <span className="text-[11px] font-semibold text-[#00B246]">
                      {q.answers.length} {q.answers.length === 1 ? 'answer' : 'answers'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-[#1D232A] mt-1">{q.question}</h3>
                </div>

                {q.answers.length > 0 && (
                  <div className="space-y-2">
                    {q.answers.map((ans) => (
                      <div key={ans.id} className="bg-[#F3F5F7] rounded-xl p-3 space-y-1.5">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-bold text-[#1D232A]">{ans.authorName}</span>
                          <span className="inline-flex items-center gap-1 text-[11px] text-[#646E78]">
                            <ThumbsUp className="w-3 h-3 text-[#00B246]" />
                            {ans.helpfulCount}
                          </span>
                        </div>
                        <p className="text-xs text-[#4B5563] leading-relaxed">{ans.text}</p>
                        {ans.recommendedBusiness && (
                          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-[#008A37] bg-[#E8F8EE] px-2.5 py-0.5 rounded-full">
                            <Store className="w-3 h-3" />
                            <span>{ans.recommendedBusiness}</span>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {replyOpenId === q.id ? (
                  <form onSubmit={(e) => handleAnswerSubmit(e, q.id)} className="space-y-2 pt-1">
                    <input
                      type="text"
                      value={replyBusiness}
                      onChange={(e) => setReplyBusiness(e.target.value)}
                      placeholder="Recommended business name (optional)"
                      className="w-full px-3 py-2 rounded-xl bg-[#F3F5F7] text-xs focus:outline-none focus:ring-1 focus:ring-[#00B246]"
                    />
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        placeholder="Share your recommendation..."
                        className="flex-1 px-3 py-2 rounded-xl bg-[#F3F5F7] text-xs focus:outline-none focus:ring-1 focus:ring-[#00B246]"
                      />
                      <button
                        type="submit"
                        disabled={!replyText.trim()}
                        className="w-9 h-9 rounded-full bg-[#00B246] text-white flex items-center justify-center disabled:opacity-40 cursor-pointer"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </form>
                ) : (
                  <button
                    type="button"
                    onClick={() => setReplyOpenId(q.id)}
                    className="text-xs font-bold text-[#00B246] hover:underline cursor-pointer"
                  >
                    + Add your recommendation
                  </button>
                )}
              </div>
            ))}
            </div>
          )}
        </div>
      </div>
      )}
    </MobileLayout>
  );
}
