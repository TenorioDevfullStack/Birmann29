"use client";

import ChecklistForm from "./ChecklistForm";
import ExportButtons from "./ExportButtons";
import FloorSelector from "./FloorSelector";
import IssuesSummary from "./IssuesSummary";
import SearchBar from "./SearchBar";
import { useAppStore } from "@/store/useAppStore";
import type { Floor, Sector } from "@/types/building";

type SidePanelProps = {
  sector: Sector | null;
  floors: Floor[];
  searchResults: Sector[];
  open: boolean;
  onClose: () => void;
  onSelectSector: (id: string) => void;
};

const tabs = [
  { id: "visao", label: "Visão" },
  { id: "checklist", label: "Checklist" },
  { id: "funcionamento", label: "Funcionamento" },
  { id: "pendencias", label: "Pendências" }
] as const;

export default function SidePanel({
  sector,
  floors,
  searchResults,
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

  const panelBody = (
    <div className="flex flex-col gap-6">
      <header className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Painel Operacional
          </p>
          <h2 className="mt-2 font-display text-2xl text-white">
            Birmann 29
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
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex lg:h-[calc(100vh-4rem)] lg:flex-col">
        <div className="surface flex h-full flex-col overflow-hidden rounded-3xl">
          <div className="h-full overflow-y-auto p-6">{panelBody}</div>
        </div>
      </aside>

      <div
        className={`lg:hidden fixed inset-x-0 bottom-0 z-30 transition duration-300 ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="surface max-h-[85vh] rounded-t-3xl">
          <div className="h-full overflow-y-auto p-5">{panelBody}</div>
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
