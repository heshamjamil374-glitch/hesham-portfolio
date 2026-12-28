"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { heroTypeLines } from "@/data/content";

const TYPE_MS = 42;
const DELETE_MS = 24;
const HOLD_MS = 1900;
const GAP_MS = 280;

function subscribeReducedMotion(callback: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", callback);
  return () => media.removeEventListener("change", callback);
}

function getReducedMotionSnapshot() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function getReducedMotionServerSnapshot() {
  return false;
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    getReducedMotionServerSnapshot
  );
}

export function TypewriterStrip() {
  const reducedMotion = usePrefersReducedMotion();
  const [lineIndex, setLineIndex] = useState(0);
  const [visibleCount, setVisibleCount] = useState(0);
  const [phase, setPhase] = useState<"typing" | "holding" | "deleting" | "gap">(
    "typing"
  );

  const currentLine = heroTypeLines[lineIndex];
  const displayed = reducedMotion
    ? heroTypeLines[0]
    : currentLine.slice(0, visibleCount);

  useEffect(() => {
    if (reducedMotion) return;

    let timeout = 0;

    if (phase === "typing") {
      if (visibleCount < currentLine.length) {
        timeout = window.setTimeout(() => {
          setVisibleCount((count) => count + 1);
        }, TYPE_MS);
      } else {
        timeout = window.setTimeout(() => setPhase("holding"), HOLD_MS);
      }
    } else if (phase === "holding") {
      timeout = window.setTimeout(() => setPhase("deleting"), 40);
    } else if (phase === "deleting") {
      if (visibleCount > 0) {
        timeout = window.setTimeout(() => {
          setVisibleCount((count) => count - 1);
        }, DELETE_MS);
      } else {
        timeout = window.setTimeout(() => setPhase("gap"), GAP_MS);
      }
    } else {
      timeout = window.setTimeout(() => {
        setLineIndex((index) => (index + 1) % heroTypeLines.length);
        setPhase("typing");
      }, 40);
    }

    return () => window.clearTimeout(timeout);
  }, [currentLine.length, phase, reducedMotion, visibleCount]);

  return (
    <div className="typewriter-strip mt-6 w-full max-w-2xl self-stretch">
      <p className="sr-only">{heroTypeLines.join(". ")}.</p>
      <div
        className="typewriter-strip-inner flex min-h-[4.75rem] w-full items-center sm:min-h-[3.65rem]"
        aria-hidden="true"
      >
        <span className="typewriter-dot" />
        <span className="typewriter-text min-w-0 flex-1 text-pretty text-[0.95rem] font-semibold leading-snug tracking-[-0.01em] text-white sm:text-[1.05rem]">
          {displayed}
          <span
            className={
              reducedMotion
                ? "typewriter-cursor typewriter-cursor-static"
                : "typewriter-cursor"
            }
          />
        </span>
      </div>
    </div>
  );
}
