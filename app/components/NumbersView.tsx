"use client";
import { useState } from "react";
import { numberSections } from "../data/numbers";

const font = "'Myriad Pro', 'Myriad', 'Helvetica Neue', Arial, sans-serif";

export default function NumbersView() {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => setOpenId(prev => prev === id ? null : id);

  return (
    <section>
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", marginBottom: "28px", paddingBottom: "16px", borderBottom: "1px solid var(--border)" }}>
        <span style={{ fontFamily: font, fontSize: "26px", fontWeight: 700, color: "#7ec8e3", textTransform: "uppercase", letterSpacing: "0.08em" }}>NUMBERS</span>
      </div>

      {/* Sections */}
      <div style={{ display: "grid", gap: "0" }}>
        {numberSections.map(section => {
          const isOpen = openId === section.id;
          return (
            <div key={section.id} style={{ borderBottom: "1px solid var(--border)" }}>
              {/* Header row */}
              <button
                onClick={() => toggle(section.id)}
                style={{ width: "100%", display: "flex", justifyContent: "flex-start", alignItems: "center", gap: "8px", padding: "14px 0", background: "transparent", border: "none", cursor: "pointer", textAlign: "left" }}
              >
                <span style={{ fontFamily: font, fontSize: "13px", fontWeight: 700, color: "#fff9a0", letterSpacing: "0.04em" }}>{section.title}</span>
                <span style={{ display: "inline-block", transform: isOpen ? "rotate(90deg)" : "rotate(0deg)", transition: "transform 0.2s", color: isOpen ? "#d4c5a9" : "#888", fontSize: "16px" }}>❯</span>
              </button>

              {/* Content */}
              {isOpen && (
                <div style={{ paddingLeft: "16px", paddingBottom: "20px" }}>
                  {section.body && (
                    <p style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", margin: "0 0 12px 0", fontStyle: "italic", lineHeight: 1.6 }}>{section.body}</p>
                  )}
                  {section.items && section.items.length > 0 && (
                    <div style={{ display: "grid", gap: "6px", marginBottom: section.bullets ? "12px" : 0 }}>
                      {section.items.map((item, i) => (
                        <div key={i} style={{ display: "flex", gap: "16px", alignItems: "baseline", paddingLeft: "12px", borderLeft: "2px solid rgba(126,200,227,0.2)" }}>
                          <span style={{ fontFamily: font, fontSize: "15px", fontWeight: 600, color: "#d4c5a9", minWidth: "120px", flexShrink: 0 }}>{item.label}</span>
                          {item.text && <span style={{ fontFamily: font, fontSize: "15px", color: "var(--text-secondary)", lineHeight: 1.5 }}>{item.text}</span>}
                        </div>
                      ))}
                    </div>
                  )}
                  {section.bullets && section.bullets.length > 0 && (
                    <ul style={{ margin: "0", paddingLeft: "20px" }}>
                      {section.bullets.map((b, i) => (
                        <li key={i} style={{ fontFamily: font, fontSize: "14px", color: "var(--text-secondary)", marginBottom: "5px", lineHeight: 1.6 }}>{b}</li>
                      ))}
                    </ul>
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
