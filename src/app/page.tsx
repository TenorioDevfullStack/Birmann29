"use client";

import { useEffect, useMemo, useState } from "react";
import BuildingScene from "@/components/BuildingScene";
import SidePanel from "@/components/SidePanel";
import { building, buildingInfo, floors, sectors } from "@/data/building";
import { useAppStore } from "@/store/useAppStore";
import type { HotspotPosition } from "@/types/building";

const normalizeText = (value: string) =>
  value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

export default function Home() {
  const selectedSectorId = useAppStore((state) => state.selectedSectorId);
  const searchQuery = useAppStore((state) => state.searchQuery);
  const cutMode = useAppStore((state) => state.cutMode);
  const panelOpen = useAppStore((state) => state.panelOpen);
  const setPanelOpen = useAppStore((state) => state.setPanelOpen);
  const selectSector = useAppStore((state) => state.selectSector);

  const selectedSector = useMemo(
    () => sectors.find((sector) => sector.id === selectedSectorId) ?? null,
    [selectedSectorId]
  );

  const normalizedQuery = useMemo(
    () => normalizeText(searchQuery.trim()),
    [searchQuery]
  );

  const searchResults = useMemo(() => {
    if (!normalizedQuery) {
      return [];
    }
    return sectors.filter((sector) => {
      const haystack = [
        sector.name,
        sector.label,
        ...sector.assets
      ].map(normalizeText);
      return haystack.some((entry) => entry.includes(normalizedQuery));
    });
  }, [normalizedQuery]);

  useEffect(() => {
    if (!normalizedQuery || searchResults.length === 0) {
      return;
    }
    selectSector(searchResults[0].id);
  }, [normalizedQuery, searchResults, selectSector]);

  const [focusTarget, setFocusTarget] = useState<HotspotPosition | null>(null);

  useEffect(() => {
    if (selectedSector) {
      setFocusTarget(selectedSector.hotspot);
    }
  }, [selectedSector]);

  const factMap = useMemo(
    () => Object.fromEntries(buildingInfo.facts.map((fact) => [fact.label, fact.value])),
    [buildingInfo]
  );
  const overviewCards = [
    { label: "Ano de construção", value: factMap["Ano de construção"] ?? "-" },
    { label: "Andares", value: factMap["Andares"] ?? "-" },
    { label: "Vagas totais", value: factMap["Vagas totais"] ?? "-" },
    { label: "Setores mapeados", value: String(sectors.length) }
  ];

  return (
    <main className="min-h-screen gap-6 p-4 lg:grid lg:grid-cols-[minmax(0,1fr)_420px] lg:p-8">
      <section className="flex flex-col gap-4">
        <header className="rounded-3xl border border-white/10 bg-panel/80 px-6 py-5 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.32em] text-muted">
                {building.name}
              </p>
              <h1 className="mt-2 font-display text-3xl text-white lg:text-4xl">
                Mapa Operacional 3D - V2
              </h1>
              <p className="mt-3 max-w-3xl text-sm text-muted">
                {buildingInfo.summary}
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.3em] text-muted">
                {buildingInfo.location.region} · {buildingInfo.location.neighborhood} ·{" "}
                {buildingInfo.location.city}
              </p>
            </div>
            <button
              onClick={() => setPanelOpen(true)}
              className="lg:hidden rounded-full border border-white/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white"
            >
              Abrir painel
            </button>
          </div>
        </header>

        <div className="relative h-[55vh] min-h-[320px] max-h-[680px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#111b26] via-[#0b1118] to-[#0a0f14] shadow-deep lg:h-[68vh] lg:min-h-[520px]">
          <div className="absolute inset-0">
            <BuildingScene
              sectors={sectors}
              selectedSectorId={selectedSectorId}
              highlightedSectorIds={searchResults.map((sector) => sector.id)}
              cutMode={cutMode}
              focusTarget={focusTarget}
              onSelect={selectSector}
              panelOpen={panelOpen}
            />
          </div>
          <div className="pointer-events-none absolute left-4 top-4 rounded-2xl border border-white/10 bg-black/50 px-4 py-3 text-xs uppercase tracking-[0.2em] text-white">
            Hotspots ativos: {sectors.length}
          </div>
          <div className="pointer-events-none absolute bottom-4 left-4 flex flex-col gap-2">
            {/* Controles Desktop */}
            <div className="hidden lg:flex flex-wrap gap-3">
              <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted">
                Clique + Arraste para girar
              </div>
              <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted">
                Scroll para zoom
              </div>
              <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 text-xs uppercase tracking-[0.2em] text-muted">
                Shift + Arraste para mover
              </div>
            </div>

            {/* Controles Mobile */}
            <div className="lg:hidden flex flex-col items-start gap-2 text-[10px]">
              <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 uppercase tracking-[0.1em] text-muted">
                1 Dedo: Girar 360°
              </div>
              <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 uppercase tracking-[0.1em] text-muted">
                2 Dedos: Mover (Cima/Baixo)
              </div>
              <div className="rounded-full border border-white/10 bg-black/50 px-3 py-2 uppercase tracking-[0.1em] text-muted">
                Pinça: Zoom
              </div>
            </div>

            {cutMode ? (
              <div className="rounded-full border border-accent/40 bg-accent/10 px-3 py-2 text-xs uppercase tracking-[0.2em] text-accent self-start">
                Corte ativo
              </div>
            ) : null}
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-4">
          {overviewCards.map((card) => (
            <div
              key={card.label}
              className="rounded-2xl border border-white/10 bg-panel/70 p-4"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                {card.label}
              </p>
              <p className="mt-2 font-display text-2xl text-white">
                {card.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      <SidePanel
        sector={selectedSector}
        floors={floors}
        searchResults={searchResults}
        buildingName={building.name}
        buildingInfo={buildingInfo}
        open={panelOpen}
        onClose={() => setPanelOpen(false)}
        onSelectSector={(id) => selectSector(id)}
      />
    </main>
  );
}
