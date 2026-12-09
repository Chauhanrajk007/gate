import { useEffect, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { api } from '../api/client';
import PyqPractice from './PyqPractice';

export default function RevisitView({ onBackHome, onProgressUpdate }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadRevisit = () => {
    setLoading(true);
    api
      .getRevisitQuestions()
      .then((res) => setQuestions(res.questions || []))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadRevisit();
  }, []);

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
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-neutral-900 dark:text-white">
          Questions to Revisit
        </h1>
        <p className="text-sm text-neutral-500 dark:text-neutral-400 mt-1">
          PYQs you marked for revision are saved here across sessions.
        </p>
      </div>

      {error && (
        <div className="apple-card p-5 text-sm text-red-600 dark:text-red-400">{error}</div>
      )}

      {loading ? (
        <div className="h-64 rounded-2xl bg-neutral-200/70 dark:bg-neutral-800/70 animate-pulse" />
      ) : (
        <PyqPractice
          questions={questions}
          emptyMessage="You haven’t marked any questions for revision yet."
          onProgressUpdate={onProgressUpdate}
        />
      )}
    </div>
  );
}
