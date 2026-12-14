import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { compress } from "wawoff2";
import { licenseFileName, readFontConfig } from "./config.mjs";

function fontFace(font) {
  return [
    `/* ${font.file.replace(/\.woff2$/, "")} */`,
    "@font-face {",
    `  font-family: "${font.family}";`,
    `  font-style: ${font.style};`,
    "  font-display: swap;",
    `  font-weight: ${font.weight};`,
    `  src: url("./woff2/${font.file}") format("woff2");`,
    "}",
    ""
  ].join("\n");
}

function packageJson({ metadata, version, directory }) {
  const id = metadata.id;
  const licenseType = metadata.license?.type;
  if (!licenseType) {
    throw new Error(`${id}: metadata.json is missing "license.type"`);
  }

  const licenseFile = licenseFileName(licenseType);
  const openLicense = /^(OFL|Apache|LGPL)/i.test(licenseType);
  const keywords = [
    id,
    ...(metadata.keywords ?? []),
    "font",
    "css",
    "webfont",
    "burmese font",
    "myanmar font",
    "burmese",
    "myanmar"
  ];

  const exports = {
    ".": {
      types: "./src/index.d.css.ts",
      sass: "./src/index.css",
      default: "./src/index.css"
    },
    "./*.css": {
      types: "./src/index.d.css.ts",
      sass: "./src/*.css",
      default: "./src/*.css"
    },
    "./*": {
      sass: "./src/*.css",
      default: "./src/*.css"
    },
    "./woff2/*": {
      sass: "./src/woff2/*",
      default: "./src/woff2/*"
    },
    "./metadata.json": "./metadata.json",
    "./package.json": "./package.json",
    "./LICENSE": "./LICENSE",
    [`./${licenseFile}`]: `./${licenseFile}`
  };

  const files = [
    "src/*.css",
    "src/*.d.css.ts",
    "src/woff2",
    "metadata.json",
    "LICENSE",
    licenseFile,
    "README.md"
  ];

  return {
    name: `@hypertant/${id}`,
    version,
    description: `${metadata.family} Myanmar font with simple CSS imports.`,
    type: "module",
    main: "src/index.css",
    style: "src/index.css",
    types: "src/index.d.css.ts",
    sideEffects: ["**/*.css"],
    exports,
    files,
    keywords,
    author: "Hypertant",
    license: openLicense
      ? `(MIT AND ${licenseType})`
      : `SEE LICENSE IN ${licenseFile}`,
    homepage: `https://github.com/hypertant/fonts/tree/main/apps/${directory}`,
    repository: {
      type: "git",
      url: "git+https://github.com/hypertant/fonts.git",
      directory: `apps/${directory}`
    },
    publishConfig: {
      access: "public"
    }
  };
}

async function copyIfExists(root, dist, file) {
  try {
    await copyFile(join(root, file), join(dist, file));
  } catch (error) {
    if (error.code === "ENOENT") return false;
    throw error;
  }
  return true;
}

export async function buildFont(dir) {
  const { root, metadata, version, fonts, directory } =
    await readFontConfig(dir);
  const dist = join(root, "dist");
  const srcDir = join(dist, "src");
  const distWoff2Dir = join(srcDir, "woff2");
  const woff2Dir = join(root, "woff2");

  await rm(dist, { recursive: true, force: true });
  await mkdir(distWoff2Dir, { recursive: true });
  await mkdir(woff2Dir, { recursive: true });

  for (const font of fonts) {
    const input = await readFile(join(root, "tts", font.source));
    const output = await compress(input);
    await writeFile(join(woff2Dir, font.file), output);
    await writeFile(join(distWoff2Dir, font.file), output);
    console.log(
      `${font.source} -> woff2/${font.file} (${output.length} bytes)`
    );
  }

  const stylesheets = {
    "index.css": fonts
      .filter((font) => font.inIndex)
      .map(fontFace)
      .join("\n")
  };

  for (const font of fonts) {
    stylesheets[`${font.stylesheet}.css`] = fontFace(font);
  }

  for (const [name, css] of Object.entries(stylesheets)) {
    await writeFile(join(srcDir, name), css);
    console.log(`generated dist/src/${name}`);
  }

  await writeFile(join(srcDir, "index.d.css.ts"), "export {};\n");

  for (const file of [
    "README.md",
    "LICENSE",
    licenseFileName(metadata.license?.type),
    "metadata.json"
  ]) {
    await copyIfExists(root, dist, file);
  }

  await writeFile(
    join(dist, "package.json"),
    `${JSON.stringify(packageJson({ metadata, version, directory }), null, 2)}\n`
  );
  console.log(
    `generated dist/package.json -> @hypertant/${metadata.id}@${version}`
  );
}
