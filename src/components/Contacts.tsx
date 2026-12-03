import { TELEGRAM_URL } from "@/lib/config";

export default function Contacts() {
  return (
    <section id="contacts" className="bg-neutral-900 px-6 py-20 text-white sm:py-28">
      <div className="mx-auto max-w-5xl">
        <p className="text-sm font-medium uppercase tracking-widest text-amber-400">
          Контакты
        </p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
          Приезжайте посмотреть
        </h2>
        <dl className="mt-10 grid gap-8 text-lg sm:grid-cols-2">
          <div>
            <dt className="text-sm text-neutral-400">Адрес</dt>
            <dd className="mt-1">Душанбе, ул. Примерная, 1 (демо)</dd>
          </div>
          <div>
            <dt className="text-sm text-neutral-400">Телефон</dt>
            <dd className="mt-1">+992 00 000 00 00 (демо)</dd>
          </div>
        </dl>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-10 inline-flex min-h-12 items-center rounded-full bg-amber-500 px-8 font-medium text-neutral-900 transition hover:bg-amber-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Написать в Telegram
        </a>
      </div>
    </section>
  );
}
