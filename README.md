# Сомон Резиденс

Демо-лендинг жилого комплекса: облёт дома по скроллу, выбор этажа на фасаде, карточка квартиры со сравнением «до/после ремонта».

Стек: Next.js (App Router), TypeScript, Tailwind CSS, GSAP ScrollTrigger.

## Запуск

```bash
npm install
npm run dev
```

## Кадры облёта

Кадры для скролла нарезаются из `public/hero.mp4` (нужен ffmpeg):

```bash
bash scripts/frames.sh
```

- `public/frames/` — 100 кадров шириной 1280px для компьютера
- `public/frames-mobile/` — 60 кадров шириной 800px для телефона

## Данные

Квартиры лежат в `data/apartments.json`, координаты этажей на фасаде — в массиве в начале `src/components/FloorPicker.tsx`. Ссылка на Telegram — в `src/lib/config.ts`.
