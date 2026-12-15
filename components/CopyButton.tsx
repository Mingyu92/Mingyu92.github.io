"use client";

import { useState } from "react";

export default function CopyButton({ value, label = "复制" }: { value: string; label?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="tag"
      style={{ background: copied ? "var(--blue)" : "var(--yellow)", color: copied ? "#fff" : "var(--ink)" }}
      aria-label={`复制 ${value}`}
    >
      {copied ? "已复制 ✓" : label}
    </button>
  );
}
