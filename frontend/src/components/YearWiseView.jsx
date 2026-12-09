import { useEffect, useState } from 'react';
import { Calendar, ArrowLeft } from 'lucide-react';
import { api } from '../api/client';
import PyqPractice from './PyqPractice';

export default function YearWiseView({ subjects, onBackHome, onProgressUpdate }) {
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [selectedSubjectId, setSelectedSubjectId] = useState('');
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let mounted = true;
    api
      .getYears()
      .then((res) => {
        if (!mounted) return;
        const list = res.years || [];
        setYears(list);
        if (list.length > 0) {
          setSelectedYear(list[0].year);
        } else {
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    if (!selectedYear) return;
    let mounted = true;
    setLoading(true);
    setError('');
    api
      .getQuestions({
        year: selectedYear,
        subjectId: selectedSubjectId || undefined,
      })
      .then((res) => {
        if (mounted) setQuestions(res.questions || []);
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
  }, [selectedYear, selectedSubjectId]);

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
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
              Year-wise PYQs
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
              Practice verified GATE CSE questions by exam year (2018 onwards).
            </p>
          </div>

          <select
            value={selectedSubjectId}
            onChange={(e) => setSelectedSubjectId(e.target.value)}
            className="w-full sm:w-auto px-3.5 py-2.5 sm:py-2 rounded-xl border border-black/[0.08] dark:border-white/[0.12] bg-white dark:bg-[#1c1c1e] text-xs font-medium text-neutral-700 dark:text-neutral-200 focus:outline-none"
          >
            <option value="">All Subjects</option>
            {subjects.map((s) => (
              <option key={s._id} value={s._id}>
                {s.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Year selector bar */}
      {years.length > 0 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {years.map((y) => {
            const active = y.year === selectedYear;
            return (
              <button
                key={y.year}
                onClick={() => setSelectedYear(y.year)}
                className={`shrink-0 px-4 py-2 rounded-xl text-xs font-semibold transition cursor-pointer inline-flex items-center gap-2 ${
                  active
                    ? 'bg-neutral-900 text-white dark:bg-white dark:text-black'
                    : 'apple-card text-neutral-600 dark:text-neutral-300 hover:border-black/20'
                }`}
              >
                <Calendar className="w-3.5 h-3.5" />
                <span>GATE {y.year}</span>
                <span className="opacity-65">({y.questionCount})</span>
              </button>
            );
          })}
        </div>
      )}

      {error && (
        <div className="apple-card p-5 text-sm text-red-600 dark:text-red-400">{error}</div>
      )}

      {loading ? (
        <div className="h-64 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70 animate-pulse" />
      ) : (
        <PyqPractice
          questions={questions}
          emptyMessage={
            selectedYear
              ? `No verified PYQs found for GATE ${selectedYear} with the selected filter.`
              : 'No PYQs found in the database yet. Run the seed script to populate DBMS PYQs.'
          }
          onProgressUpdate={onProgressUpdate}
        />
      )}
    </div>
  );
}
