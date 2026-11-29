import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import api from '../services/api.js';

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

const readTheme = () => {
  try { return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'; } catch { return 'dark'; }
};

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [theme, setThemeState] = useState(readTheme);

  // Page refresh par session restore
  useEffect(() => {
    api.get('/users/profile')
      .then((r) => setUser(r.data.data))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  // Login hone par user ki saved theme lagao
  useEffect(() => {
    const t = user?.preferences?.theme;
    if (t) setThemeState(t);
  }, [user]);

  // Theme page par lagao aur browser mein yaad rakho (login page par bhi wahi theme rahe)
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('theme', theme); } catch { /* ignore */ }
  }, [theme]);

  // Foran badalti hai, aur login ho to database mein bhi save karti hai
  const setTheme = useCallback((t) => {
    setThemeState(t);
    if (user) {
      api.put('/users/profile', { theme: t }).then((r) => setUser(r.data.data)).catch(() => {});
    }
  }, [user]);

  const login = async (email, password) => {
    const r = await api.post('/auth/login', { email, password });
    setUser(r.data.data);
  };
  const register = async (formData) => {
    const r = await api.post('/auth/register', formData);
    setUser(r.data.data);
  };
  const logout = async () => {
    try { await api.post('/auth/logout'); } finally { setUser(null); }
  };

  return <AuthContext.Provider value={{ user, setUser, loading, login, register, logout, theme, setTheme }}>{children}</AuthContext.Provider>;
}