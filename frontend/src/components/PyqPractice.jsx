import { useEffect, useState } from 'react';
import {
  Bookmark,
  CheckCircle2,
  XCircle,
  RotateCcw,
  ChevronLeft,
  ChevronRight,
  Clock,
  Pause,
  Play,
  Loader2,
  Lightbulb,
  Eye,
  ExternalLink,
} from 'lucide-react';
import { api } from '../api/client';
import MathText from './MathText';

export default function PyqPractice({ questions: initialQuestions, emptyMessage, onProgressUpdate }) {
  const [questions, setQuestions] = useState(initialQuestions || []);
  const [filterMode, setFilterMode] = useState('all'); // 'all' | 'remaining' | 'wrong'
  const [currentIdx, setCurrentIdx] = useState(0);

  // Selection state
  const [selectedMcq, setSelectedMcq] = useState('');
  const [wrongMcqOptions, setWrongMcqOptions] = useState([]);
  const [selectedMsq, setSelectedMsq] = useState([]);
  const [natInput, setNatInput] = useState('');

  // Evaluation state
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [result, setResult] = useState(null);
  const [solutionRevealed, setSolutionRevealed] = useState(false);

  // Timer starts ONLY when PyqPractice is mounted and active on a question
  const [secondsElapsed, setSecondsElapsed] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    setQuestions(initialQuestions || []);
    setFilterMode('all');
    setCurrentIdx(0);
  }, [initialQuestions]);

  const remainingCount = questions.filter((q) => !q.userStatus?.lastIsCorrect).length;
  const wrongCount = questions.filter(
    (q) => q.userStatus && q.userStatus.lastIsCorrect === false
  ).length;

  const filteredQuestions = questions.filter((q) => {
    if (filterMode === 'remaining') return !q.userStatus?.lastIsCorrect;
    if (filterMode === 'wrong') return q.userStatus && q.userStatus.lastIsCorrect === false;
    return true;
  });

  const safeIdx = Math.min(currentIdx, Math.max(0, filteredQuestions.length - 1));
  const currentQ = filteredQuestions[safeIdx];
  const isSolved = result?.isCorrect === true;
  const isLocked = isSolved || solutionRevealed;

  useEffect(() => {
    setSelectedMcq('');
    setWrongMcqOptions([]);
    setSelectedMsq([]);
    setNatInput('');
    setResult(null);
    setSolutionRevealed(false);
    setSubmitError('');
    setSecondsElapsed(0);
    setIsPaused(false);
  }, [currentQ?._id]);

  useEffect(() => {
    if (!currentQ || isPaused || isLocked) return;
    const id = setInterval(() => {
      setSecondsElapsed((s) => s + 1);
    }, 1000);
    return () => clearInterval(id);
  }, [currentQ?._id, isPaused, isLocked]);

  if (!questions || questions.length === 0) {
    return (
      <div className="apple-card p-8 text-center">
        <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
          {emptyMessage || 'No verified PYQs available here yet.'}
        </p>
        <p className="text-xs text-neutral-400 dark:text-neutral-500 mt-1">
          DBMS is currently populated with verified GATE CSE PYQs from 2018 onwards.
        </p>
      </div>
    );
  }

  const evaluateSubmission = async (answerPayload) => {
    if (!currentQ || submitting || isLocked) return;
    setSubmitError('');
    setIsPaused(true);
    setSubmitting(true);

    try {
      const res = await api.submitAnswer(currentQ._id, {
        selectedAnswer: answerPayload,
        timeTakenSeconds: secondsElapsed,
      });

      setResult(res);

      if (res.isCorrect) {
        setSolutionRevealed(true);
      } else if (currentQ.type === 'MCQ' && typeof answerPayload === 'string') {
        setWrongMcqOptions((prev) =>
          prev.includes(answerPayload) ? prev : [...prev, answerPayload]
        );
      }

      setQuestions((prev) =>
        prev.map((q) =>
          q._id === currentQ._id
            ? {
                ...q,
                userStatus: {
                  lastIsCorrect: res.isCorrect,
                  attemptCount: res.attempt.attemptCount,
                  needsRevision: res.attempt.needsRevision,
                },
              }
            : q
        )
      );

      if (onProgressUpdate) onProgressUpdate();
    } catch (err) {
      setSubmitError(err.message || 'Could not evaluate answer.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleMcqClick = (label) => {
    if (isLocked || submitting || wrongMcqOptions.includes(label)) return;
    setSelectedMcq(label);
    evaluateSubmission(label);
  };

  const handleMsqToggle = (label) => {
    if (isLocked || submitting) return;
    setSelectedMsq((prev) =>
      prev.includes(label) ? prev.filter((item) => item !== label) : [...prev, label]
    );
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!currentQ || isLocked) return;

    if (currentQ.type === 'MSQ') {
      if (selectedMsq.length === 0) {
        setSubmitError('Select one or more options to check.');
        return;
      }
      evaluateSubmission(selectedMsq);
    } else if (currentQ.type === 'NAT') {
      if (natInput.trim() === '' || Number.isNaN(Number(natInput))) {
        setSubmitError('Enter a valid numerical answer.');
        return;
      }
      evaluateSubmission(Number(natInput));
    }
  };

  const handleRetry = () => {
    setSelectedMcq('');
    setWrongMcqOptions([]);
    setSelectedMsq([]);
    setNatInput('');
    setResult(null);
    setSolutionRevealed(false);
    setSubmitError('');
    setSecondsElapsed(0);
    setIsPaused(false);
  };

  const handleRevealSolution = () => {
    setSolutionRevealed(true);
  };

  const handleToggleBookmark = async () => {
    if (!currentQ) return;
    try {
      const res = await api.toggleBookmark(currentQ._id);
      setQuestions((prev) =>
        prev.map((q) =>
          q._id === currentQ._id ? { ...q, isBookmarked: res.isBookmarked } : q
        )
      );
      if (onProgressUpdate) onProgressUpdate();
    } catch {
      // ignore transient error
    }
  };

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
  };

  const formatCorrectAnswer = (ans) => {
    if (Array.isArray(ans)) return ans.join(', ');
    if (typeof ans === 'object' && ans !== null) {
      if (ans.min !== undefined && ans.max !== undefined && ans.min !== ans.max) {
        return `${ans.min} to ${ans.max}`;
      }
      return String(ans.value);
    }
    return String(ans);
  };

  const getSolutionUrl = (text) => {
    if (!text || typeof text !== 'string') return null;
    const urls = text.match(/https?:\/\/[^\s<>"')]+/g) || [];
    for (const raw of urls) {
      const clean = raw.replace(/[.,;:!?]+$/, '');
      if (!/\.(?:png|jpe?g|gif|webp|svg)(?:[?#]|$)/i.test(clean)) {
        return clean;
      }
    }
    return null;
  };

  const isSafeImageSrc = (src) =>
    typeof src === 'string' &&
    (/^https?:\/\//i.test(src) ||
      src.startsWith('/') ||
      /^data:image\/(?:png|jpe?g|gif|webp|svg\+xml);base64,/i.test(src));

  const questionImages = [
    ...(isSafeImageSrc(currentQ?.imageUrl) ? [currentQ.imageUrl] : []),
    ...(isSafeImageSrc(currentQ?.image) ? [currentQ.image] : []),
    ...(Array.isArray(currentQ?.images)
      ? currentQ.images
          .map((img) => (typeof img === 'string' ? img : img?.url || img?.src || ''))
          .filter(isSafeImageSrc)
      : []),
  ];

  const hasInlineVisual =
    questionImages.length > 0 ||
    /<img\b|!\[[^\]]*\]\([^)]+\)|\|[^\n]+\|/i.test(currentQ?.questionText || '');

  const missingDiagram =
    !hasInlineVisual &&
    /\b(bar graph|pie chart|histogram|figure|diagram|shown below|in the figure|the graph)\b/i.test(
      currentQ?.questionText || ''
    );

  const solutionUrl = getSolutionUrl(result?.stepByStepExplanation);

  return (
    <div className="space-y-4">
      {/* Filter Bar: All | Left (Unsolved + Wrong) | Wrong Only */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
        {[
          { id: 'all', label: `All (${questions.length})` },
          { id: 'remaining', label: `Left / Unsolved (${remainingCount})` },
          { id: 'wrong', label: `Wrong Only (${wrongCount})` },
        ].map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => {
              setFilterMode(f.id);
              setCurrentIdx(0);
            }}
            className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
              filterMode === f.id
                ? 'bg-blue-600 border-blue-600 text-white'
                : 'border-black/[0.08] dark:border-white/[0.1] bg-white dark:bg-[#1c1c1e] text-neutral-600 dark:text-neutral-300 hover:border-black/20'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {filteredQuestions.length === 0 ? (
        <div className="apple-card p-8 text-center">
          <p className="text-sm font-medium text-neutral-700 dark:text-neutral-300">
            {filterMode === 'wrong'
              ? 'No wrong questions here.'
              : 'All caught up — you have solved every question in this set!'}
          </p>
        </div>
      ) : (
        <>
      {/* Question selector pills (horizontal scroll so 50+ questions stay compact on mobile) + Timer */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5 flex-1 min-w-0">
          {filteredQuestions.map((q, idx) => {
            const active = idx === safeIdx;
            const solved = q.userStatus?.lastIsCorrect;
            const attempted = !!q.userStatus;
            return (
              <button
                key={q._id}
                onClick={() => setCurrentIdx(idx)}
                className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-medium transition cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                    : solved
                    ? 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/20'
                    : attempted
                    ? 'bg-amber-500/10 text-amber-700 dark:text-amber-400 border border-amber-500/20'
                    : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                }`}
              >
                <span>Q{idx + 1}</span>
                <span className="opacity-70">{q.year}</span>
              </button>
            );
          })}
        </div>

        <div className="shrink-0 flex items-center gap-2">
          <div
            className={`flex items-center gap-1.5 text-xs ${
              isPaused && !isLocked
                ? 'text-amber-600 dark:text-amber-400'
                : 'text-neutral-500 dark:text-neutral-400'
            }`}
          >
            <Clock className="w-3.5 h-3.5" />
            <span className="font-mono">{formatTime(secondsElapsed)}</span>
          </div>

          {!isLocked && (
            <button
              type="button"
              onClick={() => setIsPaused((p) => !p)}
              aria-label={isPaused ? 'Resume timer' : 'Pause timer'}
              title={isPaused ? 'Resume timer' : 'Pause timer'}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium border transition cursor-pointer ${
                isPaused
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/15'
                  : 'border-black/[0.08] dark:border-white/[0.1] text-neutral-600 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-100/70 dark:hover:bg-neutral-800/70'
              }`}
            >
              {isPaused ? (
                <>
                  <Play className="w-3 h-3 fill-current" />
                  <span>Resume</span>
                </>
              ) : (
                <>
                  <Pause className="w-3 h-3" />
                  <span>Pause</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Single Question Card */}
      <div className="apple-card p-4 sm:p-7 space-y-5 sm:space-y-6 animate-fade-slide">
        {/* Metadata Header */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-800 dark:text-neutral-200">
              GATE {currentQ.year}
              {currentQ.session && currentQ.session !== 'Single' ? ` · ${currentQ.session}` : ''}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-blue-500/10 text-blue-600 dark:text-blue-400">
              {currentQ.type}
            </span>
            <span className="text-xs font-medium px-2.5 py-1 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400">
              {currentQ.marks} {currentQ.marks === 1 ? 'Mark' : 'Marks'}
            </span>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            {currentQ.referenceUrl && (
              <a
                href={currentQ.referenceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-black/[0.08] dark:border-white/[0.1] text-blue-600 dark:text-blue-400 hover:bg-blue-500/[0.06] transition"
              >
                <span>Original / Graph</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            )}
            <button
              type="button"
              onClick={handleToggleBookmark}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition cursor-pointer ${
                currentQ.isBookmarked
                  ? 'bg-amber-500/10 border-amber-500/30 text-amber-600 dark:text-amber-400'
                  : 'border-black/[0.08] dark:border-white/[0.1] text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
              }`}
            >
              <Bookmark className={`w-3.5 h-3.5 ${currentQ.isBookmarked ? 'fill-current' : ''}`} />
              <span>{currentQ.isBookmarked ? 'Marked for Revision' : 'Mark for Revision'}</span>
            </button>
          </div>
        </div>

        {/* Question Text */}
        <div className="space-y-3">
          <p className="text-[15px] leading-relaxed text-neutral-900 dark:text-neutral-100 whitespace-pre-line">
            <MathText text={currentQ.questionText} />
          </p>
          {currentQ.codeSnippet && (
            <pre className="p-4 rounded-xl bg-neutral-100 dark:bg-neutral-900 text-xs font-mono overflow-x-auto text-neutral-800 dark:text-neutral-200 border border-black/[0.05] dark:border-white/[0.06]">
              {currentQ.codeSnippet}
            </pre>
          )}
          {questionImages.length > 0 && (
            <div className="space-y-3">
              {questionImages.map((imgSrc, idx) => (
                <img
                  key={idx}
                  src={imgSrc}
                  alt={`Question diagram ${idx + 1}`}
                  loading="lazy"
                  className="max-w-full max-h-96 rounded-xl border border-black/[0.06] dark:border-white/[0.1] bg-white p-2 object-contain"
                />
              ))}
            </div>
          )}
          {missingDiagram && (
            <div className="p-3.5 rounded-xl bg-amber-500/[0.07] border border-amber-500/20 flex items-center justify-between gap-3 flex-wrap text-xs text-amber-800 dark:text-amber-300 leading-relaxed">
              <span>
                This question originally included a figure/chart in the exam PDF that is not embedded in the text archive.
              </span>
              {currentQ.referenceUrl && (
                <a
                  href={currentQ.referenceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-600 hover:bg-amber-700 text-white font-medium transition"
                >
                  <span>View Graph / Figure</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Answer Input Area */}
        <form onSubmit={handleFormSubmit} className="space-y-4">
          {currentQ.type === 'MCQ' && (
            <div className="space-y-2.5">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Select an option to check immediately.
              </p>
              {currentQ.options.map((opt) => {
                const isWrongTried = wrongMcqOptions.includes(opt.label);
                const isCorrectOpt = solutionRevealed && result?.correctAnswer === opt.label;
                const isSelected = selectedMcq === opt.label;

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isLocked || isWrongTried || submitting}
                    onClick={() => handleMcqClick(opt.label)}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition ${
                      isLocked || isWrongTried ? 'cursor-default' : 'cursor-pointer'
                    } ${
                      isCorrectOpt
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : isWrongTried
                        ? 'border-red-500/60 bg-red-500/10 opacity-85'
                        : isSelected
                        ? 'border-blue-600 bg-blue-500/[0.07] dark:border-blue-500'
                        : 'border-black/[0.08] dark:border-white/[0.1] hover:border-black/20 dark:hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                        isCorrectOpt
                          ? 'bg-emerald-600 text-white'
                          : isWrongTried
                          ? 'bg-red-600 text-white'
                          : isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed flex-1">
                      <MathText text={opt.text} />
                    </span>
                    {isWrongTried && (
                      <span className="text-[11px] font-medium text-red-600 dark:text-red-400 shrink-0 mt-0.5">
                        Wrong
                      </span>
                    )}
                    {isCorrectOpt && (
                      <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5">
                        Correct
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          )}

          {currentQ.type === 'MSQ' && (
            <div className="space-y-2.5">
              <p className="text-xs text-neutral-500 dark:text-neutral-400">
                Multiple Select Question — select all correct options.
              </p>
              {currentQ.options.map((opt) => {
                const isSelected = selectedMsq.includes(opt.label);
                const isCorrectOpt =
                  solutionRevealed &&
                  Array.isArray(result?.correctAnswer) &&
                  result.correctAnswer.includes(opt.label);

                return (
                  <button
                    key={opt.label}
                    type="button"
                    disabled={isLocked}
                    onClick={() => handleMsqToggle(opt.label)}
                    className={`w-full p-3.5 rounded-xl border text-left flex items-start gap-3 transition ${
                      isLocked ? 'cursor-default' : 'cursor-pointer'
                    } ${
                      isCorrectOpt
                        ? 'border-emerald-500 bg-emerald-500/10'
                        : isSelected
                        ? 'border-blue-600 bg-blue-500/[0.07] dark:border-blue-500'
                        : 'border-black/[0.08] dark:border-white/[0.1] hover:border-black/20 dark:hover:border-white/25'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-md text-xs font-semibold flex items-center justify-center shrink-0 mt-0.5 ${
                        isCorrectOpt
                          ? 'bg-emerald-600 text-white'
                          : isSelected
                          ? 'bg-blue-600 text-white'
                          : 'bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300'
                      }`}
                    >
                      {opt.label}
                    </span>
                    <span className="text-sm text-neutral-800 dark:text-neutral-200 leading-relaxed">
                      <MathText text={opt.text} />
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {currentQ.type === 'NAT' && (
            <div className="space-y-2">
              <label className="block text-xs font-medium text-neutral-500 dark:text-neutral-400">
                Numerical Answer
              </label>
              <input
                type="number"
                step="any"
                disabled={isLocked}
                value={natInput}
                onChange={(e) => setNatInput(e.target.value)}
                placeholder="Enter numerical value"
                className="w-full sm:w-64 px-4 py-2.5 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-neutral-50/70 dark:bg-neutral-900 text-sm font-mono text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
            </div>
          )}

          {submitError && (
            <p className="text-xs text-red-600 dark:text-red-400">{submitError}</p>
          )}

          {!isLocked && (currentQ.type === 'MSQ' || currentQ.type === 'NAT') && (
            <div className="pt-2">
              <button
                type="submit"
                disabled={submitting}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-sm font-medium inline-flex items-center gap-2 transition cursor-pointer"
              >
                {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
                <span>Check Answer</span>
              </button>
            </div>
          )}
        </form>

        {/* Inline Wrong Feedback (while still allowing the student to try again!) */}
        {result && !result.isCorrect && !solutionRevealed && (
          <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-between gap-4 flex-wrap animate-fade-slide">
            <div className="flex items-center gap-2.5">
              <XCircle className="w-5 h-5 text-red-600 dark:text-red-400 shrink-0" />
              <div>
                <p className="text-sm font-semibold text-red-700 dark:text-red-300">
                  Wrong answer — try again!
                </p>
                <p className="text-xs text-neutral-600 dark:text-neutral-300">
                  {currentQ.type === 'MCQ'
                    ? 'Select another option above to keep solving.'
                    : 'Adjust your answer and check again.'}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleRevealSolution}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-black/[0.08] dark:border-white/[0.1] text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 cursor-pointer"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Show Solution</span>
            </button>
          </div>
        )}

        {/* Full Solution & Step-by-step Explanation (after solving OR clicking Show Solution) */}
        {result && solutionRevealed && (
          <div className="pt-4 border-t border-black/[0.06] dark:border-white/[0.08] space-y-4 animate-fade-slide">
            <div
              className={`p-4 rounded-xl flex items-center justify-between gap-4 flex-wrap ${
                result.isCorrect
                  ? 'bg-emerald-500/10 border border-emerald-500/20'
                  : 'bg-neutral-100 dark:bg-neutral-800/70 border border-black/[0.06] dark:border-white/[0.08]'
              }`}
            >
              <div className="flex items-center gap-2.5">
                {result.isCorrect ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Eye className="w-5 h-5 text-neutral-500 dark:text-neutral-400" />
                )}
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      result.isCorrect
                        ? 'text-emerald-700 dark:text-emerald-300'
                        : 'text-neutral-800 dark:text-neutral-200'
                    }`}
                  >
                    {result.isCorrect ? 'Correct Answer!' : 'Solution Revealed'}
                  </p>
                  <p className="text-xs text-neutral-600 dark:text-neutral-300">
                    Correct answer:{' '}
                    <span className="font-semibold">
                      <MathText text={formatCorrectAnswer(result.correctAnswer)} />
                    </span>
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white dark:bg-neutral-800 border border-black/[0.08] dark:border-white/[0.1] text-xs font-medium text-neutral-700 dark:text-neutral-200 hover:bg-neutral-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Retry</span>
              </button>
            </div>

            <div className="space-y-3">
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900/70 border border-black/[0.05] dark:border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Step-by-Step Explanation
                  </p>
                  {solutionUrl && (
                    <a
                      href={solutionUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-blue-500/10 hover:bg-blue-500/15 text-blue-600 dark:text-blue-400 text-xs font-medium transition"
                    >
                      <span>Open Solution</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-neutral-800 dark:text-neutral-200 whitespace-pre-line">
                  <MathText text={result.stepByStepExplanation} />
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-blue-500/[0.06] border border-blue-500/15 flex items-start gap-2.5">
                <Lightbulb className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0 mt-0.5" />
                <div className="text-xs text-neutral-700 dark:text-neutral-300">
                  <span className="font-semibold text-blue-700 dark:text-blue-400">
                    Underlying Concept:{' '}
                  </span>
                  <MathText text={result.underlyingConcept} />
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Prev / Next Navigation */}
        {filteredQuestions.length > 1 && (
          <div className="pt-3 border-t border-black/[0.05] dark:border-white/[0.07] flex items-center justify-between">
            <button
              type="button"
              disabled={safeIdx === 0}
              onClick={() => setCurrentIdx((i) => Math.max(0, i - 1))}
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-300 disabled:opacity-35 hover:text-neutral-900 dark:hover:text-white cursor-pointer disabled:cursor-default"
            >
              <ChevronLeft className="w-4 h-4" />
              Previous
            </button>
            <span className="text-xs text-neutral-400">
              {safeIdx + 1} of {filteredQuestions.length}
            </span>
            <button
              type="button"
              disabled={safeIdx === filteredQuestions.length - 1}
              onClick={() => setCurrentIdx((i) => Math.min(filteredQuestions.length - 1, i + 1))}
              className="inline-flex items-center gap-1 text-xs font-medium text-neutral-600 dark:text-neutral-300 disabled:opacity-35 hover:text-neutral-900 dark:hover:text-white cursor-pointer disabled:cursor-default"
            >
              Next
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
        </>
      )}
    </div>
  );
}
