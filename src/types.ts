export interface OptionSelection {
  id: string;
  name: string;
  location: "internal" | "external" | ""; // empty string initially
  areas: Record<string, boolean>; // can start empty
}

export interface OptionItem {
  id: string;
  name: string;
}

export interface CategoryData {
  id: string;
  title: string;
  options: OptionItem[];
}
