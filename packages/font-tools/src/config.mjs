import { readdir, readFile } from "node:fs/promises";
import { basename, dirname, join, resolve } from "node:path";

export function isFontDir(dir) {
  return readFile(join(dir, "metadata.json"), "utf8").then(
    () => true,
    () => false
  );
}

export async function findFontDirs(root) {
  const apps = join(root, "apps");
  const entries = await readdir(apps, { withFileTypes: true });
  const dirs = [];
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const dir = join(apps, entry.name);
    if (await isFontDir(dir)) dirs.push(dir);
  }
  return dirs.sort();
}

export async function findWorkspaceRoot(start) {
  let dir = resolve(start);
  while (true) {
    try {
      await readFile(join(dir, "pnpm-workspace.yaml"), "utf8");
      return dir;
    } catch {
      const parent = dirname(dir);
      if (parent === dir) {
        throw new Error("Could not find pnpm-workspace.yaml");
      }
      dir = parent;
    }
  }
}

export async function resolveFontDir(root, target) {
  if (!target)
    throw new Error("Pass a font name, for example @hypertant/pyidaungsu");
  const dirs = await findFontDirs(root);
  for (const dir of dirs) {
    const [metadata, manifest] = await Promise.all([
      readFile(join(dir, "metadata.json"), "utf8").then(JSON.parse),
      readFile(join(dir, "package.json"), "utf8").then(JSON.parse)
    ]);
    const unscoped = manifest.name.replace(/^@[^/]+\//, "");
    if (
      target === manifest.name ||
      target === unscoped ||
      target === metadata.id ||
      target === basename(dir)
    ) {
      return { dir, metadata, manifest };
    }
  }
  throw new Error(`Unknown font: ${target}`);
}

export function licenseFileName(type = "") {
  if (/LGPL/i.test(type)) return "LGPL.txt";
  if (/Apache/i.test(type)) return "Apache-2.0.txt";
  if (/OFL/i.test(type)) return "OFL.txt";
  return "FONT-LICENSE.txt";
}

export async function readFontConfig(dir) {
  const root = resolve(dir);
  const metadata = JSON.parse(
    await readFile(join(root, "metadata.json"), "utf8")
  );
  const manifest = JSON.parse(
    await readFile(join(root, "package.json"), "utf8")
  );
  const version = manifest.version;

  if (!metadata.id) throw new Error(`${root}: metadata.json is missing "id"`);
  if (!metadata.family) {
    throw new Error(`${root}: metadata.json is missing "family"`);
  }
  if (!Array.isArray(metadata.fonts) || metadata.fonts.length === 0) {
    throw new Error(`${root}: metadata.json is missing a "fonts" list`);
  }
  if (!version) throw new Error(`${root}: package.json is missing "version"`);

  const seenFiles = new Set();
  const seenSheets = new Set();

  const fonts = metadata.fonts.map((font) => {
    if (!font.source) {
      throw new Error(`${root}: every font needs a "source" TTF`);
    }
    if (!Number.isInteger(font.weight)) {
      throw new Error(`${root}: ${font.source} needs an integer "weight"`);
    }

    const variant = font.variant ?? null;
    const style = font.style ?? "normal";
    if (style !== "normal" && style !== "italic") {
      throw new Error(
        `${root}: ${font.source} has unsupported style "${style}"`
      );
    }
    const file = [metadata.id, variant, font.weight, style]
      .filter(Boolean)
      .join("-")
      .concat(".woff2");
    const stylesheet =
      variant ??
      (style === "normal" ? String(font.weight) : `${font.weight}-${style}`);

    if (seenFiles.has(file)) {
      throw new Error(`${root}: duplicate output file ${file}`);
    }
    if (seenSheets.has(stylesheet)) {
      throw new Error(`${root}: duplicate stylesheet ${stylesheet}.css`);
    }
    seenFiles.add(file);
    seenSheets.add(stylesheet);

    return {
      source: font.source,
      file,
      family: font.family ?? metadata.family,
      weight: font.weight,
      style,
      variant,
      stylesheet,
      inIndex: font.inIndex !== false
    };
  });

  return {
    root,
    metadata,
    manifest,
    version,
    fonts,
    directory: basename(root)
  };
}
