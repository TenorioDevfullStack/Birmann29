"use client";

import type { Floor } from "@/types/building";

type FloorSelectorProps = {
  floors: Floor[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
};

export default function FloorSelector({
  floors,
  selectedId,
  onSelect
}: FloorSelectorProps) {
  return (
    <div
      className="grid max-h-56 gap-2 overflow-y-auto pr-1"
      aria-label="Lista de pavimentos"
    >
      {floors.map((floor) => {
        const active = floor.id === selectedId;
        return (
          <button
            key={floor.id}
            type="button"
            onClick={() => onSelect(active ? null : floor.id)}
            className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left text-sm transition ${
              active
                ? "border-accent text-accent"
                : "border-white/10 text-muted hover:border-white/30 hover:text-white"
            }`}
          >
            <span>{floor.label}</span>
            <span className="text-xs uppercase tracking-[0.2em] text-muted">
              Nível {floor.level}
            </span>
          </button>
        );
      })}
    </div>
  );
}
