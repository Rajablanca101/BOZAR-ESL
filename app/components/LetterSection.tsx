import { Word } from "../data/words";
import WordCard from "./WordCard";

interface LetterSectionProps {
  letter: string;
  words: Word[];
}

export default function LetterSection({ letter, words }: LetterSectionProps) {
  if (words.length === 0) return null;

  return (
    <section id={`letter-${letter}`} style={{ marginBottom: "64px" }}>
      {/* Letter Header */}
      <div style={{
        display: "flex",
        alignItems: "center",
        gap: "24px",
        marginBottom: "28px",
        paddingBottom: "16px",
        borderBottom: "1px solid var(--border)",
      }}>
        <span style={{
          fontFamily: "'Playfair Display', Georgia, serif",
          fontSize: "72px",
          fontWeight: 700,
          color: "var(--amber)",
          lineHeight: 0.9,
          opacity: 0.9,
          letterSpacing: "-0.02em",
        }}>{letter}</span>
        <div>
          <div style={{
            fontFamily: "'Lora', serif",
            fontSize: "12px",
            color: "var(--text-muted)",
            textTransform: "uppercase",
            letterSpacing: "0.2em",
            marginBottom: "4px",
          }}>Section</div>
          <div style={{
            fontFamily: "'Lora', serif",
            fontSize: "14px",
            fontStyle: "italic",
            color: "var(--text-secondary)",
          }}>{words.length} {words.length === 1 ? "word" : "words"}</div>
        </div>
      </div>

      {/* Word Cards */}
      <div style={{
        display: "grid",
        gap: "16px",
      }}>
        {words.map((word, idx) => (
          <WordCard key={word.word} word={word} index={idx} isFavorited={false} onToggleFavorite={() => {}} onDelete={() => {}} onEdit={() => {}} />
        ))}
      </div>
    </section>
  );
}
