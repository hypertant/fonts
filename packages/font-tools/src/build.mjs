import {
  copyFile,
  mkdir,
  readdir,
  readFile,
  rm,
  writeFile
} from "node:fs/promises";
import { join } from "node:path";
import { compress } from "wawoff2";
import { readFontConfig } from "./config.mjs";

function fontFace(font) {
  return [
    `/* ${font.file.replace(/\.woff2$/, "")} */`,
    "@font-face {",
    `  font-family: "${font.family}";`,
    "  font-style: normal;",
    "  font-display: swap;",
    `  font-weight: ${font.weight};`,
    `  src: url("./files/${font.file}") format("woff2");`,
    "}",
    ""
  ].join("\n");
}

function packageJson({ metadata, version }) {
  const id = metadata.id;
  const licenseType = metadata.license?.type;
  if (!licenseType) {
    throw new Error(`${id}: metadata.json is missing "license.type"`);
  }

  const isLgpl = /LGPL/i.test(licenseType);
  const licenseFile = isLgpl ? "LGPL.txt" : "OFL.txt";
  const publishSourceFonts = metadata.publishSourceFonts === true;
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
    "./files/*": {
      sass: "./src/files/*",
      default: "./src/files/*"
    },
    ...(publishSourceFonts
      ? {
          "./fonts/*": {
            sass: "./src/fonts/*",
            default: "./src/fonts/*"
          }
        }
      : {}),
    "./metadata.json": "./metadata.json",
    "./package.json": "./package.json",
    "./LICENSE": "./LICENSE",
    [`./${licenseFile}`]: `./${licenseFile}`
  };

  const files = [
    "src/*.css",
    "src/*.d.css.ts",
    "src/files",
    ...(publishSourceFonts ? ["src/fonts"] : []),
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
    license: `(MIT AND ${licenseType})`,
    homepage: `https://github.com/hypertant/fonts/tree/main/apps/${id}`,
    repository: {
      type: "git",
      url: "git+https://github.com/hypertant/fonts.git",
      directory: `apps/${id}`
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
  const { root, metadata, version, fonts } = await readFontConfig(dir);
  const dist = join(root, "dist");
  const srcDir = join(dist, "src");
  const filesDir = join(srcDir, "files");
  const woff2Dir = join(root, "woff2");

  await rm(dist, { recursive: true, force: true });
  await mkdir(filesDir, { recursive: true });
  await mkdir(woff2Dir, { recursive: true });

  for (const font of fonts) {
    const input = await readFile(join(root, "tts", font.source));
    const output = await compress(input);
    await writeFile(join(woff2Dir, font.file), output);
    await writeFile(join(filesDir, font.file), output);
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

  await copyIfExists(root, dist, "README.md");
  await copyIfExists(root, dist, "LICENSE");
  await copyIfExists(root, dist, "OFL.txt");
  await copyIfExists(root, dist, "LGPL.txt");
  await copyIfExists(root, dist, "metadata.json");

  if (metadata.publishSourceFonts === true) {
    const fontsDir = join(srcDir, "fonts");
    await mkdir(fontsDir, { recursive: true });
    const entries = await readdir(join(root, "tts"));
    for (const entry of entries) {
      if (!entry.endsWith(".ttf")) continue;
      await copyFile(join(root, "tts", entry), join(fontsDir, entry));
    }
  }

  await writeFile(
    join(dist, "package.json"),
    `${JSON.stringify(packageJson({ metadata, version }), null, 2)}\n`
  );
  console.log(
    `generated dist/package.json -> @hypertant/${metadata.id}@${version}`
  );
}
