"use client";
import { useState } from "react";
import { phrasalVerbs, Phrase } from "../data/phrases";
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

function PhraseRow({ phrase, starLevel, onStarClick, onDelete, onEdit, selectMode, isSelected, onToggleSelect }: {
  phrase: Phrase;
  starLevel: 0 | 1 | 2;
  onStarClick: (star: 1 | 2) => void;
  onDelete: (p: string) => void;
  onEdit: (original: string, updates: { phrase: string; definition: string; example: string }) => void;
  selectMode?: boolean;
  isSelected?: boolean;
  onToggleSelect?: (shiftKey: boolean) => void;
}) {
  const [confirming, setConfirming] = useState(false);
  const [editing, setEditing] = useState(false);
  const [editPhrase, setEditPhrase] = useState(phrase.phrase);
  const [editDef, setEditDef] = useState(phrase.definition);
  const [editEx, setEditEx] = useState(phrase.example);

  const openEdit = () => {
    setEditPhrase(phrase.phrase);
    setEditDef(phrase.definition);
    setEditEx(phrase.example);
    setEditing(true);
  };

  return (
    <>
      {confirming && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "500px", width: "90%", textAlign: "center" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "8px" }}>Delete phrase?</p>
            <p style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--amber)", marginBottom: "28px" }}>"{phrase.phrase}"</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center" }}>
              <button onClick={() => setConfirming(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { setConfirming(false); onDelete(phrase.phrase); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "orange", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {editing && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "800px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Phrase</p>
            {([["Phrase", editPhrase, setEditPhrase], ["Definition", editDef, setEditDef], ["Example", editEx, setEditEx]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
              <div key={label} style={{ marginBottom: "16px" }}>
                <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>{label}</label>
                <input value={value} onChange={e => setter(e.target.value)} style={inputStyle} />
              </div>
            ))}
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditing(false)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { onEdit(phrase.phrase, { phrase: editPhrase, definition: editDef, example: editEx }); setEditing(false); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      <div style={{ display: "flex", alignItems: "flex-start", gap: "10px", padding: "10px 0", borderBottom: "1px solid var(--border)" }}>
        {selectMode && (
          <input type="checkbox" checked={!!isSelected} onChange={() => {}} onClick={e => onToggleSelect?.(e.shiftKey)} style={{ cursor: "pointer", width: "15px", height: "15px", accentColor: "orange", marginTop: "4px", flexShrink: 0 }} />
        )}
        <div style={{ position: "relative", flex: 1, paddingRight: "104px" }}>
          <div style={{ display: "flex", gap: "12px", alignItems: "baseline" }}>
            <span style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: phrase.common ? "#FFD700" : "var(--cream)", minWidth: "160px", flexShrink: 0, textTransform: "capitalize" }}>{phrase.phrase}</span>
            <span style={{ fontFamily: font, fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.5 }}>{phrase.definition}</span>
          </div>
          <p style={{ fontFamily: font, fontSize: "16px", fontStyle: "italic", color: "#d4c5a9", lineHeight: 1.5, marginTop: "4px", paddingLeft: "172px" }}>"{phrase.example}"</p>
          <div style={{ position: "absolute", top: "0", right: "0", display: "flex", gap: "18px", alignItems: "center" }}>
            <StarButtons starLevel={starLevel} onStarClick={onStarClick} />
            {!selectMode && (
              <button
                onClick={() => setConfirming(true)}
                style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "orange", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
                onMouseEnter={e => { e.currentTarget.style.color = "#ff6600"; e.currentTarget.style.transform = "scale(1.25)"; }}
                onMouseLeave={e => { e.currentTarget.style.color = "orange"; e.currentTarget.style.transform = "scale(1)"; }}
                title="Delete phrase"
              >✕</button>
            )}
            <button
              onClick={openEdit}
              style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#7ec8e3", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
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

function VerbGroup({ verb, phase, phrases, deleted, edited, getStarLevel, onDelete, onEdit, onStarClick, onEditPhase, isOpen, onToggle, selectMode, selected, onToggleSelect, positionMap }: {
  verb: string;
  phase?: string;
  phrases: Phrase[];
  deleted: Set<string>;
  edited: Record<string, Phrase>;
  getStarLevel: (key: string) => 0 | 1 | 2;
  onDelete: (p: string) => void;
  onEdit: (original: string, updates: { phrase: string; definition: string; example: string }) => void;
  onStarClick: (p: string, star: 1 | 2) => void;
  onEditPhase: (verb: string, phase: string) => void;
  isOpen: boolean;
  onToggle: () => void;
  selectMode?: boolean;
  selected?: Set<string>;
  onToggleSelect?: (p: string, shiftKey: boolean) => void;
  positionMap?: Map<string, number>;
}) {
  const [editingPhase, setEditingPhase] = useState(false);
  const [phaseInput, setPhaseInput] = useState(phase ?? "");
  const open = isOpen;
  const visible = phrases.filter(p => !deleted.has(p.phrase)).map(p => edited[p.phrase] ?? p);
  if (visible.length === 0) return null;
  return (
    <div style={{ marginBottom: "4px" }}>
      <div style={{ display: "flex", alignItems: "center", borderBottom: "2px solid var(--border)" }}>
        <button
          onClick={onToggle}
          style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "8px", padding: "10px 0", background: "transparent", border: "none", cursor: "pointer" }}
        >
          <span style={{ fontFamily: font, fontSize: "18px", fontWeight: 700, color: open ? "#90ee90" : "#d4c5a9" }}>{verb}</span>
          {phase && !editingPhase && <span style={{ fontFamily: font, fontSize: "12px", color: "#7ec8e3", background: "rgba(126,200,227,0.12)", border: "1px solid rgba(126,200,227,0.3)", borderRadius: "10px", padding: "1px 8px" }}>{phase}</span>}
          <span style={{ color: open ? "#90ee90" : "var(--text-muted)", fontSize: "16px", fontWeight: 300 }}>
            <span style={{ display: "inline-block", transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
          </span>
        </button>
        {editingPhase ? (
          <span style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <input
              value={phaseInput}
              onChange={e => setPhaseInput(e.target.value)}
              onKeyDown={e => { if (e.key === "Enter") { onEditPhase(verb, phaseInput.trim()); setEditingPhase(false); } if (e.key === "Escape") setEditingPhase(false); }}
              autoFocus
              placeholder="Phase…"
              style={{ fontFamily: font, fontSize: "13px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "3px 8px", width: "120px" }}
            />
            <button onClick={() => { onEditPhase(verb, phaseInput.trim()); setEditingPhase(false); }} style={{ fontFamily: font, fontSize: "12px", padding: "3px 10px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer" }}>Save</button>
            <button onClick={() => setEditingPhase(false)} style={{ fontFamily: font, fontSize: "12px", padding: "3px 10px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-muted)", cursor: "pointer" }}>✕</button>
          </span>
        ) : (
          <button
            onClick={() => { setPhaseInput(phase ?? ""); setEditingPhase(true); }}
            style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: "13px", padding: "4px 6px", opacity: 0.6, transition: "opacity 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.opacity = "1"; }}
            onMouseLeave={e => { e.currentTarget.style.opacity = "0.6"; }}
            title={phase ? "Edit phase" : "Add phase"}
          >{phase ? "✎" : "+ phase"}</button>
        )}
      </div>
      {open && visible.map(phrase => (
        <div key={phrase.phrase} style={{ paddingLeft: "24px" }}>
          <PhraseRow
            phrase={phrase}
            starLevel={getStarLevel(phrase.phrase)}
            onStarClick={(star) => onStarClick(phrase.phrase, star)}
            onDelete={onDelete}
            onEdit={onEdit}
            selectMode={selectMode}
            isSelected={selected?.has(phrase.phrase)}
            onToggleSelect={(shiftKey) => onToggleSelect?.(phrase.phrase, shiftKey)}
          />
        </div>
      ))}
    </div>
  );
}

export default function PhrasesView() {
  const { favorites, deleted, edited: editedRaw, added: addedRaw, toggleFavorite, deleteItem, editItem, addItem } = useSectionSync("phrases");
  const edited = editedRaw as Record<string, Phrase>;
  const added = addedRaw as { verb: string; phrase: Phrase }[];

  const [showFavorites, setShowFavorites] = useState(false);
  const [openVerb, setOpenVerb] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [newVerb, setNewVerb] = useState("");
  const [newPhrase, setNewPhrase] = useState("");
  const [newDef, setNewDef] = useState("");
  const [newEx, setNewEx] = useState("");
  const [selectMode, setSelectMode] = useState(false);
  const [selected, setSelected] = useState<Set<string>>(new Set());
  const [confirmBulk, setConfirmBulk] = useState(false);
  const [lastClickedIndex, setLastClickedIndex] = useState<number | null>(null);

  const onDelete = (p: string) => deleteItem(p);
  const onEdit = (original: string, updates: { phrase: string; definition: string; example: string }) => {
    editItem(original, updates);
  };

  const verbPhases = (editedRaw["__verbPhases__"] as Record<string, string>) ?? {};
  const onEditPhase = (verb: string, phase: string) => {
    editItem("__verbPhases__", { ...verbPhases, [verb]: phase });
  };
  const onToggleFavorite = (p: string) => toggleFavorite(p);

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
    if (!newPhrase.trim()) return;
    addItem({ verb: newVerb.trim() || "Custom", phrase: { phrase: newPhrase.trim(), definition: newDef.trim(), example: newEx.trim() } });
    setNewVerb(""); setNewPhrase(""); setNewDef(""); setNewEx("");
    setAdding(false);
  };

  const toggleSelect = (p: string, shiftKey: boolean) => {
    // Build flat list of all visible phrases for range selection
    const flatVisible = verbGroups.flatMap(g =>
      g.phrases.filter(ph => !deleted.has(ph.phrase)).map(ph => edited[ph.phrase] ?? ph)
    );
    const index = flatVisible.findIndex(ph => ph.phrase === p);
    if (shiftKey && lastClickedIndex !== null && index !== -1) {
      const start = Math.min(lastClickedIndex, index);
      const end = Math.max(lastClickedIndex, index);
      const keysInRange = flatVisible.slice(start, end + 1).map(ph => ph.phrase);
      setSelected(prev => { const next = new Set(prev); keysInRange.forEach(k => next.add(k)); return next; });
    } else {
      setSelected(prev => { const next = new Set(prev); next.has(p) ? next.delete(p) : next.add(p); return next; });
      if (index !== -1) setLastClickedIndex(index);
    }
  };

  const deleteSelected = () => {
    selected.forEach(key => deleteItem(key));
    setSelected(new Set());
    setSelectMode(false);
    setConfirmBulk(false);
  };

  const allPhrases = [...phrasalVerbs.flatMap(g => g.phrases), ...added.map(a => a.phrase)];
  const favoriteItems = allPhrases
    .filter(p => getStarLevel(p.phrase) > 0 && !deleted.has(p.phrase))
    .map(p => edited[p.phrase] ?? p)
    .sort((a, b) => getStarLevel(b.phrase) - getStarLevel(a.phrase));

  const verbGroups = phrasalVerbs.map(g => ({ verb: g.verb, phase: g.phase, phrases: g.phrases }));
  added.forEach(({ verb, phrase }) => {
    const existing = verbGroups.find(g => g.verb === verb);
    if (existing) existing.phrases = [...existing.phrases, phrase];
    else verbGroups.push({ verb, phase: undefined, phrases: [phrase] });
  });

  return (
    <section>
      {confirmBulk && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "500px", width: "90%", textAlign: "center" }}>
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
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "800px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Add Phrasal Verb</p>
            {([["Verb (e.g. break)", newVerb, setNewVerb], ["Phrase", newPhrase, setNewPhrase], ["Definition", newDef, setNewDef], ["Example", newEx, setNewEx]] as [string, string, (v: string) => void][]).map(([label, value, setter]) => (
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

      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", lineHeight: 0.9, opacity: 0.9 }}>PHRASAL VERBS</span>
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
            title="Add new phrasal verb"
          >+</button>
        )}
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
          : favoriteItems.map(phrase => (
            <PhraseRow
              key={phrase.phrase}
              phrase={phrase}
              starLevel={getStarLevel(phrase.phrase)}
              onStarClick={(star) => handleStarClick(phrase.phrase, star)}
              onDelete={onDelete}
              onEdit={onEdit}
              selectMode={selectMode}
              isSelected={selected.has(phrase.phrase)}
              onToggleSelect={(shiftKey) => toggleSelect(phrase.phrase, shiftKey)}
            />
          ))
      ) : (
        verbGroups.map(group => (
          <VerbGroup
            key={group.verb}
            verb={group.verb}
            phase={verbPhases[group.verb] || group.phase || undefined}
            phrases={group.phrases}
            deleted={deleted}
            edited={edited}
            getStarLevel={getStarLevel}
            onDelete={onDelete}
            onEdit={onEdit}
            onStarClick={handleStarClick}
            onEditPhase={onEditPhase}
            isOpen={openVerb === group.verb}
            onToggle={() => setOpenVerb(prev => prev === group.verb ? null : group.verb)}
            selectMode={selectMode}
            selected={selected}
            onToggleSelect={toggleSelect}
          />
        ))
      )}
    </section>
  );
}
