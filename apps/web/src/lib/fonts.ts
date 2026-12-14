export interface FontLicense {
  name: string;
  url: string;
  file: string;
  attribution: string;
}

export interface FontNumbers {
  family: string;
  stylesheet: string;
}

export interface Font {
  id: string;
  name: string;
  package: string;
  version: string;
  url: string;
  weight: number[];
  license: FontLicense;
  numbers?: FontNumbers;
}

export const FONTS: Font[] = [
  {
    id: "aka01",
    name: "Aka01",
    package: "@hypertant/aka01",
    version: "0.1.0",
    url: "https://npmx.dev/@hypertant/aka01",
    weight: [400, 500, 700],
    license: {
      name: "SIL Open Font License 1.1",
      url: "https://openfontlicense.org",
      file: "OFL.txt",
      attribution: "Aka01 is copyright (c) 2022–2025 by Moezed."
    }
  },
  {
    id: "myanmar3",
    name: "Myanmar3",
    package: "@hypertant/myanmar3",
    version: "0.1.0",
    url: "https://npmx.dev/@hypertant/myanmar3",
    weight: [400],
    license: {
      name: "GNU Lesser General Public License 2.1 or later",
      url: "https://www.gnu.org/licenses/old-licenses/lgpl-2.1.html",
      file: "LGPL.txt",
      attribution:
        "Myanmar3 is copyright (c) 2005 by Myanmar NLP. The original TTF is available in the source repository to satisfy the LGPL source requirement."
    }
  },
  {
    id: "padauk",
    name: "Padauk",
    package: "@hypertant/padauk",
    version: "0.1.0",
    url: "https://npmx.dev/@hypertant/padauk",
    weight: [400, 500, 600, 700, 800],
    license: {
      name: "SIL Open Font License 1.1",
      url: "https://openfontlicense.org",
      file: "OFL.txt",
      attribution: "Padauk is copyright (c) 2001–2025 by SIL Global."
    }
  },
  {
    id: "pyidaungsu",
    name: "Pyidaungsu",
    package: "@hypertant/pyidaungsu",
    version: "0.1.0",
    url: "https://npmx.dev/@hypertant/pyidaungsu",
    weight: [400, 700],
    license: {
      name: "SIL Open Font License 1.1",
      url: "https://openfontlicense.org",
      file: "OFL.txt",
      attribution:
        "Pyidaungsu is copyright (c) 2014 and 2016 by MCF (Myanmar Computer Federation)."
    },
    numbers: {
      family: "Pyidaungsu Numbers",
      stylesheet: "numbers.css"
    }
  }
];
