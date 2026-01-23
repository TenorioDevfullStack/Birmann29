"use client";

import { useState } from "react";
import ChecklistForm from "./ChecklistForm";
import ExportButtons from "./ExportButtons";
import FloorSelector from "./FloorSelector";
import IssuesSummary from "./IssuesSummary";
import SearchBar from "./SearchBar";
import { useAppStore } from "@/store/useAppStore";
import type { BuildingInfo, Floor, Sector } from "@/types/building";

type SidePanelProps = {
  sector: Sector | null;
  floors: Floor[];
  searchResults: Sector[];
  buildingName: string;
  buildingInfo: BuildingInfo;
  open: boolean;
  onClose: () => void;
  onSelectSector: (id: string | null) => void;
};

const tabs = [
  { id: "visao", label: "Visão" },
  { id: "checklist", label: "Checklist" },
  { id: "funcionamento", label: "Funcionamento" },
  { id: "pendencias", label: "Pendências" },
  { id: "galeria", label: "Galeria" }
] as const;

const galleryImages = {
  fotos: [
    { id: "foto-01", src: "/imagens/birmann-foto-01.webp", label: "Vista 1" },
    { id: "foto-02", src: "/imagens/birmann-foto-02.webp", label: "Vista 2" },
    { id: "foto-03", src: "/imagens/birmann-foto-03.webp", label: "Vista 3" },
    { id: "foto-04", src: "/imagens/birmann-foto-04.webp", label: "Vista 4" },
    { id: "foto-05", src: "/imagens/birmann-foto-05.webp", label: "Vista 5" },
    { id: "foto-06", src: "/imagens/birmann-foto-06.webp", label: "Vista 6" },
    { id: "foto-07", src: "/imagens/birmann-foto-07.webp", label: "Vista 7" },
    { id: "foto-08", src: "/imagens/birmann-foto-08.webp", label: "Vista 8" }
  ],
  plantas: [
    { id: "planta-01", src: "/imagens/birmann-planta-01.png", label: "Planta Baixa 1" },
    { id: "planta-02", src: "/imagens/birmann-planta-02.png", label: "Planta Baixa 2" }
  ]
};

export default function SidePanel({
  sector,
  floors,
  searchResults,
  buildingName,
  buildingInfo,
  open,
  onClose,
  onSelectSector
}: SidePanelProps) {
  const panelTab = useAppStore((state) => state.panelTab);
  const setPanelTab = useAppStore((state) => state.setPanelTab);
  const searchQuery = useAppStore((state) => state.searchQuery);
  const setSearchQuery = useAppStore((state) => state.setSearchQuery);
  const cutMode = useAppStore((state) => state.cutMode);
  const setCutMode = useAppStore((state) => state.setCutMode);
  const responsibleName = useAppStore((state) => state.responsibleName);
  const responsibleRole = useAppStore((state) => state.responsibleRole);
  const setResponsibleName = useAppStore((state) => state.setResponsibleName);
  const setResponsibleRole = useAppStore((state) => state.setResponsibleRole);

  const [selectedImageIndex, setSelectedImageIndex] = useState<number | null>(null);

  // Combinar todas as imagens em um único array para navegação
  const allImages = [...galleryImages.fotos, ...galleryImages.plantas];
  const selectedImage = selectedImageIndex !== null ? allImages[selectedImageIndex] : null;

  const goToPrevious = () => {
    if (selectedImageIndex !== null && selectedImageIndex > 0) {
      setSelectedImageIndex(selectedImageIndex - 1);
    }
  };

  const goToNext = () => {
    if (selectedImageIndex !== null && selectedImageIndex < allImages.length - 1) {
      setSelectedImageIndex(selectedImageIndex + 1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      goToPrevious();
    } else if (e.key === 'ArrowRight') {
      goToNext();
    } else if (e.key === 'Escape') {
      setSelectedImageIndex(null);
    }
  };

  const openImage = (imageId: string) => {
    const index = allImages.findIndex(img => img.id === imageId);
    if (index !== -1) {
      setSelectedImageIndex(index);
    }
  };

  const panelBody = (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Painel Operacional
          </p>
          <h2 className="mt-2 font-display text-2xl text-white">
            {buildingName}
          </h2>
        </div>
        <button
          onClick={onClose}
          className="lg:hidden rounded-full border border-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted"
        >
          Fechar
        </button>
      </header>

      <section aria-label="Responsável e executante" className="grid gap-3">
        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-muted">
            Responsável
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none"
            value={responsibleName}
            onChange={(event) => setResponsibleName(event.target.value)}
            placeholder="Nome do responsável"
          />
        </div>
        <div>
          <label className="text-xs uppercase tracking-[0.3em] text-muted">
            Executante
          </label>
          <input
            className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none"
            value={responsibleRole}
            onChange={(event) => setResponsibleRole(event.target.value)}
            placeholder="Nome do executante"
          />
        </div>
      </section>

      <nav
        aria-label="Navegação de abas"
        className="grid grid-cols-2 gap-2"
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setPanelTab(tab.id)}
            className={`rounded-full border px-3 py-2 text-xs uppercase tracking-[0.2em] transition ${
              panelTab === tab.id
                ? "border-accent text-accent"
                : "border-white/10 text-muted hover:border-white/30 hover:text-white"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {panelTab === "visao" ? (
        <div className="flex flex-col gap-6">
          <SearchBar
            query={searchQuery}
            results={searchResults}
            onQueryChange={setSearchQuery}
            onSelect={(id) => onSelectSector(id)}
          />
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted">
              Pavimentos
            </h3>
            <div className="mt-3">
              <FloorSelector
                floors={floors}
                selectedId={sector?.id ?? null}
                onSelect={onSelectSector}
              />
            </div>
          </div>
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-muted">
                Modo corte por pavimento
              </p>
              <p className="mt-2 text-sm text-white">
                {cutMode ? "Ativo" : "Inativo"}
              </p>
            </div>
            <button
              onClick={() => setCutMode(!cutMode)}
              className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.2em] transition ${
                cutMode
                  ? "border-accent text-accent"
                  : "border-white/10 text-muted hover:border-white/30 hover:text-white"
              }`}
            >
              {cutMode ? "Desativar" : "Ativar"}
            </button>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted">
              Setor selecionado
            </h3>
            {sector ? (
              <div className="mt-3 space-y-3 text-sm text-white">
                <p className="font-medium">{sector.name}</p>
                <ul className="space-y-2 text-sm">
                  {sector.assets.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted">
                Selecione um pavimento para ver detalhes rápidos.
              </p>
            )}
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted">
              Sobre o edifício
            </h3>
            <p className="mt-3 text-sm text-white">{buildingInfo.summary}</p>
            <p className="mt-3 text-xs uppercase tracking-[0.2em] text-muted">
              {buildingInfo.location.region} · {buildingInfo.location.neighborhood} ·{" "}
              {buildingInfo.location.city}
            </p>
            <ul className="mt-4 space-y-2 text-sm text-white">
              {buildingInfo.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted">
              Ficha técnica
            </h3>
            <div className="mt-3 grid gap-2 text-sm text-white">
              {buildingInfo.facts.map((fact) => (
                <div key={fact.label} className="flex items-start justify-between gap-3">
                  <span className="text-muted">{fact.label}</span>
                  <span className="text-right">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted">
              Especificações
            </h3>
            <div className="mt-3 flex flex-wrap gap-2">
              {buildingInfo.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs uppercase tracking-[0.2em] text-muted"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>
          <ExportButtons />
        </div>
      ) : null}

      {panelTab === "checklist" ? (
        <div className="flex flex-col gap-4">
          {sector ? (
            sector.checklist.length ? (
              <ChecklistForm sectorId={sector.id} items={sector.checklist} />
            ) : (
              <p className="text-sm text-muted">
                Este setor não possui checklist cadastrado.
              </p>
            )
          ) : (
            <p className="text-sm text-muted">
              Selecione um setor para preencher o checklist.
            </p>
          )}
        </div>
      ) : null}

      {panelTab === "funcionamento" ? (
        <div className="flex flex-col gap-4">
          {sector ? (
            <>
              <h3 className="text-sm uppercase tracking-[0.3em] text-muted">
                Como funciona
              </h3>
              <p className="text-sm text-white">{sector.howItWorks}</p>
              <h3 className="text-sm uppercase tracking-[0.3em] text-muted">
                Ativos principais
              </h3>
              <ul className="space-y-2 text-sm text-white">
                {sector.assets.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <p className="text-sm text-muted">
              Selecione um setor para visualizar o funcionamento.
            </p>
          )}
        </div>
      ) : null}

      {panelTab === "pendencias" ? (
        <div className="flex flex-col gap-4">
          <IssuesSummary />
          <ExportButtons variant="issues" />
        </div>
      ) : null}

      {panelTab === "galeria" ? (
        <div className="flex flex-col gap-6">
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted mb-4">
              Fotos do Edifício
            </h3>
            <div className="grid grid-cols-2 gap-3">
              {galleryImages.fotos.map((img) => (
                <button
                  key={img.id}
                  onClick={() => openImage(img.id)}
                  className="group relative aspect-video overflow-hidden rounded-xl border border-white/10 bg-black/30 transition hover:border-accent/50"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <span className="absolute bottom-2 left-2 text-xs text-white/80">
                    {img.label}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <h3 className="text-xs uppercase tracking-[0.3em] text-muted mb-4">
              Plantas do Edifício
            </h3>
            <div className="grid gap-3">
              {galleryImages.plantas.map((img) => (
                <button
                  key={img.id}
                  onClick={() => openImage(img.id)}
                  className="group relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 bg-black/30 transition hover:border-accent/50"
                >
                  <img
                    src={img.src}
                    alt={img.label}
                    className="h-full w-full object-contain p-2 transition group-hover:scale-105"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                    <span className="text-xs text-white/80">{img.label}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}

      {/* Modal de imagem em tela cheia com navegação */}
      {selectedImage && selectedImageIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setSelectedImageIndex(null)}
          onKeyDown={handleKeyDown}
          tabIndex={0}
          role="dialog"
          aria-label="Visualizador de imagens"
        >
          {/* Botão Fechar */}
          <button
            onClick={() => setSelectedImageIndex(null)}
            className="absolute right-4 top-4 z-10 rounded-full border border-white/20 bg-black/50 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white hover:border-white/40 hover:bg-black/70"
          >
            Fechar
          </button>

          {/* Botão Anterior */}
          {selectedImageIndex > 0 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToPrevious();
              }}
              className="absolute left-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 p-3 text-white hover:border-white/40 hover:bg-black/70 transition"
              aria-label="Imagem anterior"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          {/* Botão Próximo */}
          {selectedImageIndex < allImages.length - 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                goToNext();
              }}
              className="absolute right-4 top-1/2 z-10 -translate-y-1/2 rounded-full border border-white/20 bg-black/50 p-3 text-white hover:border-white/40 hover:bg-black/70 transition"
              aria-label="Próxima imagem"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}

          {/* Imagem */}
          <img
            src={selectedImage.src}
            alt={selectedImage.label}
            className="max-h-[85vh] max-w-[90vw] rounded-lg object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          {/* Legenda e indicador de posição */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <p className="text-sm text-white/90 font-medium">
              {selectedImage.label}
            </p>
            <div className="flex items-center gap-2">
              <span className="text-xs text-white/60">
                {selectedImageIndex + 1} / {allImages.length}
              </span>
              <div className="flex gap-1">
                {allImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedImageIndex(idx);
                    }}
                    className={`h-1.5 w-1.5 rounded-full transition ${
                      idx === selectedImageIndex
                        ? "bg-accent w-4"
                        : "bg-white/40 hover:bg-white/60"
                    }`}
                    aria-label={`Ir para imagem ${idx + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col">
        <div className="surface flex h-full flex-col overflow-hidden rounded-3xl">
          <div
            className="h-full overflow-y-auto p-6"
            data-scroll-container
          >
            {panelBody}
          </div>
        </div>
      </aside>

      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-30 transition duration-300 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="surface max-h-[85vh] overflow-hidden rounded-t-3xl flex flex-col">
          <div
            className="flex-1 overflow-y-auto overscroll-contain p-5 pb-8"
            data-scroll-container
            style={{ WebkitOverflowScrolling: 'touch' }}
          >
            {panelBody}
          </div>
        </div>
      </div>
      {open ? (
        <button
          onClick={onClose}
          aria-label="Fechar painel"
          className="lg:hidden fixed inset-0 z-20 bg-black/50"
        />
      ) : null}
    </>
  );
}
