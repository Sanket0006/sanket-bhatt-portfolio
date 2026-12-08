"use client";

import { useState } from "react";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard can be blocked; the mailto link next to it still works.
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className="rounded-[var(--radius-btn)] border border-ink px-3 py-1.5 text-sm font-medium transition-colors hover:bg-wash"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
    </button>
  );
}
