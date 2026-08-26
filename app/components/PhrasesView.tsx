"use client";
import { useState } from "react";
import { phrasalVerbs, Phrase } from "../data/phrases";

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

function PhraseRow({ phrase, isFavorited, onToggleFavorite, onDelete, onEdit }: {
  phrase: Phrase;
  isFavorited: boolean;
  onToggleFavorite: () => void;
  onDelete: (p: string) => void;
  onEdit: (original: string, updates: { phrase: string; definition: string; example: string }) => void;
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
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "380px", width: "90%", textAlign: "center" }}>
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
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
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

      <div style={{ padding: "10px 0", borderBottom: "1px solid var(--border)", position: "relative" }}>
        <div style={{ display: "flex", gap: "12px", alignItems: "baseline", paddingRight: "104px" }}>
          <span style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--cream)", minWidth: "160px", flexShrink: 0, textTransform: "capitalize" }}>{phrase.phrase}</span>
          <span style={{ fontFamily: font, fontSize: "16px", color: "var(--text-secondary)", lineHeight: 1.5 }}>{phrase.definition}</span>
        </div>
        <p style={{ fontFamily: font, fontSize: "16px", fontStyle: "italic", color: "#d4c5a9", lineHeight: 1.5, marginTop: "4px", paddingLeft: "172px", paddingRight: "104px" }}>"{phrase.example}"</p>
        <div style={{ position: "absolute", top: "10px", right: "0", display: "flex", gap: "18px", alignItems: "center" }}>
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
            title="Delete phrase"
          >✕</button>
          <button
            onClick={openEdit}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: "14px", color: "#7ec8e3", padding: "2px", transition: "color 0.2s, transform 0.15s" }}
            onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; e.currentTarget.style.transform = "scale(1.25)"; }}
            onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; e.currentTarget.style.transform = "scale(1)"; }}
            title="Edit phrase"
          >✎</button>
        </div>
      </div>
    </>
  );
}

function VerbGroup({ verb, phrases, deleted, edited, favorites, onDelete, onEdit, onToggleFavorite, isOpen, onToggle }: {
  verb: string;
  phrases: Phrase[];
  deleted: Set<string>;
  edited: Record<string, Phrase>;
  favorites: Set<string>;
  onDelete: (p: string) => void;
  onEdit: (original: string, updates: { phrase: string; definition: string; example: string }) => void;
  onToggleFavorite: (p: string) => void;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const open = isOpen;
  const visible = phrases.filter(p => !deleted.has(p.phrase)).map(p => edited[p.phrase] ?? p);
  if (visible.length === 0) return null;
  return (
    <div style={{ marginBottom: "4px" }}>
      <button
        onClick={onToggle}
        style={{ width: "100%", display: "flex", alignItems: "center", justifyContent: "flex-start", gap: "8px", padding: "10px 0", background: "transparent", border: "none", borderBottom: "2px solid var(--border)", cursor: "pointer" }}
      >
        <span style={{ fontFamily: font, fontSize: "18px", fontWeight: 700, color: open ? "#90ee90" : "#d4c5a9" }}>{verb}</span>
        <span style={{ color: open ? "#90ee90" : "var(--text-muted)", fontSize: "16px", fontWeight: 300 }}>
          <span style={{ display: "inline-block", transform: open ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>❯</span>
        </span>
      </button>
      {open && visible.map(phrase => (
        <div key={phrase.phrase} style={{ paddingLeft: "24px" }}>
        <PhraseRow
          phrase={phrase}
          isFavorited={favorites.has(phrase.phrase)}
          onToggleFavorite={() => onToggleFavorite(phrase.phrase)}
          onDelete={onDelete}
          onEdit={onEdit}
        />
        </div>
      ))}
    </div>
  );
}

export default function PhrasesView() {
  const [deleted, setDeleted] = useState<Set<string>>(new Set());
  const [edited, setEdited] = useState<Record<string, Phrase>>({});
  const [added, setAdded] = useState<{ verb: string; phrase: Phrase }[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [showFavorites, setShowFavorites] = useState(false);
  const [openVerb, setOpenVerb] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [newVerb, setNewVerb] = useState("");
  const [newPhrase, setNewPhrase] = useState("");
  const [newDef, setNewDef] = useState("");
  const [newEx, setNewEx] = useState("");

  const onDelete = (p: string) => {
    setDeleted(prev => new Set(prev).add(p));
    setFavorites(prev => { const next = new Set(prev); next.delete(p); return next; });
  };
  const onEdit = (original: string, updates: { phrase: string; definition: string; example: string }) => {
    setEdited(prev => ({ ...prev, [original]: updates }));
  };
  const onToggleFavorite = (p: string) => setFavorites(prev => {
    const next = new Set(prev);
    next.has(p) ? next.delete(p) : next.add(p);
    return next;
  });

  const saveNew = () => {
    if (!newPhrase.trim()) return;
    setAdded(prev => [...prev, { verb: newVerb.trim() || "Custom", phrase: { phrase: newPhrase.trim(), definition: newDef.trim(), example: newEx.trim() } }]);
    setNewVerb(""); setNewPhrase(""); setNewDef(""); setNewEx("");
    setAdding(false);
  };

  const allPhrases = [...phrasalVerbs.flatMap(g => g.phrases), ...added.map(a => a.phrase)];
  const favoriteItems = allPhrases
    .filter(p => favorites.has(p.phrase) && !deleted.has(p.phrase))
    .map(p => edited[p.phrase] ?? p);

  // Build combined verb groups (original + added)
  const verbGroups = phrasalVerbs.map(g => ({ verb: g.verb, phrases: g.phrases }));
  added.forEach(({ verb, phrase }) => {
    const existing = verbGroups.find(g => g.verb === verb);
    if (existing) existing.phrases = [...existing.phrases, phrase];
    else verbGroups.push({ verb, phrases: [phrase] });
  });

  return (
    <section>
      {adding && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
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
      <div style={{ display: "flex", alignItems: "center", gap: "24px", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", lineHeight: 0.9, opacity: 0.9 }}>PHRASAL VERBS</span>
        <button
          onClick={() => setAdding(true)}
          style={{ marginLeft: "auto", background: "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "22px", lineHeight: 1, width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
          onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,200,227,0.15)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
          title="Add new phrasal verb"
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
          : favoriteItems.map(phrase => (
            <PhraseRow
              key={phrase.phrase}
              phrase={phrase}
              isFavorited={true}
              onToggleFavorite={() => onToggleFavorite(phrase.phrase)}
              onDelete={onDelete}
              onEdit={onEdit}
            />
          ))
      ) : (
        verbGroups.map(group => (
          <VerbGroup
            key={group.verb}
            verb={group.verb}
            phrases={group.phrases}
            deleted={deleted}
            edited={edited}
            favorites={favorites}
            onDelete={onDelete}
            onEdit={onEdit}
            onToggleFavorite={onToggleFavorite}
            isOpen={openVerb === group.verb}
            onToggle={() => setOpenVerb(prev => prev === group.verb ? null : group.verb)}
          />
        ))
      )}
    </section>
  );
}
