"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SETS = {
  desktop: { dir: "/frames", count: 100 },
  mobile: { dir: "/frames-mobile", count: 60 },
};
const frameSrc = (dir: string, i: number) =>
  `${dir}/frame-${String(i + 1).padStart(3, "0")}.webp`;
const FIRST_FRAME = frameSrc(SETS.desktop.dir, 0);

export default function HeroScene() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useGSAP(
    () => {
      const canvas = canvasRef.current;
      const section = sectionRef.current;
      if (!canvas || !section) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;

      const reduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      // chosen once on mount, no switching on resize/rotation
      const set = window.matchMedia("(max-width: 767px)").matches
        ? SETS.mobile
        : SETS.desktop;
      const FRAME_COUNT = set.count;

      const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(
        null,
      );
      let current = 0;
      let cancelled = false;

      // object-fit: cover, sized in device pixels
      const draw = () => {
        const img = frames[current];
        if (!img) return;
        const cw = canvas.width;
        const ch = canvas.height;
        const scale = Math.max(cw / img.naturalWidth, ch / img.naturalHeight);
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      };

      const resize = () => {
        const dpr = window.devicePixelRatio || 1;
        canvas.width = Math.round(canvas.clientWidth * dpr);
        canvas.height = Math.round(canvas.clientHeight * dpr);
        draw();
      };

      const setFrame = (i: number) => {
        if (i === current && frames[i]) return;
        current = i;
        draw();
      };

      resize();
      window.addEventListener("resize", resize);

      // The first frame is already in the HTML as an <img>; reuse it for the canvas.
      const first = new Image();
      first.src = frameSrc(set.dir, 0);
      first.onload = () => {
        frames[0] = first;
        if (current === 0) draw();
      };

      if (!reduced) {
        let loaded = 0;
        for (let i = 1; i < FRAME_COUNT; i++) {
          const img = new Image();
          img.onload = () => {
            if (cancelled) return;
            frames[i] = img;
            if (i === current) draw();
            if (++loaded === FRAME_COUNT - 1) ScrollTrigger.refresh();
          };
          img.src = frameSrc(set.dir, i);
        }

        const state = { frame: 0 };
        gsap.to(state, {
          frame: FRAME_COUNT - 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom bottom",
            scrub: true,
          },
          onUpdate: () => {
            // fall back to the nearest loaded earlier frame while the rest is downloading
            let i = Math.round(state.frame);
            while (i > 0 && !frames[i]) i--;
            setFrame(i);
          },
        });
      }

      return () => {
        cancelled = true;
        window.removeEventListener("resize", resize);
      };
    },
    { scope: sectionRef },
  );

  const scrollToApartments = () =>
    document.getElementById("apartments")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      ref={sectionRef}
      className="relative h-screen motion-safe:h-[400vh]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-black">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={FIRST_FRAME}
          alt=""
          fetchPriority="high"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-black/30" />
        <div className="absolute inset-0 flex flex-col items-center justify-end gap-5 px-6 pb-[12vh] text-center text-white">
          <h1 className="text-5xl font-semibold tracking-tight drop-shadow-lg sm:text-7xl">
            Сомон Резиденс
          </h1>
          <p className="text-lg text-white/90 drop-shadow-md sm:text-2xl">
            Квартиры с видом на горы
          </p>
          <button
            type="button"
            onClick={scrollToApartments}
            className="mt-2 rounded-full bg-white px-8 py-3 text-base font-medium text-neutral-900 transition hover:bg-white/85"
          >
            Выбрать квартиру
          </button>
        </div>
      </div>
    </section>
  );
}
