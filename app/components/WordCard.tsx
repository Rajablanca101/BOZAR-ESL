"use client";
import { useState, useEffect } from "react";
import { Word } from "../data/words";

function useArabicTranslation(word: string): string {
  const cacheKey = `ar_${word.toLowerCase()}`;
  const [translation, setTranslation] = useState<string>("");

  useEffect(() => {
    const extractArabic = (raw: string) => {
      const word = raw.split(/[\s,،;]+/).find(w => /[\u0600-\u06FF]/.test(w) && !/[a-zA-Z]/.test(w));
      return word ? word.replace(/[^\u0600-\u06FF]/g, "") : "";
    };
    const cached = (() => { try { return extractArabic(localStorage.getItem(cacheKey) ?? ""); } catch { return ""; } })();
    if (cached) { setTranslation(cached); return; }
    if (translation) return;
    let cancelled = false;
    fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|ar`)
      .then(r => r.json())
      .then(data => {
        const candidates = [
          data?.responseData?.translatedText ?? "",
          ...((data?.matches ?? []) as { translation: string }[]).map(m => m.translation),
        ];
        const t = candidates.map(extractArabic).find(s => s.length > 0) ?? "";
        if (!cancelled && t) {
          setTranslation(t);
          try { localStorage.setItem(cacheKey, t); } catch {}
        }
      })
      .catch(() => {});
    return () => { cancelled = true; };
  }, [word, cacheKey, translation]);

  return translation;
}

const font = "'Myriad Pro', 'Myriad', 'Helvetica Neue', Arial, sans-serif";

const inputStyle: React.CSSProperties = {
  width: "100%",
  fontFamily: font,
  fontSize: "15px",
  background: "var(--navy)",
  border: "1px solid var(--border)",
  borderRadius: "3px",
  color: "var(--cream)",
  padding: "8px 12px",
  boxSizing: "border-box",
};

interface WordCardProps {
  word: Word;
  index: number;
  isFavorited: boolean;
  onToggleFavorite: (word: string) => void;
  onDelete: (word: string) => void;
  onEdit: (original: string, updates: { word: string; definition: string; example: string }) => void;
}

export default function WordCard({ word, isFavorited, onToggleFavorite, onDelete, onEdit }: WordCardProps) {
  const arabic = useArabicTranslation(word.word);
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editWord, setEditWord] = useState(word.word);
  const [editDef, setEditDef] = useState(word.definition);
  const [editEx, setEditEx] = useState(word.example);

  const openEdit = () => {
    setEditWord(word.word);
    setEditDef(word.definition);
    setEditEx(word.example);
    setEditing(true);
  };

  return (
    <>
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete word?</p>
            <p style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--amber)", marginBottom: "28px" }}>"{word.word}"</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(word.word); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Word</p>
            {([["Word", editWord, setEditWord], ["Definition", editDef, setEditDef], ["Example", editEx, setEditEx]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit(word.word, { word: editWord, definition: editDef, example: editEx }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)", position: "relative" }}>
        <div style={{ display: "flex", alignItems: "baseline", paddingRight: "104px" }}>
          <span style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--cream)", minWidth: "140px", flexShrink: 0 }}>
            {word.word.charAt(0).toUpperCase() + word.word.slice(1)}
          </span>
          <span style={{ width: "1px", alignSelf: "stretch", background: "var(--border)", flexShrink: 0, marginRight: "16px" }} />
          <span style={{ fontFamily: "'Amiri', 'Scheherazade New', 'Arabic Typesetting', serif", fontSize: "26.57px", color: "#7ec8e3", width: "150px", flexShrink: 0, direction: "rtl", textAlign: "right", paddingRight: "16px" }}>{arabic || "…"}</span>
          <span style={{ width: "1px", alignSelf: "stretch", background: "var(--border)", flexShrink: 0, marginRight: "16px" }} />
          <span style={{ fontFamily: font, fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.5 }}>{word.definition}</span>
        </div>
        {word.example && (
          <p style={{ fontFamily: font, fontSize: "16px", fontStyle: "italic", color: "#d4c5a9", lineHeight: 1.5, marginTop: "4px", paddingLeft: "323px", paddingRight: "104px" }}>"{word.example}"</p>
        )}
        <div style={{ position: "absolute", top: "10px", right: "0", display: "flex", gap: "18px", alignItems: "center" }}>
          <button
            onClick={() => onToggleFavorite(word.word)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "24px", color: isFavorited ? "#4caf50" : "var(--text-muted)", lineHeight: 1, padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.25)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            title={isFavorited ? "Remove from favorites" : "Add to favorites"}
          >{isFavorited ? "♥" : "♡"}</button>
          <button
            onClick={() => setConfirming(true)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "orange", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#ff6600"; e.currentTarget.style.transform = "scale(1.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "orange"; e.currentTarget.style.transform = "scale(1)"; }}
            title="Delete word"
          >✕</button>
          <button
            onClick={openEdit}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#7ec8e3", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; e.currentTarget.style.transform = "scale(1.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; e.currentTarget.style.transform = "scale(1)"; }}
            title="Edit word"
          >✎</button>
        </div>
      </div>
    </>
  );
}
