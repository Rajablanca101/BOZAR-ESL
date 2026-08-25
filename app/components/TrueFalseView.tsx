"use client";
import { useState } from "react";
import { trueFalseItems, TrueFalseItem } from "../data/trueFalse";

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

function TrueFalseRow({ item, isFavorited, onToggleFavorite, onDelete, onEdit }: {
  item: TrueFalseItem;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onDelete: () => void;
  onEdit: (updates: { correct: string; wrong: string; note?: string }) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editCorrect, setEditCorrect] = useState(item.correct);
  const [editWrong, setEditWrong] = useState(item.wrong);
  const [editNote, setEditNote] = useState(item.note ?? "");

  const openEdit = () => {
    setEditCorrect(item.correct);
    setEditWrong(item.wrong);
    setEditNote(item.note ?? "");
    setEditing(true);
  };

  return (
    <>
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete this entry?</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "20px" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Entry</p>
            {([["✓ Correct", editCorrect, setEditCorrect], ["✗ Wrong", editWrong, setEditWrong], ["Note (optional)", editNote, setEditNote]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit({ correct: editCorrect, wrong: editWrong, note: editNote || undefined }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ padding: "12px 0", borderBottom: "1px solid var(--border)", position: "relative", paddingRight: "104px" }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: "4px" }}>
          <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "#4caf50", textTransform: "uppercase", letterSpacing: "0.1em", flexShrink: 0 }}>✓</span>
          <span style={{ fontFamily: font, fontSize: "15px", color: "var(--cream)", lineHeight: 1.5 }}>{item.correct}</span>
        </div>
        <div style={{ display: "flex", alignItems: "baseline", gap: "8px", marginBottom: item.note ? "6px" : 0 }}>
          <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "#e05a5a", textTransform: "uppercase", letterSpacing: "0.1em", flexShrink: 0 }}>✗</span>
          <span style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.5, fontStyle: "italic" }}>{item.wrong}</span>
        </div>
        {item.note && (
          <p style={{ fontFamily: font, fontSize: "16px", color: "var(--text-secondary)", fontStyle: "italic", lineHeight: 1.5, marginTop: "4px", paddingLeft: "22px" }}>{item.note}</p>
        )}
        <div style={{ position: "absolute", top: "12px", right: "0", display: "flex", gap: "18px", alignItems: "center" }}>
          <button
            onClick={onToggleFavorite}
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
            title="Delete entry"
          >✕</button>
          <button
            onClick={openEdit}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#7ec8e3", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; e.currentTarget.style.transform = "scale(1.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; e.currentTarget.style.transform = "scale(1)"; }}
            title="Edit entry"
          >✎</button>
        </div>
      </div>
    </>
  );
}

export default function TrueFalseView() {
  const [deleted, setDeleted] = useState<Set<number>>(new Set());
  const [edited, setEdited] = useState<Record<number, TrueFalseItem>>({});
  const [added, setAdded] = useState<TrueFalseItem[]>([]);
  const [favorites, setFavorites] = useState<Set<number>>(new Set());
  const [showFavorites, setShowFavorites] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newCorrect, setNewCorrect] = useState("");
  const [newWrong, setNewWrong] = useState("");
  const [newNote, setNewNote] = useState("");

  const onDelete = (i: number) => {
    setDeleted(prev => new Set(prev).add(i));
    setFavorites(prev => { const next = new Set(prev); next.delete(i); return next; });
  };
  const onEdit = (i: number, updates: { correct: string; wrong: string; note?: string }) => {
    setEdited(prev => ({ ...prev, [i]: { ...trueFalseItems[i], ...updates } }));
  };
  const onToggleFavorite = (i: number) => setFavorites(prev => {
    const next = new Set(prev);
    next.has(i) ? next.delete(i) : next.add(i);
    return next;
  });

  const saveNew = () => {
    if (!newCorrect.trim() || !newWrong.trim()) return;
    setAdded(prev => [...prev, { correct: newCorrect.trim(), wrong: newWrong.trim(), note: newNote.trim() || undefined }]);
    setNewCorrect(""); setNewWrong(""); setNewNote("");
    setAdding(false);
  };

  const allItems = [...trueFalseItems, ...added];
  const visibleAll = allItems.map((item, i) => ({ item: edited[i] ?? item, i })).filter(({ i }) => !deleted.has(i));
  const favoriteItems = visibleAll.filter(({ i }) => favorites.has(i));
  const displayed = showFavorites ? favoriteItems : visibleAll;

  return (
    <section>
      {adding && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Add Entry</p>
            {([["✓ Correct", newCorrect, setNewCorrect], ["✗ Wrong", newWrong, setNewWrong], ["Note (optional)", newNote, setNewNote]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setAdding(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveNew} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Add</button>
            </div>
          </div>
        </div>
      )}
      <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", lineHeight: 0.9, opacity: 0.9 }}>TRUE / FALSE</span>
        <button
          onClick={() => setAdding(true)}
          style={{ marginLeft: "auto", background: "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "22px", lineHeight: 1, width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,200,227,0.15)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
          title="Add new entry"
        >+</button>
      </div>

      <button
        onClick={() => setShowFavorites(v => !v)}
        style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", background: showFavorites ? "rgba(76,175,80,0.1)" : "transparent", border: "1px solid " + (showFavorites ? "#4caf50" : "var(--border)"), borderRadius: "4px", padding: "8px 18px", cursor: "pointer", transition: "all 0.2s" }}
      >
        <span style={{ fontSize: "21px", color: "#4caf50" }}>★</span>
        <span style={{ fontFamily: font, fontSize: "16px", color: "#4caf50", fontWeight: showFavorites ? 600 : 400 }}>
          Favorites{favorites.size > 0 ? ` (${favorites.size})` : ""}
        </span>
      </button>

      <div>
        {displayed.map(({ item, i }) => (
          <TrueFalseRow
            key={i}
            item={item}
            isFavorited={favorites.has(i)}
            onToggleFavorite={() => onToggleFavorite(i)}
            onDelete={() => onDelete(i)}
            onEdit={(updates) => onEdit(i, updates)}
          />
        ))}
        {showFavorites && favoriteItems.length === 0 && (
          <p style={{ fontFamily: font, fontSize: "16px", color: "var(--text-muted)", fontStyle: "italic", paddingTop: "12px" }}>No favorites yet.</p>
        )}
      </div>
    </section>
  );
}
