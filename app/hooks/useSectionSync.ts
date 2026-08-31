"use client";
import { useState, useEffect, useRef, useCallback } from "react";
import { supabase } from "../lib/supabase";

export interface SectionState {
  favorites: string[];
  deleted: string[];
  edited: Record<string, unknown>;
  added: unknown[];
}

function lsKey(section: string) {
  return `section_sync_${section}`;
}

function readLS(section: string): SectionState | null {
  try {
    const raw = localStorage.getItem(lsKey(section));
    if (!raw) return null;
    return JSON.parse(raw) as SectionState;
  } catch {
    return null;
  }
}

function writeLS(section: string, state: SectionState) {
  try {
    localStorage.setItem(lsKey(section), JSON.stringify(state));
  } catch {}
}

async function loadFromSupabase(section: string): Promise<SectionState | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("user_data")
    .select("extra_data")
    .eq("user_id", user.id)
    .single();

  if (error || !data) return null;
  const extra = data.extra_data as Record<string, SectionState> | null;
  return extra?.[section] ?? null;
}

async function saveToSupabase(section: string, state: SectionState): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;

  const { data: existing } = await supabase
    .from("user_data")
    .select("*")
    .eq("user_id", user.id)
    .single();

  const currentExtra = (existing?.extra_data as Record<string, unknown>) ?? {};

  const { error } = await supabase.from("user_data").upsert(
    {
      user_id: user.id,
      favorites: existing?.favorites ?? [],
      deleted: existing?.deleted ?? [],
      edited: existing?.edited ?? {},
      added_words: existing?.added_words ?? [],
      extra_data: { ...currentExtra, [section]: state },
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );
  if (error) console.error(`[useSectionSync] save error for ${section}:`, error);
}

const EMPTY: SectionState = { favorites: [], deleted: [], edited: {}, added: [] };

export function useSectionSync(section: string) {
  const [state, setState] = useState<SectionState>(EMPTY);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const initializedRef = useRef(false);

  // Load from localStorage immediately, then from Supabase
  useEffect(() => {
    const localData = readLS(section);
    if (localData) setState(localData);

    // Load from Supabase and reconcile
    loadFromSupabase(section).then(remote => {
      if (remote) {
        setState(remote);
        writeLS(section, remote);
      } else if (localData) {
        // Supabase empty but local has data — upload local
        saveToSupabase(section, localData);
      }
      initializedRef.current = true;
    });
  }, [section]);

  // Listen to auth changes and re-sync when user logs in
  useEffect(() => {
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_IN") {
        loadFromSupabase(section).then(remote => {
          if (remote) {
            setState(remote);
            writeLS(section, remote);
          } else {
            // Upload current local state
            const localData = readLS(section);
            if (localData) saveToSupabase(section, localData);
          }
        });
      }
    });
    return () => subscription.unsubscribe();
  }, [section]);

  const update = useCallback((updater: (prev: SectionState) => SectionState) => {
    setState(prev => {
      const next = updater(prev);
      writeLS(section, next);
      // Debounced Supabase save
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        saveToSupabase(section, next);
      }, 1000);
      return next;
    });
  }, [section]);

  const toggleFavorite = useCallback((key: string) => {
    update(prev => {
      const set = new Set(prev.favorites);
      set.has(key) ? set.delete(key) : set.add(key);
      return { ...prev, favorites: [...set] };
    });
  }, [update]);

  const deleteItem = useCallback((key: string) => {
    update(prev => ({
      ...prev,
      deleted: [...new Set([...prev.deleted, key])],
      favorites: prev.favorites.filter(f => f !== key),
    }));
  }, [update]);

  const restoreItem = useCallback((key: string) => {
    update(prev => ({
      ...prev,
      deleted: prev.deleted.filter(d => d !== key),
    }));
  }, [update]);

  const editItem = useCallback((original: string, updates: unknown) => {
    update(prev => ({
      ...prev,
      edited: { ...prev.edited, [original]: updates },
    }));
  }, [update]);

  const addItem = useCallback((item: unknown) => {
    update(prev => ({ ...prev, added: [...prev.added, item] }));
  }, [update]);

  const setAdded = useCallback((items: unknown[]) => {
    update(prev => ({ ...prev, added: items }));
  }, [update]);

  return {
    favorites: new Set(state.favorites),
    deleted: new Set(state.deleted),
    edited: state.edited,
    added: state.added,
    toggleFavorite,
    deleteItem,
    restoreItem,
    editItem,
    addItem,
    setAdded,
  };
}
