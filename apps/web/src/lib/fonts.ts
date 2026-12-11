export interface Font {
  name: string;
  package: string;
  url: string; // npmx.dev url
  weight: number[];
}

export const FONTS: Font[] = [
  { name: "Aka01", package: "@hypertant/aka01" },
  { name: "Myanmar3", package: "@hypertant/myanmar3" },
  { name: "Padauk", package: "@hypertant/padauk" },
  { name: "Pyidaungsu", package: "@hypertant/pyidaungsu" }
] as const;
