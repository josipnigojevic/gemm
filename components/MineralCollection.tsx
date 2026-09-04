"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { useDeferredValue, useMemo, useState } from "react";
import { mineralGroups, type MineralGroup } from "@/content/minerals";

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

export function MineralCollection({ minerals }: { minerals: MineralCardData[] }) {
  const [query, setQuery] = useState("");
  const [activeGroup, setActiveGroup] = useState<(typeof mineralGroups)[number]>("Sve");
  const deferredQuery = useDeferredValue(query);

  const visibleMinerals = useMemo(() => {
    const normalizedQuery = deferredQuery.trim().toLocaleLowerCase("hr");
    return minerals.filter((mineral) => {
      const matchesGroup = activeGroup === "Sve" || mineral.group === activeGroup;
      const searchable = `${mineral.name} ${mineral.classification} ${mineral.formula}`.toLocaleLowerCase("hr");
      return matchesGroup && searchable.includes(normalizedQuery);
    });
  }, [activeGroup, deferredQuery, minerals]);

  const resultLabel = visibleMinerals.length === minerals.length
    ? `${minerals.length} primjerka u zbirci`
    : visibleMinerals.length === 1
      ? "1 pronađen primjerak"
      : visibleMinerals.length >= 2 && visibleMinerals.length <= 4
        ? `${visibleMinerals.length} pronađena primjerka`
        : `${visibleMinerals.length} pronađenih primjeraka`;

  return (
    <>
      <div className="catalogue-tools">
        <div className="filter-row" role="group" aria-label="Filtriraj zbirku">
          {mineralGroups.map((group) => (
            <button
              className={activeGroup === group ? "filter-button active" : "filter-button"}
              key={group}
              onClick={() => setActiveGroup(group)}
              type="button"
              aria-pressed={activeGroup === group}
            >
              {group}
            </button>
          ))}
        </div>
        <label className="search-box">
          <Search size={18} aria-hidden="true" />
          <span className="sr-only">Pretraži zbirku</span>
          <input
            type="search"
            placeholder="Pretraži po nazivu…"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
          {query ? (
            <button className="clear-search" type="button" onClick={() => setQuery("")} aria-label="Očisti pretragu">
              <X size={17} aria-hidden="true" />
            </button>
          ) : null}
        </label>
      </div>

      <p className="result-count" aria-live="polite">
        {resultLabel}
      </p>

      {visibleMinerals.length ? (
        <div className="mineral-grid">
          {visibleMinerals.map((mineral) => (
            <Link
              className="mineral-card"
              href={`/minerali/${mineral.slug}`}
              key={mineral.slug}
              style={{ "--mineral-accent": mineral.accent } as React.CSSProperties}
            >
              <figure className="card-image">
                <Image
                  src={`/images/minerals/${mineral.slug}.jpg`}
                  alt={mineral.imageAlt}
                  fill
                  sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 33vw"
                />
                <span className="card-index">{String(mineral.index).padStart(2, "0")}</span>
                <span className="card-group">{mineral.group}</span>
              </figure>
              <div className="card-copy">
                <div>
                  <h3>{mineral.name}</h3>
                  <p className="card-classification">{mineral.classification} · {mineral.formula}</p>
                  <p className="card-description">{mineral.shortDescription}</p>
                </div>
                <ArrowUpRight size={22} strokeWidth={1.5} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <p>Nijedan primjerak ne odgovara pretrazi.</p>
          <button type="button" onClick={() => { setQuery(""); setActiveGroup("Sve"); }}>Prikaži cijelu zbirku</button>
        </div>
      )}
    </>
  );
}
