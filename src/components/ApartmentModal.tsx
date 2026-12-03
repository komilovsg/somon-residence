"use client";

import { useEffect, useRef } from "react";
import BeforeAfter from "./BeforeAfter";
import { TELEGRAM_URL } from "@/lib/config";
import { type Apartment, formatPrice, withRenovation } from "@/lib/apartments";

export default function ApartmentModal({
  apartment,
  onClose,
}: {
  apartment: Apartment;
  onClose: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<Element | null>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    trigger.current = document.activeElement;
    dialog.showModal();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const opener = trigger.current;
    return () => {
      document.body.style.overflow = prev;
      if (opener instanceof HTMLElement) opener.focus();
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="apt-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
      className="m-auto max-h-[92vh] w-[min(40rem,calc(100vw-1.5rem))] overflow-y-auto rounded-2xl bg-white p-0 text-neutral-900 shadow-2xl backdrop:bg-black/60"
    >
      <div className="p-5 sm:p-7">
        <div className="mb-4 flex items-start justify-between gap-4">
          <h3 id="apt-title" className="text-2xl font-semibold tracking-tight">
            Квартира {apartment.id}
          </h3>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            aria-label="Закрыть"
            className="flex size-11 shrink-0 items-center justify-center rounded-full text-xl text-neutral-600 transition hover:bg-stone-100 focus-visible:outline-2 focus-visible:outline-amber-600"
          >
            <span aria-hidden="true">✕</span>
          </button>
        </div>
        <BeforeAfter />
        <dl className="mt-6 grid grid-cols-3 gap-4 text-sm">
          <div>
            <dt className="text-neutral-500">Этаж</dt>
            <dd className="mt-0.5 text-lg font-medium">{apartment.floor}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Комнат</dt>
            <dd className="mt-0.5 text-lg font-medium">{apartment.rooms}</dd>
          </div>
          <div>
            <dt className="text-neutral-500">Площадь</dt>
            <dd className="mt-0.5 text-lg font-medium">{apartment.area} м²</dd>
          </div>
        </dl>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-stone-100 p-4">
            <p className="text-sm text-neutral-500">Без ремонта</p>
            <p className="mt-1 text-lg font-semibold">{formatPrice(apartment.price)}</p>
          </div>
          <div className="rounded-xl bg-amber-50 p-4 ring-1 ring-amber-200">
            <p className="text-sm text-neutral-600">С ремонтом</p>
            <p className="mt-1 text-lg font-semibold">
              {formatPrice(withRenovation(apartment.price))}
            </p>
          </div>
        </div>
        <a
          href={TELEGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 flex min-h-12 items-center justify-center rounded-full bg-neutral-900 px-8 font-medium text-white transition hover:bg-neutral-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-600"
        >
          Оставить заявку
        </a>
      </div>
    </dialog>
  );
}
