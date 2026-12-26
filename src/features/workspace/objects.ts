export type ObjectId = "monitor" | "tower" | "keyboard" | "phone" | "notebook" | "tools";
export type PartId = "cooler" | "memory" | "graphics" | "storage" | "power" | "motherboard";

export interface DeskObject {
  id: ObjectId;
  name: string;
  hint: string;
  /** Where the camera goes: centre in drawing units, and zoom */
  view: { x: number; y: number; zoom: number };
}

export const deskObjects: DeskObject[] = [
  { id: "monitor", name: "Monitor", hint: "Projects on screen", view: { x: 560, y: 300, zoom: 1.75 } },
  { id: "tower", name: "PC tower", hint: "Open it up", view: { x: 990, y: 335, zoom: 1.85 } },
  { id: "phone", name: "Phone", hint: "Flutter in your hand", view: { x: 832, y: 408, zoom: 3 } },
  { id: "notebook", name: "Notebook", hint: "Work in progress", view: { x: 275, y: 470, zoom: 2.4 } },
  { id: "tools", name: "Toolkit", hint: "Finding the fault", view: { x: 985, y: 495, zoom: 2.6 } },
  { id: "keyboard", name: "Keyboard", hint: "Talk to the terminal", view: { x: 560, y: 480, zoom: 2.4 } },
];

export interface ComputerPart {
  id: PartId;
  name: string;
  job: string;
}

export const computerParts: ComputerPart[] = [
  {
    id: "cooler",
    name: "Processor and cooler",
    job: "The processor carries out the instructions. The cooler on top carries the heat away.",
  },
  {
    id: "memory",
    name: "Memory",
    job: "Holds what the machine is working on right now, and forgets it when the power goes.",
  },
  {
    id: "graphics",
    name: "Graphics card",
    job: "Draws the picture on the screen, and does much of the heavy arithmetic in machine learning.",
  },
  {
    id: "storage",
    name: "Storage",
    job: "Keeps the system, the programs and the files when everything is switched off.",
  },
  {
    id: "power",
    name: "Power supply",
    job: "Turns power from the wall into the steady voltages every other part needs.",
  },
  {
    id: "motherboard",
    name: "Motherboard",
    job: "Connects all the others, so that they work as one machine.",
  },
];

export const faultFinding = [
  "Ask what changed just before it stopped.",
  "Check power, cables and connections.",
  "Test one part at a time.",
  "Replace only what has failed.",
];
