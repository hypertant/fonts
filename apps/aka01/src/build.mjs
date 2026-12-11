import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compress } from "wawoff2";

const src = dirname(fileURLToPath(import.meta.url));
const filesDir = join(src, "files");

const fonts = [
  {
    source: "Aka01-Regular.ttf",
    file: "aka01-400-normal.woff2",
    family: "Aka01",
    weight: 400
  },
  {
    source: "Aka01-Medium.ttf",
    file: "aka01-500-normal.woff2",
    family: "Aka01",
    weight: 500
  },
  {
    source: "Aka01-Bold.ttf",
    file: "aka01-700-normal.woff2",
    family: "Aka01",
    weight: 700
  }
];

function fontFace({ family, weight, file }) {
  return [
    `/* ${file.replace(/\.woff2$/, "")} */`,
    "@font-face {",
    `  font-family: "${family}";`,
    "  font-style: normal;",
    "  font-display: swap;",
    `  font-weight: ${weight};`,
    `  src: url("./files/${file}") format("woff2");`,
    "}",
    ""
  ].join("\n");
}

const regular = fonts[0];
const medium = fonts[1];
const bold = fonts[2];

const indexCss = [fontFace(regular), fontFace(medium), fontFace(bold)].join(
  "\n"
);

const stylesheets = {
  "index.css": indexCss,
  "400.css": fontFace(regular),
  "500.css": fontFace(medium),
  "700.css": fontFace(bold)
};

await mkdir(filesDir, { recursive: true });

for (const font of fonts) {
  const input = await readFile(join(src, "fonts", font.source));
  const output = await compress(input);
  await writeFile(join(filesDir, font.file), output);
  console.log(
    `${font.source} -> src/files/${font.file} (${output.length} bytes)`
  );
}

for (const [name, css] of Object.entries(stylesheets)) {
  await writeFile(join(src, name), css);
  console.log(`generated src/${name}`);
}
