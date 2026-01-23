import { create } from "zustand";
import {
  persist,
  type PersistStorage,
  type StorageValue
} from "zustand/middleware";
import { storage } from "@/lib/storage";
import type { ChecklistItemResponse, ChecklistFieldValue } from "@/types/building";

export type PanelTab = "visao" | "checklist" | "funcionamento" | "pendencias" | "galeria";

export type ChecklistState = Record<string, Record<string, ChecklistItemResponse>>;

type AppState = {
  selectedSectorId: string | null;
  searchQuery: string;
  cutMode: boolean;
  panelTab: PanelTab;
  panelOpen: boolean;
  checklistBySector: ChecklistState;
  visitedSectors: string[];
  responsibleName: string;
  responsibleRole: string;
  setSearchQuery: (query: string) => void;
  selectSector: (id: string | null) => void;
  setCutMode: (value: boolean) => void;
  setPanelTab: (tab: PanelTab) => void;
  setPanelOpen: (open: boolean) => void;
  setChecklistValue: (
    sectorId: string,
    itemId: string,
    fieldId: string,
    value: ChecklistFieldValue
  ) => void;
  setChecklistNotes: (sectorId: string, itemId: string, notes: string) => void;
  resetChecklist: (sectorId?: string) => void;
  setResponsibleName: (value: string) => void;
  setResponsibleRole: (value: string) => void;
};

const ensureVisited = (visited: string[], id: string) => {
  if (!visited.includes(id)) {
    return [...visited, id];
  }
  return visited;
};

const storageBridge: PersistStorage<Partial<AppState>> = {
  getItem: (name) => storage.get<StorageValue<Partial<AppState>>>(name),
  setItem: (name, value) => storage.set(name, value),
  removeItem: (name) => storage.reset(name)
};

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      selectedSectorId: null,
      searchQuery: "",
      cutMode: false,
      panelTab: "visao",
      panelOpen: false,
      checklistBySector: {},
      visitedSectors: [],
      responsibleName: "",
      responsibleRole: "",
      setSearchQuery: (query) => set({ searchQuery: query }),
      selectSector: (id) =>
        set((state) => ({
          selectedSectorId: id,
          panelOpen: Boolean(id) || state.panelOpen,
          visitedSectors: id ? ensureVisited(state.visitedSectors, id) : state.visitedSectors
        })),
      setCutMode: (value) => set({ cutMode: value }),
      setPanelTab: (tab) => set({ panelTab: tab }),
      setPanelOpen: (open) => set({ panelOpen: open }),
      setChecklistValue: (sectorId, itemId, fieldId, value) =>
        set((state) => {
          const sectorChecklist = state.checklistBySector[sectorId] ?? {};
          const itemResponse = sectorChecklist[itemId] ?? { fields: {}, notes: "" };
          const nextSectorChecklist = {
            ...sectorChecklist,
            [itemId]: {
              ...itemResponse,
              fields: {
                ...itemResponse.fields,
                [fieldId]: value
              }
            }
          };
          return {
            checklistBySector: {
              ...state.checklistBySector,
              [sectorId]: nextSectorChecklist
            },
            visitedSectors: ensureVisited(state.visitedSectors, sectorId)
          };
        }),
      setChecklistNotes: (sectorId, itemId, notes) =>
        set((state) => {
          const sectorChecklist = state.checklistBySector[sectorId] ?? {};
          const itemResponse = sectorChecklist[itemId] ?? { fields: {}, notes: "" };
          return {
            checklistBySector: {
              ...state.checklistBySector,
              [sectorId]: {
                ...sectorChecklist,
                [itemId]: {
                  ...itemResponse,
                  notes
                }
              }
            },
            visitedSectors: ensureVisited(state.visitedSectors, sectorId)
          };
        }),
      resetChecklist: (sectorId) =>
        set((state) => {
          if (!sectorId) {
            return { checklistBySector: {}, visitedSectors: [] };
          }
          const nextChecklist = { ...state.checklistBySector };
          delete nextChecklist[sectorId];
          return { checklistBySector: nextChecklist };
        }),
      setResponsibleName: (value) => set({ responsibleName: value }),
      setResponsibleRole: (value) => set({ responsibleRole: value })
    }),
    {
      name: "app-store",
      storage: storageBridge,
      partialize: (state) => ({
        checklistBySector: state.checklistBySector,
        visitedSectors: state.visitedSectors,
        responsibleName: state.responsibleName,
        responsibleRole: state.responsibleRole
      })
    }
  )
);
