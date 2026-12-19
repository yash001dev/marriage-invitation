"use client";

import { useRef, useState, type MouseEvent } from "react";

const EMOJI = ["❤️", "💖", "💕", "💗", "💓", "🥰"];
const COUNT = 18;

type Heart = { id: number; x: number; y: number; e: string; dx: number; dy: number; r: number; s: number; d: number };

/** The footer note. Tapping it sends a burst of love hearts out from the tap. */
export default function BlessingNote({ html }: { html: string }) {
  const [hearts, setHearts] = useState<Heart[]>([]);
  const next = useRef(0);

  function burst(ev: MouseEvent<HTMLButtonElement>) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = ev.currentTarget.getBoundingClientRect();
    // keyboard clicks have no pointer position: start from the middle
    const x = ev.clientX || box.left + box.width / 2;
    const y = ev.clientY || box.top + box.height / 2;
    const made: Heart[] = Array.from({ length: COUNT }, (_, i) => {
      const angle = (-90 + (Math.random() - 0.5) * 150) * (Math.PI / 180);
      const dist = 90 + Math.random() * 170;
      return {
        id: next.current++,
        x, y,
        e: EMOJI[i % EMOJI.length],
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist - 60,
        r: (Math.random() - 0.5) * 70,
        s: 0.8 + Math.random() * 0.9,
        d: Math.random() * 0.15,
      };
    });
    setHearts((h) => [...h, ...made]);
    const ids = new Set(made.map((h) => h.id));
    setTimeout(() => setHearts((h) => h.filter((x) => !ids.has(x.id))), 2000);
  }

  return (
    <>
      <button
        type="button"
        className="foot-sign reveal"
        onClick={burst}
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {hearts.length ? (
        <div className="love-burst" aria-hidden="true">
          {hearts.map((h) => (
            <span
              key={h.id}
              style={{
                left: h.x, top: h.y,
                ["--dx" as string]: `${h.dx}px`,
                ["--dy" as string]: `${h.dy}px`,
                ["--r" as string]: `${h.r}deg`,
                ["--s" as string]: h.s,
                animationDelay: `${h.d}s`,
              }}
            >
              {h.e}
            </span>
          ))}
        </div>
      ) : null}
    </>
  );
}
