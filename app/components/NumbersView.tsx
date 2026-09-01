"use client";
import { useState } from "react";
import { numberSections } from "../data/numbers";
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

export default function NumbersView() {
  const { favorites, toggleFavorite, deleted: deletedSet, deleteItem, restoreItem, edited: editedRaw, editItem } = useSectionSync("numbers");
  const overrides = (editedRaw["__overrides__"] as Record<string, { title: string; content: string }>) ?? {};
  const itemOverrides = (editedRaw["__item_overrides__"] as Record<string, { label: string; text: string }>) ?? {};
  const bulletOverrides = (editedRaw["__bullet_overrides__"] as Record<string, string>) ?? {};

  const [openId, setOpenId] = useState<string | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; label: string } | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState("");
  const [editContent, setEditContent] = useState("");
  const [editingItemKey, setEditingItemKey] = useState<string | null>(null);
  const [editItemLabel, setEditItemLabel] = useState("");
  const [editItemText, setEditItemText] = useState("");
  const [editingBulletKey, setEditingBulletKey] = useState<string | null>(null);
  const [editBulletText, setEditBulletText] = useState("");

  const toggle = (id: string) => setOpenId(prev => prev === id ? null : id);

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

  const openEdit = (id: string, title: string, body: string) => {
    setEditTitle(overrides[id]?.title ?? title);
    setEditContent(overrides[id]?.content ?? body);
    setEditingId(id);
  };

  const saveEdit = () => {
    if (!editingId) return;
    editItem("__overrides__", { ...overrides, [editingId]: { title: editTitle, content: editContent } });
    setEditingId(null);
  };

  const openItemEdit = (key: string, label: string, text: string) => {
    setEditItemLabel(itemOverrides[key]?.label ?? label);
    setEditItemText(itemOverrides[key]?.text ?? text);
    setEditingItemKey(key);
  };

  const saveItemEdit = () => {
    if (!editingItemKey) return;
    editItem("__item_overrides__", { ...itemOverrides, [editingItemKey]: { label: editItemLabel, text: editItemText } });
    setEditingItemKey(null);
  };

  const openBulletEdit = (key: string, text: string) => {
    setEditBulletText(bulletOverrides[key] ?? text);
    setEditingBulletKey(key);
  };

  const saveBulletEdit = () => {
    if (!editingBulletKey) return;
    editItem("__bullet_overrides__", { ...bulletOverrides, [editingBulletKey]: editBulletText });
    setEditingBulletKey(null);
  };

  const visibleSections = numberSections.filter(s => !deletedSet.has(s.id));

  return (
    <section>
      {/* Confirm delete modal */}
      {confirmDelete && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "400px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "16px", color: "var(--cream)", marginBottom: "10px" }}>Delete "{confirmDelete.label}"?</p>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--text-muted)", marginBottom: "24px" }}>This can be restored from the deleted items list.</p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={() => setConfirmDelete(null)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={() => { deleteItem(confirmDelete.id); setOpenId(prev => prev === confirmDelete.id ? null : prev); setConfirmDelete(null); }} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "#c0392b", border: "none", borderRadius: "3px", color: "#fff", cursor: "pointer", fontWeight: 600 }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit section modal */}
      {editingId && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "560px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Section</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Title</label>
              <input value={editTitle} onChange={e => setEditTitle(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Content</label>
              <textarea value={editContent} onChange={e => setEditContent(e.target.value)} rows={10} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={() => setEditingId(null)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveEdit} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit item modal */}
      {editingItemKey && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "560px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Item</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Label</label>
              <input value={editItemLabel} onChange={e => setEditItemLabel(e.target.value)} style={inputStyle} />
            </div>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Text</label>
              <textarea value={editItemText} onChange={e => setEditItemText(e.target.value)} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={() => setEditingItemKey(null)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveItemEdit} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Edit bullet modal */}
      {editingBulletKey && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.6)", zIndex: 1000, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ background: "var(--navy-light)", border: "1px solid var(--border)", borderRadius: "4px", padding: "32px 40px", maxWidth: "560px", width: "90%" }}>
            <p style={{ fontFamily: font, fontSize: "14px", color: "var(--cream)", marginBottom: "20px" }}>Edit Bullet</p>
            <div style={{ marginBottom: "16px" }}>
              <label style={{ fontFamily: font, fontSize: "12px", color: "var(--text-muted)", textTransform: "uppercase", letterSpacing: "0.1em", display: "block", marginBottom: "6px" }}>Text</label>
              <textarea value={editBulletText} onChange={e => setEditBulletText(e.target.value)} rows={4} style={{ ...inputStyle, resize: "vertical" }} />
            </div>
            <div style={{ display: "flex", gap: "12px", justifyContent: "flex-end" }}>
              <button onClick={() => setEditingBulletKey(null)} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "transparent", border: "1px solid var(--border)", borderRadius: "3px", color: "var(--text-secondary)", cursor: "pointer" }}>Cancel</button>
              <button onClick={saveBulletEdit} style={{ fontFamily: font, fontSize: "15px", padding: "10px 28px", background: "var(--amber)", border: "none", borderRadius: "3px", color: "#000", cursor: "pointer", fontWeight: 600 }}>Save</button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", textTransform: "uppercase", letterSpacing: "0.08em" }}>NUMBERS</span>
      </div>


      {/* Sections */}
      <div style={{ display: "grid", gap: "0" }}>
        {visibleSections.map(section => {
          const isOpen = openId === section.id;
          const override = overrides[section.id];
          const title = override?.title ?? section.title;
          const bodyText = section.body ?? "";
          return (
            <div key={section.id} style={{ borderBottom: "1px solid var(--border)" }}>
              {/* Header row */}
              <div style={{ display: "flex", alignItems: "center" }}>
                <button
                  onClick={() => toggle(section.id)}
                  style={{ flex: 1, display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "8px", padding: "14px 0", background: "transparent", border: "none", cursor: "pointer", textAlign: "left" }}
                >
                  <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "#fff9a0", letterSpacing: "0.04em" }}>{title}</span>
                  <span style={{ display: "inline-block", transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: isOpen ? "#d4c5a9" : "#888", fontSize: "16px" }}>❯</span>
                </button>
                <StarButtons starLevel={getStarLevel(section.id)} onStarClick={(star) => handleStarClick(section.id, star)} size="16px" />
                <button
                  onClick={() => openEdit(section.id, section.title, bodyText)}
                  style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: "14px", padding: "4px 8px", lineHeight: 1, transition: "color 0.2s, transform 0.15s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#a8e0f5"; (e.currentTarget as HTMLElement).style.transform = "scale(1.25)"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "#7ec8e3"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                  title="Edit section"
                >✎</button>
                <button
                  onClick={() => setConfirmDelete({ id: section.id, label: title })}
                  style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "18px", padding: "4px 8px", lineHeight: 1, transition: "color 0.2s" }}
                  onMouseEnter={e => { e.currentTarget.style.color = "#e07070"; }}
                  onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; }}
                  title="Delete section"
                >✕</button>
              </div>

              {/* Content */}
              {isOpen && (
                <div style={{ paddingLeft: "16px", paddingBottom: "20px" }}>
                  {override ? (
                    <pre style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", whiteSpace: "pre-wrap", wordBreak: "break-word", margin: 0 }}>{override.content}</pre>
                  ) : (
                    <>
                      {section.body && (
                        <p style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", margin: "0 0 12px 0", fontStyle: "italic", lineHeight: 1.6 }}>{section.body}</p>
                      )}
                      {section.items && section.items.length > 0 && (
                        <div style={{ display: "grid", gap: "6px", marginBottom: section.bullets ? "12px" : 0 }}>
                          {section.items.map((item, i) => {
                            const itemKey = `${section.id}-item-${i}`;
                            if (deletedSet.has(itemKey)) return null;
                            const itemOvr = itemOverrides[itemKey];
                            const label = itemOvr?.label ?? item.label;
                            const text = itemOvr?.text ?? item.text ?? "";
                            return (
                              <div key={i} style={{ display: "flex", gap: "8px", alignItems: "baseline", paddingLeft: "12px", borderLeft: "2px solid rgba(126,200,227,0.2)" }}>
                                <span style={{ fontFamily: font, fontSize: "15px", fontWeight: 600, color: "#d4c5a9", minWidth: "120px", flexShrink: 0 }}>{label}</span>
                                {text && <span style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.5, flex: 1 }}>{text}</span>}
                                <button
                                  onClick={() => openItemEdit(itemKey, item.label, item.text ?? "")}
                                  style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: "13px", padding: "2px 4px", lineHeight: 1, opacity: 0.6, transition: "opacity 0.2s, transform 0.15s", flexShrink: 0 }}
                                  onMouseEnter={e => { e.currentTarget.style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1.2)"; }}
                                  onMouseLeave={e => { e.currentTarget.style.opacity = "0.6"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                                  title="Edit item"
                                >✎</button>
                                <button
                                  onClick={() => deleteItem(itemKey)}
                                  style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "14px", padding: "2px 4px", lineHeight: 1, transition: "color 0.2s", flexShrink: 0 }}
                                  onMouseEnter={e => { e.currentTarget.style.color = "#e07070"; }}
                                  onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; }}
                                  title="Delete item"
                                >✕</button>
                              </div>
                            );
                          })}
                        </div>
                      )}
                      {section.bullets && section.bullets.length > 0 && (
                        <ul style={{ margin: "0", paddingLeft: "20px" }}>
                          {section.bullets.map((b, i) => {
                            const bulletKey = `${section.id}-bullet-${i}`;
                            if (deletedSet.has(bulletKey)) return null;
                            const text = bulletOverrides[bulletKey] ?? b;
                            return (
                              <li key={i} style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", marginBottom: "5px", lineHeight: 1.6, display: "flex", alignItems: "baseline", gap: "6px" }}>
                                <span style={{ flex: 1 }}>{text}</span>
                                <button
                                  onClick={() => openBulletEdit(bulletKey, b)}
                                  style={{ background: "none", border: "none", color: "#7ec8e3", cursor: "pointer", fontSize: "13px", padding: "2px 4px", lineHeight: 1, opacity: 0.6, transition: "opacity 0.2s, transform 0.15s", flexShrink: 0 }}
                                  onMouseEnter={e => { e.currentTarget.style.opacity = "1"; (e.currentTarget as HTMLElement).style.transform = "scale(1.2)"; }}
                                  onMouseLeave={e => { e.currentTarget.style.opacity = "0.6"; (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
                                  title="Edit bullet"
                                >✎</button>
                                <button
                                  onClick={() => deleteItem(bulletKey)}
                                  style={{ background: "none", border: "none", color: "var(--text-muted)", cursor: "pointer", fontSize: "14px", padding: "2px 4px", lineHeight: 1, transition: "color 0.2s", flexShrink: 0 }}
                                  onMouseEnter={e => { e.currentTarget.style.color = "#e07070"; }}
                                  onMouseLeave={e => { e.currentTarget.style.color = "var(--text-muted)"; }}
                                  title="Delete bullet"
                                >✕</button>
                              </li>
                            );
                          })}
                        </ul>
                      )}
                    </>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
