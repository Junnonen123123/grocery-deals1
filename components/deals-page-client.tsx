"use client";

import { useRef, useState } from "react";
import { DealCard } from "@/components/deal-card";
import { FilterBar } from "@/components/filter-bar";
import { Deal, Store } from "@/lib/types";

type DealsPageClientProps = {
  deals: Deal[];
};

type BrandCard = {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  storeValue: "all" | Store;
  activeLabel: string;
  accentClass: string;
  glowClass: string;
};

const brandCards: BrandCard[] = [
  {
    id: "lidl",
    title: "Lidl",
    subtitle: "Edulliset arjen tarjoukset",
    badge: "L",
    storeValue: "Lidl",
    activeLabel: "Lidl",
    accentClass: "from-yellow-300 via-blue-500 to-blue-700",
    glowClass: "ring-blue-200",
  },
  {
    id: "k",
    title: "K",
    subtitle: "K-kauppojen poiminnat",
    badge: "K",
    storeValue: "K-Citymarket",
    activeLabel: "K-kaupat",
    accentClass: "from-orange-300 via-orange-500 to-red-600",
    glowClass: "ring-orange-200",
  },
  {
    id: "prisma",
    title: "Prisma",
    subtitle: "Prisman suosituimmat tarjoukset",
    badge: "P",
    storeValue: "Prisma",
    activeLabel: "Prisma",
    accentClass: "from-emerald-300 via-emerald-500 to-teal-700",
    glowClass: "ring-emerald-200",
  },
];

function getStoreStatusLabel(selectedStore: string) {
  if (selectedStore === "Lidl") {
    return "Lidl";
  }

  if (selectedStore === "Prisma") {
    return "Prisma";
  }

  if (selectedStore === "K-Citymarket") {
    return "K-kaupat";
  }

  return "kaikki tarjoukset";
}

export function DealsPageClient({ deals }: DealsPageClientProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStore, setSelectedStore] = useState("all");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const offersRef = useRef<HTMLDivElement | null>(null);

  const stores = Array.from(new Set(deals.map((deal) => deal.store)));
  const categories = Array.from(new Set(deals.map((deal) => deal.category)));

  const filteredDeals = deals.filter((deal) => {
    const matchesSearch = deal.productName
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesStore = selectedStore === "all" || deal.store === selectedStore;
    const matchesCategory =
      selectedCategory === "all" || deal.category === selectedCategory;

    return matchesSearch && matchesStore && matchesCategory;
  });

  const activeStoreLabel = getStoreStatusLabel(selectedStore);

  const scrollToOffers = () => {
    offersRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleStoreSelect = (store: "all" | Store) => {
    setSelectedStore(store);
    requestAnimationFrame(() => {
      window.setTimeout(scrollToOffers, 80);
    });
  };

  return (
    <main className="min-h-screen bg-glow">
      <section className="mx-auto flex w-full max-w-[1600px] flex-col gap-8 px-5 py-8 sm:px-8 lg:px-10 lg:gap-10 lg:py-12 xl:px-12">
        <div className="relative overflow-hidden rounded-[2.25rem] border border-white/70 bg-slate-950 px-6 py-8 text-white shadow-soft sm:px-8 sm:py-10 lg:px-10 lg:py-12 xl:px-12">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(45,212,191,0.26),transparent_28%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.22),transparent_24%)]" />
          <div className="relative grid gap-8 lg:grid-cols-[1.3fr_0.9fr] lg:items-end">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-teal-300">
                {"Tarjoukset yhdess\u00E4 n\u00E4kym\u00E4ss\u00E4"}
              </p>
              <h1 className="text-3xl font-semibold leading-tight sm:text-4xl lg:text-5xl">
                {"Kaikki ruokatarjoukset maanlaajuisesti"}
              </h1>
              <p className="mt-4 max-w-2xl text-sm text-slate-300 sm:text-base">
                {"Vertaa Lidlin, K-kauppojen ja Prisman ajankohtaisia tarjouksia yhdell\u00E4 sivulla."}
              </p>
            </div>

            <div className="grid gap-3 rounded-[1.6rem] border border-white/10 bg-white/10 p-5 backdrop-blur">
              <p className="text-sm font-medium text-slate-300">
                {"N\u00E4ytet\u00E4\u00E4n juuri nyt"}
              </p>
              <p className="text-4xl font-bold text-white">{filteredDeals.length}</p>
              <p className="text-sm text-slate-300">
                tarjousta suodattimien perusteella {deals.length} tarjouksen
                kokonaisvalikoimasta.
              </p>
            </div>
          </div>
        </div>

        <section className="grid gap-4 md:grid-cols-3">
          {brandCards.map((brand) => {
            const isActive = selectedStore === brand.storeValue;

            return (
              <button
                key={brand.id}
                type="button"
                onClick={() => handleStoreSelect(brand.storeValue)}
                className={[
                  "group rounded-[1.9rem] border bg-white p-5 text-left shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_-34px_rgba(15,23,42,0.35)]",
                  isActive
                    ? `border-slate-900 ring-2 ${brand.glowClass}`
                    : "border-white/80 hover:border-slate-200",
                ].join(" ")}
              >
                <div className="flex items-start justify-between gap-4">
                  <div
                    className={[
                      "flex h-14 w-14 items-center justify-center rounded-[1.2rem] bg-gradient-to-br text-2xl font-black text-white shadow-lg",
                      brand.accentClass,
                    ].join(" ")}
                  >
                    {brand.badge}
                  </div>
                  {isActive ? (
                    <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-semibold uppercase tracking-[0.16em] text-white">
                      Aktiivinen
                    </span>
                  ) : null}
                </div>
                <h2 className="mt-5 text-2xl font-semibold text-slate-950">
                  {brand.title}
                </h2>
                <p className="mt-2 text-sm text-slate-600">{brand.subtitle}</p>
              </button>
            );
          })}
        </section>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-medium text-slate-600">
            {"N\u00E4ytet\u00E4\u00E4n: "}
            <span className="font-semibold text-slate-950">{activeStoreLabel}</span>
          </p>
          <button
            type="button"
            onClick={() => handleStoreSelect("all")}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:border-slate-300 hover:bg-slate-50"
          >
            {"N\u00E4yt\u00E4 kaikki tarjoukset"}
          </button>
        </div>

        <FilterBar
          searchTerm={searchTerm}
          selectedStore={selectedStore}
          selectedCategory={selectedCategory}
          stores={stores}
          categories={categories}
          onSearchChange={setSearchTerm}
          onStoreChange={setSelectedStore}
          onCategoryChange={setSelectedCategory}
        />

        <div ref={offersRef} className="scroll-mt-32" />

        <div className="grid gap-4 rounded-[1.9rem] border border-white/80 bg-white/90 p-5 shadow-soft sm:grid-cols-3 sm:p-6 lg:p-7">
          <div className="rounded-[1.4rem] bg-slate-50 p-4 sm:p-5">
            <p className="text-sm text-slate-500">Mukana kauppoja</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">{stores.length}</p>
          </div>
          <div className="rounded-[1.4rem] bg-slate-50 p-4 sm:p-5">
            <p className="text-sm text-slate-500">Tarjouskategorioita</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">
              {categories.length}
            </p>
          </div>
          <div className="rounded-[1.4rem] bg-slate-50 p-4 sm:p-5">
            <p className="text-sm text-slate-500">Hakutulos</p>
            <p className="mt-2 text-2xl font-semibold text-slate-950">
              {filteredDeals.length} tuotetta
            </p>
          </div>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm font-medium text-slate-500">{"L\u00F6ydetyt tarjoukset"}</p>
            <p className="text-2xl font-semibold text-slate-900">
              {filteredDeals.length} {"tarjousta n\u00E4kyviss\u00E4"}
            </p>
          </div>
          <div className="rounded-full border border-border bg-white px-4 py-2 text-sm text-slate-600 shadow-sm">
            {"P\u00E4ivitetty demoaineistolla"}
          </div>
        </div>

        {filteredDeals.length > 0 ? (
          <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            {filteredDeals.map((deal) => (
              <DealCard key={deal.id} deal={deal} />
            ))}
          </section>
        ) : (
          <section className="rounded-[1.9rem] border border-dashed border-border bg-white p-10 text-center shadow-soft">
            <h2 className="text-xl font-semibold text-slate-900">Ei tuloksia</h2>
            <p className="mt-2 text-slate-600">
              Kokeile toista hakusanaa tai poista suodattimia.
            </p>
          </section>
        )}
      </section>
    </main>
  );
}