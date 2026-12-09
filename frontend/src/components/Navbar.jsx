import { Home, BookOpen, Calendar, Bookmark, Sun, Moon, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const TABS = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'subjects', label: 'Syllabus', icon: BookOpen },
  { id: 'years', label: 'Year-wise', icon: Calendar },
  { id: 'revisit', label: 'Revisit', icon: Bookmark },
];

export default function Navbar({ activeTab, onNavigate }) {
  const { user, theme, toggleTheme, logout } = useAuth();

  return (
    <>
      {/* macOS-style translucent top toolbar */}
      <header className="sticky top-0 z-30 apple-glass border-b border-black/[0.06] dark:border-white/[0.08]">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left cursor-pointer group"
          >
            <div className="w-7 h-7 rounded-lg bg-neutral-900 dark:bg-white text-white dark:text-black flex items-center justify-center text-xs font-semibold tracking-tight group-hover:scale-105 transition">
              G
            </div>
            <span className="font-semibold text-[15px] tracking-tight text-neutral-900 dark:text-white">
              GATE PYQ Lab
            </span>
          </button>

          {/* Desktop segmented control */}
          <nav className="hidden md:flex items-center bg-neutral-100/90 dark:bg-white/[0.07] p-1 rounded-xl">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onNavigate(tab.id)}
                  className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-[#2c2c2e] text-neutral-900 dark:text-white shadow-xs'
                      : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-xs text-neutral-500 dark:text-neutral-400 mr-1">
              {user?.name}
            </span>
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="p-2 rounded-lg text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={logout}
              aria-label="Sign out"
              title="Sign out"
              className="p-2 rounded-lg text-neutral-500 hover:text-red-600 dark:text-neutral-400 dark:hover:text-red-400 hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* iPhone-style translucent bottom tab bar */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-30 apple-glass border-t border-black/[0.08] dark:border-white/[0.1] pb-safe">
        <div className="grid grid-cols-4 h-16">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => onNavigate(tab.id)}
                className={`flex flex-col items-center justify-center gap-1 text-[11px] font-medium transition ${
                  isActive
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-neutral-500 dark:text-neutral-400'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
