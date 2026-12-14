import aka01Metadata from "@hypertant/aka01/metadata.json";
import aka02Metadata from "@hypertant/aka02/metadata.json";
import aka03Metadata from "@hypertant/aka03/metadata.json";
import aka05Metadata from "@hypertant/aka05/metadata.json";
import aka06Metadata from "@hypertant/aka06/metadata.json";
import aka08Metadata from "@hypertant/aka08/metadata.json";
import aka09Metadata from "@hypertant/aka09/metadata.json";
import aka10Metadata from "@hypertant/aka10/metadata.json";
import aka011Metadata from "@hypertant/aka011/metadata.json";
import cherryunicodeMetadata from "@hypertant/cherryunicode/metadata.json";
import kamjingMetadata from "@hypertant/kamjing/metadata.json";
import masterpiecectlMetadata from "@hypertant/masterpiecectl/metadata.json";
import masterpiecedaungMetadata from "@hypertant/masterpiecedaung/metadata.json";
import masterpiecedaungroundMetadata from "@hypertant/masterpiecedaunground/metadata.json";
import masterpiecelakwelMetadata from "@hypertant/masterpiecelakwel/metadata.json";
import masterpiecespringrevMetadata from "@hypertant/masterpiecespringrev/metadata.json";
import masterpiecestadiumMetadata from "@hypertant/masterpiecestadium/metadata.json";
import masterpiecetawwinMetadata from "@hypertant/masterpiecetawwin/metadata.json";
import masterpieceunihandMetadata from "@hypertant/masterpieceunihand/metadata.json";
import masterpieceuniroundMetadata from "@hypertant/masterpieceuniround/metadata.json";
import masterpieceuniserifMetadata from "@hypertant/masterpieceuniserif/metadata.json";
import masterpieceunitypeMetadata from "@hypertant/masterpieceunitype/metadata.json";
import masterpieceyaychanzinMetadata from "@hypertant/masterpieceyaychanzin/metadata.json";
import mon3Metadata from "@hypertant/mon3/metadata.json";
import myanmar3Metadata from "@hypertant/myanmar3/metadata.json";
import myanmarangounMetadata from "@hypertant/myanmarangoun/metadata.json";
import myanmarblackMetadata from "@hypertant/myanmarblack/metadata.json";
import myanmarchatuMetadata from "@hypertant/myanmarchatu/metadata.json";
import myanmargantgawMetadata from "@hypertant/myanmargantgaw/metadata.json";
import myanmarheadoneMetadata from "@hypertant/myanmarheadone/metadata.json";
import myanmarkhyayMetadata from "@hypertant/myanmarkhyay/metadata.json";
import myanmarkuttarMetadata from "@hypertant/myanmarkuttar/metadata.json";
import myanmarnayoneMetadata from "@hypertant/myanmarnayone/metadata.json";
import myanmarnjaunMetadata from "@hypertant/myanmarnjaun/metadata.json";
import myanmarpauklayMetadata from "@hypertant/myanmarpauklay/metadata.json";
import myanmarphetsotMetadata from "@hypertant/myanmarphetsot/metadata.json";
import myanmarphikselMetadata from "@hypertant/myanmarphiksel/metadata.json";
import myanmarphikselsmoothMetadata from "@hypertant/myanmarphikselsmooth/metadata.json";
import myanmarponenyetMetadata from "@hypertant/myanmarponenyet/metadata.json";
import myanmarsabaeMetadata from "@hypertant/myanmarsabae/metadata.json";
import myanmarsagarMetadata from "@hypertant/myanmarsagar/metadata.json";
import myanmarsanpyaMetadata from "@hypertant/myanmarsanpya/metadata.json";
import myanmarsansproMetadata from "@hypertant/myanmarsanspro/metadata.json";
import myanmarsquareMetadata from "@hypertant/myanmarsquare/metadata.json";
import myanmartaguMetadata from "@hypertant/myanmartagu/metadata.json";
import myanmarthuriyaMetadata from "@hypertant/myanmarthuriya/metadata.json";
import myanmarwasoMetadata from "@hypertant/myanmarwaso/metadata.json";
import myanmaryinmarMetadata from "@hypertant/myanmaryinmar/metadata.json";
import mymyanmaruniversalMetadata from "@hypertant/mymyanmaruniversal/metadata.json";
import namkhoneunicodeMetadata from "@hypertant/namkhoneunicode/metadata.json";
import nkssmart2Metadata from "@hypertant/nkssmart2/metadata.json";
import nkssmart3Metadata from "@hypertant/nkssmart3/metadata.json";
import nkssmart4Metadata from "@hypertant/nkssmart4/metadata.json";
import notosanmyanmarMetadata from "@hypertant/notosanmyanmar/metadata.json";
import notosansmyanmarMetadata from "@hypertant/notosansmyanmar/metadata.json";
import notosansmyanmaruiMetadata from "@hypertant/notosansmyanmarui/metadata.json";
import notoserifmyanmarMetadata from "@hypertant/notoserifmyanmar/metadata.json";
import notozawdecodeMetadata from "@hypertant/notozawdecode/metadata.json";
import onetypechiangmaiMetadata from "@hypertant/onetypechiangmai/metadata.json";
import onetypemmdotMetadata from "@hypertant/onetypemmdot/metadata.json";
import opendyslexicMetadata from "@hypertant/opendyslexic/metadata.json";
import oursunicodeMetadata from "@hypertant/oursunicode/metadata.json";
import padaukMetadata from "@hypertant/padauk/metadata.json";
import padaukbookMetadata from "@hypertant/padaukbook/metadata.json";
import pyidaungsuMetadata from "@hypertant/pyidaungsu/metadata.json";
import sm01watokelayMetadata from "@hypertant/sm01watokelay/metadata.json";
import sm02kanbaungMetadata from "@hypertant/sm02kanbaung/metadata.json";
import sm03kawaiMetadata from "@hypertant/sm03kawai/metadata.json";
import sm04moonMetadata from "@hypertant/sm04moon/metadata.json";
import sm06laikyparMetadata from "@hypertant/sm06laikypar/metadata.json";
import sm06laikyparstraightMetadata from "@hypertant/sm06laikyparstraight/metadata.json";
import sm07virusMetadata from "@hypertant/sm07virus/metadata.json";
import sm08antivirusMetadata from "@hypertant/sm08antivirus/metadata.json";
import sm09beezeeMetadata from "@hypertant/sm09beezee/metadata.json";
import thitsarshwesiMetadata from "@hypertant/thitsarshwesi/metadata.json";
import yangonMetadata from "@hypertant/yangon/metadata.json";
import yoeyaroneMetadata from "@hypertant/yoeyarone/metadata.json";
import yunghkioMetadata from "@hypertant/yunghkio/metadata.json";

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

  if (type === "OFL-1.1") {
    return "SIL Open Font License 1.1";
  }

  if (type === "Proprietary") {
    return "Proprietary (all rights reserved)";
  }

  if (type === "Custom") {
    return "Custom font license";
  }

  return "Unknown license";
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
  fontFrom(aka011Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka02Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka03Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka05Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka06Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka08Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka09Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(aka10Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(cherryunicodeMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(kamjingMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecectlMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecedaungMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecedaungroundMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecelakwelMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecespringrevMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecestadiumMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpiecetawwinMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpieceunihandMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpieceuniroundMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpieceuniserifMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpieceunitypeMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(masterpieceyaychanzinMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(mon3Metadata, {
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
  fontFrom(myanmarblackMetadata, {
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
  fontFrom(myanmarheadoneMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarkhyayMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarkuttarMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarnayoneMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarnjaunMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarpauklayMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarphetsotMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarphikselMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarphikselsmoothMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarponenyetMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarsabaeMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarsagarMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarsanpyaMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarsansproMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarsquareMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmartaguMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarthuriyaMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmarwasoMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(myanmaryinmarMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(mymyanmaruniversalMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(namkhoneunicodeMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(nkssmart2Metadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(nkssmart3Metadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(nkssmart4Metadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(notosanmyanmarMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(notosansmyanmarMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(notosansmyanmaruiMetadata, {
    licenseFile: "Apache-2.0.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(notoserifmyanmarMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(notozawdecodeMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(onetypechiangmaiMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(onetypemmdotMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(opendyslexicMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(oursunicodeMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(padaukMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(padaukbookMetadata, {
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
  }),
  fontFrom(sm01watokelayMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm02kanbaungMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm03kawaiMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm04moonMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm06laikyparMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm06laikyparstraightMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm07virusMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm08antivirusMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(sm09beezeeMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(thitsarshwesiMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(yangonMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(yoeyaroneMetadata, {
    licenseFile: "FONT-LICENSE.txt",
    packageVersion: "0.1.0"
  }),
  fontFrom(yunghkioMetadata, {
    licenseFile: "OFL.txt",
    packageVersion: "0.1.0"
  })
];
