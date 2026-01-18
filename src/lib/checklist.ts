import { sectors } from "@/data/building";
import type { ChecklistItemResponse } from "@/types/building";

export type PendingIssue = {
  sectorId: string;
  sectorName: string;
  itemId: string;
  itemLabel: string;
  fieldId: string;
  fieldLabel: string;
  value: string;
  notes?: string;
};

export type CompletionStatus = {
  totalFields: number;
  filledFields: number;
  isComplete: boolean;
};

export const getCompletionStatus = (
  checklistBySector: Record<string, Record<string, ChecklistItemResponse>>
): CompletionStatus => {
  let totalFields = 0;
  let filledFields = 0;

  sectors.forEach((sector) => {
    sector.checklist.forEach((item) => {
      item.fields.forEach((field) => {
        totalFields += 1;
        const response = checklistBySector[sector.id]?.[item.id];
        const value = response?.fields?.[field.id];
        if (value !== undefined && value !== "") {
          filledFields += 1;
        }
      });
    });
  });

  return {
    totalFields,
    filledFields,
    isComplete: totalFields > 0 && filledFields === totalFields
  };
};

export const getPendingIssues = (
  checklistBySector: Record<string, Record<string, ChecklistItemResponse>>
): PendingIssue[] => {
  const issues: PendingIssue[] = [];

  sectors.forEach((sector) => {
    const sectorChecklist = checklistBySector[sector.id];
    if (!sectorChecklist) {
      return;
    }
    sector.checklist.forEach((item) => {
      const response = sectorChecklist[item.id];
      if (!response) {
        return;
      }
      item.fields.forEach((field) => {
        if (!field.issueValues || field.issueValues.length === 0) {
          return;
        }
        const value = response.fields?.[field.id];
        if (value === undefined || value === "") {
          return;
        }
        const valueText = String(value);
        if (field.issueValues.includes(valueText)) {
          issues.push({
            sectorId: sector.id,
            sectorName: sector.name,
            itemId: item.id,
            itemLabel: item.label,
            fieldId: field.id,
            fieldLabel: field.label,
            value: valueText,
            notes: response.notes
          });
        }
      });
    });
  });

  return issues;
};
