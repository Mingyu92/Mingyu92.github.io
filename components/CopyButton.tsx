"use client";

import { useState } from "react";

export default function CopyButton({ value, label = "复制" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setFailed(false);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
      setFailed(true);
      setTimeout(() => setFailed(false), 2200);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="tag"
      style={{ background: copied ? "var(--blue)" : failed ? "var(--orange)" : "var(--yellow)", color: copied || failed ? "#fff" : "var(--ink)" }}
      aria-label={`复制 ${value}`}
    >
      {copied ? "已复制 ✓" : failed ? "复制失败，请长按选择" : label}
    </button>
  );
}
