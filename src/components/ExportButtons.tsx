"use client";

import { jsPDF } from "jspdf";
import { building, sectors } from "@/data/building";
import { getCompletionStatus, getPendingIssues } from "@/lib/checklist";
import { useAppStore } from "@/store/useAppStore";

type ExportButtonsProps = {
  variant?: "full" | "issues" | "both";
};

const formatDateTime = (date: Date) => date.toLocaleString("pt-BR");

const formatFileStamp = (date: Date) => {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(
    date.getDate()
  )}-${pad(date.getHours())}${pad(date.getMinutes())}`;
};

const createDocHelpers = () => {
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 40;
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  let cursorY = margin;

  const addParagraph = (
    text: string,
    fontSize = 11,
    indent = 0,
    lineGap = 4
  ) => {
    doc.setFontSize(fontSize);
    const lines = doc.splitTextToSize(
      text,
      pageWidth - margin * 2 - indent
    ) as string[];
    lines.forEach((line: string) => {
      if (cursorY + fontSize > pageHeight - margin) {
        doc.addPage();
        cursorY = margin;
      }
      doc.text(line, margin + indent, cursorY);
      cursorY += fontSize + lineGap;
    });
  };

  const addSpacer = (size = 8) => {
    cursorY += size;
  };

  return { doc, addParagraph, addSpacer };
};

export default function ExportButtons({ variant = "both" }: ExportButtonsProps) {
  const checklistBySector = useAppStore((state) => state.checklistBySector);
  const visitedSectors = useAppStore((state) => state.visitedSectors);
  const responsibleName = useAppStore((state) => state.responsibleName);
  const responsibleRole = useAppStore((state) => state.responsibleRole);

  const sectorMap = Object.fromEntries(sectors.map((sector) => [sector.id, sector]));

  const buildHeader = (addParagraph: (text: string, size?: number) => void) => {
    const now = new Date();
    addParagraph(`Edifício: ${building.name}`, 11);
    addParagraph(`Data/hora: ${formatDateTime(now)}`, 11);
    addParagraph(`Responsável: ${responsibleName || "-"}`, 11);
    addParagraph(`Executante: ${responsibleRole || "-"}`, 11);
    return now;
  };

  const handleExportChecklist = () => {
    const { doc, addParagraph, addSpacer } = createDocHelpers();
    const now = buildHeader(addParagraph);
    const completion = getCompletionStatus(checklistBySector);
    const visited = visitedSectors.length
      ? visitedSectors
      : Object.keys(checklistBySector);

    addSpacer(6);
    addParagraph("Relatório de Checklist", 16);
    addParagraph(
      `Status geral: ${completion.isComplete ? "Concluída" : "Em andamento"}`,
      11
    );
    addParagraph(
      `Setores checados: ${
        visited.length
          ? visited
              .map((id) => sectorMap[id]?.name)
              .filter(Boolean)
              .join("; ")
          : "Nenhum setor preenchido."
      }`,
      11
    );
    addSpacer(10);

    sectors.forEach((sector) => {
      if (!sector.checklist.length) {
        return;
      }
      addParagraph(`Setor: ${sector.name}`, 13);
      const sectorChecklist = checklistBySector[sector.id];
      if (!sectorChecklist) {
        addParagraph("Sem preenchimento.", 11, 12);
        addSpacer(6);
        return;
      }
      sector.checklist.forEach((item) => {
        addParagraph(`- ${item.label}`, 11, 8);
        const response = sectorChecklist[item.id];
        item.fields.forEach((field) => {
          const value = response?.fields?.[field.id];
          addParagraph(
            `${field.label}: ${value !== undefined && value !== "" ? value : "-"}`,
            10,
            22
          );
        });
        if (response?.notes) {
          addParagraph(`Observações: ${response.notes}`, 10, 22);
        }
        addSpacer(2);
      });
      addSpacer(8);
    });

    doc.save(`birmann29-checklist-${formatFileStamp(now)}.pdf`);
  };

  const handleExportIssues = () => {
    const { doc, addParagraph, addSpacer } = createDocHelpers();
    const now = buildHeader(addParagraph);
    const issues = getPendingIssues(checklistBySector);

    addSpacer(6);
    addParagraph("Resumo de Pendências", 16);
    addParagraph(
      `Total de pendências: ${issues.length}`,
      11
    );
    addSpacer(8);

    if (!issues.length) {
      addParagraph("Nenhuma pendência registrada.", 11);
    } else {
      issues.forEach((issue) => {
        addParagraph(`Setor: ${issue.sectorName}`, 12);
        addParagraph(`${issue.itemLabel} - ${issue.fieldLabel}`, 10, 10);
        addParagraph(`Valor: ${issue.value}`, 10, 10);
        if (issue.notes) {
          addParagraph(`Observações: ${issue.notes}`, 10, 10);
        }
        addSpacer(6);
      });
    }

    doc.save(`birmann29-pendencias-${formatFileStamp(now)}.pdf`);
  };

  return (
    <div className="flex flex-wrap gap-3">
      {(variant === "both" || variant === "full") && (
        <button
          onClick={handleExportChecklist}
          className="rounded-full border border-accent bg-accent/10 px-4 py-2 text-xs uppercase tracking-[0.2em] text-accent transition hover:bg-accent/20"
        >
          Exportar PDF Checklist
        </button>
      )}
      {(variant === "both" || variant === "issues") && (
        <button
          onClick={handleExportIssues}
          className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs uppercase tracking-[0.2em] text-white transition hover:border-white/40"
        >
          Exportar PDF Pendências
        </button>
      )}
    </div>
  );
}
