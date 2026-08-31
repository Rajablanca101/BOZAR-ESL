"use client";
import { useState } from "react";
import { food, FoodEntry } from "../data/food";
import { useSectionSync } from "../hooks/useSectionSync";
import StarButtons from "./StarButtons";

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

function Row({ row, starLevel, onStarClick, onDelete, onEdit, selectMode, isSelected, onToggleSelect }: {
  row: FoodEntry;
  starLevel: 0 | 1 | 2;
  onStarClick: (star: 1 | 2) => void;
  onDelete: (name: string) => void;
  onEdit: (original: string, updates: { name: string; meanings: string; subsection: string }) => void;
  selectMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (shiftKey: boolean) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editName, setEditName] = useState(row.name);
  const [editMeanings, setEditMeanings] = useState(row.meanings);

  const openEdit = () => {
    setEditName(row.name);
    setEditMeanings(row.meanings);
    setEditing(true);
  };

  return (
    <>
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete entry?</p>
            <p style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--amber)", marginBottom: "28px" }}>"{row.name}"</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(row.name); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Entry</p>
            {([["Name", editName, setEditName], ["Meanings", editMeanings, setEditMeanings]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit(row.name, { name: editName, meanings: editMeanings, subsection: row.subsection }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <tr style={{ borderBottom: "1px solid var(--border)" }}>
        {selectMode && (
          <td style={{ padding: "10px 8px 10px 0", width: "24px" }}>
            <input type="checkbox" checked={!!isSelected} onChange={() => {}} onClick={e => onToggleSelect?.(e.shiftKey)} style={{ cursor: "pointer", width: "15px", height: "15px", accentColor: "orange" }} />
          </td>
        )}
        <td style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--cream)", padding: "10px 16px 10px 0" }}>{row.name}</td>
        <td style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", padding: "10px 0" }}>{row.meanings}</td>
        <td style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)", fontStyle: "italic", padding: "10px 0 10px 16px" }}>{row.example ?? ""}</td>
        <td style={{ textAlign: "right", padding: "10px 0" }}>
          <div style={{ display: "flex", gap: "18px", alignItems: "center", justifyContent: "flex-end" }}>
            <StarButtons starLevel={starLevel} onStarClick={onStarClick} />
            {!selectMode && (
              <button
                onClick={() => setConfirming(true)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "orange", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#ff6600"; e.currentTarget.style.transform = "scale(1.25)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "orange"; e.currentTarget.style.transform = "scale(1)"; }}
                title="Delete entry"
              >✕</button>
            )}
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

export default function FoodView() {
  const { favorites, deleted, edited: editedRaw, added: addedRaw, toggleFavorite, deleteItem, editItem, addItem } = useSectionSync("food");
  const edited = editedRaw as Record<string, FoodEntry>;
  const added = addedRaw as FoodEntry[];

  const [showFavorites, setShowFavorites] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newName, setNewName] = useState("");
  const [newMeanings, setNewMeanings] = useState("");
  const [newSubsection, setNewSubsection] = useState("Spices");
  const [openSub, setOpenSub] = useState<string | null>(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmBulk, setConfirmBulk] = useState(false);
  const [lastClickedIndex, setLastClickedIndex] = useState<number | null>(null);

  const toggleSub = (sub: string) => setOpenSub(prev => prev === sub ? null : sub);

  const onDelete = (name: string) => deleteItem(name);
  const onEdit = (original: string, updates: { name: string; meanings: string; subsection: string }) => {
    editItem(original, updates);
  };
  const onToggleFavorite = (name: string) => toggleFavorite(name);

  const getStarLevel = (key: string): 0 | 1 | 2 => {
    if (favorites.has(key + "__2")) return 2;
    if (favorites.has(key)) return 1;
    return 0;
  };

  const handleStarClick = (key: string, star: 1 | 2) => {
    const current = getStarLevel(key);
    if (current === 1) toggleFavorite(key);
    if (current === 2) toggleFavorite(key + "__2");
    const newLevel = star === 1 ? (current === 1 ? 0 : 1) : (current === 2 ? 1 : 2);
    if (newLevel === 1) toggleFavorite(key);
    if (newLevel === 2) toggleFavorite(key + "__2");
  };

  const saveNew = () => {
    if (!newName.trim()) return;
    addItem({ name: newName.trim(), meanings: newMeanings.trim(), subsection: newSubsection });
    setNewName(""); setNewMeanings("");
    setAdding(false);
  };

  const toggleSelect = (name: string, index: number, shiftKey: boolean) => {
    if (shiftKey && lastClickedIndex !== null) {
      const start = Math.min(lastClickedIndex, index);
      const end = Math.max(lastClickedIndex, index);
      const keysInRange = displayed.slice(start, end + 1).map(r => r.name);
      setSelected(prev => { const next = new Set(prev); keysInRange.forEach(k => next.add(k)); return next; });
    } else {
      setSelected(prev => { const next = new Set(prev); next.has(name) ? next.delete(name) : next.add(name); return next; });
      setLastClickedIndex(index);
    }
  };

  const deleteSelected = () => {
    selected.forEach(key => deleteItem(key));
    setSelected(new Set());
    setSelectMode(false);
    setConfirmBulk(false);
  };

  const allData = [...food, ...added];
  const visible = allData.filter(r => !deleted.has(r.name)).map(r => edited[r.name] ?? r);
  const favoriteItems = visible.filter(r => getStarLevel(r.name) > 0).sort((a, b) => getStarLevel(b.name) - getStarLevel(a.name));
  const displayed = showFavorites ? favoriteItems : visible;

  const subsections = Array.from(new Set(displayed.map(r => r.subsection)));

  return (
    <section>
      {confirmBulk && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete {selected.size} {selected.size === 1 ? "entry" : "entries"}?</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", marginTop: "20px" }}>
              <button onClick={() => setConfirmBulk(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={deleteSelected} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {adding && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Add Entry</p>
            {([["Name", newName, setNewName], ["Meanings", newMeanings, setNewMeanings]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Category</label>
              <select value={newSubsection} onChange={e => setNewSubsection(e.target.value)} style={inputStyle}>
                <option value="Spices">Spices</option>
                <option value="Fish">Fish</option>
                <option value="Bad Food">Bad Food</option>
              </select>
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setAdding(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveNew} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Add</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", lineHeight: 0.9, opacity: 0.9 }}>FOOD</span>
        {selectMode && selected.size > 0 && (
          <button
            onClick={() => setConfirmBulk(true)}
            style={{ marginLeft: "auto", background: "rgba(255,140,0,0.15)", border: "1px solid orange", borderRadius: "4px", color: "orange", fontFamily: font, fontSize: "13px", fontWeight: 600, padding: "6px 14px", cursor: "pointer" }}
          >Delete {selected.size} selected</button>
        )}
        <button
          onClick={() => { setSelectMode(v => !v); setSelected(new Set()); }}
          style={{ marginLeft: selectMode && selected.size > 0 ? "8px" : "auto", background: selectMode ? "rgba(126,200,227,0.15)" : "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "13px", fontWeight: 600, padding: "6px 14px", cursor: "pointer" }}
        >{selectMode ? "Cancel" : "☑ Select"}</button>
        {!selectMode && (
          <button
            onClick={() => setAdding(true)}
            style={{ background: "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "22px", lineHeight: 1, width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,200,227,0.15)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
            title="Add new entry"
          >+</button>
        )}
      </div>

      <button
        onClick={() => setShowFavorites(v => !v)}
        style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", background: showFavorites ? "rgba(76,175,80,0.1)" : "transparent", border: "1px solid " + (showFavorites ? "#4caf50" : "var(--border)"), borderRadius: "4px", padding: "8px 18px", cursor: "pointer", transition: "all 0.2s" }}
      >
        <span style={{ fontSize: "21px", color: "#4caf50" }}>★</span>
        <span style={{ fontFamily: font, fontSize: "16px", color: "#4caf50", fontWeight: showFavorites ? 600 : 400 }}>
          Favorites{[...favorites].filter(k => !k.endsWith("__2")).length > 0 ? ` (${[...favorites].filter(k => !k.endsWith("__2")).length})` : ""}
        </span>
      </button>

      {showFavorites && favoriteItems.length === 0 ? (
        <p style={{ fontFamily: font, fontSize: "16px", color: "var(--text-muted)", fontStyle: "italic" }}>No favorites yet.</p>
      ) : (
        (() => {
          const positionMap = new Map(displayed.map((r, i) => [r.name, i]));
          return subsections.map(sub => {
          const isSubOpen = openSub === sub;
          const count = displayed.filter(r => r.subsection === sub).length;
          return (
          <div key={sub} style={{ marginBottom: "12px", borderBottom: "1px solid var(--border)" }}>
            <button
              onClick={() => toggleSub(sub)}
              style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "8px", padding: "12px 0", background: "transparent", border: "none", cursor: "pointer", textAlign: "left" }}
            >
              <span style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "#7ec8e3", letterSpacing: "0.03em" }}>{sub} ({count})</span>
              <span style={{ display: "inline-block", transform: isSubOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: isSubOpen ? "#d4c5a9" : "#888", fontSize: "16px" }}>❯</span>
            </button>
            {isSubOpen && (
              <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: "16px" }}>
                <thead>
                  <tr>
                    {selectMode && <th style={{ borderBottom: "1px solid var(--border)", width: "24px" }} />}
                    <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 16px 8px 0", borderBottom: "1px solid var(--border)" }}>Name</th>
                    <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>Meanings</th>
                    <th style={{ fontFamily: font, fontSize: "14px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 0 8px 16px", borderBottom: "1px solid var(--border)" }}>Example</th>
                    <th style={{ borderBottom: "1px solid var(--border)" }} />
                  </tr>
                </thead>
                <tbody>
                  {displayed.filter(r => r.subsection === sub).map((row, i) => (
                    <Row
                      key={i}
                      row={row}
                      starLevel={getStarLevel(row.name)}
                      onStarClick={(star) => handleStarClick(row.name, star)}
                      onDelete={onDelete}
                      onEdit={onEdit}
                      selectMode={selectMode}
                      isSelected={selected.has(row.name)}
                      onToggleSelect={(shiftKey) => toggleSelect(row.name, positionMap.get(row.name) ?? 0, shiftKey)}
                    />
                  ))}
                </tbody>
              </table>
            )}
          </div>
          );
        });
        })()
      )}
    </section>
  );
}
