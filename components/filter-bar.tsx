"use client";

import { Category, Store } from "@/lib/types";

type FilterBarProps = {
  searchTerm: string;
  selectedStore: string;
  selectedCategory: string;
  stores: Store[];
  categories: Category[];
  onSearchChange: (value: string) => void;
  onStoreChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
};

export function FilterBar({
  searchTerm,
  selectedStore,
  selectedCategory,
  stores,
  categories,
  onSearchChange,
  onStoreChange,
  onCategoryChange,
}: FilterBarProps) {
  return (
    <section className="sticky top-0 z-40 w-full rounded-[1.6rem] border border-white/80 bg-white/95 px-4 py-4 shadow-sm backdrop-blur">
      <div className="grid gap-3 lg:grid-cols-[1.7fr_1fr_1fr]">
        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Hae tuotteita
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Esim. kahvi tai lohi"
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition duration-200 focus:border-accent focus:bg-white focus:ring-4 focus:ring-teal-100"
          />
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Kauppa
          <select
            value={selectedStore}
            onChange={(event) => onStoreChange(event.target.value)}
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition duration-200 focus:border-accent focus:bg-white focus:ring-4 focus:ring-teal-100"
          >
            <option value="all">Kaikki kaupat</option>
            {stores.map((store) => (
              <option key={store} value={store}>
                {store}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2 text-sm font-medium text-slate-700">
          Kategoria
          <select
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="h-12 rounded-2xl border border-slate-200 bg-slate-50 px-4 text-base outline-none transition duration-200 focus:border-accent focus:bg-white focus:ring-4 focus:ring-teal-100"
          >
            <option value="all">Kaikki kategoriat</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </label>
      </div>
    </section>
  );
}