export default function Marquee({ items, tone = "yellow" }: { items: string[]; tone?: "yellow" | "blue" }) {
  const group = (
    <div className="marquee__group" aria-hidden="true">
      {items.map((item, i) => (
        <span key={i} style={{ display: "inline-flex", alignItems: "center", gap: 34 }}>
          <b>✳</b>
          {item}
        </span>
      ))}
    </div>
  );
  return (
    <div className={`marquee ${tone === "blue" ? "marquee--blue" : ""}`} role="presentation">
      <div className="marquee__track">
        {group}
        {group}
      </div>
    </div>
  );
}
