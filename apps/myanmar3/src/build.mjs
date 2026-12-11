import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compress } from "wawoff2";

const src = dirname(fileURLToPath(import.meta.url));
const filesDir = join(src, "files");

const fonts = [
  {
    source: "Myanmar3.ttf",
    file: "myanmar3-400-normal.woff2",
    family: "Myanmar3",
    weight: 400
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

const stylesheets = {
  "index.css": fontFace(regular),
  "400.css": fontFace(regular)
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
