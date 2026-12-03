"use client";

import { useEffect, useRef, useState } from "react";

export default function BeforeAfter() {
  const [pos, setPos] = useState(50);
  const raf = useRef(0);
  const posRef = useRef(50);

  const set = (v: number) => {
    posRef.current = v;
    setPos(v);
  };

  const stop = () => cancelAnimationFrame(raf.current);

  const animateTo = (target: number) => {
    stop();
    const from = posRef.current;
    const start = performance.now();
    const duration = 500;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      set(from + (target - from) * eased);
      if (t < 1) raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
  };

  useEffect(() => stop, []);

  const btn = (active: boolean) =>
    `min-h-11 flex-1 rounded-full px-4 text-sm font-medium transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600 ${
      active
        ? "bg-neutral-900 text-white"
        : "text-neutral-700 hover:bg-stone-200"
    }`;

  return (
    <div>
      <div className="mb-3 flex gap-1 rounded-full bg-stone-100 p-1">
        <button type="button" onClick={() => animateTo(0)} className={btn(pos === 0)}>
          Без ремонта
        </button>
        <button type="button" onClick={() => animateTo(100)} className={btn(pos === 100)}>
          С ремонтом
        </button>
      </div>
      <div className="relative aspect-[3/2] w-full select-none overflow-hidden rounded-xl bg-stone-200">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/room-before.webp"
          alt="Комната без ремонта"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
        />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/room-after.webp"
          alt="Комната после ремонта"
          draggable={false}
          className="absolute inset-0 h-full w-full object-cover"
          style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
        />
        <div
          className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white shadow"
          style={{ left: `${pos}%` }}
        >
          <span className="absolute left-1/2 top-1/2 flex size-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-neutral-700 shadow-lg">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
              <path d="M7 5l-5 5 5 5M13 5l5 5-5 5" />
            </svg>
          </span>
        </div>
        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={pos}
          onPointerDown={stop}
          onChange={(e) => {
            stop();
            set(Number(e.target.value));
          }}
          aria-label="Сравнение до и после ремонта"
          className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0 [touch-action:pan-y]"
        />
      </div>
      <p className="mt-2 text-xs text-neutral-500">
        Фото комнаты демонстрационное, одно для всех квартир
      </p>
    </div>
  );
}
