import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { compress } from "wawoff2";

const src = dirname(fileURLToPath(import.meta.url));
const filesDir = join(src, "files");

const fonts = [
  {
    source: "Padauk-Regular.ttf",
    file: "padauk-400-normal.woff2",
    family: "Padauk",
    weight: 400
  },
  {
    source: "Padauk-Medium.ttf",
    file: "padauk-500-normal.woff2",
    family: "Padauk",
    weight: 500
  },
  {
    source: "Padauk-SemiBold.ttf",
    file: "padauk-600-normal.woff2",
    family: "Padauk",
    weight: 600
  },
  {
    source: "Padauk-Bold.ttf",
    file: "padauk-700-normal.woff2",
    family: "Padauk",
    weight: 700
  },
  {
    source: "Padauk-ExtraBold.ttf",
    file: "padauk-800-normal.woff2",
    family: "Padauk",
    weight: 800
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

const [regular, medium, semiBold, bold, extraBold] = fonts;

const indexCss = [
  fontFace(regular),
  fontFace(medium),
  fontFace(semiBold),
  fontFace(bold),
  fontFace(extraBold)
].join("\n");

const stylesheets = {
  "index.css": indexCss,
  "400.css": fontFace(regular),
  "500.css": fontFace(medium),
  "600.css": fontFace(semiBold),
  "700.css": fontFace(bold),
  "800.css": fontFace(extraBold)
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
