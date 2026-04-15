import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase, isSupabaseConfigured } from '../config/supabaseClient';

const AuthContext = createContext();

// ─── Demo users for when Supabase is not configured ──────────────────────────
const DEMO_USERS = [
  { id: 'demo-admin', email: 'admin@workzen.com', password: 'admin123', role: 'admin', name: 'Admin User' },
  { id: 'demo-client', email: 'client@workzen.com', password: 'client123', role: 'client', name: 'Demo Client' },
  { id: 'demo-freelancer', email: 'freelancer@workzen.com', password: 'free123', role: 'freelancer', name: 'Demo Freelancer' },
];

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      // Demo mode: restore session from localStorage
      try {
        const saved = localStorage.getItem('workzen_demo_user');
        if (saved) setUser(JSON.parse(saved));
      } catch (_) {}
      setLoading(false);
      return;
    }

    // Real Supabase mode
    const initAuth = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (session?.user) await loadUserProfile(session.user);
      } catch (err) {
        console.error('Auth init error:', err);
      } finally {
        setLoading(false);
      }
    };

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) await loadUserProfile(session.user);
      else setUser(null);
    });

    initAuth();
    return () => subscription?.unsubscribe();
  }, []);

  const loadUserProfile = async (authUser) => {
    try {
      let { data: clientData } = await supabase
        .from('client').select('*').eq('user_id', authUser.id).single();
      if (clientData) { setUser({ id: authUser.id, email: authUser.email, role: 'client', ...clientData }); return; }

      let { data: freelancerData } = await supabase
        .from('freelancer').select('*').eq('user_id', authUser.id).single();
      if (freelancerData) { setUser({ id: authUser.id, email: authUser.email, role: 'freelancer', ...freelancerData }); return; }

      // Check admin role via metadata
      const role = authUser.user_metadata?.role || null;
      setUser({ id: authUser.id, email: authUser.email, role });
    } catch (err) {
      setUser({ id: authUser.id, email: authUser.email, role: null });
    }
  };

  // ── Login ──────────────────────────────────────────────────────────────────
  const login = async (email, password) => {
    setError(null);
    try {
      if (!isSupabaseConfigured) {
        // Demo mode login
        const demo = DEMO_USERS.find(u => u.email === email && u.password === password);
        if (!demo) throw new Error('Invalid credentials. Try: admin@workzen.com / admin123');
        const demoUser = { id: demo.id, email: demo.email, role: demo.role, name: demo.name };
        setUser(demoUser);
        localStorage.setItem('workzen_demo_user', JSON.stringify(demoUser));
        return demoUser;
      }
      const { data: { user: authUser }, error: loginError } = await supabase.auth.signInWithPassword({ email, password });
      if (loginError) throw loginError;
      await loadUserProfile(authUser);
      return authUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // ── Signup ─────────────────────────────────────────────────────────────────
  const signup = async (email, password, role, profileData = {}) => {
    setError(null);
    try {
      if (!isSupabaseConfigured) {
        throw new Error('Signup requires Supabase configuration. Use demo accounts to test.');
      }
      const { data: { user: authUser }, error: signupError } = await supabase.auth.signUp({ email, password });
      if (signupError) throw signupError;

      if (role === 'client') {
        await supabase.from('client').insert({ user_id: authUser.id, email, company_name: profileData.company_name || 'My Company', ...profileData });
      } else if (role === 'freelancer') {
        await supabase.from('freelancer').insert({ user_id: authUser.id, email, full_name: profileData.full_name || email.split('@')[0], ...profileData });
      }
      await loadUserProfile(authUser);
      return authUser;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  // ── Logout ─────────────────────────────────────────────────────────────────
  const logout = async () => {
    try {
      if (!isSupabaseConfigured) {
        localStorage.removeItem('workzen_demo_user');
        setUser(null);
        return;
      }
      await supabase.auth.signOut();
      setUser(null);
    } catch (err) {
      setError(err.message);
    }
  };

  // ── Update Profile ─────────────────────────────────────────────────────────
  const updateProfile = async (updates) => {
    if (!isSupabaseConfigured || !user) return;
    const table = user.role === 'client' ? 'client' : 'freelancer';
    const { error } = await supabase.from(table).update(updates).eq('user_id', user.id);
    if (error) throw error;
    setUser({ ...user, ...updates });
  };

  return (
    <AuthContext.Provider value={{
      user, loading, error,
      login, signup, logout, updateProfile,
      isAuthenticated: !!user?.id,
      isDemo: !isSupabaseConfigured,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
