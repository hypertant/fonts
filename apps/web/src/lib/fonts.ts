export interface Font {
  name: string;
  package: string;
  url: string; // npmx.dev url
  weight: number[];
}

export const FONTS: Font[] = [
  {
    name: "Aka01",
    package: "@hypertant/aka01",
    url: "https://npmx.dev/@hypertant/aka01",
    weight: [400, 500, 700]
  },
  {
    name: "Myanmar3",
    package: "@hypertant/myanmar3",
    url: "https://npmx.dev/@hypertant/myanmar3",
    weight: [400]
  },
  {
    name: "Padauk",
    package: "@hypertant/padauk",
    url: "https://npmx.dev/@hypertant/padauk",
    weight: [400, 500, 600, 700, 800]
  },
  {
    name: "Pyidaungsu",
    package: "@hypertant/pyidaungsu",
    url: "https://npmx.dev/@hypertant/pyidaungsu",
    weight: [400, 700]
  }
];
