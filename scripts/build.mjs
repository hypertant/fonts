import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compress } from "wawoff2";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const filesDir = join(root, "files");

const fonts = [
  {
    source: "regular.ttf",
    file: "pyidaungsu-400-normal.woff2",
    family: "Pyidaungsu",
    weight: 400
  },
  {
    source: "bold.ttf",
    file: "pyidaungsu-700-normal.woff2",
    family: "Pyidaungsu",
    weight: 700
  },
  {
    source: "numbers.ttf",
    file: "pyidaungsu-numbers-400-normal.woff2",
    family: "Pyidaungsu Numbers",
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
const bold = fonts[1];
const numbers = fonts[2];

const wghtCss = [fontFace(regular), fontFace(bold)].join("\n");

const stylesheets = {
  "index.css": wghtCss,
  "wght.css": wghtCss,
  // Pyidaungsu has no true italic cut. Keep the roman faces so browsers can
  // synthesise an oblique when italic text is requested.
  "wght-italic.css": `/* Pyidaungsu has no italic cut; italic text is synthesised by the browser. */\n\n${wghtCss}`,
  "400.css": fontFace(regular),
  "700.css": fontFace(bold),
  "numbers.css": fontFace(numbers)
};

await mkdir(filesDir, { recursive: true });

for (const font of fonts) {
  const input = await readFile(join(root, "src", "fonts", font.source));
  const output = await compress(input);
  await writeFile(join(filesDir, font.file), output);
  console.log(`${font.source} -> files/${font.file} (${output.length} bytes)`);
}

for (const [name, css] of Object.entries(stylesheets)) {
  await writeFile(join(root, name), css);
  console.log(`generated ${name}`);
}
