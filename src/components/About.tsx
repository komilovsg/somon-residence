const ADVANTAGES = [
  "Вид на горы из каждой квартиры",
  "Закрытый двор без машин",
  "Подземный паркинг",
  "Школа в шаговой доступности",
];

export default function About() {
  return (
    <section id="about" className="bg-stone-50 px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium uppercase tracking-widest text-amber-700">
          О комплексе
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl">
          Спокойный дом в десять этажей
        </h2>
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-stone-200 bg-stone-200 sm:grid-cols-2">
          {ADVANTAGES.map((text, i) => (
            <li
              key={text}
              className="flex items-baseline gap-4 bg-white px-6 py-6 text-lg text-neutral-800"
            >
              <span className="text-sm tabular-nums text-amber-700">
                {String(i + 1).padStart(2, "0")}
              </span>
              {text}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
