import Image from "next/image";
import { Deal } from "@/lib/types";

type DealCardProps = {
  deal: Deal;
};

export function DealCard({ deal }: DealCardProps) {
  return (
    <article className="deal-card group cursor-pointer overflow-hidden rounded-[2rem] border border-white/80 bg-card shadow-[0_22px_70px_-36px_rgba(15,23,42,0.32)] transition duration-300 hover:scale-[1.02] hover:border-accent/35 hover:shadow-[0_30px_90px_-38px_rgba(15,118,110,0.45)]">
      <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
        <Image
          src={deal.image}
          alt={deal.productName}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1440px) 33vw, 25vw"
          className="object-cover transition duration-500 group-hover:scale-105"
        />
        <div className="absolute left-4 top-4 inline-flex rounded-full bg-white/92 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-slate-700 shadow-sm">
          {deal.store}
        </div>
        <div className="absolute right-4 top-4 rounded-full bg-rose-500 px-4 py-1.5 text-sm font-extrabold text-white shadow-lg shadow-rose-500/30 ring-4 ring-white/35">
          {deal.discountLabel}
        </div>
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-slate-950/15 to-transparent" />
      </div>

      <div className="space-y-6 p-6 sm:p-7">
        <div className="space-y-4">
          <div className="flex items-start justify-between gap-3">
            <h2 className="max-w-[15rem] text-xl font-semibold leading-snug text-foreground sm:text-2xl">
              {deal.productName}
            </h2>
            <span className="rounded-full bg-accentSoft px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-accent">
              {deal.category}
            </span>
          </div>

          <div className="flex items-end gap-3">
            <p className="text-4xl font-black tracking-tight text-slate-950 sm:text-[2.6rem]">
              {deal.price}
            </p>
            <p className="pb-1 text-sm font-medium text-slate-400 line-through sm:text-base">
              {deal.originalPrice}
            </p>
          </div>
        </div>

        <div className="grid gap-3 text-sm text-slate-600">
          <div className="flex items-center justify-between rounded-2xl bg-slate-50 px-4 py-3.5">
            <span>Voimassa asti</span>
            <span className="font-medium text-slate-900">{deal.validUntil}</span>
          </div>
          <div className="flex items-center justify-between rounded-2xl bg-rose-50 px-4 py-3.5">
            <span>{"S\u00E4\u00E4st\u00F6"}</span>
            <span className="font-bold text-rose-600">{deal.discountLabel}</span>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-slate-100 pt-2">
          <span className="text-sm font-medium text-slate-500">
            Tarkastele tarjousta
          </span>
          <span className="text-lg text-accent transition group-hover:translate-x-1">
            {"\u2192"}
          </span>
        </div>
      </div>
    </article>
  );
}