import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { api } from '../api/client';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setTheme] = useState('light');

  const applyTheme = useCallback((mode) => {
    setTheme(mode);
    const root = document.documentElement;
    if (mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    api
      .me()
      .then((res) => {
        if (!mounted) return;
        setUser(res.user);
        applyTheme(res.user?.preferences?.theme || 'light');
      })
      .catch(() => {
        if (!mounted) return;
        setUser(null);
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [applyTheme]);

  const login = async (email, password) => {
    const res = await api.login({ email, password });
    setUser(res.user);
    applyTheme(res.user?.preferences?.theme || 'light');
    return res.user;
  };

  const register = async (name, email, password) => {
    const res = await api.register({ name, email, password });
    setUser(res.user);
    applyTheme(res.user?.preferences?.theme || 'light');
    return res.user;
  };

  const logout = async () => {
    await api.logout();
    setUser(null);
  };

  const toggleTheme = async () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    if (user) {
      try {
        await api.updatePreferences({ theme: next });
      } catch {
        // Non-blocking preference sync
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, theme, login, register, logout, toggleTheme }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
