"use client";

import { useSyncExternalStore } from "react";

function seededRandom(seed: number) {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
}

function subscribeNoop() {
  return () => {};
}

function useMounted() {
  return useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );
}

function Particles({ count = 46 }: { count?: number }) {
  const mounted = useMounted();
  const particles = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: seededRandom(i * 12.9898) * 100,
    top: seededRandom(i * 78.233) * 100,
    size: seededRandom(i * 37.719) * 2 + 0.5,
    duration: seededRandom(i * 4.567) * 10 + 12,
    delay: seededRandom(i * 91.345) * 8,
  }));

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {particles.map((p) => (
        <span
          key={p.id}
          className="absolute rounded-full bg-[#4F8CFF]/40 animate-float-slow"
          style={{
            left: `${p.left}%`,
            top: `${p.top}%`,
            width: p.size,
            height: p.size,
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
            boxShadow: "0 0 6px rgba(79,140,255,0.6)",
          }}
        />
      ))}
    </div>
  );
}

function Stars({ count = 60 }: { count?: number }) {
  const mounted = useMounted();
  const stars = Array.from({ length: count }).map((_, i) => ({
    id: i,
    left: seededRandom(i * 53.17 + 3) * 100,
    top: seededRandom(i * 19.61 + 7) * 100,
    size: seededRandom(i * 8.91 + 1) * 1.6 + 0.6,
    duration: seededRandom(i * 6.13 + 5) * 3 + 2.5,
    delay: seededRandom(i * 2.77 + 9) * 6,
  }));

  if (!mounted) return null;

  return (
    <div className="absolute inset-0 overflow-hidden">
      {stars.map((s) => (
        <span
          key={s.id}
          className="absolute rounded-full bg-white animate-twinkle"
          style={{
            left: `${s.left}%`,
            top: `${s.top}%`,
            width: s.size,
            height: s.size,
            animationDuration: `${s.duration}s`,
            animationDelay: `${s.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function Background() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#030712]">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_65%_55%_at_18%_20%,rgba(79,140,255,0.2),transparent_65%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_50%_-5%,rgba(79,140,255,0.14),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_45%_at_85%_18%,rgba(122,92,255,0.15),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_45%_35%_at_10%_75%,rgba(0,200,255,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_60%_85%,rgba(122,92,255,0.08),transparent_70%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_50%_at_50%_50%,transparent_40%,rgba(3,7,18,0.55)_100%)]" />
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.6) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <Stars />
      <Particles />
      <div className="noise-bg absolute inset-0" />
    </div>
  );
}
