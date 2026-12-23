"use client";

import Image from "next/image";
import Link from "next/link";
import { Search, X } from "lucide-react";
import { useState } from "react";
import { mineralGroups, type MineralGroup } from "@/lib/mineral-groups";
import { mineralImagePath } from "@/lib/mineral-images";
import { normalizeForSearch } from "@/lib/search";

export type MineralCardData = {
  index: number;
  name: string;
  slug: string;
  group: MineralGroup;
  classification: string;
  formula: string;
  shortDescription: string;
  imageAlt: string;
  accent: string;
};

function resultLabel(count: number, total: number) {
  if (count === total) return `${total} primjerka`;
  if (count === 1) return "1 pronađen primjerak";
  // 2, 3, 4, 22, 23 i 24, ali ne 12, 13 i 14
  if (count % 10 >= 2 && count % 10 <= 4 && (count < 10 || count > 20)) return `${count} pronađena primjerka`;
  if (count % 10 === 1 && count !== 11) return `${count} pronađeni primjerak`;
  return `${count} pronađenih primjeraka`;
}

export function MineralCollection({ minerals }: { minerals: MineralCardData[] }) {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<(typeof mineralGroups)[number]>("Sve");

  const normalizedQuery = normalizeForSearch(query);
  const visibleMinerals = minerals.filter(
    ({ name, group, classification, formula }) =>
      (activeGroup === "Sve" || group === activeGroup) &&
      normalizeForSearch(`${name} ${classification} ${formula}`).includes(normalizedQuery),
  );

  return (
    <>
      <div className="flex flex-col gap-4 md:flex-row-reverse md:items-end md:justify-between md:gap-10">
        <div className="flex min-h-12 items-center gap-3 border-b border-ink focus-within:outline-2 focus-within:outline-offset-4 focus-within:outline-focus md:w-80">
          <Search size={20} aria-hidden="true" className="shrink-0 text-muted" />
          <label className="sr-only" htmlFor="pretraga">Pretraži zbirku</label>
          <input
            id="pretraga"
            type="search"
            autoComplete="off"
            className="min-h-12 w-full min-w-0 bg-transparent text-lg outline-none placeholder:text-muted [&::-webkit-search-cancel-button]:appearance-none"
            placeholder="Naziv, vrsta ili formula"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button className="grid size-12 shrink-0 cursor-pointer place-items-center" type="button" onClick={() => setQuery("")} aria-label="Očisti pretragu">
              <X size={20} aria-hidden="true" />
            </button>
          ) : null}
        </div>
        <div className="flex flex-wrap gap-x-6" role="group" aria-label="Filtriraj zbirku">
          {mineralGroups.map((group) => (
            <button
              className="min-h-12 cursor-pointer border-b-2 border-transparent text-base text-muted hover:text-ink aria-pressed:border-ink aria-pressed:font-semibold aria-pressed:text-ink"
              key={group}
              onClick={() => setActiveGroup(group)}
              type="button"
              aria-pressed={activeGroup === group}
            >
              {group}
            </button>
          ))}
        </div>
      </div>

      <p className="mt-5 mb-6 text-base text-muted" role="status">
        {resultLabel(visibleMinerals.length, minerals.length)}
      </p>

      {visibleMinerals.length ? (
        <ul className="grid grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-3 md:gap-x-6 md:gap-y-12 xl:grid-cols-4">
          {visibleMinerals.map((mineral) => (
            <li key={mineral.slug}>
              <Link className="group block" href={`/minerali/${mineral.slug}`}>
                <div className="photo aspect-square" style={{ "--accent": mineral.accent } as React.CSSProperties}>
                  <Image
                    src={mineralImagePath(mineral.slug)}
                    alt={mineral.imageAlt}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    sizes="(min-width: 1280px) 290px, (min-width: 768px) 32vw, 48vw"
                  />
                </div>
                <h3 className="mt-3 font-serif text-xl leading-tight font-semibold text-balance underline decoration-transparent underline-offset-4 transition-colors group-hover:decoration-ink/50 md:text-2xl">
                  {mineral.name}
                </h3>
                <p className="mt-1 text-[0.9375rem] leading-snug text-muted">
                  <span className="tabular-nums">{mineral.index}.</span> {mineral.classification}
                </p>
                <p className="mt-2 text-base leading-snug max-md:hidden">{mineral.shortDescription}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <div className="border-t border-line py-16">
          <p className="font-serif text-2xl">Nijedan primjerak ne odgovara pretrazi.</p>
          <button className="mt-4 min-h-12 cursor-pointer underline underline-offset-4" type="button" onClick={() => { setQuery(""); setActiveGroup("Sve"); }}>
            Prikaži cijelu zbirku
          </button>
        </div>
      )}
    </>
  );
}
