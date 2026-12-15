import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf">
      <span className="kicker" style={{ justifyContent: "center", color: "#fff" }}>
        ERROR 404
      </span>
      <h1>LOST.</h1>
      <p>这个页面不存在。可能是链接过期，或者我把路径写错了。</p>
      <div style={{ display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
        <Link href="/" className="btn">
          回首页 ↗
        </Link>
        <Link href="/works" className="btn btn--ghost" style={{ color: "#fff", borderColor: "#fff" }}>
          看项目
        </Link>
      </div>
    </section>
  );
}
