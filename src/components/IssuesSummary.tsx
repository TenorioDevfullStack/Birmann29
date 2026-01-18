"use client";

import { useMemo } from "react";
import { useAppStore } from "@/store/useAppStore";
import { getPendingIssues } from "@/lib/checklist";

export default function IssuesSummary() {
  const checklistBySector = useAppStore((state) => state.checklistBySector);
  const issues = useMemo(
    () => getPendingIssues(checklistBySector),
    [checklistBySector]
  );

  if (!issues.length) {
    return (
      <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
        <p className="text-sm text-muted">
          Nenhuma pendência encontrada. Marque itens como Não conforme/Alarme para
          aparecer aqui.
        </p>
      </div>
    );
  }

  const grouped = issues.reduce<Record<string, typeof issues>>((acc, issue) => {
    if (!acc[issue.sectorName]) {
      acc[issue.sectorName] = [];
    }
    acc[issue.sectorName].push(issue);
    return acc;
  }, {});

  return (
    <div className="flex flex-col gap-4">
      {Object.entries(grouped).map(([sectorName, sectorIssues]) => (
        <div
          key={sectorName}
          className="rounded-2xl border border-white/10 bg-white/5 p-4"
        >
          <p className="text-xs uppercase tracking-[0.3em] text-muted">
            {sectorName}
          </p>
          <ul className="mt-3 space-y-3 text-sm text-white">
            {sectorIssues.map((issue) => (
              <li key={`${issue.itemId}-${issue.fieldId}`} className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-red-400/30 bg-red-500/10 px-2 py-1 text-xs uppercase tracking-[0.2em] text-red-200">
                    NC
                  </span>
                  <span className="font-medium">{issue.itemLabel}</span>
                  <span className="text-muted">{issue.fieldLabel}</span>
                  <span className="text-red-200">{issue.value}</span>
                </div>
                {issue.notes ? (
                  <p className="text-xs text-muted">Obs: {issue.notes}</p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
