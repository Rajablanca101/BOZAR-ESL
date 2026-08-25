"use client";
import { useState } from "react";
import { diminutives, surprisingDiminutives, DiminutiveEntry } from "../data/diminutives";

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

function Row({ row, isFavorited, onToggleFavorite, onDelete, onEdit }: {
  row: DiminutiveEntry;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onDelete: (name: string) => void;
  onEdit: (original: string, updates: { fullName: string; nicknames: string }) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(row.fullName);
  const [editNick, setEditNick] = useState(row.nicknames);

  const openEdit = () => {
    setEditName(row.fullName);
    setEditNick(row.nicknames);
    setEditing(true);
  };

  return (
    <>
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete entry?</p>
            <p style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--amber)", marginBottom: "28px" }}>"{row.fullName}"</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(row.fullName); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Entry</p>
            {([["Full Name", editName, setEditName], ["Nicknames", editNick, setEditNick]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit(row.fullName, { fullName: editName, nicknames: editNick }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <tr style={{ borderBottom: "1px solid var(--border)" }}>
        <td style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--cream)", padding: "10px 16px 10px 0" }}>{row.fullName}</td>
        <td style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", padding: "10px 0" }}>{row.nicknames}</td>
        <td style={{ textAlign: "right", padding: "10px 0" }}>
          <div style={{ display: "flex", gap: "18px", alignItems: "center", justifyContent: "flex-end" }}>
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
        </td>
      </tr>
    </>
  );
}

function Table({ data, deleted, edited, favorites, onDelete, onEdit, onToggleFavorite }: {
  data: DiminutiveEntry[];
  deleted: Set<string>;
  edited: Record<string, DiminutiveEntry>;
  favorites: Set<string>;
  onDelete: (name: string) => void;
  onEdit: (original: string, updates: { fullName: string; nicknames: string }) => void;
  onToggleFavorite: (name: string) => void;
}) {
  const visible = data.filter(r => !deleted.has(r.fullName)).map(r => edited[r.fullName] ?? r);
  return (
    <table style={{ width: "100%", borderCollapse: "collapse" }}>
      <thead>
        <tr>
          <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 16px 8px 0", borderBottom: "1px solid var(--border)" }}>Full Name</th>
          <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>Nicknames</th>
          <th style={{ borderBottom: "1px solid var(--border)" }} />
        </tr>
      </thead>
      <tbody>
        {visible.map((row, i) => (
          <Row
            key={i}
            row={row}
            isFavorited={favorites.has(row.fullName)}
            onToggleFavorite={() => onToggleFavorite(row.fullName)}
            onDelete={onDelete}
            onEdit={onEdit}
          />
        ))}
      </tbody>
    </table>
  );
}

export default function DiminutivesView() {
  const [deleted, setDeleted] = useState<Set<string>>(new Set());
  const [edited, setEdited] = useState<Record<string, DiminutiveEntry>>({});
  const [added, setAdded] = useState<DiminutiveEntry[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showFavorites, setShowFavorites] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newNick, setNewNick] = useState("");

  const onDelete = (name: string) => {
    setDeleted(prev => new Set(prev).add(name));
    setFavorites(prev => { const next = new Set(prev); next.delete(name); return next; });
  };
  const onEdit = (original: string, updates: { fullName: string; nicknames: string }) => {
    setEdited(prev => ({ ...prev, [original]: updates }));
  };
  const onToggleFavorite = (name: string) => setFavorites(prev => {
    const next = new Set(prev);
    next.has(name) ? next.delete(name) : next.add(name);
    return next;
  });

  const saveNew = () => {
    if (!newName.trim()) return;
    setAdded(prev => [...prev, { fullName: newName.trim(), nicknames: newNick.trim() }]);
    setNewName(""); setNewNick("");
    setAdding(false);
  };

  const allData = [...diminutives, ...surprisingDiminutives, ...added];
  const favoriteItems = allData
    .filter(r => favorites.has(r.fullName) && !deleted.has(r.fullName))
    .map(r => edited[r.fullName] ?? r);

  return (
    <section>
      {adding && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Add Entry</p>
            {([["Full Name", newName, setNewName], ["Nicknames", newNick, setNewNick]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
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
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", lineHeight: 0.9, opacity: 0.9 }}>DIMINUTIVES</span>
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

      {showFavorites ? (
        favoriteItems.length === 0
          ? <p style={{ fontFamily: font, fontSize: "16px", color: "var(--text-muted)", fontStyle: "italic" }}>No favorites yet.</p>
          : (
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 16px 8px 0", borderBottom: "1px solid var(--border)" }}>Full Name</th>
                  <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>Nicknames</th>
                  <th style={{ borderBottom: "1px solid var(--border)" }} />
                </tr>
              </thead>
              <tbody>
                {favoriteItems.map((row, i) => (
                  <Row key={i} row={row} isFavorited={true} onToggleFavorite={() => onToggleFavorite(row.fullName)} onDelete={onDelete} onEdit={onEdit} />
                ))}
              </tbody>
            </table>
          )
      ) : (
        <>
          <Table data={diminutives} deleted={deleted} edited={edited} favorites={favorites} onDelete={onDelete} onEdit={onEdit} onToggleFavorite={onToggleFavorite} />
          <div style={{ marginTop: "48px", marginBottom: "20px", paddingBottom: "12px", borderBottom: "1px solid var(--border)" }}>
            <span style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--amber)", letterSpacing: "0.05em" }}>Surprising Diminutives</span>
          </div>
          <Table data={surprisingDiminutives} deleted={deleted} edited={edited} favorites={favorites} onDelete={onDelete} onEdit={onEdit} onToggleFavorite={onToggleFavorite} />
        </>
      )}
    </section>
  );
}
