import { useState } from "react";
import { Word } from "../data/words";

interface WordCardProps {
  word: Word;
  index: number;
  isFavorited: boolean;
  onToggleFavorite: (word: string) => void;
  onDelete: (word: string) => void;
  onEdit: (original: string, updates: { word: string; definition: string; example: string }) => void;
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

export default function WordCard({ word, index, isFavorited, onToggleFavorite, onDelete, onEdit }: WordCardProps) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editW, setEditW] = useState(word.word);
  const [editDef, setEditDef] = useState(word.definition);
  const [editEx, setEditEx] = useState(word.example);

  const openEdit = () => {
    setEditW(word.word);
    setEditDef(word.definition);
    setEditEx(word.example);
    setEditing(true);
  };

  return (
    <>
      {/* Delete confirmation modal */}
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "8px" }}>Delete word?</p>
            <p style={{ fontFamily: font, fontSize: "20px", fontWeight: 600, color: "var(--amber)", marginBottom: "28px" }}>"{word.word}"</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(word.word); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "17px", color: "var(--cream)", marginBottom: "20px" }}>Edit Word</p>
            {([["Word", editW, setEditW], ["Definition", editDef, setEditDef], ["Example", editEx, setEditEx]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit(word.word, { word: editW, definition: editDef, example: editEx }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)", animationDelay: `${index * 40}ms`, animation: "fadeUp 0.4s ease both", position: "relative" }}>
        <div style={{ display: "flex", gap: "12px", alignItems: "baseline", paddingRight: "104px" }}>
          <span style={{ fontFamily: font, fontSize: "19.5px", fontWeight: 600, color: "var(--cream)", minWidth: "160px", textTransform: "capitalize", flexShrink: 0 }}>{word.word}</span>
          <span style={{ fontFamily: font, fontSize: "19.5px", color: "var(--text-secondary)", lineHeight: 1.5 }}>{word.definition}</span>
        </div>
        <p style={{ fontFamily: font, fontSize: "20px", fontStyle: "italic", color: "#d4c5a9", lineHeight: 1.5, marginTop: "4px", paddingLeft: "172px", paddingRight: "104px" }}>"{word.example}"</p>

        {/* Icons */}
        <div style={{ position: "absolute", top: "10px", right: "0", display: "flex", gap: "18px", alignItems: "center" }}>
          {/* Favorite */}
          <button
            onClick={() => onToggleFavorite(word.word)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "24px", color: isFavorited ? "#4caf50" : "var(--text-muted)", lineHeight: 1, padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.25)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
            title={isFavorited ? "Remove from favorites" : "Add to favorites"}
          >{isFavorited ? "♥" : "♡"}</button>

          {/* Delete */}
          <button
            onClick={() => setConfirming(true)}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "17px", color: "orange", lineHeight: 1, padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#ff6600"; e.currentTarget.style.transform = "scale(1.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "orange"; e.currentTarget.style.transform = "scale(1)"; }}
            title="Delete word"
          >✕</button>

          {/* Edit */}
          <button
            onClick={openEdit}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "17px", color: "#7ec8e3", lineHeight: 1, padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; e.currentTarget.style.transform = "scale(1.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; e.currentTarget.style.transform = "scale(1)"; }}
            title="Edit word"
          >✎</button>
        </div>
      </div>
    </>
  );
}
