import { useCallback, useEffect, useState } from 'react';
import { Loader2 } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import AuthScreen from './components/AuthScreen';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import SubjectView from './components/SubjectView';
import LearningView from './components/LearningView';
import YearWiseView from './components/YearWiseView';
import RevisitView from './components/RevisitView';
import { api } from './api/client';

function AppShell() {
  const { user, loading: authLoading } = useAuth();
  const [activeTab, setActiveTab] = useState('home'); // 'home' | 'subjects' | 'years' | 'revisit' | 'learning'
  const [selectedSubjectSlug, setSelectedSubjectSlug] = useState(null);
  const [selectedSubtopicId, setSelectedSubtopicId] = useState(null);

  const [dashboard, setDashboard] = useState(null);
  const [subjects, setSubjects] = useState([]);
  const [dataLoading, setDataLoading] = useState(false);
  const [dataError, setDataError] = useState('');

  const refreshData = useCallback(async () => {
    if (!user) return;
    setDataError('');
    try {
      const [dashRes, subjRes] = await Promise.all([api.getDashboard(), api.getSubjects()]);
      setDashboard(dashRes);
      setSubjects(subjRes.subjects || []);
    } catch (err) {
      setDataError(err.message || 'Failed to load GATE PYQ Lab data.');
    }
  }, [user]);

  useEffect(() => {
    if (!user) return;
    setDataLoading(true);
    refreshData().finally(() => setDataLoading(false));
  }, [user, refreshData]);

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#fbfbfd] dark:bg-black">
        <Loader2 className="w-6 h-6 animate-spin text-neutral-400" />
      </div>
    );
  }

  if (!user) {
    return <AuthScreen />;
  }

  const handleNavigate = (tab) => {
    setActiveTab(tab);
    if (tab === 'subjects') {
      setSelectedSubjectSlug(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubject = (slug) => {
    setSelectedSubjectSlug(slug);
    setActiveTab('subjects');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSubtopic = (subtopicId) => {
    setSelectedSubtopicId(subtopicId);
    setActiveTab('learning');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#fbfbfd] dark:bg-black pb-24 md:pb-12">
      <Navbar
        activeTab={activeTab === 'learning' ? 'subjects' : activeTab}
        onNavigate={handleNavigate}
      />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 pt-8">
        {activeTab === 'home' && (
          <HomeView
            dashboard={dashboard}
            subjects={subjects}
            loading={dataLoading}
            error={dataError}
            onSelectSubject={handleSelectSubject}
            onSelectSubtopic={handleSelectSubtopic}
            onOpenRevisit={() => handleNavigate('revisit')}
          />
        )}

        {activeTab === 'subjects' && (
          <SubjectView
            subjects={subjects}
            selectedSlug={selectedSubjectSlug}
            onSelectSubject={handleSelectSubject}
            onSelectSubtopic={handleSelectSubtopic}
            onBackHome={() => handleNavigate('home')}
          />
        )}

        {activeTab === 'learning' && selectedSubtopicId && (
          <LearningView
            subtopicId={selectedSubtopicId}
            onBack={(subjectSlug) => {
              if (subjectSlug) {
                setSelectedSubjectSlug(subjectSlug);
                setActiveTab('subjects');
              } else {
                setActiveTab('home');
              }
            }}
            onProgressUpdate={refreshData}
          />
        )}

        {activeTab === 'years' && (
          <YearWiseView
            subjects={subjects}
            onBackHome={() => handleNavigate('home')}
            onProgressUpdate={refreshData}
          />
        )}

        {activeTab === 'revisit' && (
          <RevisitView
            onBackHome={() => handleNavigate('home')}
            onProgressUpdate={refreshData}
          />
        )}
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <AppShell />
    </AuthProvider>
  );
}
