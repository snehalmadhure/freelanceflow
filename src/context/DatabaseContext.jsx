import React, { createContext, useContext } from 'react';
import { supabase, isSupabaseConfigured } from '../config/supabaseClient';

const DatabaseContext = createContext();

// ─── Safe Supabase caller ─────────────────────────────────────────────────────
const safeQuery = async (fn) => {
  if (!isSupabaseConfigured || !supabase) {
    console.warn('Supabase not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local');
    return [];
  }
  return fn();
};

// ─── CRUD factory ─────────────────────────────────────────────────────────────
const makeCRUD = (table) => ({
  list: (filters = {}) => safeQuery(async () => {
    let q = supabase.from(table).select('*').order('id', { ascending: false });
    Object.entries(filters).forEach(([k, v]) => { if (v) q = q.eq(k, v); });
    const { data, error } = await q;
    if (error) throw error;
    return data || [];
  }),
  get: (id) => safeQuery(async () => {
    const { data, error } = await supabase.from(table).select('*').eq('id', id).single();
    if (error) throw error;
    return data;
  }),
  create: (payload) => safeQuery(async () => {
    const { data, error } = await supabase.from(table).insert([payload]).select();
    if (error) throw error;
    return data[0];
  }),
  update: (id, payload) => safeQuery(async () => {
    const { data, error } = await supabase.from(table).update(payload).eq('id', id).select();
    if (error) throw error;
    return data[0];
  }),
  delete: (id) => safeQuery(async () => {
    const { error } = await supabase.from(table).delete().eq('id', id);
    if (error) throw error;
  }),
});

export const DatabaseProvider = ({ children }) => {
  const value = {
    clients:     makeCRUD('client'),
    freelancers: makeCRUD('freelancer'),
    projects:    makeCRUD('project'),
    tasks:       makeCRUD('task'),
    timeLogs:    makeCRUD('time_log'),
    invoices:    makeCRUD('invoice'),
    payments:    makeCRUD('payment'),
    isConfigured: isSupabaseConfigured,
  };

  return (
    <DatabaseContext.Provider value={value}>
      {children}
    </DatabaseContext.Provider>
  );
};

export const useDatabase = () => {
  const ctx = useContext(DatabaseContext);
  if (!ctx) throw new Error('useDatabase must be used within DatabaseProvider');
  return ctx;
};
