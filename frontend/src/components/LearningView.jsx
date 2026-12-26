import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  Sparkles,
  Loader2,
  BookOpen,
  Send,
  Copy,
  Check,
  ExternalLink,
  MessageSquareText,
} from 'lucide-react';
import { api } from '../api/client';
import PyqPractice from './PyqPractice';
import MathText from './MathText';

export default function LearningView({ subtopicId, onBack, onProgressUpdate }) {
  const [subtopic, setSubtopic] = useState(null);
  const [note, setNote] = useState(null);
  const [noteMessage, setNoteMessage] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Mode: 'study' | 'prompt' | 'practice' (timer starts only in 'practice')
  const [mode, setMode] = useState('study');
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  // Expandable deep explanation state keyed by concept id
  const [expandedConcepts, setExpandedConcepts] = useState({});

  // Optional "Ask AI to explain more" state
  const [aiOpen, setAiOpen] = useState(false);
  const [aiPrompt, setAiPrompt] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');

  useEffect(() => {
    if (!subtopicId) return;
    let mounted = true;
    setLoading(true);
    setError('');
    setMode('study');
    setCopiedPrompt(false);
    setExpandedConcepts({});
    setAiOpen(false);
    setAiResponse('');
    setAiError('');

    Promise.all([
      api.getSubtopic(subtopicId),
      api.getNotes(subtopicId),
      api.getQuestions({ subtopicId }),
    ])
      .then(([subRes, noteRes, qRes]) => {
        if (!mounted) return;
        setSubtopic(subRes.subtopic);
        setNote(noteRes.note);
        setNoteMessage(noteRes.message || '');
        setQuestions(qRes.questions || []);

        // Mark subtopic as accessed/read in MongoDB
        api.markSubtopicRead(subtopicId).then(() => {
          if (onProgressUpdate) onProgressUpdate();
        }).catch(() => {});
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Failed to load learning page.');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [subtopicId]);

  const toggleConcept = (id) => {
    setExpandedConcepts((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleAskAI = async (e) => {
    e.preventDefault();
    setAiLoading(true);
    setAiError('');
    try {
      const res = await api.askAiExplain({
        subtopicId,
        studentQuestion: aiPrompt.trim() || undefined,
        contextSummary: note?.overview || subtopic?.summary,
      });
      setAiResponse(res.explanation);
    } catch (err) {
      setAiError(err.message || 'Could not reach Gemini AI.');
    } finally {
      setAiLoading(false);
    }
  };

  const chatGptPrompt = useMemo(() => {
    if (!subtopic) return '';
    const subjName = subtopic.subjectId?.name || 'GATE CSE';
    const topicName = subtopic.topicId?.name || '';
    const subName = subtopic.name || '';

    const sections = [
      `You are an expert GATE CSE tutor. Teach me the complete subtopic "${subName}" (Subject: ${subjName} → Topic: ${topicName}) thoroughly from scratch so that I can solve every GATE CSE Previous Year Question (2018–2026) in this subtopic.`,
      '',
      `Syllabus Scope: ${subtopic.summary || subName}`,
    ];

    if (note) {
      const defList = (note.definitions || []).map((d) => `- ${d.term}: ${d.definition}`);
      const rulesList = (note.formulasAndRules || []).map((r) => `- ${r}`);
      const propList = (note.properties || []).map((p) => `- ${p}`);
      const patternList = (note.gatePatterns || []).map((g) => `- ${g}`);
      const conceptList = (note.concepts || []).map((c) => `- ${c.title}`);

      if (defList.length || rulesList.length || propList.length || patternList.length || conceptList.length) {
        sections.push('', '=== KEY CONCEPTS, FORMULAS & PATTERNS TO COVER ===');
        if (defList.length) sections.push('Definitions:', ...defList);
        if (rulesList.length) sections.push('Formulas & Rules:', ...rulesList);
        if (propList.length) sections.push('Important Properties:', ...propList);
        if (patternList.length) sections.push('Common GATE Patterns:', ...patternList);
        if (conceptList.length) sections.push('Deep-Dive Questions:', ...conceptList);
      }
    }

    if (questions.length > 0) {
      sections.push(
        '',
        `=== ACTUAL GATE CSE PYQs IN THIS SUBTOPIC (${questions.length} QUESTIONS — FOR REFERENCE ONLY) ===`,
        'IMPORTANT: This prompt is strictly for studying/reading BEFORE I attempt the questions myself. DO NOT solve any of the PYQs listed below and DO NOT reveal their answers. Only use them to make sure your teaching covers every concept, formula, edge case, and technique needed to solve them:'
      );
      questions.forEach((q, idx) => {
        const cleanText = String(q.questionText || '')
          .replace(/!\[[^\]]*\]\([^)]+\)/g, '[diagram]')
          .replace(/\s+/g, ' ')
          .trim()
          .slice(0, 320);
        sections.push(
          `${idx + 1}. [GATE ${q.year}${q.session && q.session !== 'Single' ? ` ${q.session}` : ''} · ${q.type} · ${q.marks}M] ${cleanText}`
        );
      });
    }

    sections.push(
      '',
      '=== HOW TO TEACH ME ===',
      '1. Start with clear, simple intuition from fundamentals (assume I am revising for GATE CSE).',
      '2. Cover every definition, theorem, formula, and rule needed for the PYQs above—do not skip any edge cases.',
      '3. Include your own small, original worked examples for each major question pattern (do NOT solve or spoil the actual PYQs listed above).',
      '4. Highlight common GATE traps and mistakes students make.',
      '5. End with a concise 5-bullet cheat sheet for quick revision.'
    );

    return sections.join('\n');
  }, [subtopic, note, questions]);

  const handleCopyPrompt = async () => {
    if (!chatGptPrompt) return;
    try {
      await navigator.clipboard.writeText(chatGptPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  if (loading) {
    return (
      <div className="space-y-5 animate-pulse">
        <div className="h-6 w-48 rounded-lg bg-neutral-200 dark:bg-neutral-800" />
        <div className="h-44 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70" />
        <div className="h-64 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="space-y-4">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back
        </button>
        <div className="apple-card p-6 text-sm text-red-600 dark:text-red-400">{error}</div>
      </div>
    );
  }

  return (
    <div className="space-y-10 animate-fade-slide">
      {/* Breadcrumb & Header */}
      <div>
        <button
          onClick={() => onBack(subtopic?.subjectId?.slug)}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white mb-3 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          {subtopic?.subjectId?.name || 'Back'}
        </button>

        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          {subtopic?.subjectId?.name} · {subtopic?.topicId?.name}
        </p>
        <div className="flex items-center justify-between gap-4 flex-wrap mt-1">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
            {subtopic?.name}
          </h1>

          {/* Study Summary vs ChatGPT Prompt vs Practice PYQs segmented control */}
          <div className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto rounded-xl bg-neutral-100 dark:bg-white/[0.07] p-1 gap-0.5">
            <button
              type="button"
              onClick={() => setMode('study')}
              className={`px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition cursor-pointer ${
                mode === 'study'
                  ? 'bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              Summary
            </button>
            <button
              type="button"
              onClick={() => setMode('prompt')}
              className={`px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition cursor-pointer ${
                mode === 'prompt'
                  ? 'bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              Study Prompt
            </button>
            <button
              type="button"
              onClick={() => setMode('practice')}
              className={`px-2.5 sm:px-3.5 py-2 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-medium transition cursor-pointer ${
                mode === 'practice'
                  ? 'bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs'
                  : 'text-neutral-500 dark:text-neutral-400'
              }`}
            >
              PYQs ({questions.length})
            </button>
          </div>
        </div>
      </div>

      {/* Teaching Summary Section (No timer running while studying) */}
      {mode === 'study' && (
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Concise Concept Revision
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setAiOpen((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-neutral-900 text-white dark:bg-white dark:text-black hover:opacity-90 transition cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ask AI to explain more</span>
          </button>
        </div>

        {/* Optional Ask AI Drawer */}
        {aiOpen && (
          <div className="apple-card p-4 sm:p-5 space-y-3 border-blue-500/20 animate-fade-slide">
            <form onSubmit={handleAskAI} className="flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={aiPrompt}
                onChange={(e) => setAiPrompt(e.target.value)}
                placeholder={`Ask anything about ${subtopic?.name}...`}
                className="flex-1 px-3.5 py-2.5 sm:py-2 rounded-xl border border-black/[0.09] dark:border-white/[0.12] bg-neutral-50 dark:bg-neutral-900 text-sm text-neutral-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500/40"
              />
              <button
                type="submit"
                disabled={aiLoading}
                className="px-4 py-2.5 sm:py-2 rounded-xl bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
              >
                {aiLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
                <span>Ask</span>
              </button>
            </form>
            {aiError && <p className="text-xs text-red-600 dark:text-red-400">{aiError}</p>}
            {aiResponse && (
              <div className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 text-sm leading-relaxed text-neutral-800 dark:text-neutral-200 whitespace-pre-line">
                <MathText text={aiResponse} />
              </div>
            )}
          </div>
        )}

        {!note ? (
          <div className="apple-card p-6 text-sm text-neutral-500 dark:text-neutral-400">
            {noteMessage || 'No notes available for this subtopic yet.'}
          </div>
        ) : (
          <div className="space-y-4">
            {/* Core Overview */}
            <div className="apple-card p-6 space-y-5">
              <p className="text-[15px] leading-relaxed text-neutral-800 dark:text-neutral-200">
                <MathText text={note.overview} />
              </p>

              {/* Important Definitions */}
              {note.definitions?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Important Definitions
                  </h3>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    {note.definitions.map((d, idx) => (
                      <div
                        key={idx}
                        className="p-3.5 rounded-xl bg-neutral-50 dark:bg-neutral-900/70 border border-black/[0.04] dark:border-white/[0.06]"
                      >
                        <p className="text-xs font-semibold text-neutral-900 dark:text-white">
                          <MathText text={d.term} />
                        </p>
                        <p className="text-xs text-neutral-600 dark:text-neutral-400 mt-1 leading-relaxed">
                          <MathText text={d.definition} />
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Formulas & Rules */}
              {note.formulasAndRules?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Formulas & Rules
                  </h3>
                  <ul className="space-y-1.5">
                    {note.formulasAndRules.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-neutral-700 dark:text-neutral-300 flex items-start gap-2"
                      >
                        <span className="text-blue-500 mt-1">•</span>
                        <span><MathText text={item} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Important Properties */}
              {note.properties?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Important Properties
                  </h3>
                  <ul className="space-y-1.5">
                    {note.properties.map((item, idx) => (
                      <li
                        key={idx}
                        className="text-sm text-neutral-700 dark:text-neutral-300 flex items-start gap-2"
                      >
                        <span className="text-neutral-400 mt-1">•</span>
                        <span><MathText text={item} /></span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Small Examples */}
              {note.examples?.length > 0 && (
                <div className="space-y-2">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                    Quick Example
                  </h3>
                  {note.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-4 rounded-xl bg-blue-500/[0.05] border border-blue-500/15 space-y-1"
                    >
                      <p className="text-xs font-semibold text-blue-700 dark:text-blue-400">
                        {ex.title}
                      </p>
                      <p className="text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed">
                        <MathText text={ex.content} />
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* GATE Patterns & Key Takeaways */}
              <div className="grid sm:grid-cols-2 gap-4 pt-2 border-t border-black/[0.05] dark:border-white/[0.07]">
                {note.gatePatterns?.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Common GATE Patterns
                    </h3>
                    <ul className="space-y-1">
                      {note.gatePatterns.map((p, idx) => (
                        <li key={idx} className="text-xs text-neutral-600 dark:text-neutral-400">
                          • <MathText text={p} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {note.keyTakeaways?.length > 0 && (
                  <div className="space-y-1.5">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      Remember for Exam
                    </h3>
                    <ul className="space-y-1">
                      {note.keyTakeaways.map((k, idx) => (
                        <li key={idx} className="text-xs text-neutral-600 dark:text-neutral-400">
                          • <MathText text={k} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Expandable Deep Explanation Cards */}
            {note.concepts?.length > 0 && (
              <div className="space-y-3">
                {note.concepts.map((concept) => {
                  const isExpanded = !!expandedConcepts[concept.id];
                  const deep = concept.deepExplanation || {};
                  return (
                    <div key={concept.id} className="apple-card p-5 space-y-3">
                      <div>
                        <h3 className="text-[15px] font-semibold text-neutral-900 dark:text-white">
                          {concept.title}
                        </h3>
                        <p className="text-sm text-neutral-600 dark:text-neutral-300 mt-1 leading-relaxed">
                          <MathText text={concept.shortExplanation} />
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleConcept(concept.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                      >
                        <span>{isExpanded ? 'Hide detail' : 'Explore in detail'}</span>
                        <ChevronDown
                          className={`w-3.5 h-3.5 transition-transform duration-200 ${
                            isExpanded ? 'rotate-180' : ''
                          }`}
                        />
                      </button>

                      {isExpanded && (
                        <div className="pt-3 border-t border-black/[0.05] dark:border-white/[0.07] space-y-3 text-sm text-neutral-700 dark:text-neutral-300 animate-fade-slide">
                          {deep.reasoning && (
                            <div>
                              <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                                Detailed Reasoning
                              </p>
                              <p className="leading-relaxed"><MathText text={deep.reasoning} /></p>
                            </div>
                          )}

                          {deep.stepByStepExamples?.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                                Step-by-Step Example
                              </p>
                              <ul className="space-y-1 text-xs leading-relaxed">
                                {deep.stepByStepExamples.map((step, i) => (
                                  <li key={i}><MathText text={step} /></li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {deep.derivations && (
                            <div>
                              <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                                Key Derivation / Rule
                              </p>
                              <p className="text-xs font-mono bg-neutral-100 dark:bg-neutral-900 p-2.5 rounded-lg">
                                <MathText text={deep.derivations} />
                              </p>
                            </div>
                          )}

                          {deep.edgeCases?.length > 0 && (
                            <div>
                              <p className="text-xs font-semibold text-neutral-400 uppercase mb-1">
                                Edge Cases
                              </p>
                              <ul className="space-y-1 text-xs">
                                {deep.edgeCases.map((ec, i) => (
                                  <li key={i}>• <MathText text={ec} /></li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {deep.relatedConcepts?.length > 0 && (
                            <div className="flex items-center gap-1.5 flex-wrap pt-1">
                              <span className="text-xs text-neutral-400">Related:</span>
                              {deep.relatedConcepts.map((rc, i) => (
                                <span
                                  key={i}
                                  className="text-[11px] px-2 py-0.5 rounded-full bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300"
                                >
                                  {rc}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
            {/* End-of-summary CTA to start PYQ Practice (starts timer only when clicked) */}
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => {
                  setMode('practice');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium inline-flex items-center gap-2 transition cursor-pointer shadow-xs"
              >
                <span>Start PYQ Practice ({questions.length})</span>
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        )}
      </section>
      )}

      {/* PYQ Practice Section (Mounts & starts timer only when in Practice mode) */}
      {mode === 'prompt' && (
      <section className="space-y-4 animate-fade-slide">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-2">
            <MessageSquareText className="w-4 h-4 text-neutral-500 dark:text-neutral-400" />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
              Complete ChatGPT Study Prompt
            </h2>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              type="button"
              onClick={handleCopyPrompt}
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-medium transition cursor-pointer"
            >
              {copiedPrompt ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedPrompt ? 'Copied!' : 'Copy Prompt'}</span>
            </button>

            <a
              href="https://chatgpt.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-black/[0.1] dark:border-white/[0.12] bg-white dark:bg-[#1c1c1e] text-xs font-medium text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-800 transition"
            >
              <span>Open ChatGPT</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="apple-card p-4 sm:p-6 space-y-3">
          <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
            This prompt bundles the syllabus scope, every required formula/concept, and all{' '}
            <span className="font-semibold text-neutral-800 dark:text-neutral-200">
              {questions.length} PYQs
            </span>{' '}
            in this subtopic so ChatGPT teaches everything needed to solve them.
          </p>

          <pre className="p-4 rounded-xl bg-neutral-50 dark:bg-neutral-900 border border-black/[0.06] dark:border-white/[0.08] text-xs font-mono leading-relaxed text-neutral-800 dark:text-neutral-200 whitespace-pre-wrap max-h-[460px] overflow-y-auto select-all">
            {chatGptPrompt}
          </pre>

          <div className="pt-2 flex justify-end">
            <button
              type="button"
              onClick={() => {
                setMode('practice');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="px-5 py-2.5 rounded-xl bg-neutral-900 dark:bg-white text-white dark:text-black text-xs font-medium inline-flex items-center gap-2 hover:opacity-90 transition cursor-pointer"
            >
              <span>Ready? Start PYQ Practice ({questions.length})</span>
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
      </section>
      )}

      {mode === 'practice' && (
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500 dark:text-neutral-400">
            Topic-wise PYQs (2018 Onwards)
          </h2>
          <span className="text-xs text-neutral-400">
            {questions.length} {questions.length === 1 ? 'question' : 'questions'}
          </span>
        </div>

        <PyqPractice
          questions={questions}
          emptyMessage="No PYQs added yet for this subtopic."
          onProgressUpdate={onProgressUpdate}
        />
      </section>
      )}
    </div>
  );
}
