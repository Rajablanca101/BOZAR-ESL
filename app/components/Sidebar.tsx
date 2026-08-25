"use client";
import { getAvailableLetters, getWordsByLetter } from "../data/words";

interface SidebarProps {
  activeLetter: string;
  onLetterClick: (letter: string) => void;
}

export default function Sidebar({ activeLetter, onLetterClick }: SidebarProps) {
  return (
    <aside style={{
      width: "var(--sidebar-width)",
      minHeight: "100vh",
      background: "var(--navy-light)",
      borderRight: "1px solid var(--border)",
      display: "flex",
      flexDirection: "column",
      position: "fixed",
      top: 0,
      left: 0,
      zIndex: 100,
      overflowY: "auto",
    }}>
      {/* Logo */}
      <div style={{
        padding: "32px 24px 24px",
        borderBottom: "1px solid var(--border)",
      }}>
        <div style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "28px",
          fontWeight: 700,
          letterSpacing: "0.08em",
          color: "var(--amber)",
          lineHeight: 1,
        }}>ESL</div>
        <div style={{
          fontFamily: "'Lora', serif",
          fontSize: "11px",
          color: "var(--text-muted)",
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          marginTop: "6px",
        }}>Vocabulary Reference</div>
      </div>

      {/* Alphabet Nav */}
      <nav style={{ padding: "16px 0", flex: 1 }}>
        {getAvailableLetters().map((letter) => {
          const count = getWordsByLetter(letter).length;
          const isActive = activeLetter === letter;

          return (
            <button
              key={letter}
              onClick={() => onLetterClick(letter)}
              style={{
                width: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "10px 24px",
                background: isActive ? "rgba(200, 146, 42, 0.12)" : "transparent",
                border: "none",
                borderLeft: isActive ? "3px solid var(--amber)" : "3px solid transparent",
                cursor: "pointer",
                transition: "all 0.2s ease",
              }}
            >
              <span style={{
                fontFamily: "'Playfair Display', Georgia, serif",
                fontSize: "18px",
                fontWeight: isActive ? 600 : 400,
                color: isActive ? "var(--amber)" : "var(--text-primary)",
                letterSpacing: "0.05em",
              }}>{letter}</span>
              <span style={{
                fontSize: "11px",
                color: isActive ? "var(--amber-light)" : "var(--text-muted)",
                fontFamily: "'Lora', serif",
                fontStyle: "italic",
              }}>{count}</span>
            </button>
          );
        })}
      </nav>

      {/* Footer */}
      <div style={{
        padding: "20px 24px",
        borderTop: "1px solid var(--border)",
        fontSize: "11px",
        color: "var(--text-muted)",
        fontStyle: "italic",
        letterSpacing: "0.05em",
      }}>
        {getAvailableLetters().length} letters · {" "}
        {getAvailableLetters().reduce((sum, l) => sum + getWordsByLetter(l).length, 0)} words
      </div>
    </aside>
  );
}
