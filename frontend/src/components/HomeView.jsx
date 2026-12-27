import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Bookmark,
  ChevronRight,
  Database,
  Sigma,
  Cpu,
  HardDrive,
  Code2,
  GitBranch,
  Infinity as InfinityIcon,
  Terminal,
  Layers,
  Network,
  Sparkles,
  BookOpen,
} from 'lucide-react';

const ICON_MAP = {
  Database,
  Sigma,
  Cpu,
  HardDrive,
  Code2,
  GitBranch,
  Infinity: InfinityIcon,
  Terminal,
  Layers,
  Network,
  Sparkles,
  BookOpen,
};

export default function HomeView({
  dashboard,
  subjects,
  loading,
  error,
  onSelectSubject,
  onSelectSubtopic,
  onOpenRevisit,
}) {
  const [sortBy, setSortBy] = useState('weightage'); // 'order' | 'weightage'

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-10 w-64 rounded-xl bg-neutral-200 dark:bg-neutral-800" />
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-24 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70" />
          ))}
        </div>
        <div className="h-32 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="apple-card p-6 border-red-500/20 bg-red-500/5 text-sm text-red-600 dark:text-red-400">
        {error}
      </div>
    );
  }

  const stats = dashboard?.stats || {
    totalQuestions: 0,
    questionsAttempted: 0,
    questionsSolved: 0,
    accuracy: 0,
    overallProgressPercent: 0,
    questionsToRevisit: 0,
  };
  const continueLearning = dashboard?.continueLearning;
  const recentlyStudied = dashboard?.recentlyStudied || [];

  return (
    <div className="space-y-10 animate-fade-slide">
      {/* Heading */}
      <section className="space-y-1.5">
        <p className="text-xs font-medium uppercase tracking-widest text-neutral-400 dark:text-neutral-500">
          GATE CSE Preparation
        </p>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Focus on concepts. Master PYQs.
        </h1>
      </section>

      {/* Progress Summary Strip */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        <div className="apple-card p-4">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">Main Progress</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {stats.questionsSolved}
            <span className="text-sm font-normal text-neutral-400 dark:text-neutral-500">
              {' '}
              / {stats.totalQuestions} solved
            </span>
          </p>
          <div className="mt-2.5 h-1.5 w-full rounded-full bg-neutral-100 dark:bg-neutral-800 overflow-hidden">
            <div
              className="h-full rounded-full bg-blue-600 dark:bg-blue-500 transition-all duration-500"
              style={{ width: `${stats.overallProgressPercent}%` }}
            />
          </div>
          <p className="mt-1.5 text-[11px] text-neutral-400 dark:text-neutral-500">
            {stats.overallProgressPercent}% completed
          </p>
        </div>

        <div className="apple-card p-4">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">Attempted</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {stats.questionsAttempted}
          </p>
          <p className="mt-1 text-[11px] text-neutral-400 dark:text-neutral-500">
            Unique PYQs tried
          </p>
        </div>

        <div className="apple-card p-4">
          <p className="text-xs text-neutral-500 dark:text-neutral-400">Accuracy</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {stats.accuracy}%
          </p>
          <p className="mt-1 text-[11px] text-neutral-400 dark:text-neutral-500">
            Across all attempts
          </p>
        </div>

        <button
          onClick={onOpenRevisit}
          className="apple-card p-4 text-left hover:border-blue-500/30 cursor-pointer group"
        >
          <div className="flex items-center justify-between">
            <p className="text-xs text-neutral-500 dark:text-neutral-400">To Revisit</p>
            <Bookmark className="w-3.5 h-3.5 text-neutral-400 group-hover:text-blue-500 transition" />
          </div>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {stats.questionsToRevisit}
          </p>
          <p className="mt-1 text-[11px] text-blue-600 dark:text-blue-400">
            Review bookmarked PYQs →
          </p>
        </button>
      </section>

      {/* Continue Learning */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
          Continue Learning
        </h2>
        {continueLearning ? (
          <button
            onClick={() => onSelectSubtopic(continueLearning._id)}
            className="w-full apple-card p-5 flex items-center justify-between gap-4 text-left hover:border-blue-500/30 cursor-pointer group"
          >
            <div className="space-y-1 min-w-0">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                {continueLearning.subjectId?.name} · {continueLearning.topicId?.name}
              </p>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white truncate">
                {continueLearning.name}
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400 line-clamp-1">
                {continueLearning.summary}
              </p>
            </div>
            <div className="shrink-0 w-10 h-10 rounded-full bg-blue-600 text-white flex items-center justify-center group-hover:scale-105 transition">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        ) : (
          <button
            onClick={() => onSelectSubject('dbms')}
            className="w-full apple-card p-5 flex items-center justify-between gap-4 text-left hover:border-blue-500/30 cursor-pointer group"
          >
            <div className="space-y-1">
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Recommended Starting Point
              </p>
              <h3 className="text-lg font-semibold text-neutral-900 dark:text-white">
                Start with DBMS
              </h3>
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Complete syllabus, concise GATE notes, and verified PYQs from 2018 onwards.
              </p>
            </div>
            <div className="shrink-0 w-10 h-10 rounded-full bg-neutral-900 dark:bg-white text-white dark:text-black flex items-center justify-center group-hover:scale-105 transition">
              <ArrowRight className="w-4 h-4" />
            </div>
          </button>
        )}
      </section>

      {/* Recently Studied */}
      {recentlyStudied.length > 0 && (
        <section className="space-y-3">
          <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
            Recently Studied
          </h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {recentlyStudied.map((item) => (
              <button
                key={item._id}
                onClick={() => onSelectSubtopic(item.subtopicId._id)}
                className="apple-card p-4 flex items-center justify-between gap-3 text-left hover:border-black/15 dark:hover:border-white/20 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-[11px] text-neutral-400 dark:text-neutral-500 truncate">
                    {item.subjectId?.name} · {item.topicId?.name}
                  </p>
                  <p className="text-sm font-medium text-neutral-900 dark:text-white truncate mt-0.5">
                    {item.subtopicId?.name}
                  </p>
                </div>
                <div className="shrink-0 flex items-center gap-2 text-xs text-neutral-500 dark:text-neutral-400">
                  {item.status === 'completed' ? (
                    <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  ) : (
                    <Clock className="w-4 h-4 text-neutral-400" />
                  )}
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* All 11 GATE CSE Subjects */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div>
            <h2 className="text-sm font-semibold tracking-tight text-neutral-900 dark:text-white">
              GATE CSE Subjects
            </h2>
            <p className="text-[11px] text-neutral-400 dark:text-neutral-500">
              Weightage calculated from 2018–2026 PYQ marks
            </p>
          </div>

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

        <div className="grid sm:grid-cols-2 gap-3">
          {[...subjects]
            .sort((a, b) =>
              sortBy === 'weightage'
                ? (b.totalMarks || 0) - (a.totalMarks || 0)
                : (a.order || 0) - (b.order || 0)
            )
            .map((subject) => {
              const Icon = ICON_MAP[subject.icon] || BookOpen;
              return (
                <button
                  key={subject._id}
                  onClick={() => onSelectSubject(subject.slug)}
                  className="apple-card p-4 flex items-center justify-between gap-3.5 text-left hover:border-black/15 dark:hover:border-white/20 cursor-pointer group"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                        subject.priority === 'High'
                          ? 'bg-blue-500/10 text-blue-600 dark:text-blue-400'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <h3 className="text-sm font-semibold text-neutral-900 dark:text-white truncate">
                          {subject.name}
                        </h3>
                        {subject.priority === 'High' && (
                          <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-600 dark:text-amber-400">
                            High Weightage
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-neutral-500 dark:text-neutral-400 truncate mt-0.5">
                        {subject.totalMarks || 0}M ({subject.weightagePercent || 0}%) · {subject.solvedQuestions || 0}/{subject.questionCount || 0} solved
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-neutral-400 group-hover:translate-x-0.5 transition shrink-0" />
                </button>
              );
            })}
        </div>
      </section>
    </div>
  );
}
