"use client";

import type { Sector } from "@/types/building";

type SearchBarProps = {
  query: string;
  results: Sector[];
  onQueryChange: (value: string) => void;
  onSelect: (id: string) => void;
};

export default function SearchBar({
  query,
  results,
  onQueryChange,
  onSelect
}: SearchBarProps) {
  return (
    <div className="flex flex-col gap-3" aria-label="Busca de ativos">
      <div>
        <label className="text-xs uppercase tracking-[0.3em] text-muted">
          Buscar ativo
        </label>
        <input
          aria-label="Buscar por ativo ou setor"
          className="mt-2 w-full rounded-xl border border-white/10 bg-black/30 px-3 py-2 text-sm text-white placeholder:text-muted focus:border-accent focus:outline-none"
          placeholder="Ex.: Gerador 2, CAG 1, Torres"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </div>
      {query.trim().length ? (
        <div className="rounded-2xl border border-white/10 bg-white/5 p-3">
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            Resultados {results.length ? `(${results.length})` : ""}
          </p>
          {results.length ? (
            <div className="mt-3 grid gap-2">
              {results.map((sector) => (
                <button
                  key={sector.id}
                  type="button"
                  onClick={() => onSelect(sector.id)}
                  className="flex w-full flex-col gap-1 rounded-2xl border border-white/10 bg-black/30 px-3 py-2 text-left text-sm text-white transition hover:border-white/30"
                >
                  <span className="font-medium">{sector.name}</span>
                  <span className="text-xs text-muted">
                    {sector.assets.join(", ")}
                  </span>
                </button>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-sm text-muted">
              Nenhum setor encontrado.
            </p>
          )}
        </div>
      ) : null}
    </div>
  );
}
