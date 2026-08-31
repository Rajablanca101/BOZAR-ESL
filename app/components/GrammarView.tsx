"use client";
import { useState } from "react";
import { grammarTopics, GrammarTopic } from "../data/grammar";
import { useSectionSync } from "../hooks/useSectionSync";

const font = "'Myriad Pro', 'Myriad', 'Helvetica Neue', Arial, sans-serif";

interface CustomNote {
  id: string;
  title: string;
  content: string;
}

type DisplayTopic =
  | (GrammarTopic & { _custom?: false; _content?: undefined })
  | { id: string; title: string; _custom: true; _content: string; verbs?: undefined; subsections?: undefined };

function serializeTopicContent(topic: GrammarTopic): string {
  if (topic.verbs) {
    return topic.verbs.map(v => `${v.phrase}\n${v.example}`).join("\n\n");
  }
  if (topic.subsections) {
    return topic.subsections.map(sub => {
      const parts: string[] = [];
      if (sub.title) parts.push(`## ${sub.title}`);
      if (sub.body) parts.push(sub.body);
      if (sub.items) parts.push(...sub.items.map(i => [i.label, i.text].filter(Boolean).join(" — ")));
      if (sub.bullets) parts.push(...sub.bullets.map(b => `• ${b}`));
      return parts.join("\n");
    }).join("\n\n");
  }
  return "";
}

export default function GrammarView() {
  // added = CustomNote[], edited["__overrides__"] = Record<string, { title: string; content: string }> (topicOverrides)
  const { added: addedRaw, edited: editedRaw, editItem, setAdded, favorites, toggleFavorite, deleted: deletedSet, deleteItem, restoreItem } = useSectionSync("grammar");
  const customNotes = addedRaw as CustomNote[];
  const topicOverrides = (editedRaw["__overrides__"] as Record<string, { title: string; content: string }>) ?? {};

  const setCustomNotes = (fn: (prev: CustomNote[]) => CustomNote[]) => {
    setAdded(fn(customNotes));
  };
  const [showFavorites, setShowFavorites] = useState(false);
  const [openTopic, setOpenTopic] = useState<string | null>(null);
  const [adding, setAdding] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [confirmDelete, setConfirmDelete] = useState<{ key: string; label: string; onConfirm: () => void } | null>(null);

  const toggle = (id: string) => {
    setOpenTopic(prev => prev === id ? null : id);
  };

  const starLevel = (key: string) => {
    if (favorites.has(key + "__2")) return 2;
    if (favorites.has(key)) return 1;
    return 0;
  };

  const isFav = (key: string) => starLevel(key) > 0;

  const setStarLevel = (key: string, newLevel: number) => {
    const current = starLevel(key);
    if (current === 1) toggleFavorite(key);
    if (current === 2) toggleFavorite(key + "__2");
    if (newLevel === 1) toggleFavorite(key);
    if (newLevel === 2) toggleFavorite(key + "__2");
  };

  const clickStar1 = (key: string) => {
    const level = starLevel(key);
    setStarLevel(key, level === 1 ? 0 : 1);
  };

  const clickStar2 = (key: string) => {
    const level = starLevel(key);
    setStarLevel(key, level === 2 ? 1 : 2);
  };

  const StarButtons = ({ id, size = "16px" }: { id: string; size?: string }) => {
    const level = starLevel(id);
    return (
      <>
        <button
          onClick={() => clickStar1(id)}
          style={{ background: "none", border: "none", color: level >= 1 ? "#ffe066" : "var(--text-muted)", cursor: "pointer", fontSize: size, padding: "2px 1px", lineHeight: 1, transition: "color 0.2s, transform 0.15s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.25)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          title={level >= 1 ? "Remove first star" : "Add one star"}
        >{level >= 1 ? "★" : "☆"}</button>
        <button
          onClick={() => clickStar2(id)}
          style={{ background: "none", border: "none", color: level >= 2 ? "#ffe066" : "var(--text-muted)", cursor: "pointer", fontSize: size, padding: "2px 1px", lineHeight: 1, transition: "color 0.2s, transform 0.15s" }}
          onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.25)"; }}
          onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
          title={level >= 2 ? "Remove second star" : "Add second star"}
        >{level >= 2 ? "★" : "☆"}</button>
      </>
    );
  };

  const saveNote = () => {
    if (!newTitle.trim()) return;
    const id = "custom-" + Date.now();
    setCustomNotes(prev => [...prev, { id, title: newTitle.trim(), content: newContent.trim() }]);
    setNewTitle("");
    setNewContent("");
    setAdding(false);
  };

  const confirmDeleteAction = (label: string, onConfirm: () => void) => {
    setConfirmDelete({ key: label, label, onConfirm });
  };

  const deleteNote = (id: string, title: string) => {
    confirmDeleteAction(`"${title}"`, () => {
      setCustomNotes(prev => prev.filter(n => n.id !== id));
      setOpenTopic(prev => prev === id ? null : prev);
    });
  };

  const deleteSection = (topicId: string, title: string) => {
    confirmDeleteAction(`"${title}"`, () => {
      deleteItem(topicId);
      setOpenTopic(prev => prev === topicId ? null : prev);
    });
  };

  const deleteSubsection = (topicId: string, si: number, title: string) => {
    confirmDeleteAction(`"${title}"`, () => {
      deleteItem(`${topicId}-sub-${si}`);
    });
  };

  const openEdit = (topic: DisplayTopic) => {
    const override = topicOverrides[topic.id];
    setEditTitle(override?.title ?? topic.title);
    if (topic._custom) {
      setEditContent(override?.content ?? topic._content);
    } else {
      setEditContent(override?.content ?? serializeTopicContent(topic as GrammarTopic));
    }
    setEditingId(topic.id);
  };

  const openSubEdit = (topicId: string, si: number, sub: { title?: string; body?: string; items?: { label?: string; text?: string }[]; bullets?: string[] }) => {
    const key = `${topicId}-sub-${si}`;
    const override = topicOverrides[key];
    setEditTitle(override?.title ?? sub.title ?? "");
    const parts: string[] = [];
    if (sub.body) parts.push(sub.body);
    if (sub.items) parts.push(...sub.items.map(i => [i.label, i.text].filter(Boolean).join(" — ")));
    if (sub.bullets) parts.push(...sub.bullets.map(b => `• ${b}`));
    setEditContent(override?.content ?? parts.join("\n"));
    setEditingId(key);
  };

  const saveEdit = () => {
    if (!editingId) return;
    editItem("__overrides__", { ...topicOverrides, [editingId]: { title: editTitle, content: editContent } });
    setEditingId(null);
  };

  const allTopics: DisplayTopic[] = [
    ...grammarTopics,
    ...customNotes.map(n => ({ id: n.id, title: n.title, _custom: true as const, _content: n.content })),
  ];
  const displayTopics = (showFavorites
    ? allTopics.filter(t => {
        if (isFav(t.id)) return true;
        const gt = t as GrammarTopic;
        if (gt.subsections) return gt.subsections.some((_, si) => isFav(`${t.id}-sub-${si}`));
        return false;
      })
    : allTopics
  ).filter(t => !deletedSet.has(t.id))
  .sort((a, b) => showFavorites ? starLevel(b.id) - starLevel(a.id) : 0);

  const deletedTopicItems = allTopics.filter(t => deletedSet.has(t.id));

  return (
    <section>
      {/* Confirm delete modal */}
      {confirmDelete && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "400px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "16px", color: "var(--cream)", marginBottom: "10px" }}>Delete {confirmDelete.label}?</p>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)", marginBottom: "24px" }}>This can be restored later from the deleted items list.</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={() => setConfirmDelete(null)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { confirmDelete.onConfirm(); setConfirmDelete(null); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "#c0392b", border: "none", borderRadius: "3px", color: "#fff", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Add modal */}
      {adding && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "480px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Add Note</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Title</label>
              <input
                value={newTitle}
                onChange={e => setNewTitle(e.target.value)}
                style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }}
              />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Content</label>
              <textarea
                value={newContent}
                onChange={e => setNewContent(e.target.value)}
                rows={5}
                style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box", resize: "vertical" }}
              />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => { setAdding(false); setNewTitle(""); setNewContent(""); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveNote} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Add</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit modal */}
      {editingId && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "560px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Section</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Title</label>
              <input value={editTitle} onChange={e => setEditTitle(e.target.value)} style={{ width: "100%", fontFamily: font, fontSize: "15px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box" }} />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Content</label>
              <textarea value={editContent} onChange={e => setEditContent(e.target.value)} rows={10} style={{ width: "100%", fontFamily: font, fontSize: "14px", background: "var(--navy)", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--cream)", padding: "8px 12px", boxSizing: "border-box", resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end", marginTop: "8px" }}>
              <button onClick={() => setEditingId(null)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveEdit} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", textTransform: "uppercase", letterSpacing: "0.08em" }}>GRAMMAR</span>
        <div style={{ marginLeft: "auto", display: "flex", gap: "8px" }}>
          <button
            onClick={() => setAdding(true)}
            style={{ background: "none", border: "1px solid #7ec8e3", borderRadius: "4px", color: "#7ec8e3", fontFamily: font, fontSize: "22px", lineHeight: 1, width: "36px", height: "36px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", transition: "all 0.2s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "rgba(126,200,227,0.15)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "none"; }}
            title="Add note"
          >+</button>
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "20px" }}>
        <button
          onClick={() => setShowFavorites(v => !v)}
          style={{ display: "flex", alignItems: "center", gap: "8px", background: showFavorites ? "rgba(76,175,80,0.1)" : "transparent", border: "1px solid " + (showFavorites ? "#4caf50" : "var(--border)"), borderRadius: "4px", padding: "8px 18px", cursor: "pointer", transition: "all 0.2s" }}
        >
          <span style={{ fontSize: "21px", color: "#4caf50" }}>★</span>
          <span style={{ fontFamily: font, fontSize: "16px", color: "#4caf50", fontWeight: showFavorites ? 600 : 400 }}>
            Favorites{favorites.size > 0 ? ` (${[...favorites].filter(k => !k.endsWith("__2")).length})` : ""}
          </span>
        </button>
        {showFavorites && (
          <button
            onClick={() => setShowFavorites(false)}
            style={{ display: "flex", alignItems: "center", gap: "6px", background: "transparent", border: "1px solid #d4c5a9", borderRadius: "4px", padding: "8px 18px", cursor: "pointer", transition: "all 0.2s" }}
          >
            <span style={{ fontSize: "16px", color: "#d4c5a9" }}>←</span>
            <span style={{ fontFamily: font, fontSize: "16px", color: "#d4c5a9" }}>Back to Main Sections</span>
          </button>
        )}
      </div>

      {/* Deleted sections restore area */}
      {deletedTopicItems.length > 0 && (
        <div style={{ marginBottom: "20px", border: "1px solid rgba(224,112,112,0.3)", borderRadius: "4px", padding: "12px 16px" }}>
          <p style={{ fontFamily: font, fontSize: "12px", color: "#e07070", textTransform: "uppercase", letterSpacing: "0.1em", margin: "0 0 10px 0" }}>Deleted sections</p>
          <div style={{ display: "grid", gap: "6px" }}>
            {deletedTopicItems.map(t => (
              <div key={t.id} style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <span style={{ fontFamily: font, fontSize: "13px", color: "var(--text-muted)", flex: 1 }}>{topicOverrides[t.id]?.title ?? t.title}</span>
                <button
                  onClick={() => restoreItem(t.id)}
                  style={{ fontFamily: font, fontSize: "12px", padding: "3px 12px", background: "transparent", border: "1px solid rgba(144,238,144,0.4)", borderRadius: "3px", color: "#90ee90", cursor: "pointer" }}
                >Restore</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Topics */}
      <div style={{ display: "grid", gap: "0" }}>
        {displayTopics.map(topic => {
          const isOpen = openTopic === topic.id;
          const isCustom = topic._custom === true;
          const savedSubCount = (topic as GrammarTopic).subsections?.filter((_, si) => isFav(`${topic.id}-sub-${si}`)).length ?? 0;

          return (
            <div key={topic.id} style={{ borderBottom: "1px solid var(--border)" }}>
              {/* Topic header */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <button
                  onClick={() => toggle(topic.id)}
                  style={{ flex: 1, display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "8px", padding: "14px 0", background: "transparent", border: "none", cursor: "pointer", textAlign: "left" }}
                >
                  {showFavorites && savedSubCount > 0 && (
                    <span style={{ fontFamily: font, fontSize: "11px", fontWeight: 700, color: "#90ee90", background: "rgba(144,238,144,0.15)", border: "1px solid rgba(144,238,144,0.4)", borderRadius: "10px", padding: "1px 7px", lineHeight: 1.6 }}>{savedSubCount}</span>
                  )}
                  <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: showFavorites ? "#90ee90" : "#fff9a0", letterSpacing: "0.04em" }}>{topicOverrides[topic.id]?.title ?? topic.title}</span>
                  <span style={{ display: "inline-block", transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: isOpen ? "#d4c5a9" : "#888", fontSize: "16px" }}>❯</span>
                </button>
                <StarButtons id={topic.id} size="16px" />
                <button
                  onClick={() => openEdit(topic)}
                  style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: "14px", padding: "4px 8px", lineHeight: 1, transition: "color 0.2s, transform 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; (e.currentTarget as HTMLElement).style.transform = "scale(1.25)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                  title="Edit section"
                >✎</button>
                <button
                  onClick={() => {
                    const title = topicOverrides[topic.id]?.title ?? topic.title;
                    isCustom ? deleteNote(topic.id, title) : deleteSection(topic.id, title);
                  }}
                  style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "18px", padding: "4px 8px", lineHeight: 1, transition: "color 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#e07070"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; }}
                  title="Delete section"
                >✕</button>
              </div>

              {/* Content when open */}
              {isOpen && (
                <div style={{ paddingLeft: "16px", paddingBottom: "20px" }}>
                  {topicOverrides[topic.id] ? (
                    <pre style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{topicOverrides[topic.id].content}</pre>
                  ) : isCustom ? (
                    <pre style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{topic._content}</pre>
                  ) : topic.id === "to-verb" && topic.verbs ? (
                    <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "4px" }}>
                      <thead>
                        <tr>
                          <th style={{ fontFamily: font, fontSize: "13px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 16px 8px 0", borderBottom: "1px solid var(--border)" }}>PHRASE</th>
                          <th style={{ fontFamily: font, fontSize: "13px", fontWeight: 600, color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.15em", textAlign: "left", padding: "8px 0", borderBottom: "1px solid var(--border)" }}>EXAMPLE</th>
                        </tr>
                      </thead>
                      <tbody>
                        {topic.verbs.map((verb, i) => (
                          <tr key={i} style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                            <td style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: "var(--cream)", padding: "9px 16px 9px 0", verticalAlign: "top" }}>{verb.phrase}</td>
                            <td style={{ fontFamily: font, fontSize: "16px", color: "#d4c5a9", fontStyle: "italic", padding: "9px 0", verticalAlign: "top" }}>"{verb.example}"</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  ) : topic.subsections ? (
                    <div style={{ display: "grid", gap: "18px", marginTop: "8px" }}>
                      {topic.subsections.map((sub, si) => ({ sub, si })).filter(({ si }) =>
                        !deletedSet.has(`${topic.id}-sub-${si}`) &&
                        (!showFavorites || isFav(topic.id) || isFav(`${topic.id}-sub-${si}`))
                      ).map(({ sub, si }) => {
                        const subKey = `${topic.id}-sub-${si}`;
                        const subOverride = topicOverrides[subKey];
                        return (
                        <div key={si}>
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px" }}>
                            {(sub.title || subOverride?.title) && (
                              <div style={{ fontFamily: font, fontSize: "16px", fontWeight: 600, color: showFavorites && (isFav(subKey) || isFav(topic.id)) ? "#90ee90" : "#7ec8e3", letterSpacing: "0.03em" }}>
                                {(subOverride?.title ?? sub.title ?? "").charAt(0).toUpperCase() + (subOverride?.title ?? sub.title ?? "").slice(1).toLowerCase()}
                              </div>
                            )}
                            <StarButtons id={subKey} size="13px" />
                            <button
                              onClick={() => openSubEdit(topic.id, si, sub)}
                              style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: "13px", padding: "2px 4px", lineHeight: 1, opacity: 0.6, transition: "opacity 0.2s, transform 0.15s" }}
                              onMouseEnter={e => { e.currentTarget.style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1.2)"; }}
                              onMouseLeave={e => { e.currentTarget.style.opacity = "0.6"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                              title="Edit subsection"
                            >✎</button>
                            <button
                              onClick={() => {
                                const subTitle = topicOverrides[`${topic.id}-sub-${si}`]?.title ?? sub.title ?? `subsection ${si + 1}`;
                                deleteSubsection(topic.id, si, subTitle);
                              }}
                              style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "14px", padding: "2px 4px", lineHeight: 1, transition: "color 0.2s" }}
                              onMouseEnter={e => { e.currentTarget.style.color = "#e07070"; }}
                              onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; }}
                              title="Delete subsection"
                            >✕</button>
                          </div>
                          {subOverride ? (
                            <pre style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{subOverride.content}</pre>
                          ) : (
                            <>
                              {sub.body && (
                                <p style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", margin: "0 0 8px 0", fontStyle: "italic" }}>{sub.body}</p>
                              )}
                              {sub.items && sub.items.length > 0 && (
                                <div style={{ display: "grid", gap: "6px" }}>
                                  {sub.items.map((item, ii) => (
                                    <div key={ii} style={{ paddingLeft: "12px", borderLeft: "2px solid rgba(126,200,227,0.2)" }}>
                                      {item.label && (
                                        <div style={{ fontFamily: font, fontSize: "15px", fontWeight: 400, color: "#d4c5a9", fontStyle: "italic" }}>"{item.label}"</div>
                                      )}
                                      {item.text && (
                                        <div style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)", fontStyle: "italic", marginTop: item.label ? "2px" : "0" }}>{item.text}</div>
                                      )}
                                    </div>
                                  ))}
                                </div>
                              )}
                              {sub.bullets && sub.bullets.length > 0 && (
                                <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
                                  {sub.bullets.map((b, bi) => (
                                    <li key={bi} style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", marginBottom: "4px" }}>{b}</li>
                                  ))}
                                </ul>
                              )}
                            </>
                          )}
                        </div>
                        );
                      })}
                    </div>
                  ) : null}
                </div>
              )}

            </div>
          );
        })}
      </div>
    </section>
  );
}
