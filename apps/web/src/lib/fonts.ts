import aka01Metadata from "@hypertant/aka01/metadata.json";
import myanmar3Metadata from "@hypertant/myanmar3/metadata.json";
import myanmarangounMetadata from "@hypertant/myanmarangoun/metadata.json";
import myanmarchatuMetadata from "@hypertant/myanmarchatu/metadata.json";
import myanmargantgawMetadata from "@hypertant/myanmargantgaw/metadata.json";
import padaukMetadata from "@hypertant/padauk/metadata.json";
import pyidaungsuMetadata from "@hypertant/pyidaungsu/metadata.json";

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
  directory: string;
  name: string;
  package: string;
  version: string;
  fontVersion: string;
  lastModified: string;
  category: string;
  source: string;
  styles: string[];
  variable: boolean;
  url: string;
  weight: number[];
  license: FontLicense;
  numbers?: FontNumbers;
}

interface FontMetadata {
  id: string;
  directory?: string;
  family: string;
  weights: number[];
  styles: string[];
  variable: boolean;
  category: string;
  version: string;
  lastModified: string;
  source: string;
  license: {
    type: string;
    url: string;
    attribution: string;
  };
}

function licenseName(type: string) {
  if (type === "LGPL-2.1-or-later") {
    return "GNU Lesser General Public License 2.1 or later";
  }

  if (type === "Apache-2.0") {
    return "Apache License 2.0";
  }

  return "SIL Open Font License 1.1";
}

function licenseFrom(metadata: FontMetadata, file: string): FontLicense {
  const sourceNote =
    metadata.license.type === "LGPL-2.1-or-later"
      ? " The original TTF is available in the source repository to satisfy the LGPL source requirement."
      : "";

  return {
    name: licenseName(metadata.license.type),
    url: metadata.license.url,
    file,
    attribution: `${metadata.license.attribution}${sourceNote}`
  };
}

function fontFrom(
  metadata: FontMetadata,
  options: {
    licenseFile: string;
    packageVersion: string;
    numbers?: FontNumbers;
  }
): Font {
  return {
    id: metadata.id,
    directory: metadata.directory ?? metadata.id,
    name: metadata.family,
    package: `@hypertant/${metadata.id}`,
    version: options.packageVersion,
    fontVersion: metadata.version,
    lastModified: metadata.lastModified,
    category: metadata.category,
    source: metadata.source,
    styles: metadata.styles,
    variable: metadata.variable,
    url: `https://www.npmjs.com/package/@hypertant/${metadata.id}`,
    weight: metadata.weights,
    license: licenseFrom(metadata, options.licenseFile),
    numbers: options.numbers
  };
}

export const FONTS: Font[] = [
  fontFrom(aka01Metadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmar3Metadata, {
    licenseFile: "LGPL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarangounMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarchatuMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmargantgawMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(padaukMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(pyidaungsuMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0",
    numbers: {
      family: "Pyidaungsu Numbers",
      stylesheet: "numbers.css"
    }
  })
];
