const font = "'Myriad Pro', 'Myriad', 'Helvetica Neue', Arial, sans-serif";

export default function StarButtons({ starLevel, onStarClick, size = "24px" }: {
  starLevel: 0 | 1 | 2;
  onStarClick: (star: 1 | 2) => void;
  size?: string;
}) {
  return (
    <span style={{ display: "inline-flex", gap: "1px" }}>
      <button
        onClick={() => onStarClick(1)}
        style={{ background: "none", border: "none", cursor: "pointer", fontSize: size, color: starLevel >= 1 ? "#f5c518" : "var(--text-muted)", lineHeight: 1, padding: "2px 1px", transition: "color 0.2s, transform 0.15s" }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.25)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
        title={starLevel >= 1 ? "Remove first star" : "Add one star"}
      >{starLevel >= 1 ? "★" : "☆"}</button>
      <button
        onClick={() => onStarClick(2)}
        style={{ background: "none", border: "none", cursor: "pointer", fontSize: size, color: starLevel >= 2 ? "#f5c518" : "var(--text-muted)", lineHeight: 1, padding: "2px 1px", transition: "color 0.2s, transform 0.15s" }}
        onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1.25)"; }}
        onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = "scale(1)"; }}
        title={starLevel >= 2 ? "Remove second star" : "Add second star"}
      >{starLevel >= 2 ? "★" : "☆"}</button>
    </span>
  );
}
