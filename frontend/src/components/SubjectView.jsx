import { useEffect, useState } from 'react';
import { ChevronDown, ChevronRight, ArrowLeft, CheckCircle2, Circle, FileText } from 'lucide-react';
import { api } from '../api/client';

export default function SubjectView({
  subjects,
  selectedSlug,
  onSelectSubject,
  onSelectSubtopic,
  onBackHome,
}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [expandedTopics, setExpandedTopics] = useState({});
  const [sortBy, setSortBy] = useState('weightage'); // 'weightage' | 'order'

  useEffect(() => {
    if (!selectedSlug) return;
    let mounted = true;
    setLoading(true);
    setError('');
    api
      .getSubjectBySlug(selectedSlug)
      .then((res) => {
        if (!mounted) return;
        setData(res);
        // Expand first topic by default for smooth browsing
        const initial = {};
        if (res.topics?.length > 0) {
          initial[res.topics[0]._id] = true;
        }
        setExpandedTopics(initial);
      })
      .catch((err) => {
        if (mounted) setError(err.message);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [selectedSlug]);

  const toggleTopic = (topicId) => {
    setExpandedTopics((prev) => ({ ...prev, [topicId]: !prev[topicId] }));
  };

  // If no subject slug is selected yet, show the clean subject directory
  if (!selectedSlug) {
    return (
      <div className="space-y-6 animate-fade-slide">
        <div>
          <button
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Home
          </button>
          <h1 className="text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            GATE CSE Syllabus
          </h1>
          <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
            Select a subject to browse topics, subtopics, and PYQs.
          </p>
        </div>

        <div className="apple-card divide-y divide-black/[0.05] dark:divide-white/[0.07]">
          {subjects.map((subj) => (
            <button
              key={subj._id}
              onClick={() => onSelectSubject(subj.slug)}
              className="w-full p-4 flex items-center justify-between gap-4 text-left hover:bg-neutral-50/80 dark:hover:bg-white/[0.03] transition cursor-pointer first:rounded-t-2xl last:rounded-b-2xl"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-neutral-400 w-5">{subj.order}.</span>
                  <h3 className="text-sm font-semibold text-neutral-900 dark:text-white">
                    {subj.name}
                  </h3>
                  {subj.isPopulated && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
                      {subj.questionCount} PYQs
                    </span>
                  )}
                </div>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 ml-7 mt-0.5">
                  {subj.description}
                </p>
              </div>
              <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-slide">
      <div>
        <button
          onClick={() => onSelectSubject(null)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          All Subjects
        </button>

        {data?.subject && (
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
                {data.subject.name}
              </h1>
              {!data.subject.isPopulated && (
                <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400">
                  Syllabus Ready · PYQs Coming Soon
                </span>
              )}
            </div>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              {data.subject.description}
            </p>
          </div>
        )}
      </div>

      {loading && (
        <div className="space-y-3 animate-pulse">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-20 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70" />
          ))}
        </div>
      )}

      {error && (
        <div className="apple-card p-5 text-sm text-red-600 dark:text-red-400">{error}</div>
      )}

      {!loading && data?.topics && (
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Total subject weightage: <span className="font-semibold text-neutral-800 dark:text-neutral-200">{data.subject?.totalMarks || 0} Marks</span>
            </p>
            <div className="inline-flex rounded-xl bg-neutral-100 dark:bg-white/[0.07] p-1 text-[11px] font-medium">
              <button
                type="button"
                onClick={() => setSortBy('weightage')}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  sortBy === 'weightage'
                    ? 'bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                Highest Weightage
              </button>
              <button
                type="button"
                onClick={() => setSortBy('order')}
                className={`px-3 py-1 rounded-lg transition cursor-pointer ${
                  sortBy === 'order'
                    ? 'bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                Syllabus Order
              </button>
            </div>
          </div>

          {[...data.topics]
            .sort((a, b) =>
              sortBy === 'weightage'
                ? (b.totalMarks || 0) - (a.totalMarks || 0)
                : (a.order || 0) - (b.order || 0)
            )
            .map((topic, idx) => {
            const isOpen = !!expandedTopics[topic._id];
            const sortedSubtopics = [...(topic.subtopics || [])].sort((a, b) =>
              sortBy === 'weightage'
                ? (b.totalMarks || 0) - (a.totalMarks || 0)
                : (a.order || 0) - (b.order || 0)
            );
            return (
              <div key={topic._id} className="apple-card overflow-hidden">
                <button
                  onClick={() => toggleTopic(topic._id)}
                  className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left hover:bg-neutral-50/70 dark:hover:bg-white/[0.02] transition cursor-pointer"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-medium text-neutral-400 dark:text-neutral-500 w-5 shrink-0">
                      {idx + 1}.
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h2 className="text-[15px] font-semibold text-neutral-900 dark:text-white">
                          {topic.name}
                        </h2>
                        {topic.totalMarks > 0 && (
                          <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            {topic.totalMarks}M ({topic.weightagePercent || 0}%)
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">
                        {topic.subtopics.length} subtopics · {topic.questionCount || 0} PYQs
                      </p>
                    </div>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-400 transition-transform duration-200 shrink-0 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="border-t border-black/[0.05] dark:border-white/[0.07] divide-y divide-black/[0.04] dark:divide-white/[0.05]">
                    {sortedSubtopics.map((sub) => {
                      const solved = sub.progress?.questionsSolved || 0;
                      const totalQ = sub.questionCount || 0;
                      const isDone = sub.progress?.status === 'completed';

                      return (
                        <button
                          key={sub._id}
                          onClick={() => onSelectSubtopic(sub._id)}
                          className="w-full px-4 sm:px-5 py-3.5 sm:pl-12 flex items-center justify-between gap-3 sm:gap-4 text-left hover:bg-blue-500/[0.04] dark:hover:bg-blue-500/[0.06] transition cursor-pointer group"
                        >
                          <div className="min-w-0 flex-1">
                            <div className="flex items-start sm:items-center gap-2">
                              {isDone ? (
                                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5 sm:mt-0" />
                              ) : sub.progress?.notesRead ? (
                                <FileText className="w-4 h-4 text-blue-500 shrink-0 mt-0.5 sm:mt-0" />
                              ) : (
                                <Circle className="w-4 h-4 text-neutral-300 dark:text-neutral-600 shrink-0 mt-0.5 sm:mt-0" />
                              )}
                              <span className="text-sm font-medium text-neutral-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition line-clamp-2 sm:truncate">
                                {sub.name}
                              </span>
                            </div>
                            <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5 pl-6 line-clamp-1">
                              {sub.summary}
                            </p>
                          </div>

                          <div className="shrink-0 flex items-center gap-2">
                            {sub.totalMarks > 0 && (
                              <span className="hidden sm:inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                                {sub.totalMarks}M ({sub.weightagePercent || 0}%)
                              </span>
                            )}
                            {totalQ > 0 ? (
                              <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300">
                                {solved}/{totalQ} PYQs
                              </span>
                            ) : (
                              <span className="text-[11px] text-neutral-400 dark:text-neutral-500">
                                Notes
                              </span>
                            )}
                            <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
