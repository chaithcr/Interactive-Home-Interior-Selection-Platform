import type { CategoryData } from "../types";

export const SAMPLE_CATEGORIES: CategoryData[] = [
  {
    id: "flooring",
    title: "Flooring Work",
    options: [
      { id: "fl1", name: "Tile Installation" },
      { id: "fl2", name: "Marble Polishing" },
      { id: "fl3", name: "Wooden Flooring" },
      { id: "fl4", name: "Granite Laying" },
    ],
  },
  {
    id: "painting",
    title: "Painting",
    options: [
      { id: "pa1", name: "Wall Painting" },
      { id: "pa2", name: "Ceiling Painting" },
      { id: "pa3", name: "Texture Finish" },
    ],
  },
  {
    id: "electrical",
    title: "Electrical",
    options: [
      { id: "el1", name: "Wiring" },
      { id: "el2", name: "Switchboard" },
      { id: "el3", name: "Lighting Installation" },
      { id: "el4", name: "Fan/AC Points" },
    ],
  },
  {
    id: "plumbing",
    title: "Plumbing",
    options: [
      { id: "pl1", name: "Pipe Replacement" },
      { id: "pl2", name: "Leak Fixing" },
      { id: "pl3", name: "Bathroom Fittings" },
    ],
  },
  {
    id: "carpentry",
    title: "Carpentry",
    options: [
      { id: "cp1", name: "Wardrobe" },
      { id: "cp2", name: "Kitchen Cabinets" },
      { id: "cp3", name: "Doors/Frames" },
    ],
  },
  {
    id: "cleaning",
    title: "Cleaning & Polishing",
    options: [
      { id: "cl1", name: "Deep Cleaning" },
      { id: "cl2", name: "Carpet Cleaning" },
    ],
  },
];
