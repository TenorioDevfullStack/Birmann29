export type ChecklistFieldType = "radio" | "select" | "number" | "text";

export type ChecklistField = {
  id: string;
  label: string;
  type: ChecklistFieldType;
  options?: string[];
  issueValues?: string[];
  placeholder?: string;
  unit?: string;
};

export type ChecklistItem = {
  id: string;
  label: string;
  fields: ChecklistField[];
  notesLabel?: string;
};

export type ChecklistFieldValue = string | number;

export type ChecklistItemResponse = {
  fields: Record<string, ChecklistFieldValue>;
  notes?: string;
};

export type HotspotPosition = {
  x: number;
  y: number;
  z: number;
};

export type Sector = {
  id: string;
  name: string;
  label: string;
  level: number;
  assets: string[];
  howItWorks: string;
  hotspot: HotspotPosition;
  checklist: ChecklistItem[];
};

export type Floor = {
  id: string;
  label: string;
  level: number;
};

export type BuildingData = {
  name: string;
  config: BuildingConfig;
  floors: Floor[];
  sectors: Sector[];
  info: BuildingInfo;
  visuals: BuildingVisual[];
};

export type BuildingConfig = {
  width: number;
  depth: number;
  floorHeight: number;
  floorsAbove: number;
  floorsBelow: number;
};

export type BuildingInfo = {
  summary: string;
  highlights: string[];
  facts: { label: string; value: string }[];
  specs: string[];
  location: {
    region: string;
    neighborhood: string;
    city: string;
  };
};

export type BuildingVisual = {
  id: string;
  src: string;
  label: string;
  kind: "photo" | "plan";
};
