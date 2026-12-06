"use client";

import { useEffect, useRef, useState } from "react";

// Illustrates the ISC redesign as Sanket describes it: finding a page used to
// be a linear search through every link; now it behaves like a binary search.
// It is a picture of the idea, not measured data, and the caption says so.

const COUNT = 16;
const TARGET = 10; // the 11th link
const STEP_MS = 320;

type Mode = "before" | "after";

function linearSteps(): number[] {
  return Array.from({ length: TARGET + 1 }, (_, i) => i);
}

function binarySteps(): { mid: number; lo: number; hi: number }[] {
  const steps = [];
  let lo = 0;
  let hi = COUNT - 1;
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    steps.push({ mid, lo, hi });
    if (mid === TARGET) break;
    if (mid < TARGET) lo = mid + 1;
    else hi = mid - 1;
  }
  return steps;
}

export function SearchDiagram() {
  const [mode, setMode] = useState<Mode | null>(null);
  const [step, setStep] = useState(0);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const linear = linearSteps();
  const binary = binarySteps();
  const total = mode === "before" ? linear.length : mode === "after" ? binary.length : 0;

  useEffect(() => () => {
    if (timer.current) clearInterval(timer.current);
  }, []);

  function run(next: Mode) {
    if (timer.current) clearInterval(timer.current);
    setMode(next);
    const length = next === "before" ? linear.length : binary.length;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setStep(length);
      return;
    }
    setStep(1);
    let s = 1;
    timer.current = setInterval(() => {
      s += 1;
      setStep(s);
      if (s >= length && timer.current) clearInterval(timer.current);
    }, STEP_MS);
  }

  const done = mode !== null && step >= total;

  function cellState(i: number): "idle" | "looked" | "current" | "found" | "ruled-out" {
    if (!mode) return "idle";
    if (mode === "before") {
      const seen = linear.slice(0, step);
      if (done && i === TARGET) return "found";
      if (seen.length && seen[seen.length - 1] === i) return "current";
      if (seen.includes(i)) return "looked";
      return "idle";
    }
    const seen = binary.slice(0, step);
    const last = seen[seen.length - 1];
    if (done && i === TARGET) return "found";
    if (last && last.mid === i) return "current";
    if (seen.some((s) => s.mid === i)) return "looked";
    if (last && (i < last.lo || i > last.hi)) return "ruled-out";
    return "idle";
  }

  const styles = {
    idle: "border-rule bg-paper text-graphite",
    looked: "border-graphite bg-rule text-ink",
    current: "border-ink border-2 bg-paper text-ink",
    found: "border-signal bg-signal text-ink font-semibold",
    "ruled-out": "border-rule/60 bg-transparent text-graphite/40",
  } as const;

  return (
    <figure className="w-full">
      <div className="mb-4 flex gap-2" role="group" aria-label="Show how a student finds a page">
        {(["before", "after"] as const).map((m) => (
          <button
            key={m}
            type="button"
            onClick={() => run(m)}
            aria-pressed={mode === m}
            className={`rounded-[var(--radius-btn)] border border-ink px-4 py-2 text-sm font-medium transition-colors ${
              mode === m ? "bg-ink text-paper" : "bg-paper text-ink hover:bg-wash"
            }`}
          >
            {m === "before" ? "Before" : "After"}
          </button>
        ))}
      </div>

      <ol className="grid grid-cols-8 gap-1.5" aria-hidden>
        {Array.from({ length: COUNT }, (_, i) => (
          <li
            key={i}
            className={`tnum flex aspect-square items-center justify-center border text-xs transition-colors duration-150 ${styles[cellState(i)]}`}
          >
            {i + 1}
          </li>
        ))}
      </ol>

      <p className="mt-4 min-h-[1.5rem] text-sm" aria-live="polite">
        {mode === null
          ? "Press Before or After to find link 11, Health insurance."
          : done
            ? `Found Health insurance after looking at ${total} link${total === 1 ? "" : "s"}.`
            : `Looking… ${Math.min(step, total)} link${step === 1 ? "" : "s"} so far.`}
      </p>

      <figcaption className="mt-2 text-xs text-graphite">
        An illustration of the idea, not measured data. Before, finding a page
        meant reading the links in order. After, each choice rules out most of
        what you don&apos;t need.
      </figcaption>
    </figure>
  );
}
