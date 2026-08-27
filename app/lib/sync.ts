import { supabase } from "./supabase";
import type { Word } from "../data/words";

export interface UserData {
  favorites: string[];
  deleted: string[];
  edited: Record<string, Word>;
  added_words: Word[];
}

export async function loadUserData(): Promise<UserData | null> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from("user_data")
    .select("favorites, deleted, edited, added_words")
    .eq("user_id", user.id)
    .single();

  if (error || !data) return null;

  return {
    favorites: data.favorites ?? [],
    deleted: data.deleted ?? [],
    edited: data.edited ?? {},
    added_words: data.added_words ?? [],
  };
}

export async function saveUserData(userData: UserData): Promise<void> {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) { console.log("[sync] no user, skipping save"); return; }

  console.log("[sync] saving favorites:", userData.favorites);
  const { error } = await supabase.from("user_data").upsert(
    {
      user_id: user.id,
      favorites: userData.favorites,
      deleted: userData.deleted,
      edited: userData.edited,
      added_words: userData.added_words,
      updated_at: new Date().toISOString(),
    },
    { onConflict: "user_id" }
  );
  if (error) console.error("[sync] save error:", error);
  else console.log("[sync] saved ok");
}
