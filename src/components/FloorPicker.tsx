"use client";

import { useState } from "react";
import ApartmentModal from "./ApartmentModal";
import {
  type Apartment,
  FLOORS,
  apartmentsOnFloor,
  formatPrice,
} from "@/lib/apartments";

// Floor polygons in facade.webp pixels (1280x720). Tweak y ranges here.
const X_LEFT = 263;
const X_RIGHT = 1013;
const FLOOR_BOUNDS: { floor: number; top: number; bottom: number }[] = [
  { floor: 1, top: 532, bottom: 598 },
  { floor: 2, top: 484, bottom: 532 },
  { floor: 3, top: 437, bottom: 484 },
  { floor: 4, top: 390, bottom: 437 },
  { floor: 5, top: 343, bottom: 390 },
  { floor: 6, top: 296, bottom: 343 },
  { floor: 7, top: 248, bottom: 296 },
  { floor: 8, top: 200, bottom: 248 },
  { floor: 9, top: 152, bottom: 200 },
  { floor: 10, top: 100, bottom: 152 },
];
const FLOOR_POLYGONS = FLOOR_BOUNDS.map(({ floor, top, bottom }) => ({
  floor,
  top,
  points: `${X_LEFT},${top} ${X_RIGHT},${top} ${X_RIGHT},${bottom} ${X_LEFT},${bottom}`,
}));

export default function FloorPicker() {
  const [floor, setFloor] = useState<number | null>(null);
  const [hover, setHover] = useState<number | null>(null);
  const [open, setOpen] = useState<Apartment | null>(null);

  const list = floor ? apartmentsOnFloor(floor) : [];
  const active = hover ?? floor;

  return (
    <section id="apartments" className="bg-white px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <p className="text-sm font-medium uppercase tracking-widest text-amber-700">
          Выбор квартиры
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Выберите этаж
        </h2>

        <div className="mt-10 grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          <div>
            <div className="relative aspect-[1280/720] w-full overflow-hidden rounded-2xl bg-stone-200">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/facade.webp"
                alt="Фасад жилого комплекса"
                className="block h-full w-full"
              />
              <svg
                viewBox="0 0 1280 720"
                preserveAspectRatio="none"
                className="absolute inset-0 h-full w-full"
              >
                {FLOOR_POLYGONS.map(({ floor: n, top, points }) => {
                  const on = active === n;
                  return (
                    <g key={n}>
                      <polygon
                        points={points}
                        tabIndex={0}
                        role="button"
                        aria-label={`Этаж ${n}`}
                        aria-pressed={floor === n}
                        onClick={() => setFloor(n)}
                        onMouseEnter={() => setHover(n)}
                        onMouseLeave={() => setHover(null)}
                        onFocus={() => setHover(n)}
                        onBlur={() => setHover(null)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            setFloor(n);
                          }
                        }}
                        className="cursor-pointer outline-none transition-colors"
                        fill={on ? "rgba(245,158,11,0.35)" : "transparent"}
                        stroke={on ? "#fff" : "transparent"}
                        strokeWidth={on ? 3 : 0}
                      />
                      {on && (
                        <text
                          x={X_RIGHT + 18}
                          y={top + 30}
                          fontSize={26}
                          fontWeight={600}
                          fill="#fff"
                          stroke="rgba(0,0,0,0.55)"
                          strokeWidth={5}
                          paintOrder="stroke"
                          pointerEvents="none"
                        >
                          {`Этаж ${n}`}
                        </text>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>

            <ul className="mt-4 grid grid-cols-5 gap-2 md:hidden">
              {Array.from({ length: FLOORS }, (_, i) => FLOORS - i).map((n) => (
                <li key={n}>
                  <button
                    type="button"
                    onClick={() => setFloor(n)}
                    aria-pressed={floor === n}
                    className={`min-h-11 w-full rounded-lg border text-base font-medium transition ${
                      floor === n
                        ? "border-neutral-900 bg-neutral-900 text-white"
                        : "border-stone-300 bg-white text-neutral-800 hover:bg-stone-100"
                    }`}
                  >
                    {n}
                  </button>
                </li>
              ))}
            </ul>
            <p className="mt-2 text-sm text-neutral-500 md:hidden">Номер этажа</p>
          </div>

          <div aria-live="polite">
            {floor === null ? (
              <p className="flex min-h-40 items-center justify-center rounded-2xl border border-dashed border-stone-300 p-8 text-center text-neutral-500">
                Выберите этаж на фасаде
              </p>
            ) : (
              <>
                <h3 className="mb-4 text-xl font-semibold text-neutral-900">
                  Этаж {floor}
                </h3>
                <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {list.map((a) => {
                    const sold = a.status === "продана";
                    return (
                      <li
                        key={a.id}
                        className={`flex flex-col rounded-xl border p-4 ${
                          sold
                            ? "border-stone-200 bg-stone-100 text-neutral-400"
                            : "border-stone-200 bg-white text-neutral-900"
                        }`}
                      >
                        <p className="text-sm">{a.rooms}-комнатная</p>
                        <p className="mt-1 text-lg font-semibold">{a.area} м²</p>
                        <p className="mt-1">{formatPrice(a.price)}</p>
                        <p className="mt-1 text-sm">{a.status}</p>
                        {!sold && (
                          <button
                            type="button"
                            onClick={() => setOpen(a)}
                            className="mt-4 min-h-11 rounded-full bg-neutral-900 px-5 text-sm font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
                          >
                            Смотреть квартиру
                          </button>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </>
            )}
          </div>
        </div>
      </div>

      {open && <ApartmentModal apartment={open} onClose={() => setOpen(null)} />}
    </section>
  );
}
