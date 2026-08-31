"use client";
import { useState, useEffect } from "react";
import { expressionSections, Expression, ExpressionSection } from "../data/expressionsData";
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

function ExpressionRow({ item, starLevel, onStarClick, onDelete, onEdit, selectMode, isSelected, onToggleSelect }: {
  item: Expression;
  starLevel: 0 | 1 | 2;
  onStarClick: (star: 1 | 2) => void;
  onDelete: () => void;
  onEdit: (updates: { phrase: string }) => void;
  selectMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (shiftKey: boolean) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editPhrase, setEditPhrase] = useState(item.phrase);

  const openEdit = () => {
    setEditPhrase(item.phrase);
    setEditing(true);
  };

  return (
    <>
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete this phrase?</p>
            <p style={{ fontFamily: font, fontSize: "18px", fontWeight: 600, color: "var(--amber)", marginBottom: "28px" }}>"{item.phrase}"</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Phrase</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Phrase</label>
              <input value={editPhrase} onChange={e => setEditPhrase(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit({ phrase: editPhrase }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
        {selectMode && (
          <input type="checkbox" checked={!!isSelected} onChange={() => {}} onClick={e => onToggleSelect?.(e.shiftKey)} style={{ cursor: "pointer", width: "15px", height: "15px", accentColor: "orange", marginTop: "3px", flexShrink: 0 }} />
        )}
        <div style={{ position: "relative", flex: 1, paddingRight: "104px" }}>
          <span style={{ fontFamily: font, fontSize: "15px", color: "var(--cream)", lineHeight: 1.5 }}>{item.phrase}</span>
          <div style={{ position: "absolute", top: "0", right: "0", display: "flex", gap: "18px", alignItems: "center" }}>
            <StarButtons starLevel={starLevel} onStarClick={onStarClick} />
            {!selectMode && (
              <button
                onClick={() => setConfirming(true)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "orange", lineHeight: 1, padding: "2px", transition: "color 0.2s, transform 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#ff6600"; e.currentTarget.style.transform = "scale(1.25)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "orange"; e.currentTarget.style.transform = "scale(1)"; }}
                title="Delete phrase"
              >✕</button>
            )}
            <button
              onClick={openEdit}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#7ec8e3", lineHeight: 1, padding: "2px", transition: "color 0.2s, transform 0.15s" }}
              onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; e.currentTarget.style.transform = "scale(1.25)"; }}
              onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; e.currentTarget.style.transform = "scale(1)"; }}
              title="Edit phrase"
            >✎</button>
          </div>
        </div>
      </div>
    </>
  );
}

export default function ExpressionsView() {
  const [baseSections, setBaseSections] = useState<ExpressionSection[]>(expressionSections);
  const baseExpressions = baseSections.flatMap(s => s.phrases);

  useEffect(() => {
    fetch("/api/content/expressions")
      .then(r => r.json())
      .then(json => { if (json.data) setBaseSections(json.data); })
      .catch(() => {});
  }, []);

  const { favorites: favSet, deleted: delSet, edited: editedRaw, added: addedRaw, toggleFavorite, deleteItem, editItem, addItem } = useSectionSync("expressions");
  const edited = editedRaw as Record<number, Expression>;
  const added = addedRaw as Expression[];

  const deleted = new Set([...delSet].map(Number));
  const favorites = new Set([...favSet].map(Number));

  const [showFavorites, setShowFavorites] = useState(false);
  const [adding, setAdding] = useState(false);
  const [newPhrase, setNewPhrase] = useState("");
  const [openSection, setOpenSection] = useState<string | null>(null);
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmBulk, setConfirmBulk] = useState(false);
  const [lastClickedIndex, setLastClickedIndex] = useState<number | null>(null);

  const toggleSection = (title: string) =>
    setOpenSection(prev => prev === title ? null : title);

  const allExpressions = [...baseExpressions, ...added];

  const onDelete = (i: number) => deleteItem(String(i));
  const onEdit = (i: number, updates: { phrase: string }) => {
    editItem(String(i), { ...allExpressions[i], ...updates });
  };
  const onToggleFavorite = (i: number) => toggleFavorite(String(i));

  const getStarLevel = (key: string): 0 | 1 | 2 => {
    if (favSet.has(key + "__2")) return 2;
    if (favSet.has(key)) return 1;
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
    if (!newPhrase.trim()) return;
    addItem({ phrase: newPhrase.trim() });
    setNewPhrase("");
    setAdding(false);
  };

  const toggleSelect = (key: string, displayIndex: number, shiftKey: boolean) => {
    if (shiftKey && lastClickedIndex !== null) {
      const start = Math.min(lastClickedIndex, displayIndex);
      const end = Math.max(lastClickedIndex, displayIndex);
      const keysInRange = displayed.slice(start, end + 1).map(({ i }) => String(i));
      setSelected(prev => { const next = new Set(prev); keysInRange.forEach(k => next.add(k)); return next; });
    } else {
      setSelected(prev => { const next = new Set(prev); next.has(key) ? next.delete(key) : next.add(key); return next; });
      setLastClickedIndex(displayIndex);
    }
  };

  const deleteSelected = () => {
    selected.forEach(key => deleteItem(key));
    setSelected(new Set());
    setSelectMode(false);
    setConfirmBulk(false);
  };

  const visibleAll = allExpressions.map((item, i) => ({ item: edited[i] ?? item, i })).filter(({ i }) => !deleted.has(i));
  const favoriteItems = visibleAll.filter(({ i }) => getStarLevel(String(i)) > 0).sort((a, b) => getStarLevel(String(b.i)) - getStarLevel(String(a.i)));
  const displayed = showFavorites ? favoriteItems : visibleAll;

  return (
    <section>
      {confirmBulk && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete {selected.size} {selected.size === 1 ? "phrase" : "phrases"}?</p>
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
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Add Phrase</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Phrase</label>
              <input value={newPhrase} onChange={e => setNewPhrase(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setAdding(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveNew} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Add</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", lineHeight: 0.9, opacity: 0.9 }}>PHRASES</span>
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
            title="Add new phrase"
          >+</button>
        )}
      </div>

      <button
        onClick={() => setShowFavorites(v => !v)}
        style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "20px", background: showFavorites ? "rgba(76,175,80,0.1)" : "transparent", border: "1px solid " + (showFavorites ? "#4caf50" : "var(--border)"), borderRadius: "4px", padding: "8px 18px", cursor: "pointer", transition: "all 0.2s" }}
      >
        <span style={{ fontSize: "21px", color: "#4caf50" }}>★</span>
        <span style={{ fontFamily: font, fontSize: "16px", color: "#4caf50", fontWeight: showFavorites ? 600 : 400 }}>
          Favorites{[...favSet].filter(k => !k.endsWith("__2")).length > 0 ? ` (${[...favSet].filter(k => !k.endsWith("__2")).length})` : ""}
        </span>
      </button>

      <div>
        {showFavorites ? (
          <>
            {favoriteItems.map(({ item, i }) => (
              <ExpressionRow
                key={i}
                item={item}
                starLevel={getStarLevel(String(i))}
                onStarClick={(star) => handleStarClick(String(i), star)}
                onDelete={() => onDelete(i)}
                onEdit={(updates) => onEdit(i, updates)}
                selectMode={selectMode}
                isSelected={selected.has(String(i))}
                onToggleSelect={(shiftKey) => toggleSelect(String(i), displayed.findIndex(d => d.i === i), shiftKey)}
              />
            ))}
            {favoriteItems.length === 0 && (
              <p style={{ fontFamily: font, fontSize: "16px", color: "var(--text-muted)", fontStyle: "italic", paddingTop: "12px" }}>No favorites yet.</p>
            )}
          </>
        ) : (
          <>
            {(() => {
              let offset = 0;
              return baseSections.map((section) => {
                const sectionStart = offset;
                offset += section.phrases.length;
                const sectionItems = section.phrases
                  .map((_, j) => ({ i: sectionStart + j }))
                  .filter(({ i }) => !deleted.has(i))
                  .map(({ i }) => ({ item: edited[i] ?? allExpressions[i], i }));
                if (sectionItems.length === 0) return null;
                const isOpen = openSection === section.title;
                return (
                  <div key={section.title}>
                    <button
                      onClick={() => toggleSection(section.title)}
                      style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px", marginBottom: isOpen ? "12px" : "0", padding: "8px 0", borderBottom: "2px solid var(--amber)", background: "none", border: "none", cursor: "pointer", textAlign: "left" }}
                    >
                      <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                        {section.title}
                        <span style={{ fontWeight: 400, opacity: 0.6, marginLeft: "8px" }}>({sectionItems.length})</span>
                      </span>
                      <span style={{ color: "var(--amber)", fontSize: "16px", transition: "transform 0.2s", display: "inline-block", transform: isOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
                    </button>
                    {isOpen && sectionItems.map(({ item, i }) => (
                      <ExpressionRow
                        key={i}
                        item={item}
                        starLevel={getStarLevel(String(i))}
                        onStarClick={(star) => handleStarClick(String(i), star)}
                        onDelete={() => onDelete(i)}
                        onEdit={(updates) => onEdit(i, updates)}
                        selectMode={selectMode}
                        isSelected={selected.has(String(i))}
                        onToggleSelect={(shiftKey) => toggleSelect(String(i), displayed.findIndex(d => d.i === i), shiftKey)}
                      />
                    ))}
                  </div>
                );
              });
            })()}
            {added.length > 0 && (() => {
              const addedStart = baseExpressions.length;
              const addedItems = added
                .map((_, j) => ({ i: addedStart + j }))
                .filter(({ i }) => !deleted.has(i))
                .map(({ i }) => ({ item: edited[i] ?? allExpressions[i], i }));
              if (addedItems.length === 0) return null;
              const addedOpen = openSection === "My Additions";
              return (
                <div key="my-additions">
                  <button
                    onClick={() => toggleSection("My Additions")}
                    style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "12px", marginBottom: addedOpen ? "12px" : "0", background: "none", border: "none", borderBottom: "2px solid var(--amber)", cursor: "pointer", textAlign: "left", padding: "8px 0" }}
                  >
                    <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "var(--amber)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                      My Additions
                      <span style={{ fontWeight: 400, opacity: 0.6, marginLeft: "8px" }}>({addedItems.length})</span>
                    </span>
                    <span style={{ color: "var(--amber)", fontSize: "16px", transition: "transform 0.2s", display: "inline-block", transform: addedOpen ? "rotate(180deg)" : "rotate(0deg)" }}>▾</span>
                  </button>
                  {addedOpen && addedItems.map(({ item, i }) => (
                    <ExpressionRow
                      key={i}
                      item={item}
                      starLevel={getStarLevel(String(i))}
                      onStarClick={(star) => handleStarClick(String(i), star)}
                      onDelete={() => onDelete(i)}
                      onEdit={(updates) => onEdit(i, updates)}
                      selectMode={selectMode}
                      isSelected={selected.has(String(i))}
                      onToggleSelect={(shiftKey) => toggleSelect(String(i), displayed.findIndex(d => d.i === i), shiftKey)}
                    />
                  ))}
                </div>
              );
            })()}
          </>
        )}
      </div>
    </section>
  );
}
