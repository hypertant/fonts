import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import { readFontConfig } from "./config.mjs";

async function requireFile(path) {
  try {
    await access(path);
  } catch {
    throw new Error(`Missing generated file: ${path}`);
  }
}

export async function checkFont(dir) {
  const { root, metadata, version, fonts } = await readFontConfig(dir);

  const dist = join(root, "dist");
  const distManifest = JSON.parse(
    await readFile(join(dist, "package.json"), "utf8")
  );
  if (distManifest.version !== version) {
    throw new Error(
      `${dist}: package.json version ${distManifest.version} does not match ${version}`
    );
  }

  const sheets = new Set(["index.css", "index.d.css.ts"]);
  for (const font of fonts) {
    sheets.add(`${font.stylesheet}.css`);
    await requireFile(join(root, "woff2", font.file));
    await requireFile(join(dist, "src", "files", font.file));
  }

  for (const sheet of sheets) {
    await requireFile(join(dist, "src", sheet));
  }

  const licenseFile = /LGPL/i.test(metadata.license?.type ?? "")
    ? "LGPL.txt"
    : "OFL.txt";
  for (const file of [
    "README.md",
    "LICENSE",
    "metadata.json",
    licenseFile,
    ...(metadata.publishSourceFonts === true ? ["src/fonts"] : [])
  ]) {
    await requireFile(join(dist, file));
  }

  console.log(`ok ${metadata.id}@${version}`);
}
